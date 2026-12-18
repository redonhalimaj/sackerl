# Local Claude and Codex relay

2026-12-16 · Explicit owner request for periodic, reusable shell handoffs · Complex workflow review

## P1

One foreground dispatcher in a trusted checkout, armed for one ticket by the owner. Poll for
explicit releases. Preserve one writer, the existing independent review, required Council votes,
the owner test and the ban on automatic advancement. Use local claims, a pinned candidate and
a bounded number of launches. Test in disposable repositories with fake assistants. Read the
existing SCKRL-931 handoff without starting it or changing its records.

Manual polling avoids CLI session and account costs but makes the owner repeatedly check and
switch assistants. Keep a passive watcher and manual recovery available. The Chair owns the
implementation. Reviewers have read-only roles. The current ticket, exchange and Claude's report
are outside this explicit tooling request.

| Predeclared voter | P1 vote | Reason |
| --- | --- | --- |
| Root Chair, Codex GPT-6 family, exact variant and effort unavailable | Support | A local signal makes polling possible without turning prior instructions into new authorization. |
| Deputy, gpt-6-astra xhigh | Support | Require durable claims and stop on failures or permission issues. |
| Luna A, gpt-6-luna xhigh, workflow domain | Support | Pin the ticket, release and revision and prevent duplicate writers. |
| Luna C, gpt-6-luna xhigh, independent QA | Support | Limit parsing to the active records and exercise failure paths with fake clients. |

## Chair review and F1 evidence

The Chair challenged stale Markdown, duplicate dispatch after crashes and the difference between
process controls and agent permissions. The watcher requires an explicit local release or a
user-selected takeover. It records the claim before spawning and permits a reply to advance only
after successful process exit. The reviewer's workspace remains writable. A changed implementation
stops dispatch without reverting edits. Noninteractive permission denials can require manual recovery.
No CLI approval bypass, scheduled service, live ticket run, product acceptance or external write.

F1 on base `bc4be7eb5d8397551ea8b8145103592dd4c0960e` has SHA-256
`6c003abfd9dc5fd49853829a800e7fcecabe73dceed636c4b9358fc6a8a6617a`.
Hash each listed path, one NUL byte and its file bytes in sequence in a single SHA-256 stream.

```text
AGENTS.md
CLAUDE.md
README.md
TEAM.md
scripts/relay
scripts/relay.md
scripts/test_relay.py
```

All 19 local fixture tests passed on Python 3.12 and again from an extracted three-file ZIP on
Python 3.9. Read-only status and polling recognized the actual SCKRL-931 R1 release as unarmed.
Checked installed CLI help, pnpm format:check, whitespace and git diff --check. No real client
session or paid request was used for the tests. See [operating guide](../../../scripts/relay.md).

| Voter | F1 vote | Finding |
| --- | --- | --- |
| Chair | Object | The initial snapshot needed a comparison with the earlier written release. |
| Deputy | Support | Verified the first 19 tests, CLI options and claim controls. |
| Luna A | Support | Explicit releases, one lock and the stop states reduce duplicate dispatch. |
| Luna C | Object | A commit between written release and takeover could silently change the base. |

## F2

F1 was not accepted. The Chair confirmed the pre-release gap. F2 requires a single matching
branch and full Git SHA in each written transfer before accepting the send and at dispatch.
The guide distinguishes these checks from the first fingerprint of uncommitted changes.
The owner must inspect earlier uncommitted work when adopting a pre-existing handoff.
Tests now cover an intervening commit, an intervening branch switch and a stale Sackerl record.

F2 uses the same file order and hash procedure. SHA-256
`2fc5d7330cb64122e8ae842713dc03f17f214b5baefceb56c41b4e8f3146acb2`.

| Voter | F2 vote | Finding |
| --- | --- | --- |
| Chair | Support | All 22 tests passed locally and in the extracted ZIP. The real release is detected without activation. |
| Deputy | Support | Independently reran the three regressions and confirmed the guide’s historical-content caveat. |
| Luna A | Support | Reviewed both branch and SHA checks and the documented fingerprint boundary. |
| Luna C | Support | Rechecked the F2 change against the F1 objection. The stale-base blocker is resolved. |

Ratified for local opt-in tooling. The ZIP contains the three scripts/ files only.
No current ticket was claimed, approved or advanced. No background service was started.
