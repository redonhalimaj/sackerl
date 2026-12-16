# SCKRL-931 — Save & Savour baseline gap register

- **Date:** 2026-12-16 (Europe/Vienna) · **Author:** Claude (Opus 5.5, `claude-opus-5-5`), Orchestrator lane, Fast Council path (documentation only)
- **Checkout:** `dev`, HEAD `bc4be7eb5d8397551ea8b8145103592dd4c0960e`. The tree was clean at claim, with no staged, unstaged or untracked files and no stashes.
- **Scope:** this report, the status checkpoint and row, and the handoff exchange. No product edits, network calls, migrations, hosted reads or worktree cleanup.
- **Method:** I checked local Git ancestry and read sources in the repo. **Nothing hosted was read back in this session.** All hosted claims below are *reported* installations taken from dated records.

## 1. Revisions pinned

| Revision | What it is | Parents | Ancestor of HEAD |
| --- | --- | --- | --- |
| `ac3668b` | Stage 1 + SCKRL-924 + Expo SDK 58 + 921 spike merged into `dev` | `6c07803`, `737a98d` | yes (`git merge-base --is-ancestor`) |
| `99d681e` | F3 atomic `ensure_household` merged into `dev` | `61d2e83`, `4244ea7` | yes |
| `5284345` | `dev_design` (Save & Savour foundation + Stage 1 restyle, `62eb732`) merged into `dev` | `e9a7de3`, `62eb732` | yes |
| `bc4be7e` | Roadmap/planning docs (18 doc files, no app source) | `5284345` | HEAD |

Runtime pin: `apps/mobile/package.json` declares `"expo": "~58.1.3"`.

## 2. Claim register

Legend: **S** = in source at HEAD · **L** = local/disposable evidence · **H-rep** = hosted dev install *reported* in a dated record · **H-rb** = fresh hosted readback (none in this session) · **?** = unknown.

| # | Claim | Evidence class | Source link | Uncertainty | Next ticket |
| --- | --- | --- | --- | --- | --- |
| C1 | Expo SDK 58 is the merged mobile runtime | S | `ac3668b`; `apps/mobile/package.json:28` | Owner scenarios 01–06 ran on a *local* SDK 58 build. Scenario 07 ran on SDK 57 at `0ed75ba` | 932 |
| C2 | Migrations 009 → F3 (15 files) exist in source | S | `supabase/migrations/` | Source does not prove hosted state | 933 |
| C3 | 311 placement migration installed on hosted dev | H-rep | status.md decision log 2026-11-02 (owner applied, sha256 `b1303836…`, catalog/grant checks) | No migration-history table at that time; no readback since | 942/944 |
| C4 | 912 error-code migration `20261102225020` on hosted dev | H-rep | decision log 2026-11-03 (`supabase db push`) | No readback since | 942 |
| C5 | F3 migration `20261216100000` on hosted dev | H-rep | status.md Open items §1 (2026-12-16: anon 401, parallel calls same home, one owner membership) | Throwaway user deleted, no readback since. Council §6 vote still open | 935 |
| C6 | 312 expiry tables present on hosted dev | H-rep (read-only probe) | status.md historical 2026-10-24 checkpoint | Probe was limited. It noted 311 objects *absent* at that date, before C3 | 942 |
| C7 | F3 code: atomic RPC + membership-first `getHousehold` | S + L | `be19fb4`, `16e9476`, `4244ea7`; disposable PG 126/126 reported | Older installed app builds keep the two-step path. `updateHousehold*` still filters on `owner_id` (non-owner rename 404) | 935 |
| C8 | Unit/lint/type suite green at `ac3668b` | L | Exchange 2026-12-16 (Codex): 486 tests, 163 mobile, 1 skipped, Node 24.24.0 | Not rerun on `5284345`/HEAD in this ticket | 933 |
| C9 | Owner manual scenarios 01–07 passed | owner-reported | `docs/qa/manual/0*.md` "Status" lines | The result lines (date/device/commit) are blank templates. 07 is on SDK 57, not the merged build | 932 |
| C10 | **F4: Maestro Flow 15** (fresh-user household) on Expo 58 | **OPEN** | `apps/mobile/e2e/maestro/15-fresh-user-scan.yaml`; Open items §2 | Never run on SDK 58 | **932** |
| C11 | **F5: Maestro Flow 55** (pending-review count) on Expo 58 | **OPEN** | `apps/mobile/e2e/maestro/55-receipt-placement-tap.yaml`; Open items §2 | Never run on SDK 58 | **932** |
| C12 | Save & Savour restyle changes presentation only | S (claim by author) | `62eb732`; `Design/Phase 3/save-and-savour/README.md` "Implementation started" | No independent QA yet (the README says so) | 936 |
| C13 | Dependabot: 151 alerts, 7 critical on default branch | reported | Open items §6 | The 911 audit (2026-11-02) reported critical 7→0 on stage1. Default-branch alerts are not reconciled | 934 |
| C14 | 921 matcher spike merged but unexported/unwired | S | exchange 2026-12-16 (Claude); NO-GO in Open items §4 | — | owner |

## 2a. Opt-in boundaries and the current read path (R2)

Added in R2 after the [Codex R1 finding](../agents/codex-claude-handoff.md#sckrl-931-r1-codex-to-claude). Each piece of test evidence holds only under the conditions it ran with.

| Boundary | Source guard | Evidence it applies to | Not covered |
| --- | --- | --- | --- |
| Web backend E2E needs `E2E_BACKEND=1` | `apps/web/e2e/support/env.ts:33`: `readE2eEnv()` returns `undefined` and the backend specs **skip** unless the flag is `1` | The 82/82 real-auth Playwright run (`rmw2q9yeq`, [prior QA](codex-stage1-qa-2026-11.md)) explicitly set `E2E_BACKEND=1`, so it did not skip silently. The 907 82/82 run (decision log 2026-11-02) supplied the 311 real-auth evidence (C3) | A plain `pnpm test`/Playwright run without the flag says nothing about the hosted backend. C8's 486 unit tests are not backend E2E |
| Mobile placement fault needs a dev build, `EXPO_PUBLIC_APP_ENV=dev` and `EXPO_PUBLIC_E2E_PLACEMENT_FAULT=drop-first-response` | `apps/mobile/lib/placement-fault-injection.ts:11`: inert unless all three hold, and `__DEV__` is false in release bundles. Set only by `apps/mobile/e2e/run.mjs:34` for the fault config (`placement-fault.config.yaml`, flow 56) | The fault suite 3/3 (`20261104234029-osgz`) and the forced replay 3/3 (`20261104234629-03k7`), both on SDK 57 at the time | The owner's ordinary manual runs 01–07 ([manual README](manual/README.md#run-order-and-time)) leave the fault setting unset, so they show the normal path and not dropped-response recovery. No fault run exists on Expo 58 |
| Unplaced-review read path | [ADR-0001](../architecture/adr-0001-reliable-food-loop.md) placement addendum (around line 376): status and unplaced-review reads were **opt-in**, with legacy Home discovery unchanged until installation and activation gates | Historical rule only. The SCKRL-305 merge (`68699b2`, decision log 2026-11-04) switched Home to the new read | — |
| Current Home read | `apps/mobile/app/(tabs)/index.tsx:389`: after auth and household resolution, Home calls `listUnplacedReceiptReviews({ householdId, pageSize: 3 })` unconditionally | **S only.** Source confirms the client call | Whether the hosted RPC behind it is installed and current is **unverified** (see C3/C4: reported, not read back). Flow 55 (F5) is the Expo 58 evidence still owed (932) |

## 3. Reconciling the archived ticket table

The archived table (`status.md`, "Archive from here down") shows stale states. The dated dispositions below supersede it. Where none exists, the state **stays open**.

| Ticket | Archived table | Dated disposition found | Baseline state |
| --- | --- | --- | --- |
| SCKRL-304 | Review | **2026-11-04 Owner decision A → Done** (`docs/council/SCKRL-305.md:354`; decision log). Codex 2026-11-05 QA preserved it | Done (historical). Manual boxes are now owner-reported (C9) |
| SCKRL-305 | Blocked | **2026-11-04 → Done** (same decision; merged `68699b2`) | Done (historical) |
| SCKRL-312 | Review | **2026-11-04 Owner decision A → Done** | Done (historical) |
| SCKRL-311 | Review | 2026-11-02: board ratified "stays in Review until hosted install and real-auth tests". Same day: hosted install reported (C3), and 907 Playwright 82/82 supplied real-auth evidence. **No Done decision recorded** | **Disputed: keep Review.** The exit conditions appear met but nobody accepted it |
| SCKRL-406 | Review | No later disposition found. Decision A named only 304/312 | **Keep Review** (full native/accessibility and acceptance open) |
| SCKRL-908 | In Progress | 2026-11-04: Maestro driver merged `5d12366`, independent QA AGREE + Chair AGREE. **No Done decision recorded** | **Disputed: keep In Progress** pending explicit acceptance |
| SCKRL-924 | (no row) | Merged into `dev` at `ac3668b` (exchange 2026-12-16). Owner scenario 07 passed on SDK 57. No Done record | **Keep open.** F4 (C10) is its live evidence on SDK 58 |

## 4. Owner decisions still needed

From `Design/Phase 3/save-and-savour/README.md` "Still open (owner decisions)":

1. **Tab destinations:** the design shows Home/Stock/Scan/Recipes/List. The app keeps Home/Stock/Scan/Expiring/Settings (architecture p10: Recipes revealed only when ready).
2. **Store/app name:** in-app branding says Save & Savour. `app.json` store name stays `Sackerl`.
3. **Illustration:** the paper bag (labelled "SAVOUR") remains on onboarding and placeholder screens.
4. **SS-04B ticket:** now SCKRL-937 in the queue.

Also open: the F3 Council §6 vote (935), branch dispositions for `feature/household-category` and `feature/ebon-parser`, and the 921 NO-GO path.

**Architecture edition:** no full updated edition exists. The repo has `Save-and-Savour-Architecture-v1.2.pdf` plus a delta document, `Architecture-v1.3-changes.md` ("alignment revision"). ADR-0001 is Accepted for Stage 1, but its retention values need review before production.

## 5. Owner trace examples

- **Claim → commit:** C5/C7. Run `git show --stat be19fb4`. It adds `supabase/migrations/20261216100000_f3_ensure_household.sql`, and `git merge-base --is-ancestor 99d681e HEAD` exits 0.
- **Claim → test:** C8. See the 2026-12-16 Codex exchange entry (486 tests on `ac3668b`). For a local rerun: `pnpm test`.
- **F4/F5 open:** C10/C11 above and status.md Open items §2.

## 6. Limits

- No hosted readback was done, so every H-rep row is a reported installation. Codex must not upgrade those rows to verified from this report.
- I did not rerun the test suite on HEAD. This is a documentation-only card, and `bc4be7e` changes docs only.
- R2 changes only §2a and this list. §1–§5 are otherwise unchanged from R1.
- No Council vote was held beyond this author's lane. Codex's independent check is the required review.
