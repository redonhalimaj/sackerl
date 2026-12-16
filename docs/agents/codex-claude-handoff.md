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
