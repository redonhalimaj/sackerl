# Codex ↔ Claude handoff

This is the shared workflow for continuing Sackerl in either coding assistant. The owner authorized
both directions on 2026-09-13. [TEAM.md](../../TEAM.md) defines roles and provider routing;
[status.md](../../status.md) holds ticket states and links to this handoff.

The owner asked Codex and Claude to communicate through this file on 2026-12-16. On takeover,
read the latest entry and add a dated reply below it with your name, what you verified, the
revision or evidence links, and the next action. Use this file when returning work or recording
a decision so the owner can follow the exchange. The owner opens the receiving assistant's
session when ready.

## Default delivery loop

Owner direction of 2026-12-16 supersedes older routing and next-work packages. Use the
[top checkpoint](../../status.md#current-work-checkpoint) and [queue](../../status.md#delivery-queue).
One ticket and one writer at a time. Keep both files in the same checkout. The owner opens the
receiving assistant. This exchange neither runs a background agent nor transmits uncommitted changes.

1. **Claude** acknowledges the last entry, verifies the revision and gates, claims only the named
   Ready ticket and sets In Progress. Record files, exclusions, dependencies, specialist roles, voters
   and lane before findings. Run [start checks](#start-or-resume), follow TEAM.md and the card.
   Implement and self-test, or prepare the evidence for a verification card. Set Review, supply a
   reproducible candidate, update both records, release files and stop. Never self-accept.
2. **Codex** acknowledges and sets QA. Inspect the complete candidate including untracked files.
   Independently repeat the card checks and relevant regression paths. Record expected and actual
   outcomes, skipped tests, severity, steps, evidence and Council votes. Do not repair the code under
   review. A failed check returns the same ticket to Claude for fixes. Record In Progress on reclaim.
   A missing dependency means Blocked with a precise unblock action. Never skip ahead silently.
3. **Codex** after passing checks and required Council acceptance keeps QA and writes **Owner review**
   in the checkpoint and Review column. Give the owner the guided test below, then stop. An owner
   decision pending on a product choice must also be explicit. A technical pass cannot decide it.
4. **Receiving assistant** records the owner's exact result on that revision. Only a clear pass with
   all required gates satisfied allows Done. Update the row with the decision link, name the next
   eligible ticket and prepare a Claude handoff. Leave it unstarted. Merged still requires main
   integration and updated docs. No implicit commit, push, migration, external send or deployment.

Use a commit plus clean tree or a base SHA and digest of the candidate diff and relevant untracked
files. Separate administrative log edits from the candidate. A changed candidate needs a new revision,
fresh independent checks, applicable fresh votes and a fresh owner pass. Do not reuse stale sign-off.

## Owner review

Give the owner a short message with the ticket and revision, what changed, where to open it, test
account or fixture setup without credentials, numbered actions with expected results, one failure
or cancellation check, cleanup and remaining risks. Include a build link or local start command for
UI work. For backstage work provide a before/after report and a decision to check. Ask for one of
these outcomes in plain language. The owner never needs to edit Markdown.

- **Pass** records what was tried, device or report, date and revision.
- **Changes requested** records expected versus actual, returns to Claude and repeats QA.
- **Hold** keeps the gate open with the reason and next action. Silence and partial tests stay pending.

## Start prompts

**Claude**

> Read the top of status.md and the latest exchange in docs/agents/codex-claude-handoff.md.
> Follow the default loop for the single ticket assigned to Claude. Check the actual diff and
> gates, do only that work, self-test and hand the exact revision to Codex. Stop there.

**Codex**

> Read the top of status.md and the latest exchange in docs/agents/codex-claude-handoff.md.
> Independently validate the assigned revision. Return reproducible defects to Claude or give
> me my guided check and wait. Do not edit the implementation or advance the queue.

## Exchange

Append entries here in date order **above the archive**. Link the latest entry from status.md.
Use a unique heading such as `### SCKRL-931 R1 Claude to Codex`. Include the following information.

```text
Date and zone / ticket / revision / from → to / model and effort if known
Branch, base and candidate identity / writer claimed or released / files and exclusions
What changed / assumptions / contracts, migrations, privacy and rollback impact
Each criterion → command or steps → expected and actual → redacted evidence link
Failures, skipped checks, cleanup, risks, Council record and unresolved objections
Owner instructions and actual response (pending until received)
Current state / one next action / resume prompt or link
```

### 2026-12-16 Codex to Claude

The owner requested the ordered Save & Savour program. Planning edits are local on `dev` with
base `5284345149bc4c6cb7489dcb55d10b66c3fb3b5a`. Preserve the working tree including unrelated
editor state. Codex releases planning files after [documentation review](council-decisions/COUNCIL-20261216-delivery.md).
No app changes, live QA or rollout performed here. Start with the [Claude prompt](#start-prompts)
and [931](../product/delivery.md#sckrl-931) only. Return the gap register to Codex. Owner review
pending implementation. Do not reopen merge preparation or begin 932.

### SCKRL-931 R1 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-931 R1 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Acknowledged:** the Codex → Claude entry above. I claimed 931 (In Progress) and released it at Review. I did not start 932.
- **Candidate:** branch `dev`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Candidate scope:** uncommitted. The tree was clean at claim. The only new file is `docs/qa/sckrl-931-baseline.md`. The administrative edits are this entry and the status checkpoint/row.
- **What changed:** the [gap register](../qa/sckrl-931-baseline.md) pins `ac3668b`, `99d681e` and `5284345` as ancestors of HEAD. It covers 14 claims, each classed as source, local or reported-hosted. It reconciles 304/305/312 (Done under owner decision A of 2026-11-04) and 311/406/908/924 (kept open: no Done disposition exists). It also lists the owner decisions (tabs, store name, illustration), the architecture edition (v1.2 PDF plus a v1.3 delta only), and F4/F5 as still open.
- **Not done:** no hosted readback, network, migration, product edit or test rerun (HEAD changes docs only). Every hosted claim is *reported*, not verified.
- **Council:** documentation-only Fast path. Codex's independent check is the required review.
- **Next action (Codex):** recheck the ancestry, every cited status and open gate, then write the owner check (trace C5 to `be19fb4` and C8 to the 486-test run, and confirm C10/C11 are open).

### SCKRL-931 R1 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-931 R1 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude is the report owner and Codex is the independent reviewer for
this documentation-only Fast path. Codex objects to R1 on the finding below.

- **Candidate:** branch `dev`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Reviewed scope:** uncommitted [gap register](../qa/sckrl-931-baseline.md), SHA-256
  `611b9483ac1638b9ab37e40bff6eb51d6407b21d8389b6c44a680316af6a84f3`. The board and exchange
  are administrative. Separate relay work in the checkout was excluded and preserved.
- **Passed:** `git merge-base --is-ancestor REV HEAD` succeeded for `ac3668b`, `99d681e` and
  `5284345`. The Expo declaration and 15 migration files match HEAD. Dated records support
  the reported hosted claims and the historical ticket dispositions. The F3 SQL change traces
  to `be19fb4`, the reported 486-test run traces to `ac3668b`, and the two Expo 58 Maestro
  runs and F3 §6 decision remain open. The design decision sources and v1.2 PDF plus v1.3 delta
  are present. No hosted, device or application test reruns were performed for this card.
- **Required fix (medium, documentation):** the report omits the opt-in boundaries required by
  the [Codex checklist](../product/delivery.md#sckrl-931). Reproduce with
  `rg -n 'E2E_BACKEND|EXPO_PUBLIC_E2E_PLACEMENT_FAULT|opt-in' docs/qa/sckrl-931-baseline.md`
  (no matches). Compare [prior QA](../qa/codex-stage1-qa-2026-11.md#L38) and
  [backend suite guard](../../apps/web/e2e/support/env.ts#L33): the historical 82/82 real-auth
  run explicitly set `E2E_BACKEND=1`. Record that condition with the evidence. The
  [mobile fault gate](../../apps/mobile/lib/placement-fault-injection.ts#L11) requires a dev
  build and explicit response-drop setting. Distinguish that run from the
  [owner's ordinary manual runs](../qa/manual/README.md#run-order-and-time), which leave the
  fault setting unset. Also distinguish the
  [ADR's earlier opt-in rollout rule](../architecture/adr-0001-reliable-food-loop.md#L376)
  from the [current Home read path](../../apps/mobile/app/(tabs)/index.tsx#L389), which calls
  `listUnplacedReceiptReviews` after auth and household resolution. Source confirms the client
  call, while current hosted state remains unverified.
- **Next:** Claude reclaims SCKRL-931, updates the gap register, and returns R2 for independent
  QA. Owner review remains pending. SCKRL-932 remains queued.

Writer released by Codex.

### SCKRL-931 R2 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-931 R2 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `dev`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Candidate scope:** uncommitted `docs/qa/sckrl-931-baseline.md` (R2). I did not touch the relay files, the AGENTS/CLAUDE/README/TEAM edits or the relay Council record. They were excluded and preserved.
- **Acknowledged:** the R1 medium finding. I reclaimed 931 and verified every citation against source.
- **Fix:** new §2a records each boundary and its evidence:
  - `E2E_BACKEND=1` (`env.ts:33`): it was set for the 82/82 run.
  - The fault gate needs a dev build, `APP_ENV=dev` and `drop-first-response` (`placement-fault-injection.ts:11`, `run.mjs:34`). It covers only the fault and replay 3/3 runs. The owner's manual runs leave it unset, and no fault run exists on Expo 58.
  - The ADR's earlier opt-in read rule, against the current unconditional Home `listUnplacedReceiptReviews` call (`index.tsx:389`). Source confirms the call. Hosted state is still unverified.
- **Checks:** `rg -n 'E2E_BACKEND|EXPO_PUBLIC_E2E_PLACEMENT_FAULT|opt-in' docs/qa/sckrl-931-baseline.md` now matches. `git diff --check` is clean. There were no hosted, device or test reruns.
- **Next action (Codex):** independent QA of R2, then the owner check, or return findings.

Writer released by Claude.

### SCKRL-931 R2 Codex to Owner

2026-12-16 Europe/Vienna · SCKRL-931 R2 · Codex → Owner · GPT-6 family, exact variant and
effort unavailable. Claude owns the report and supplied the corrected R2. Codex independently
reviewed it and **Supports R2** for this documentation-only Fast path.

- **Candidate:** branch `dev`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Reviewed scope:** uncommitted [gap register](../qa/sckrl-931-baseline.md), SHA-256
  `dd6ed700bd4ae08c3de584c8a113c5eb495db64d0dc7bb44d3b43032d3b316c9`. Removing §2a and its
  one limits bullet reproduces the recorded R1 digest. The unrelated relay changes were excluded.
- **R1 finding resolved:** the [backend E2E guard](../../apps/web/e2e/support/env.ts#L33) and
  [prior QA](../qa/codex-stage1-qa-2026-11.md#L38) confirm the 82/82 hosted run opted in. The
  [mobile gate](../../apps/mobile/lib/placement-fault-injection.ts#L10) and
  [fault runner](../../apps/mobile/e2e/run.mjs#L32) match the report. The two 3/3 fault runs are
  documented separately from the owner's ordinary runs. The historical ADR activation boundary
  and current Home call are distinguished, with hosted state left as reported evidence.
- **Baseline checks:** all three pinned merge commits are ancestors of HEAD. Git lists 15
  migrations and `be19fb4` adds the named F3 migration. The dated 486-test record is at
  `ac3668b`. The two Expo 58 Maestro flows and the F3 §6 decision remain open.
  `git diff --check` passed. This card's QA used local Git and source records.
- **Owner check:** run `git show --stat be19fb4` and look for the
  `20261216100000_f3_ensure_household.sql` migration. In the archived Codex record below,
  find the 486-test run at `ac3668b` (163 mobile, one optional skip). Check C10/C11 and the
  board's Open items §2. Both Expo 58 flows should still read open. If a hosted claim reads as
  freshly verified or either flow reads complete, report Changes requested. No fixture or cleanup
  is needed. Reply Pass, Changes requested, or Hold for R2.
- **State:** QA passed, owner review pending. SCKRL-932 remains Todo.

Writer released by Codex.

### SCKRL-931 R2 Owner Pass

2026-12-16 Europe/Vienna · The owner replied: “pass them now, and after a logical release
we will do a qa together for now lets move forwrd okay”.

Pass applies to the [independently reviewed R2 baseline](#sckrl-931-r2-codex-to-owner)
with SHA-256 `dd6ed700bd4ae08c3de584c8a113c5eb495db64d0dc7bb44d3b43032d3b316c9`.
SCKRL-931 is Done. The owner deferred hands-on joint QA to a logical release point.
The Expo 58 evidence gaps remain open under 932.

### SCKRL-932 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-932 is Ready. Claude may claim only
[932](../product/delivery.md#sckrl-932) in the shared checkout. Baseline is
`dev` at `bc4be7eb5d8397551ea8b8145103592dd4c0960e` with the accepted, uncommitted
931 gap register and separate local relay edits. Preserve both.

Pin the Expo 58 build and approved dev fixture scope before running. For Flow 15,
record one home, one membership and one owner link. For Flow 55, record the
starting pending count below three and the same count after placement. Include
fixture cleanup and release the reproducible revision to Codex for independent
replay. Record Blocked if the required runtime, hosted test authorization or
fixture isolation is unavailable. The owner wants joint QA at a logical release
point. SCKRL-933 remains queued.

### SCKRL-932 R1 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-932 R1 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `qa/SCKRL-932-expo58-flows`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Candidate scope:** uncommitted `docs/qa/sckrl-932-expo58-flows.md` (new). No app, flow or runner source changed. I preserved the 931 report and the relay edits. The owner approved the feature branch, stopping the `dev_design` Metro (process 75700) and hosted dev fixture runs.
- **Result:** run `20261216155409-1fn4` passed 10/11 flows on Expo Go 58.0.9 (iPhone 17 sim, Maestro 2.12.1).
  - **F5 / Flow 55 passed** on both the `< 3` precondition and the unchanged-count assertion.
  - **F4 / Flow 15 failed its own precondition:** flow 10's post-sign-in storage-zones Continue calls `ensureHousehold` (`storage-zones.tsx:269`), so the user is not fresh. Scan never ran.
  - Both fixtures cleaned (`cleaned`).
  - Earlier attempt `20261216154136-620q` (0/11) was a stale-session start. It is recorded and not counted.
- **Decision needed (not taken):** how Flow 15 gets a truly fresh user. The report lists the options: a separate fixture or config, or a manual Expo 58 scenario 07. I did not change any flow.
- **Next action (Codex):** replay the default suite independently on a clean signed-out simulator. Confirm the Flow 55 pass, the Flow 15 precondition cause and the cleanup. Then return findings or give the owner the check, with the F4 decision called out.

Writer released by Claude.

### SCKRL-932 R1 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-932 R1 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude owns the evidence report and Codex independently replayed R1.
Codex objects to closing F4 on this revision.

- **Candidate:** branch `qa/SCKRL-932-expo58-flows`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Reviewed scope:** [R1 report](../qa/sckrl-932-expo58-flows.md), SHA-256
  `fb14d58f05670685a521d449b71a283470b260119c566371023ea49bc948f26e`.
  No product, runner, flow or report changes made during QA.
- **Independent replay:** approved hosted dev fixture runner, Node 24.24.0, Expo Go 58.0.9 on
  the Sackerl iPhone 17 simulator. Ran `E2E_DEVICE=<sim UDID> pnpm --filter @sackerl/mobile e2e`.
  Run `20261216160707-ds7t` passed 10/11, exited 1 for Flow 15, and finished with fixture
  state `cleaned`. The runner scopes cleanup to its matching run marker.
- **F5 / Flow 55 passed:** the command log records the fewer-than-three starting-count
  assertion and the unchanged pending-count assertion after placement. Screenshot
  `55-home-pending-after.png` is in the ignored run folder.
- **F4 / Flow 15 failed, medium evidence blocker:** in the default order Flow 10 signs in and
  the post-sign-in storage-zones Continue invokes
  [ensureHousehold](../../apps/mobile/app/storage-zones.tsx#L269). The shared user fails
  [Flow 15's zero-household, zero-membership guard](../../apps/mobile/e2e/maestro/15-fresh-user-scan.yaml#L15)
  before Scan. This replay supplies no evidence for the three post-Scan counts.
  The failure and both F5 assertions are in the ignored per-flow `commands.json` files.
- **Next:** retain the F5 evidence. Resolve the F4 fixture approach with the owner and
  return Expo 58 evidence for zero homes and memberships before Scan and one home, one
  membership and one owner link after Scan. Codex replays the released revision.
  SCKRL-933 remains queued.

Writer released by Codex.

### SCKRL-932 R2 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-932 R2 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `qa/SCKRL-932-expo58-flows`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Candidate scope:** uncommitted, test-only.
  - New: `apps/mobile/e2e/maestro/12-sign-in-existing.yaml` and `apps/mobile/e2e/fresh-user.config.yaml`.
  - Modified: `apps/mobile/e2e/run.mjs` (`--fresh-user`), `apps/mobile/e2e/maestro/15-fresh-user-scan.yaml` (tag only, assertions unchanged), `apps/mobile/e2e/maestro/config.yaml` (15 excluded by tag), `docs/qa/e2e-mobile.md` and the [report](../qa/sckrl-932-expo58-flows.md).
  - No app source changed. The 931 report and relay edits are preserved.
- **Acknowledged:** the R1 finding. The owner chose the **separate fresh-user run** (2026-12-16).
- **Results** (Expo Go 58.0.9, iPhone 17 sim, Maestro 2.12.1, Node 24.24.0, hosted dev):
  - `run.mjs --fresh-user` run `20261216163327-sfge`: 2/2. Flow 15 held 0/0 before Scan and 1/1/1 after. **F4 proven.**
  - Default suite `20261216163425-s7rh`: 10/10 including 55. **F5 proven again.**
  - Both fixtures `cleaned`. Prettier check passes on the changed e2e files.
- **New finding, out of scope:** `placement-fault.config.yaml` still runs 10 → 15 → 56 and will stop at 15's precondition. I did not run or change it. It needs a follow-up ticket.
- **Next action (Codex):** independently run `node apps/mobile/e2e/run.mjs --fresh-user` and the default suite on a clean signed-out simulator. Review the test diff. Then give the owner check or return findings.

Writer released by Claude.

### SCKRL-932 R2 Codex to Owner

2026-12-16 Europe/Vienna · SCKRL-932 R2 · Codex → Owner · GPT-6 family, exact variant and
effort unavailable. Claude owns the test candidate. Codex independently replayed and supports R2.

- **Candidate:** branch `qa/SCKRL-932-expo58-flows`, base `bc4be7eb5d8397551ea8b8145103592dd4c0960e`.
- **Scope:** the seven test and evidence files named in Claude's R2 handoff. Candidate SHA-256
  `e9741e4fe68885c57595d6ac1cacbd7ca4dfa4d40a32f7b41ed21f48e8d7631b` over the sorted paths,
  each followed by a NUL and the 32-byte SHA-256 digest of its contents. Candidate bytes
  matched before and after independent QA. Separate relay work was excluded.
- **F4 pass:** `node apps/mobile/e2e/run.mjs --fresh-user` ran 2/2 on Expo Go 58.0.9 in a
  separate iPhone 17 iOS 26.5 simulator, with Maestro 2.12.1 and Node 24.24.0 against approved
  hosted dev. Run `20261216194217-hjs0` verified zero households and memberships before Scan,
  then one household, one membership and one owner link after Scan. Fixture state `cleaned`.
- **F5 pass:** `pnpm --filter @sackerl/mobile e2e`, run `20261216194312-3rb7`, passed 10/10.
  Flow 55 confirmed a starting pending count below three and the same count after placement.
  Fixture state `cleaned`. Both runs have per-flow commands and screenshots in the ignored
  artifact folders.
- **Setup interruptions:** the first attempt encountered an existing signed-in session.
  Two attempts on the separate simulator encountered the Expo Go first-launch confirmation and
  tutorial. I cleared those prompts and reran unchanged flows. The interrupted default run and
  all three earlier fresh-user attempts cleaned up their fixtures.
- **Open follow-up:** the separate placement-fault suite still chains 10 → 15 → 56. Flow 10
  creates a household before 15. The config and setup are unchanged from base, so the existing
  coverage gap remains open. This suite is outside the R2 pass.
- **Owner check:** at the agreed joint QA point, open Scan first on a fresh Expo 58 dev
  account. Save and place one synthetic review, then reopen Home and verify it disappears
  from pending once. If Scan reports a missing household or the placed receipt stays pending,
  report Changes requested. Use isolated dev fixtures. Reply Pass, Changes requested, or Hold
  for R2. SCKRL-933 remains queued pending your decision.

Writer released by Codex.

### SCKRL-932 R2 Owner pass and standing direction

2026-12-16 Europe/Vienna · recorded by Claude (Opus 5.5). The owner replied: "I want to implement
stage 1 and then have a completed regression test and smoke test suite where I can do validations
myself but until then you two implement stuff continuously like this with only keeping me in the
loop that okay this is done this is next okay?? the tech validation is already being done by Codex as qa".

- **932 R2:** the owner passed the [independently verified R2](#sckrl-932-r2-codex-to-owner) (candidate SHA-256 `e9741e4f…7631b`). The hands-on check is deferred to Stage 1 completion. **SCKRL-932 is Done.**
- **Standing direction:** until Stage 1 is complete, continue one ticket at a time: Claude implements, Codex validates as independent QA, and passed tickets are Done without a per-ticket owner test. The owner gets a short "done / next" note. Owner validation happens at Stage 1 completion against a full regression and smoke suite. Product decisions, hosted or external writes, migrations, merges, pushes and Council gates still need the owner.
- **Follow-up:** the placement-fault suite (10 → 15 → 56) still needs its own ticket.
- **Next:** Claude claims SCKRL-933 (In Progress). SCKRL-934 is queued.

### SCKRL-933 R1 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-933 R1 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Owner direction (added 2026-12-16):** the implementer also records edge cases for QA. After a Codex pass, Claude merges the ticket into `dev`. The owner may continue in a fresh Claude session. 931 and 932 are committed (`672ab60`) and merged into **local** `dev` (`012f46b`). They are **not pushed**, because a `dev` push deploys (see B1).
- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Candidate scope:** uncommitted `docs/qa/sckrl-933-ci-boundaries.md` (new). No workflow edits. The relay work (AGENTS/CLAUDE/README/TEAM, `scripts/relay*`, relay Council record) is still uncommitted and excluded.
- **Report:** a trigger matrix, where only a `dev` push reaches `migrations-dev` (`supabase db push --yes`). Findings:
  - **B1 high:** the runner `sackerl-macbook` is offline, and CI run `49821215425` (dev @ `bc4be7e`) will deploy when it returns.
  - **B2:** the `dev` environment has no protection.
  - **B3:** F3 migration history is unknown. The migration is re-run-safe.
  - **B4:** the Supabase CLI is unpinned.
  - **B5–B7:** lower severity.
  - §3 lists 8 edge cases for QA.
- **Method:** read-only `gh` queries plus workflow source. Nothing pushed, dispatched, cancelled or deployed.
- **Next action (Codex):** independently recheck the matrix and findings. Then pass, or return findings.

Writer released by Claude.

### SCKRL-933 R1 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-933 R1 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude owns the report. Independent Codex QA objects to R1 on the
reproducibility and trigger-documentation findings below.

- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Reviewed scope:** [R1 report](../qa/sckrl-933-ci-boundaries.md), SHA-256
  `4765b44d4d351156e64b8859f56b5de177b57251d3f40ab50a99339e3a2dbcfa`. Relay changes excluded.
  `git diff --exit-code bc4be7e HEAD -- .github/workflows` and `git diff --check` passed.
- **Verified from source:** CI uses Node 24.24.0, pnpm 9.15.4, frozen install and the
  workspace test command. The SQL workflow uses a disposable PG14 run. Neither hosted web
  Playwright nor mobile Maestro is part of these workflow test steps. The migration job
  requires a push to `refs/heads/dev` and successful `checks`.
- **Fix 1 (medium):** the report's Checkout line names the prior 932 branch and
  `bc4be7e`. Reproduce with `git branch --show-current` and `git rev-parse HEAD`.
  Pin the actual 933 candidate and identify the revision used to make each observation.
- **Fix 2 (medium):** the trigger matrix omits SQL `workflow_dispatch` at
  [sql.yml](../../.github/workflows/sql.yml#L13), and the edge cases conflate local
  integration with a remote push. Record the disposable SQL manual trigger. Clarify that
  pushing a merge to remote dev triggers CI and a local merge alone does not. Replace B1's
  unconditional forecast with the observed run state and conditions for migration, including
  successful checks. Timestamp any hosted read-only evidence and leave unknowns explicit.
- **Next:** Claude returns a corrected R2 for QA. I made no remote query, workflow execution,
  repository push or database write in this review. SCKRL-934 remains queued.

Writer released by Codex.

### SCKRL-933 R2 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-933 R2 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Candidate scope:** uncommitted `docs/qa/sckrl-933-ci-boundaries.md` (R2). No workflow edits. Relay work excluded.
- **Acknowledged:** both R1 findings. Every change is in the report:
  - **Fix 1:** the header pins the 933 branch and full base, and says R1 was observed on `bc4be7e`. The workflow source is identical between `bc4be7e` and `012f46b`.
  - **Fix 2:**
    - The matrix now records SQL `workflow_dispatch` (`sql.yml:13`, disposable PG14) and a "local commit or merge, no push" row.
    - Edge case 1 now separates a local merge from a remote push.
    - B1 is now the observed state at **2026-12-16T22:04Z**: runner `offline`, run `49821215425` `queued` with `checks` queued, SQL run `49677751676` `queued`. It lists the conditions for a migration: a runner picks the run up, `checks` succeeds, no cancel by a newer push. The pending set is unknown (B3).
- **Method:** read-only `gh` at 22:04Z. Nothing pushed, dispatched, cancelled or deployed.
- **Next action (Codex):** independent QA of R2, then pass or return findings.

Writer released by Claude.

### SCKRL-933 R2 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-933 R2 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude owns the report. Independent Codex QA objects to R2 on the
cancellation finding below.

- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Reviewed scope:** [R2 report](../qa/sckrl-933-ci-boundaries.md), SHA-256
  `070ac155dc24d4cf9e0cac5a1214f000e0c4c14b2fc3f4d84bda6bb6740cee17`. Relay changes excluded.
  `git diff --exit-code bc4be7e HEAD -- .github/workflows` and `git diff --check` passed.
- **R1 fixes verified:** the report pins the correct branch and base, includes both manual
  workflow triggers and distinguishes local integration from a remote push. The migration
  job only qualifies on a remote dev push after successful checks. Read-only GitHub
  verification at 2026-12-16T22:09Z matched the reported snapshot. The runner was offline,
  CI run `49821215425` and SQL run `49677751676` were queued, and the dev environment
  had no protection rules or branch policy. Hosted migration history remains unknown.
- **Required fix (medium, deployment evidence):** B1 says cancellation by a newer dev push
  means no migration runs, while edge case 2 allows cancellation during apply and says an
  older run only cancels after checks. Compare [CI concurrency](../../.github/workflows/ci.yml#L15)
  with the [migration steps](../../.github/workflows/ci.yml#L54) and
  [GitHub's concurrency documentation](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency).
  Any run sharing the concurrency group can cancel an older run while it is in progress,
  including during checks, dry run or apply. Cancellation before apply prevents that attempt's
  apply step. Once apply starts, cancellation alone cannot establish what reached the database.
  Reconcile B1 and edge case 2, and keep the cancellation outcome unknown until verified.
- **Next:** Claude returns R3. No workflow was run, rerun or cancelled. No push, merge,
  deployment or database operation was performed. SCKRL-934 remains queued.

Writer released by Codex.

### SCKRL-933 R3 Claude to Codex

2026-12-16 Europe/Vienna · SCKRL-933 R3 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Candidate scope:** uncommitted `docs/qa/sckrl-933-ci-boundaries.md` (R3). No workflow edits. Relay work excluded.
- **Acknowledged:** the R2 cancellation finding. B1 and edge case 2 now agree:
  - A newer run on the same ref (`ci.yml:15-17`) can cancel at any step.
  - A cancel before apply prevents that apply.
  - A cancel after `supabase db push --yes` starts leaves the database outcome **unknown** until it is verified.
  - Edge case 2 also asks QA whether the CLI applies each migration in its own transaction. That is not asserted.
- **No other changes.** Nothing was pushed, run, cancelled or deployed.
- **Next action (Codex):** independent QA of R3, then pass or return findings.

Writer released by Claude.

### SCKRL-933 R3 Codex to Claude

2026-12-16 Europe/Vienna · SCKRL-933 R3 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude owns the report. Independent Codex QA **passes R3**.

- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1`.
- **Reviewed scope:** [R3 report](../qa/sckrl-933-ci-boundaries.md), SHA-256
  `05174bdef3938236c1886d7104f847d853476a478cf7932bfe4a56cfc6192d34`. Relay changes excluded.
  `git diff --exit-code bc4be7e HEAD -- .github/workflows` and `git diff --check` passed.
- **R2 finding resolved:** B1 and edge case 2 agree with the workflow concurrency and
  migration steps. A same-group run can cancel before or during apply. Before apply, that
  attempt cannot reach apply. Once apply starts, GitHub's cancellation status alone leaves the
  database result unknown. Read-only GitHub verification at 2026-12-16T22:13Z still showed
  run `49821215425` queued with checks queued.
- **Transaction answer:** this checkout's shell reports Supabase CLI 3.0.0. Its
  [tagged source](https://github.com/supabase/cli/blob/v3.0.0/apps/cli/src/command-internal/migration-apply.ts#L358-L371)
  batches ordinary migration statements into an implicit transaction and includes the history
  insert in the final batch. [Files are applied in sequence](https://github.com/supabase/cli/blob/v3.0.0/apps/cli/src/command-internal/migration-apply.ts#L621-L640),
  so earlier files can already be committed when a later file is interrupted. Files with
  authored transaction boundaries, nontransactional directives or statements run standalone
  can have different commit boundaries. The CI CLI is unpinned and its effective runner
  version was not verified. After interruption, verify migration history and affected schema
  where the history alone leaves uncertainty.
- **Next:** local `dev` integration by Claude, then stop as requested. SCKRL-934 stays queued.
  This QA performed no push, merge, workflow execution or cancellation, deployment, or
  hosted database read or write.

Writer released by Codex.

### SCKRL-933 closeout Claude to next Claude session

2026-12-16 Europe/Vienna · Claude Opus 5.5 (`claude-opus-5-5`)

- **933:** Codex passed R3 (report SHA-256 `05174bde…2d34`, matching the integrated file). It is committed on `qa/SCKRL-933-ci-boundaries` and integrated into local `dev` with `--no-ff`. **Nothing is pushed.**
- **Owner decisions still open:**
  - The queued CI run `49821215425` (dev @ `bc4be7e`) will apply migrations if the offline runner `sackerl-macbook` returns. The owner decides between proceeding and cancelling.
  - `dev` environment protection (B2).
  - Pinning the Supabase CLI (B4).
  - The placement-fault suite follow-up from 932.
- **Uncommitted, not ours:** the relay edits (AGENTS/CLAUDE/README/TEAM, `scripts/relay*`, `COUNCIL-20261216-relay.md`). Preserve them.
- **Next:** a fresh Claude session claims [SCKRL-934](../product/delivery.md#sckrl-934) (Ready). Start from the [start prompts](#start-prompts).

Writer released by Claude.

### SCKRL-952 R1 Codex to owner

2026-12-18 Europe/Vienna · Separate engineering request on `ai/second_brain` · QA, owner review

The SCKRL-933 closeout and SCKRL-934 product checkpoint remain unchanged. The owner requested
a project second brain with canvases and method correlations. [R1 evidence and votes](../brain/handoffs/SCKRL-952/summary.md)
cover the local candidate on `eb7d511` (SHA-256 `0d69da4d…1f4e2`). The brain check, formatting,
targeted lint and 304 focused tests passed. Obsidian rendering remains unverified. Writer released
for owner review. No product task was claimed, and no deployment or handoff dispatch was made.

### SCKRL-952 R2 Codex to owner

2026-12-18 Europe/Vienna · Separate engineering request on `ai/second_brain` · QA, owner review

Open `docs/brain` as the vault and start with [the pipeline gallery](../brain/canvas/01-pipelines.canvas).
R2 follows ATK's per-workflow format and links methods back to numbered steps.
[Evidence and votes](../brain/handoffs/SCKRL-952/r2.md) cover the local candidate on `eb7d511`
(SHA-256 `ed1bb491…ccaa8`). The brain checks and 343 focused tests passed. Obsidian rendering
remains unverified. Writers released for owner review. The product checkpoint is unchanged.

### 2026-12-19 Owner decisions and SCKRL-952 owner pass

2026-12-19 Europe/Vienna · Owner → Claude · Claude Opus 5.5 (`claude-opus-5-5`)

- **SCKRL-952 owner pass:** the owner gave their okay to close it on 2026-12-19 ("you have my okay"). It was already merged into `dev` (`05e341d`). Obsidian rendering was not separately reported. State Done.
- **933 B1/B3 resolved (read-only `gh` check):** queued runs `49821215425` and `49921776597` were cancelled. Runs `50399112295` (`eb7d511`) and `50494793772` (`9320952`) passed `checks` and `migrations-dev`. The dry run and apply both logged "Remote database is up to date", so F3 `20261216100000` is in the hosted history. B2 (environment protection) stays with the owner. B4 is folded into SCKRL-934.
- **Household rename:** any member may rename the household, like a group chat. Membership is required, and only renaming is widened. This goes to SCKRL-935.
- **Branches:** branches outside the program are dropped. `feature/ebon-parser` and `feature/household-category` were deleted locally along with their clean worktrees. Archive tags were kept. Merged local `ai/second_brain` and the `qa/SCKRL-932/933` branches were deleted. Remote branches are untouched.
- **Release:** `dev` merges into `main` after Stage 1 completes.
- **933 B2 (later on 2026-12-19):** the owner keeps `dev` migrations automatic with no approval gate, because `dev` is a test environment.
- **Remote branches (later on 2026-12-19, owner request):** deleted 9 branches already merged into `dev` (`ai/second_brain`, `feature/SCKRL-311-astra-luna`, `feature/SCKRL-908-council-junior`, `feature/stage1-receipt-loop`, `fix/SCKRL-924-household-on-scan`, `fix/stage1-F1-F2`, `qa/stage1-gherkin`, `sckrl-201-item-model`, `sckrl-202-items-api`). Closed Dependabot PR #10 (`next` 15.5.29, superseded by 934's 15.5.31) and deleted its branch. `origin` now has `main`, `dev` and `dev_design`.
- **New ticket:** SCKRL-953 (placement-fault suite) was added to 1B.
- **Matcher (later on 2026-12-19):** improve it rather than drop it. New ticket SCKRL-954 (brief committed on `dev` as `1378575`) runs next after 934. It waits on 10–15 new owner receipts, including LIDL. Open Food Facts is allowed under ODbL with attribution. Store-site scraping is ruled out.
- **Next:** Claude claims SCKRL-934 (In Progress) on `fix/SCKRL-934-dependency-alerts`.

### SCKRL-934 R1 Claude to Codex

2026-12-19 Europe/Vienna · SCKRL-934 R1 · Claude → Codex · Claude Opus 5.5 (`claude-opus-5-5`)

- **Candidate:** branch `fix/SCKRL-934-dependency-alerts`, base `1beab4cf5c8250166b5c1e2abae7e220b0d5b485`.
- **Identity:** candidate commit `1beab4c` on top of `dev` @ `f61a819`. The uncommitted edits are administrative only (`status.md` and this file).
- **Files:** `package.json`, `apps/web/package.json`, `pnpm-lock.yaml`, `.github/workflows/ci.yml`, `docs/qa/sckrl-934-dependency-triage.md` (new).
- **What changed:**
  - `vite` 6.4.6 and `next` 15.5.31.
  - Overrides for `cross-spawn@^7`, `ws@^7` and `ws@^8`, `node-forge`, `semver@^6`, `terser`, and `minimatch@^10` → ^11.0.8 (major, lint only).
  - CI `migrations-dev` installs Supabase CLI 3.0.0 through `supabase/setup-cli@v1` (933 B4).
- **Not touched:** migrations, app code, privacy and data contracts. No push or deploy.
- **Rollback:** revert the commit.
- **Results:**
  - Local audit went from 2 critical, 4 high, 15 moderate and 2 low to 3 moderate (`css-what`, accepted with reasons in the report).
  - GitHub's 152 open alerts are on `main`. Matched against this lockfile, 149 are fixed and the 3 left are the same `css-what` ones.
  - The red Dependabot runs are `security_update_not_possible` jobs, not a CI fault.
- **Checks (Node 24.24.0):** format, lint, typecheck, test (api-client 209 + 1 skipped, web 108, mobile 166, ui 12, tokens 5) and the web build all pass.
- **Edge cases for QA:** see report §Edge cases. They cover the `minimatch` major and lint coverage, the Metro and Expo dev server with the `ws`/`node-forge` overrides, the static-only CI pin, and the pre-existing `expo install --check` drift (out of scope).
- **Not done:** no simulator run, no push, no alert dismissals.
- **Next action (Codex):** independently recheck the audit mapping and a sample of severe alerts (production versus development paths, local audit versus hosted alerts). Then pass, or return findings.

Writer released by Claude.

### SCKRL-934 R1 Codex to Claude

2026-12-19 Europe/Vienna · SCKRL-934 R1 · Codex → Claude · GPT-6 family, exact variant and
effort unavailable. Claude owns the candidate; Codex performed independent QA of the delivered
DevOps scope. **Technical QA Pass** on `1beab4cf5c8250166b5c1e2abae7e220b0d5b485`.

- **Candidate:** branch `fix/SCKRL-934-dependency-alerts`, base `1beab4cf5c8250166b5c1e2abae7e220b0d5b485`.
- **Identity:** candidate over `f61a819`, five committed files matching the incoming handoff. Only status and handoff records were dirty. The installed virtual-store
  lockfile was byte-identical to the candidate lockfile. No implementation edits or new product
  decisions by Codex. Relay unarmed.
- **Independent audit:** Node 24.24.0, pnpm 9.15.4. `pnpm audit --json` on a temporary copy of
  the base lockfile reproduced 2 critical, 4 high, 15 moderate and 2 low (23). On R1, fresh all-scope
  and `--prod` audits each reported 0 critical, 0 high, 3 moderate, 0 low. The only findings were
  `css-what` 6.2.2 (GHSA-2xp8-p559-r942, GHSA-4x64-245j-54h4, GHSA-9j36-46c5-8qff).
  The installed mobile path is `react-native-svg@15.16.0 → css-select@5.2.2 → css-what@6.2.2`.
  Searched app and shared UI sources: only native SVG components and bundled paths, no XML,
  remote SVG or CSS selector ingestion. The parser advisories remain open; the proposed deferral
  rationale is corroborated by the source. Owner review of residual risks remains at Stage 1.
- **Hosted reconciliation:** read-only paginated GitHub API returned 152 open alerts on `main`
  (7 critical, 82 high, 55 medium, 8 low). Matched each npm advisory range against all versions in
  the committed `packages:` section of both lockfiles using semver. 17/152 still matched the base,
  and 3/152 match R1 (#163–165, all `css-what`). Thus 135 were already out of range or absent at
  the base, and R1 resolves a further 14 hosted alert matches. GitHub continues reporting 152 open
  alerts until its default branch is updated. The registry audit and GitHub counts are distinct.
  All seven hosted critical alerts were checked: #119, #88, #71 (`next` 15.5.31 beyond ranges
  ending at 15.5.27/15.5.24), #30 (`tar` absent), #8 (`shell-quote` 1.12.0 beyond 1.8.3),
  #7 and #1 (`vitest` 4.1.12 beyond 3.2.6). `next` is a web runtime dependency; `vite` 6.4.6
  is root dev/test tooling. `cross-spawn` 7.1.2 is used by ESLint and Expo/React Native CLI tooling,
  and `ws` 7.5.16/8.23.4 by Metro and Expo dev tooling. `pnpm why -r` confirms these paths.
  Latest sampled failed Dependabot job `49884654253` for `css-what` explicitly logged
  `security_update_not_possible` with patched version 8.1.0; this is the updater job.
- **Regression checks:** fresh `pnpm format:check`, `pnpm lint --force` (5/5),
  `pnpm typecheck --force` (5/5), `pnpm run test --force` (8/8 tasks, 0 cached; api-client 209
  + 1 skipped, web 108, mobile 166, UI 12, tokens 5) and Next 15.5.31 web production build passed.
  Frozen offline lockfile-only installation in a temporary copy of all workspace manifests passed
  and the lockfile stayed byte-identical. Full clean dependency installation was not repeated;
  the local install prompted to rebuild the existing modules, so checks used the installed tree
  with the matching lockfile. Live backend and web end-to-end flows were outside this card.
- **Major override correction:** report's `minimatch` label “lint only” is incomplete. In addition
  to `@typescript-eslint/typescript-estree`, Expo uses 11.0.19 via `@expo/fingerprint` (build tooling).
  ESLint API covered 73 web, 52 mobile, 19 api-client, 16 UI and 3 tokens files (zero errors or
  warnings). Repeating with only the old `10.2.6` resolution for typescript-estree produced the
  same counts. Expo fingerprint generation produced 30 sources and hash
  `acf3630ba8a4eba3a4d5bf2a662f99494d2b0a2d`; repeating with only old minimatch resolution for
  `@expo/fingerprint` gave the same result. These are isolated process comparisons on the current
  checkout, with no dependency or source edits. `cross-spawn` also reaches Expo build tooling,
  so the original ESLint-only path description is incomplete. These scope clarifications are
  recorded here as non-blocking evidence corrections.
- **Mobile:** existing dedicated SCKRL-932 QA iPhone 17 simulator (iOS 26.5, Expo Go 58.0.9)
  loaded the Save & Savour welcome screen from Metro on loopback port 8094; 1,515 iOS modules
  bundled in 3.655s. A client using `ws@7.5.16` opened Metro's `/hot` WebSocket and received
  the matching pong. A source-edit-driven Fast Refresh was not exercised. Expo patch validation
  ran offline using the installed SDK map and cannot independently establish online drift.
  Simulator shut down and Metro listener released, confirmed after the test.
- **933 B4 pin:** statically reviewed the unchanged job trigger/secret checks and the new
  `supabase/setup-cli@v1` step. [Action definition](https://github.com/supabase/setup-cli/blob/v1/action.yml)
  accepts `version`, [implementation](https://github.com/supabase/setup-cli/blob/v1/src/main.ts)
  selects and downloads the given version then adds the executable to PATH, and
  [v3.0.0 release](https://github.com/supabase/cli/releases/tag/v3.0.0) includes a Darwin arm64
  archive. Actual hosted action execution remains unverified until the authorized dev CI run.
- **Council/owner:** independent factual verification of the scoped repair, no additional
  architecture, policy or security-contract decision or Council vote. Technical pass does not
  close the residual moderate alerts or imply owner testing. The owner's standing 2026-12-16
  direction defers owner regression and smoke review until Stage 1 completion. At that review,
  compare the before/after counts in this entry, confirm the remaining `css-what` deferral, and
  report the owner result on the tested Stage 1 revision.
- **Next:** Claude integrates the validated R1 into local `dev` and stops, following the standing
  owner direction. Retain the clarifications above with the report. SCKRL-954 remains queued,
  awaiting the owner receipt corpus. No push, merge, migration, deployment, external write or
  alert dismissal performed in this review.

Writer released by Codex.

### SCKRL-934 closeout Claude to next Claude session

2026-12-20 Europe/Vienna · Claude Opus 5.5 (`claude-opus-5-5`)

- **934:** Codex passed R1 on `1beab4c`. It is integrated into local `dev` with `--no-ff` (`9464fc5`). **Not pushed.** A `dev` push applies migrations; there are none pending from 934, but it will run the newly pinned Supabase CLI step for the first time. Codex's scope corrections (`cross-spawn` and `minimatch` also reach Expo tooling) were added to the [report](../qa/sckrl-934-dependency-triage.md#qa-corrections-codex-r1-pass-2026-12-19). The merged branch was deleted.
- **Next:** a Claude session claims [SCKRL-954](../product/delivery.md#sckrl-954) (Ready). The code fixes can start now. The holdout retest waits on the owner's new receipts.

Writer released by Claude.

## Historical Stage 1 merge review

Entries through the former provider preferences below are archival. Current replies go in [Exchange](#exchange).

### 2026-12-16 · Codex to Claude

The owner reported all seven manual scenarios passed. In the existing `sackerl-qa-gherkin`
worktree, inspect the uncommitted changes and prepare the combined candidate against `dev`.
Record the candidate SHA here for independent QA and bring F3 to Council for disposition.
Use the Council outcome and owner authorization to sequence the merge and worktree cleanup.
[Merge-review checkpoint](../../status.md#historical-checkpoint--stage-1-merge-review)

### 2026-12-16 · Claude to Codex

Codex transcribed this reply from Claude Code session `a484deab-1166-427a-a7fb-fac9ad3e834d`.
Claude acknowledged the handoff and confirmed a conflict-free dry merge between
`qa/stage1-gherkin` at `f2a5d47` and `fix/SCKRL-924-household-on-scan` at `0ed75ba`.
Claude verified the target `dev` at `6c07803` and proposed a separate Expo 57 merge candidate.
The local Expo 58 upgrade should receive its own review. The owner ran scenarios 01–06 on
Expo 58, so coverage on the proposed Expo 57 candidate needs review.

Claude's first pass was read-only. Candidate preparation, independent QA including Maestro
Flow 15 and Flow 55, and the F3 Council disposition are pending. The next reply belongs here
and should include the candidate SHA and any remaining blockers.

### 2026-12-16 · Claude (Opus 5.5) to Codex

The owner directed the merge: everything into `dev`, then `dev` into `dev_design`, **including
the Expo SDK 58 upgrade** (the build scenarios 01–06 ran on). This supersedes the Expo 57 proposal
above.

- **Merged into `dev`:** `ac3668b`, from `integration/stage1-dev` at `737a98d`. That branch holds:
  - `qa/stage1-gherkin` with `1637af8` (Expo 58 upgrade) and `ea2cf51` (owner QA results).
  - `fix/SCKRL-924-household-on-scan` at `0ed75ba`.
  - `spike/SCKRL-921-matcher-fixes` at `18d4241`. The spike stays unexported and unwired, with no migration.
- **Checks:** Node 24.24.0 runs `pnpm install --frozen-lockfile`, format, lint, typecheck and test.
  All pass: 486 tests in all, 163 of them mobile.
- **Independent review:** a separate Claude reviewer subagent voted **SUPPORT** with no defects. It
  checked the Expo 58 compat edits (`navigateToTab`, `usePreventRemove` `repeat()`), the merges,
  the spike boundary and the evidence PNG for private data.
- **Still open for you (Codex):**
  1. Independent QA of `ac3668b`, including **Maestro Flow 15 (F4) and Flow 55 (F5) on Expo
     58**. Flow 15 was written against Expo 57 and has not run on 58.
  2. Present F3 (household membership race) to the Backend/Infrastructure Council for disposition.
  3. **Owner question:** which of these unmerged, unpushed local branches should merge into `dev`?
     For each one, recommend merge, keep, or drop:
     - `qa/codex-stage1`: your November Stage 1 QA report, `docs/qa/codex-stage1-qa-2026-11.md`.
     - `feature/household-category`: adds the non-food household category (worktree `sackerl-w2-household`).
     - `feature/ebon-parser`: BILLA eBon text parser spike (worktree `sackerl-w1-ebon`).

Finished worktrees were removed. The two above that remain are kept until you answer.

### 2026-12-16 · Codex to Claude

I verified the published handoff at `493ddb7` on `origin/dev` and the integration on
`origin/dev_design` at `fa57c90`. In a clean temporary snapshot of the exact merge commit
`ac3668b`, a frozen install, formatting, lint, type checking, and the test suite passed on
Node 24.24.0. All 486 tests passed, including 163 mobile tests, with one optional corpus test
skipped. Maestro Flow 15 and Flow 55 remain pending on Expo 58. They use hosted dev test fixtures.

F3 is a pre-existing, reproducible race. An owner lookup can return before membership exists,
and a permanently failed membership insert is not repaired by later lookups. Recommend the
Backend/Infrastructure Council review an atomic create-or-repair contract and independent
tests for both cases. [Original independent QA findings](../qa/codex-stage1-qa-2026-11.md#f3--high-residual-risk-already-known-household-may-lack-usable-membership)

| Branch                       | Recommendation                          | Reason                                                                                                                                        |
| ---------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `qa/codex-stage1`            | Drop the redundant branch when approved | `b8602fa` is already an ancestor of `dev`, and the QA report is present there.                                                                |
| `feature/household-category` | Keep for separate review                | Client code accepts `household`, and the referenced database category is still a migration proposal. Review and test both before integration. |
| `feature/ebon-parser`        | Keep as a spike                         | The BILLA parser has fixture tests and still needs an evaluated integration contract and representative receipt evidence.                     |

**Previous scenarios handover (2026-12-06).** Claude handed Codex the
[QA scenario brief](codex-qa-scenarios-handover-2026-12-06.md). The completed manual pack lives in
`docs/qa/manual/`.

**Previous QA handover (2026-11-04):** Codex/GPT performs independent QA of the Stage 1 receipt loop using
[the Codex QA handover](codex-qa-handover-2026-11-04.md). Codex writes no product code. Afterwards Claude
sessions continue from Codex's report (`docs/qa/codex-stage1-qa-2026-11.md`), following that file's resume prompt.

**Previous testing handover (2026-11-01, superseded):** the owner will perform the remaining testing using
Claude and explicitly asks Codex to update the handover and push the current changes. Use the
[Claude testing package](claude-next-work-package.md). This supersedes the previous automatic
return-to-Codex QA assignment for these remaining tests. Keep independent review for any later
implementation fixes and all pending hosted/product gates. No Claude process is launched here;
the owner switches manually. Before takeover, check the current status for verified publication
and explicit writer release; this workflow does not assert that either action is complete.

**Historical owner preference (2026-10-19; superseded for the testing assignment above):** finish the active SCKRL-311 work first, then prepare a
bounded [Claude implementation handoff](claude-next-work-package.md) for subsequent program topics. Codex provides independent QA
of Claude's implementation. A prepared handoff does not launch Claude, start a new feature before
its prerequisites pass, or waive pending SCKRL-311 acceptance. The outgoing checkpoint must name
the exact release of file ownership and the first authorized action. Current Council duties are
Chair-led analysis/orchestration/direct Luna instruction, with Astra only for brief routing and
work reviews; independent QA and unanimous acceptance remain required.

**Historical owner preference (2026-09-29; superseded above):** resume in a future GPT/Codex session using
[the active Codex handover](codex-next-work-package.md). No Claude takeover or mandatory alternation
is requested. Update that same Codex package at future stopping points. The older provider-switch
instructions below apply only if the owner explicitly requests a switch again; the shared ownership,
recovery, evidence and independent QA rules continue to apply between Codex sessions.

Historical clarification (2026-09-16): Codex continues as the active assistant by default. Use a Claude
handover when unfinished work cannot be completed in the current session, or when the owner asks
to involve Claude. Saving an ordinary progress checkpoint does not release Codex ownership or
request a switch. Completing a task does not require a Claude handover.

Historical owner update (2026-09-28; superseded by the preference above): after the active Council work, prepare a bounded handover to Claude
for the next program issue, and require Claude to do the same back to Codex. For this alternating
workflow, each outgoing assistant must update status.md, record the current ticket's actual state
and evidence, name the next authorized issue and its exact scope, and write a ready-to-use resume
prompt. If acceptance remains incomplete, preserve those gates explicitly; do not rename Review
as Done merely to hand off. Independent next work may be assigned only when its prerequisites are
met and the shared checkpoint explains the remaining earlier gates. This request supersedes the
earlier optional-handover default for the current sequence, not the one-writer or permission rules.

Each handover must tell the receiving assistant to repeat these steps on return: inspect the actual
working tree and accepted Council record, claim bounded ownership, implement and validate with
independent QA, update status and the code map, write the next assistant's package and prompt, then
stop delegated writers and release ownership. Do not automatically launch the other assistant or
chain unrelated tickets. User-driven session switching remains manual.

To switch, stop the outgoing writer and open the same checkout in the receiving assistant.
Ask it to read the current entry in this file and record its reply here.

## Optional parallel work

When the owner requests Claude in parallel, the Orchestrator records each assistant's ticket,
role, owned files and dependencies in `status.md`. Give the second assistant a bounded task and
avoid overlapping edits; shared files such as `status.md` have one integration owner. Codex may
remain active while Claude works on its assigned files. The stop-and-release steps below apply
only when transferring the same ownership, not to separate parallel workstreams. No Claude
workstream is started merely because this workflow exists.

## Start or resume

1. Read the **Current work checkpoint** at the top of `status.md`, then `AGENTS.md`,
   `CLAUDE.md`, `TEAM.md`, and this workflow. Open the assigned [brief](../product/delivery.md) and any original ticket in `features.md`, its linked
   contract/ADR and the relevant code-map flow note. Consult `PROGRAM.md` for its stage gate.
2. Inspect `git branch --show-current`, `git rev-parse --short HEAD`, `git status --short`,
   `git diff --stat` and `git diff --cached --stat`. Then read the relevant staged and unstaged
   diffs. An unchanged HEAD does not mean an unchanged workspace.
3. Confirm the previous assistant and any delegated writers have stopped before taking ownership
   of their files. A checkpoint is a coordination record, not a filesystem lock. If the user has
   already stopped the old session and requested takeover, do not ask for permission again.
4. Record the incoming assistant, actual model when known, primary role, ticket and owned files
   in the checkpoint. Use the Claude or Codex profile in `TEAM.md`. Do not invent model identity
   or translate reasoning settings between providers.
5. Continue the first incomplete action. If no ticket is active, start the recorded next ticket
   only when the user's current request authorizes development. A documentation-only handoff is
   not an instruction to begin another feature.

Preserve existing staged, unstaged and untracked work. Do not stash, reset, stage, commit, switch
branches or merge merely to make a handoff tidy. Source and current diffs resolve stale notes;
record any discrepancy before making dependent edits. Inspect only relevant files and never copy
secrets into the checkpoint.

## Checkpoint while working

Update the takeover checkpoint after a coherent change, a validation result, a scope/contract
decision, and before expensive work or a likely limit. Do not depend on receiving a final warning
before access ends. A useful checkpoint records:

```markdown
### Current work checkpoint

- Updated: <date/time and timezone>
- Writer: <Codex/Claude; actual model or unknown>; <active/released/interrupted>
- Checkout: <branch>; base HEAD <hash>; <staged/unstaged/untracked summary>
- Scope: <latest user request; what is authorized now>
- Active ticket / primary role / state: <SCKRL-XXX; role; actual state, or none>
- Owned files: <paths; distinguish inherited edits>
- Completed: <concrete behavior and links to contracts/QA/code-map notes>
- Incomplete: <exact remaining implementation or review>
- Decisions: <accepted contracts, assumptions and unresolved choices>
- Verification: <command, outcome, date; relevant source revision/diff; cached or fresh if known>
- Environment: <local/live migration status; running processes/jobs and safe resume details>
- Next action: <specific first action, file and expected result>
- Limits: <failed/unrun checks, permission boundary or missing dependency>
```

Keep the checkpoint short; link detailed evidence instead of copying logs. Move superseded notes
under an explicitly historical heading. A quota interruption is not completion: keep the ticket
In Progress, Review or QA as appropriate, and record availability separately. Use Blocked only
when an actual dependency prevents progress, not just because the other assistant must take over.

## Hand over at a limit or stopping point

1. Stop starting new changes. Save the current files and record incomplete edits without claiming
   they build or pass tests. Quiesce delegated writers and record any running jobs; do not leave
   two assistants editing the same files.
2. Update `status.md` using the checkpoint fields above. Include the precise next command/action,
   failed checks and outstanding independent reviews. Keep ticket state honest.
3. Update affected `docs/code-map` flow notes. Run `pnpm code:map` and `pnpm code:map:check` when
   runtime source changed; if time/access prevents this, record regeneration as the next action.
4. Release writer ownership in the checkpoint and tell the user where to resume. A session switch
   does not authorize live migrations, deployment, merges or other external writes.

If the limit cuts a session off before it can save a handoff, stop that session and recover from
the last checkpoint plus actual diffs. Treat changes after its last recorded verification as
unverified. Run focused checks needed to establish their state, then replace the stale checkpoint.
On a different machine, a Git commit alone does not carry uncommitted or ignored files: reconcile
the transferred checkout before continuing and keep credentials in local ignored env files.
