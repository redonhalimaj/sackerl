# SCKRL-932 — Flows 15 and 55 on Expo 58 (R2)

- **Date:** 2026-12-16 (Europe/Vienna) · **Runner:** Claude (Opus 5.5, `claude-opus-5-5`), QA lane
- **Checkout:** branch `qa/SCKRL-932-expo58-flows`, created from `dev` at `bc4be7eb5d8397551ea8b8145103592dd4c0960e`. The uncommitted tree holds the 931 report, administrative records and the separate relay edits. R1 changed no app or flow source. R2 changes test files only (see R2 below). No app source changed.
- **Runtime:** Expo SDK `~58.1.3` (`apps/mobile/package.json`). Expo Go 58.0.9 on the `Sackerl iPhone 17` simulator (iOS 26.5). Maestro 2.12.1, Node 24.24.0. Metro was started by the runner from this checkout on `127.0.0.1:8081`.
- **Target:** hosted **dev** project (`raqq…`), approved by the owner on 2026-12-16 for throwaway fixture users. Prod was not used.
- **Command:** `E2E_DEVICE=<sim UDID> pnpm --filter @sackerl/mobile e2e` (the default suite in configured order).

## Result

| Criterion | Expected | Actual | Verdict |
| --- | --- | --- | --- |
| **F5 · Flow 55** | Pending count < 3 before, the same count after placement | `55-receipt-placement-tap` **passed** (163.6 s). Both assertions passed: precondition `pendingBefore < 3` and `pending == pendingBefore` after toast/Home. No "Still confirming" | **Proven on Expo 58** |
| **F4 · Flow 15** | 0 homes before Scan, then 1 home, 1 membership, 1 owner link | R1 default order: **failed at the precondition** (1.8 s), `households == 0 && memberships == 0` false, so Scan never ran. R2 fresh-user mode: **both assertions held** (run `20261216163327-sfge`) | **Proven on Expo 58 (R2)** |
| Cleanup | Fixture user and its households gone | Both runs: runner `cleanup ok`, `fixture.json` state `cleaned` | Pass |

R1 run `20261216155409-1fn4`: 10/11 flows passed. Every other flow passed (10, 20, 30, 35, 40, 50, 51, 70, 90).

## Why Flow 15 cannot pass in the configured order (finding)

- Flow 10 signs in, then taps `storage-zones.continue` when it is visible after sign-in (`10-auth-onboarding.yaml`).
- `apps/mobile/app/storage-zones.tsx:269` calls `profileClient.ensureHousehold(context, { name: 'My household' })` on that continue.
- So the fixture user owns a household before Flow 15 starts, and the F4 precondition (added in `0ed75ba`) correctly rejects the run. The flow is designed to fail loudly rather than test a non-fresh user, and it did.
- **Severity:** medium (test design). This is not a product defect. Owner scenario 07 (SDK 57, `0ed75ba`) is the only fresh-user Scan evidence, and it is still not on Expo 58.
- **Not done:** I did not edit the flow, the runner or the app to work around this. The options need a decision, outside this card:
  1. Give Flow 15 its own fixture user that signs in without passing storage-zones Continue. This is a runner/flow change.
  2. Run Flow 15 in its own config, like `--placement-fault` does, with a fresh user. This is a runner change.
  3. Accept a manual Expo 58 rerun of owner scenario 07 as F4 evidence.

## R2 — fresh-user mode (owner decision 2026-12-16)

After Codex's R1 replay (`20261216160707-ds7t`) confirmed the Flow 15 blocker, the owner chose a **separate fresh-user run**. The changes are test-only, with no app code:

| File | Change |
| --- | --- |
| `apps/mobile/e2e/maestro/12-sign-in-existing.yaml` (new, tag `fresh-user`) | Signs out any stale session, then signs in via `onboarding.have-account`. `AuthRouteGate` then returns to `/` with no `returnTo`, so no storage-zones Continue and no `ensureHousehold`. Asserts Home and no `storage-zones.continue` |
| `apps/mobile/e2e/fresh-user.config.yaml` (new) | Runs 12 then 15 only, `continueOnFailure: false` |
| `apps/mobile/e2e/run.mjs` | `--fresh-user` selects that config. A fresh fixture user and cleanup work as before |
| `apps/mobile/e2e/maestro/15-fresh-user-scan.yaml` | Adds tag `fresh-user` and a header note. Assertions unchanged |
| `apps/mobile/e2e/maestro/config.yaml` | Excludes tag `fresh-user` and drops 15 from `flowsOrder` |
| `docs/qa/e2e-mobile.md` | Run command plus flow rows for 12 and 15 |

| Run | Command | Result |
| --- | --- | --- |
| `20261216163327-sfge` | `node apps/mobile/e2e/run.mjs --fresh-user` | **2/2 passed** (42 s). **F4 proven:** Flow 15 precondition `households == 0 && memberships == 0` held, and the postcondition `households == 1 && memberships == 1 && ownedWithMembership == 1` held after Scan → Load sample. Fixture `cleaned` |
| `20261216163425-s7rh` | `pnpm --filter @sackerl/mobile e2e` (default suite, 15 excluded) | **10/10 passed** (9 m 5 s), including 55 again. Fixture `cleaned` |

**Out of scope (new finding):** `placement-fault.config.yaml` still runs 10 → 15 → 56 with `continueOnFailure: false`. It will now stop at Flow 15's precondition, for the same reason, before reaching 56. I did not run or change it. It needs its own follow-up, for example using 12 instead of 10 there, which has to be checked against 56's zone needs.

## Failed attempt (recorded, not counted)

Run `20261216154136-620q`: 0/11, cleanup ok. Flow 10 saw `tabs.settings` at launch, most likely a stale Expo Go session from the `sackerl-dev_design` Metro that had been on 8081 (process 75700, stopped with owner approval before the run). It then could not find `settings.sign-out`, because the app had already fallen back to onboarding, so the user never signed in. A rerun from the signed-out state cleared it. If Codex sees the flash from a clean start, treat it as a startup race and report it.

## Evidence

Ignored local artifacts (mode 0700, password redacted by the runner): R2 `.env.e2e-mobile/20261216163327-sfge/` (Flow 15 `commands.json` and screenshot) and `.env.e2e-mobile/20261216163425-s7rh/`; R1 `.env.e2e-mobile/20261216155409-1fn4/` (`report.json`, `junit.xml`, `shots/` including `55-placement-home-toast` and `55-home-pending-after`, plus Flow 15 `commands.json`) and `.env.e2e-mobile/20261216154136-620q/`. Raw counts are not logged by the probe script; the assertions themselves are the evidence.
