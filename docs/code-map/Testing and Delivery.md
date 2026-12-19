---
tags: [code-map, testing, delivery, ci]
---

# Testing and Delivery

See [[Sackerl Code Map]], [[Receipt Pipeline]], [[API and Database]], [[Mobile Navigation]], [[Shared UI]], [[Method Index]], and [[Maintenance]]. This is the repeatable local verification map, not a claim of hosted, device, or provider coverage.

```mermaid
flowchart LR
  Change[Code or migration change] --> Format[pnpm format:check]
  Format --> Lint[pnpm lint]
  Lint --> Types[pnpm typecheck]
  Types --> Tests[pnpm test]
  Tests --> Review[Review and QA evidence]
  Review --> Delivery[Merge/deploy decision]
  SQL[Disposable PostgreSQL replay] --> Review
```

## Commands and ownership

| Check            | Command                                                                  | What it covers                                                                     |
| ---------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Formatting       | `pnpm format:check`                                                      | Prettier-managed source and selected docs.                                         |
| Lint             | `pnpm lint`                                                              | Turbo runs each workspace ESLint configuration.                                    |
| Types            | `pnpm typecheck`                                                         | Shared package, web, and mobile TypeScript contracts.                              |
| Tests            | `pnpm test`                                                              | Turbo builds dependencies first, then runs package, web, and mobile Vitest suites. |
| Production build | `pnpm build`                                                             | Workspace builds; useful before release and after Next route changes.              |
| Focused package  | `pnpm --filter @sackerl/api-client test`                                 | Shared client and parser tests.                                                    |
| Focused apps     | `pnpm --filter @sackerl/web test` / `pnpm --filter @sackerl/mobile test` | Route/parser tests or deterministic mobile component behavior.                     |

The [CI workflow](../../.github/workflows/ci.yml) runs checks on same-repository pull requests,
pushes to `main` or `dev`, and manual dispatch. **A push to dev can apply migrations after checks.**
The separate SQL suite uses a disposable cluster. See [delivery evidence](../brain/components/delivery/KNOWLEDGE.md)
for triggers and [the CI review](../qa/sckrl-933-ci-boundaries.md) for operational limits.

## Current test map

For local iPhone startup, use `pnpm --filter @sackerl/mobile ios:simulator` and follow the
[iOS simulator guide](../qa/ios-simulator.md). This runs Expo Go with a local Metro listener;
it does not supply the development-build journey automation required by SCKRL-908.

| Layer             | Representative coverage                                                                                                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared API client | Auth, profile, items, receipts/review RPC payloads, receipt parser, recipes, shopping list ([tests](../../packages/api-client/src/receipts.test.ts)).                                                                       |
| Web               | Household auth/route behavior, receipt parse orchestration, review payload validation, `GET/PUT /receipts/:id/items` ([test](../../apps/web/app/receipts/[id]/items/route.test.ts)).                                        |
| Mobile            | Add-item normalization, calendar Settings and ScreenScaffold; receipt-review draft/route tests and Scan-to-review entry cover conflicts, manual IDs, exclusion, session races and pending saves. Capture remains simulated. |
| Database          | SCKRL-310 migration replay, legacy preservation, command conflicts, snapshot consistency, manual-line provenance, immutable parser evidence, and denied direct mutations ([SQL README](../../supabase/tests/README.md)).    |

## SCKRL-310 evidence

The local acceptance recorded in `status.md` is 102 automated tests, workspace format/lint/typecheck, Next production build, clean and populated PostgreSQL replay, legacy assertions, and review/adversarial SQL command suites. SQL fixtures use a disposable database, synthetic rows, an `auth.uid()` stub, and Supabase-like grants. Command fixtures roll back their own writes; never point them at hosted or application data.

Codex has not applied SCKRL-310; the owner’s hosted migration state is unverified. No hosted Supabase/Auth/PostgREST, real camera/gallery/PDF, private media upload, asynchronous OCR provider, mobile review UI, stock placement, expiry placement, or deployed CI run is covered by those local checks. SCKRL-310 review data is therefore a ready local contract, not a completed end-user receipt loop.

## SCKRL-304 evidence boundary

Focused review helpers, mounted review and Scan entry use mocked clients. Mobile tests, lint,
typecheck and iOS bundle export are local source/build evidence, not connected PostgREST or native
visual/accessibility acceptance. See [SCKRL-304 QA](../qa/sckrl-304-review.md) and `status.md` for
current results. Adding a route may require Expo to regenerate ignored `.expo/types/router.d.ts`
before typecheck; do not work around stale route types with an unsafe cast.

## SCKRL-311 verification

Placement client and HTTP tests cover strict commands, canonical responses, typed domain errors,
uncertain outcomes, current-household authorization, no-store responses and authoritative discovery
without fallback. See [client tests](../../packages/api-client/src/receipts.test.ts) and
[placement route tests](../../apps/web/app/receipts/[id]/placement/route.test.ts).
The [disposable runner](../../supabase/tests/run_sql_suite.py) (formerly `run_sckrl_311.py`, now a
shim) prints its plan by default; its execution path creates a socket-only PostgreSQL 14 cluster with
isolated clean/populated placement and 310/406/312 regression databases, replaying every migration
with each legacy seed placed before its ticket's migration. `.github/workflows/sql.yml` runs it in CI. Logs and source hashes bind executed
evidence. Check status and the current QA report for actual results; prepared fixtures alone prove
neither database behavior nor connected Auth/PostgREST and device acceptance.

The concurrency helper uses actual blocker PIDs. Its zone-order scenario first observes a
lower-zone deletion blocked by the high-first placement while that placement waits on a higher
zone gate. A bounded lock-timeout probe rolls back before the second, opposing-order placement
starts; a final deletion must wait on a recorded placement PID and then fail its stock foreign key.
Canonical result, stock and acquisition-event mappings must agree. See the
[database evidence](../qa/sckrl-311-database-review.md), including the historical failed observer
attempt and current workspace-archived replay, and the separate
[development/connected plan](../qa/sckrl-311-development-migration-plan.md).

## Maintenance workflow

1. Start with the changed source and its caller. Update the matching table, diagram, and source link in this folder.
2. For client, route, RPC, migration, RLS, or provider changes, update both [[Receipt Pipeline]] and [[API and Database]].
3. For commands, fixtures, CI, or acceptance evidence, update this note and the ticket/status handoff.
4. Keep method-level detail in the generated [[Method Index]]; add only the key methods needed to explain a flow here.
5. Run the narrowest focused check first, then the root checks required by CI. Record unrun hosted/device/provider checks as limits.

The durable maintenance owner and handoff policy are in [[Maintenance]]. Do not put credentials, tokens, user data, or temporary runtime notes in code-map notes.
