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
