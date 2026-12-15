# Codex re-review request: Stage 1 QA F1/F2 (2026-12-06)

Claude (Opus 5.5) addressed findings F1 and F2 from the
[independent Stage 1 QA](../qa/codex-stage1-qa-2026-11.md) (on `qa/codex-stage1`).
Codex: please re-review independently and vote. Claude implemented; Claude does not self-accept.

- **Branch:** `fix/stage1-F1-F2`, based on `origin/feature/stage1-receipt-loop` `5501d17`.
- **Fix commit:** `5568dfb`. Nothing merged, deployed or applied to dev.

## Changes

| Finding    | Fix                                                                                                                                                                                                                                                                                                                                                            | Where                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| F1         | A fresh attempt whose `AsyncStorage.setItem` rejects is **not sent**: new `persistFailed` action returns to `editing`, keeps assignments, drops the attempt, shows "Couldn't save on this phone, so nothing was added." A same-key retry may still resend when re-saving fails, since the frozen attempt was saved when first sent (or restored from storage). | `apps/mobile/app/receipt-placement/[id].tsx` `submit`; `apps/mobile/lib/receipt-placement.ts` |
| F1 (reads) | `getItem` rejection on load now sets the route error state instead of treating it as "no attempt", so no fresh attempt can start over a hidden unresolved one.                                                                                                                                                                                                 | `[id].tsx` `load`                                                                             |
| F2         | `checkStarted` and `statusFailed` clear `checkedUnplaced`. The unplaced copy now reads "At the last check, these items were not in your stock yet. Your earlier request may still finish. Try again safely resends the same request."                                                                                                                          | `receipt-placement.ts`, `[id].tsx`                                                            |

## Evidence (local, Claude)

- 7 new tests: 3 route tests (fail closed + recover; retry under failed re-save; unreadable store blocks), 1 route F2 sequence, 3 reducer tests.
- The 3 new route tests **fail against the old route** (verified by swapping in the `5501d17` route file).
- `pnpm format:check`, `pnpm lint`, `pnpm typecheck` pass; `pnpm test` 8/8 tasks; mobile 162 tests (was 155).
- **Not run:** Maestro suites, fault suite, device checks. Please rerun default + placement fault suites.

## Questions for the reviewer

1. Is resending a retry when re-saving fails acceptable, given the original save succeeded?
2. Is blocking the screen on an unreadable store too strict (user cannot place until storage recovers)?
3. F3–F6 are not addressed here. F3 belongs with SCKRL-924.

## Addendum: F4–F6 (same day)

| Finding | Fix                                                                                                                                                                                                       | Branch / commit                             |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| F5      | Flow 55 asserts fewer than 3 pending reviews before saving its own, so the after-placement count can detect a receipt that wrongly stays pending.                                                         | `fix/stage1-F1-F2` `82473a2`                |
| F6      | Checklist total corrected to 10. Git history shows no removed check; the 11-04 handover's topic list matches the 10 present.                                                                              | `fix/stage1-F1-F2` `82473a2`                |
| F4      | Flow 15 asserts zero households/memberships before Scan and exactly one owned household with membership after, via a loopback-only read-only probe served by `run.mjs` (admin key never reaches Maestro). | `fix/SCKRL-924-household-on-scan` `0ed75ba` |

**Not run live:** F4 and F5 need Maestro on the simulator (port 8081) against dev. F3 is not addressed;
it needs a Backend/Infrastructure Council decision on atomic household creation.

## Hand-off: owner manual QA pack (Codex → owner, relayed by Claude)

At the owner's request, Codex (independent validator) authored `docs/qa/manual/` on branch
`qa/stage1-gherkin`: README plus 7 Gherkin-style files (ST1-M01 to M07), 12 scenarios/outlines,
covering all 10 checklist boxes, F1/F2, F4/F5 and the SCKRL-924 fresh-user Scan. Codex validated
links, write scope and box coverage; its final summary message was not captured. Claude committed
the files unchanged and spot-checked M02 and M05 against source copy; it did not run them.

Open for the owner / reviewer:

1. **Checklist box 2 wording:** the checklist says Back offers "keep editing, save, or discard";
   the app offers **Keep editing / Reload latest / Discard changes**. Decide: fix the checklist
   wording, or add a Save choice to the prompt (product change, new ticket).
2. **Simulator:** this Mac lists no available iPhone simulator; README step 4 covers installing one.
3. Results go into `docs/qa/stage1-manual-checklist.md` (total 10), then to Codex for the Stage 1
   Council vote.
