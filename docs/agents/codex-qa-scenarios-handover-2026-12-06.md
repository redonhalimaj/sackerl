# Codex handover: Stage 1 validation scenarios in `qa/scenarios/` (2026-12-06)

**From:** Claude (Opus 5.5), relaying the owner's request. **To:** Codex, independent validator.
**Owner request (2026-12-06):** Codex, as the main validator, writes the Gherkin-style QA scenarios
it **requires** to validate Stage 1, under `qa/scenarios/`, with everything the owner must do or
prepare. The owner runs them and then has Codex check the results.

## State at handover

| Item | Ref |
| ---- | --- |
| Branch to write on | `qa/stage1-gherkin` (pushed; Claude released write ownership) |
| Stage 1 source under test | `fix/stage1-F1-F2` (F1/F2 code, F5/F6 tests/docs); Codex vote: Support F1/F2 source |
| SCKRL-924 source under test | `fix/SCKRL-924-household-on-scan` `0ed75ba` (F4 flow assertions) |
| Open findings | F3 (household membership race) needs Council; native Maestro never ran: no simulator available on this Mac |
| Earlier draft | `docs/qa/manual/` (Codex-authored, 7 files). Reuse, move or replace freely. One location only at the end: `qa/scenarios/` |
| Owner checklist | `docs/qa/stage1-manual-checklist.md` (10 boxes) |
| Prior QA | `docs/qa/codex-stage1-qa-2026-11.md` (on `qa/codex-stage1`), `docs/agents/codex-qa-handover-2026-12-06.md` |

## Scope (Codex decides the exact set)

Write what **you** need as evidence before an AGREE on Stage 1 and SCKRL-924. At minimum consider:
the 10 checklist boxes, F1/F2 recovery, F4/F5 where an observed run adds evidence, SCKRL-924
fresh-user Scan, and the core loop (sign in → Scan sample → review/correct → place tap-only →
Home toast → stock exactly once).

**Layout:** `qa/scenarios/README.md` plus one file per feature area, named
`qa/scenarios/<NN>-<area>.feature.md` in kebab case (for example `05-placement-offline-recovery.feature.md`).

**Each file:**

- Header: scenario IDs, ticket(s), priority, device (iPhone / simulator / either), minutes,
  existing automation coverage.
- `## Preconditions`: exactly what the owner sets up (build commit, `pnpm dev:mobile` on 8081,
  Expo Go, which dev account and how to get one, data state, network, VoiceOver). State what must not be used
  (production data, real receipts or cards, credentials in screenshots).
- `## Scenarios`: ```gherkin blocks (Feature / Background / Scenario / Scenario Outline + Examples),
  with exact visible copy taken from source.
- `## Pass criteria`, `## Evidence to capture`, `## If it fails`, and a result line to fill in.

**README:** one-time setup (including installing an iOS simulator), run order, a table of files with
priority, device and minutes, a map from each file to the checklist boxes, and how results come back to you.

## Owner decision to surface (do not decide)

Checklist box 2 says Back offers "keep editing, save, or discard"; the app offers **Keep editing /
Reload latest / Discard changes**. Write the scenario against actual behaviour and flag the gap in the README.

## Boundaries

Write only under `qa/scenarios/` (and remove `docs/qa/manual/` if you supersede it). No product code,
migrations, deploys or dev data writes. Commit on `qa/stage1-gherkin` if your profile allows it;
otherwise leave the changes uncommitted for the owner. Mark anything you could not confirm from source as **verify**.

## Resume prompt for Codex

> Read `docs/agents/codex-qa-scenarios-handover-2026-12-06.md` on branch `qa/stage1-gherkin`. As the
> independent Stage 1 validator, write the Gherkin scenarios you require for validation under
> `qa/scenarios/` exactly as the handover specifies. Then reply with the file list, total time, open
> **verify** items, and what evidence you will need back from the owner.
