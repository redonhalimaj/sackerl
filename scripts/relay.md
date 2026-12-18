# A local Claude ↔ Codex handoff

One terminal watches one Git checkout for one ticket. Claude implements, Codex independently
checks the released work and Claude handles specific findings. The loop ends at your test.
The relay never selects a ticket from a backlog or records your approval.

## Choose a mode

Run from the root of a trusted checkout on macOS or Linux with Git and Python 3.9 or newer.
The two read-only commands work without either AI client. Replace SCKRL-931 with your ticket.

| Command | What it does |
| --- | --- |
| `scripts/relay status SCKRL-931` | Print the local state and latest handoff once. |
| `scripts/relay watch SCKRL-931` | Print changes every 15 seconds without launching agents. |
| `scripts/relay run SCKRL-931` | Arm this checkout for an explicit local release. Wait if none is queued. |
| `scripts/relay run SCKRL-931 --take R1` | Explicitly adopt an existing released Claude review and launch Codex. Use only after inspecting that revision. |
| `scripts/relay hold SCKRL-931` | Stop further launches. A child already working can finish. |

Use `--interval 30` to poll every 30 seconds. Keep the terminal open. Ctrl-C interrupts the
foreground process. A passive watch can run alongside the single dispatcher. Reading Markdown
alone never queues work. No cron, login item or remote service is installed.

**For automation**, sign into both `codex` and `claude` CLIs on your trusted PATH. Runs use your
accounts and can consume credits. The relay starts new CLI sessions in this checkout. It cannot
read the chat of another session. Before arming, stop other writers apart from the one delivering
the initial release. Inspect inherited edits and confirm scope. Use separate checkouts for unrelated work.

By default Codex uses `exec --sandbox workspace-write` and Claude uses
`--permission-mode manual --print --permission-prompts none`. Neither bypasses approvals.
Unapproved operations can be denied, including editing or invoking the local release command.
For work that needs you present, add **`--interactive`** to `run` in a real terminal. Answer
permission prompts normally and exit each CLI after release. The next CLI waits for that exit.
On a missing permission, stop for manual resolution. Never grant blanket command access.

## What to tell the assistants

Put this paragraph in both AGENTS.md and CLAUDE.md when installing elsewhere.

> Work one ticket at a time. Claude implements and self-tests. Codex independently validates
> and never fixes the candidate. Before releasing, follow scripts/relay.md and check
> `scripts/relay status TICKET`. If waiting or running, update the shared records, release the
> writer and use the exact send command as the last action. Stop after sending. Never arm the
> dispatcher yourself. On a pass give the owner a guided test and stop. No Done, next ticket,
> commit, push, deployment, external write or owner approval by automation. Existing repository
> permissions, review requirements and safety gates still apply.

## Release protocol

Write the scope, base, candidate, checks, failures, open gates and next action in the shared
handoff before sending. Include a short owner test with expected results on a pass.
Stop delegated writers first. The command carries only ticket, revision and route.
Each transfer must include exactly one candidate line in the following form. Replace both
placeholders with the literal outputs of `git branch --show-current` and `git rev-parse HEAD`.
The relay compares both with the checkout before accepting a release and again at dispatch.

```md
- **Candidate:** branch `BRANCH`, base `FULL_SHA`.
```

The relay fingerprints uncommitted changes at send time. For an existing handoff, inspect those
changes before using `--take`. It cannot verify what uncommitted files looked like before arming.
Never send text, file paths or credentials as arguments.

| Last writer | Outcome | Final command |
| --- | --- | --- |
| Claude | Initial implementation released | `scripts/relay send SCKRL-931 R1 review` |
| Codex | Reproducible issues on R1 | `scripts/relay send SCKRL-931 R1 fix` |
| Claude | Corrections released as R2 | `scripts/relay send SCKRL-931 R2 review` |
| Codex | R2 ready for the owner after required reviews | `scripts/relay send SCKRL-931 R2 owner` |
| Either | Blocker, incomplete evidence, unclear authority or hold | `scripts/relay hold SCKRL-931` |

A first-pass success uses `R1 owner`. Only the currently dispatched review can send owner.
A fix keeps the reviewed revision. A resubmission increments it by one. Do not send anything
when unarmed unless the owner explicitly requests a queued release. An owner outcome is a stop
signal only. The human still tests and replies Pass, Changes requested or Hold. Handle any
post-review changes manually on the same ticket with fresh QA.

### Sackerl records

Follow the current checkpoint in status.md and the active Exchange in
docs/agents/codex-claude-handoff.md. Keep the existing document structure. For a transfer
to another agent, use the following exact pattern, swapping names and the revision when needed.

```md
**Next up for Codex** · [SCKRL-931 — Ticket title](link)
· Review · Stage 1A · Claude released writer
```

Append `### SCKRL-931 R1 Claude to Codex` above the archive with the evidence. Link that
heading using `#sckrl-931-r1-claude-to-codex` in both the checkpoint and ticket row. Use
Review for a released candidate or returned findings. For a return use `Codex to Claude`,
`Codex released writer`, Next up for Claude and the matching anchor. Claude reclaims In Progress.
For the owner use QA and Owner review as usual. Keep automated Codex evidence in the
exchange and board. If separate evidence files are required, finish manually.

### Other repositories

Copy `scripts/relay`, `scripts/relay.md` and optionally `scripts/test_relay.py` into the new
repo. Run `chmod +x scripts/relay`, add `.local/relay/` to .gitignore and include the operating
paragraph above in both assistants’ instructions. Keep local state out of version control.
Run `python3 scripts/test_relay.py` for the offline smoke and failure tests.

Create HANDOFF.md at the repository root. Start a new ticket with your normal implementation
request to Claude. Use a unique uppercase ticket such as APP-42. Start the watcher with
`scripts/relay run APP-42`. Append entries in order and reserve level-three headings for
transfers. The final nonempty line of each transfer must release the writer. For example, after
finishing the first revision, Claude writes the following with the actual results.

```md
### APP-42 R1 Claude to Codex

- **Candidate:** branch `BRANCH`, base `FULL_SHA`.
- Scope, commands, results, open risks and what Codex should reproduce.

Writer released by Claude.
```

Claude then runs `scripts/relay send APP-42 R1 review`. If needed, Codex appends
`### APP-42 R1 Codex to Claude`, findings and `Writer released by Codex.` before sending fix.
For a pass, append `### APP-42 R1 Codex to Owner` with test steps before sending owner.
This portable format applies when the Sackerl exchange and delivery brief are absent.
Adapt your repo's other status records through its own instructions.

## Failure and recovery

- One local dispatcher holds an exclusive lock. It records a claim before launch. The child
  inherits the lock and the next release must match the candidate at successful process exit.
  The relay stops after five launches, at an expired release (eight hours), on changed branch,
  HEAD or candidate, missing reply, process failure, owner review or hold.
- State lives under `.local/relay/` and contains identifiers and digests, not transcripts. An
  interrupted claim can still say running. Confirm the previous process and all writers stopped,
  inspect the diff and continue manually. A failed, held or finished ticket is never rearmed
  automatically. Do not delete claims to force a retry.
- The fingerprint covers staged and unstaged Git diffs and nonignored untracked regular files.
  The board and exchange are hashed separately so Codex can update them. Keep receipts, keys,
  local databases and generated artifacts ignored. An unrelated edit can stop the run.
- This controls dispatch, not every action of an agent. The workspace is writable, and detecting
  reviewer edits stops the loop without undoing them. Locks cannot prevent independent users,
  other worktrees or detached processes from editing files. Use only trusted checkouts, clients
  and configuration. Do not let another agent change this tooling during a run.
