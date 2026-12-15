# F3 Council brief — household may lack usable membership

Prepared by: Backend/Infrastructure analyst (Claude, read-only). Branch `dev_design` = `dev` @ 9341756.
Sources: `docs/qa/codex-stage1-qa-2026-11.md` §F3 (l.91–105); `docs/agents/codex-claude-handoff.md`
2026-12-16 Codex→Claude entry; code below. No SQL has been written or run.

## 1. Current flow (as of 9341756)

Schema — `supabase/migrations/20260524211500_sckrl_009_profile_households.sql`:

- `households.owner_id` UNIQUE (l.16); `household_members` PK (household_id,user_id), UNIQUE(user_id) (l.24–25).
- RLS: households INSERT/SELECT/UPDATE only where `owner_id = auth.uid()` (l.52–69); **no DELETE policy**.
  household_members INSERT if `user_id = auth.uid()` and caller owns the household (l.71–83); SELECT own row (l.85–89).
- No trigger/RPC creates membership. Only trigger is `on_auth_user_created` → `public.users` (l.91–116).
- Data access is gated by `public.is_household_member()` (SECURITY DEFINER, `20260531203000_sckrl_201_item_data_model.sql:166–178`),
  which checks **only** `household_members` — ownership alone grants nothing.

Client — `packages/api-client/src/profile.ts`:

- `getHousehold` (l.300–337): returns the **owned** household first (l.301–311) with no membership check; falls back to membership lookup (l.313–336).
- `ensureHousehold` (l.339–401): `getHousehold` → return if found (l.343–347); `ensureMe`; POST households (l.353–366);
  on 409 re-read via `getHousehold` and return winner (l.367–373, SCKRL-924); else POST household_members as `owner` (l.383–398) in a separate HTTP request/transaction.
- Callers (all treat the returned household as usable): `apps/mobile/app/(tabs)/scan.tsx:187,229`, `(tabs)/stock.tsx:675,736`,
  `add-item.tsx:163,352`, `shopping-list.tsx:112`, `storage-zones.tsx:276`.

### Failure sequence A — race (reproduced by Codex on real dev)

1. Call A and call B (e.g. scan + stock screens) both miss in `getHousehold`.
2. A inserts household H (commits). B's insert hits `households_owner_id_key` → 409.
3. B calls `getHousehold` → owner lookup (l.301–311) returns H **before A has inserted the membership** (l.383).
4. B returns H; caller immediately writes receipt/list rows → `is_household_member(H)` = false → RLS denial.
   Transient: resolves once A's membership POST lands — unless A then fails (→ sequence B).

### Failure sequence B — permanent orphan (no repair path)

1. Household POST commits; membership POST fails (network drop, app killed/backgrounded, 5xx, token expiry).
2. Every later `ensureHousehold` hits l.343–347: `getHousehold` finds owned H and returns it; the membership insert is never retried.
3. User is permanently "has household, member of nothing": all member-gated features fail; user cannot delete H (no DELETE policy) nor create another (owner_id unique).
   Only manual DB repair fixes it. Pre-existing since SCKRL-009; SCKRL-924 widened exposure by calling ensure from scan.

## 2. Options

### Option 1 — SECURITY DEFINER RPC `public.ensure_household(p_name text default null)` (create-or-repair, one transaction)

Shape (new migration `2026xxxx_sckrl_9xx_ensure_household.sql`):

- `language plpgsql security definer set search_path = public`; `v_uid := auth.uid()`; raise if null.
- `pg_advisory_xact_lock(hashtextextended('ensure_household:'||v_uid::text, 0))` to serialize per user (or rely on unique + ON CONFLICT; lock makes reasoning trivial).
- If user already has a membership row → return that household (covers future invited members; preserves current "membership elsewhere" semantics).
- `insert into households(owner_id,name) values (v_uid, coalesce(nullif(trim(p_name),''),'My household')) on conflict (owner_id) do nothing`; select H by owner_id.
- `insert into household_members(household_id,user_id,role) values (H, v_uid,'owner') on conflict do nothing`; then verify membership exists for v_uid (if user_id unique conflicts with a different household, raise a coded error rather than silently returning a non-member household).
- Ensure `public.users` row exists (fold in `ensureMe` semantics or keep client call).
- `revoke all ... from public, anon; grant execute ... to authenticated`. Returns the household row (same columns as `householdSelect`).
- Client: `ensureHousehold` becomes one `rpc('ensure_household')` call; `getHousehold` unchanged for reads (optionally require membership).
  Pros: atomic; fixes A and B (any later call repairs an orphan); one round trip; idempotent; existing orphans self-heal on next use; no RLS widening for direct table access.
  Cons: new privileged function — must be reviewed for uid spoofing (none: uses `auth.uid()` only, takes no user id), search_path, grants; PostgREST schema cache reload on deploy; old app builds keep the racy path until updated.
  Privacy: writes only rows for `auth.uid()`; returns only the caller's household; no cross-household reads. Lower exposure than today's two client writes.

### Option 2 — AFTER INSERT trigger on `households` inserting the owner membership

Shape: SECURITY DEFINER trigger fn `insert into household_members(new.id,new.owner_id,'owner') on conflict do nothing`; plus one-off backfill `insert ... select id, owner_id, 'owner' from households h where not exists (membership)`.
Pros: household+membership commit atomically for every writer (old clients too); fixes race A (409 loser reads a household whose membership is already committed); backfill repairs current orphans; client untouched (the now-redundant membership POST would get 409 → client must tolerate/remove it).
Cons: hidden side effect; does **not** repair orphans created later by any path bypassing the trigger (e.g. membership deleted) — B is solved only by the backfill, not by an ongoing repair contract; old clients' membership POST now returns 409 on PK conflict → **breaks current `ensureHousehold` for new users unless client changed simultaneously** (unless trigger ordering/ON CONFLICT on client via `Prefer: resolution=ignore-duplicates`); UNIQUE(user_id) conflict for a user already member elsewhere makes household insert fail outright.
Privacy: no change to RLS surface beyond a definer trigger scoped to NEW.owner_id.

### Option 3 — client-only retry/repair

Shape: in `getHousehold`/`ensureHousehold`, when owned household found, also check own membership; if absent, POST membership (ignore 409); after 409 on household insert, poll briefly for membership.
Pros: no migration; ships in the app.
Cons: still non-atomic; race A only mitigated by polling/timeouts; extra round trips on every call; repair depends on every client version; can't fix orphan if RLS/insert keeps failing. Does not meet Codex's "atomic contract" recommendation.
Privacy: unchanged.

## 3. Test plan (applies to chosen option; disposable Postgres only)

Runner: `supabase/tests/run_sql_suite.py --pg-bin … [--execute]` (fresh socket-only cluster, replays all migrations; CI `.github/workflows/sql.yml`); concurrency precedent `supabase/tests/sckrl_311_concurrency.py`; `auth.uid()` stub in `local_bootstrap.sql`. Never hosted/dev DB.

- SQL fixture `sckrl_9xx_ensure_household.sql`: fresh user → one household + owner membership; repeat call idempotent (same id, 1 row each); `is_household_member` true after return.
- **Permanent-failure/orphan case**: seed household without membership (simulates failed POST) → call → membership repaired, same household id, no second household. Populated-upgrade case: seed orphan before migration, verify repair (Opt 1) or backfill (Opt 2).
- **Race case** (python, N≥2 parallel sessions same uid, barrier-synchronized, repeat ≥50 iterations): every caller returns same H and, _at return time_, `is_household_member(H)` is true in a fresh session; exactly 1 household, 1 membership.
- Negative: anon cannot execute; caller cannot affect another uid; user already member of another household → defined result (return that household / coded error), no new household.
- Client unit tests (`packages/api-client`): ensureHousehold calls RPC once, maps row, propagates coded errors; mobile callers unchanged.
- Integration (hosted dev, owner-approved separately): fresh-user Maestro flow 15 with membership assertion after first scan.

## 4. Recommendation

Option 1 (RPC create-or-repair), optionally with Option 2's one-off backfill statement inside the same migration for existing orphans. It is the only option that is atomic **and** has an ongoing repair path, and it keeps privileged logic in one reviewable function. Ship client switch in the same ticket; keep old client path tolerant until old builds age out.

## 5. Questions for Council vote

1. Adopt Option 1 (RPC) as the F3 contract? (alternatives: 2, 3, or 1+2 trigger)
2. Include a one-off backfill of existing orphan households in the migration?
3. Semantics when caller is already a member of another household: return that household (current behaviour) or raise a coded error?
4. Serialization: advisory xact lock vs. relying solely on unique constraints + ON CONFLICT?
5. Should `getHousehold` (read path) also require membership, so an orphan is never reported as usable?
6. Should the RPC also create the `public.users` row (absorb `ensureMe`)?
7. Accept the test plan (orphan + race + negative + populated upgrade) as Done criteria, and who performs independent QA?
8. Ticket/scope: new SCKRL ticket, Backend/Infrastructure owner, separate from the bounded SCKRL-924 scope?
