# Save & Savour delivery workflow review

Owner request of 2026-12-16 · Complex documentation review · [Board](../../../status.md) · [Exchange](../codex-claude-handoff.md#exchange)

This record concerns the program and handoff only. It accepts no product implementation, release,
migration, service choice, sharing policy or ticket completion. The Chair owns the documents.
The predeclared reviewers had read-only roles. No Claude session ran.

## P1 proposal and preliminary votes

Use the merged Phase 3 design and v1.3 backlog as the forward target with the existing IDs,
contracts and stage gates. Add separate tasks for missing or expanded scope. Start with Claude
reconciling the baseline, then prove the two Expo 58 flows. Deliver real intake and reminders,
household collaboration, buying, then recipe albums. Preserve policy decisions for their own reviews.
Require Claude implementation, Codex independent QA and explicit owner acceptance for every task.

Keeping only the design CSV would avoid maintaining a second mapping. It lacks current state,
owner tests and several implementation contracts. Keep it as a source snapshot and put live state
only in status.md. A manual exchange depends on opening the receiving session on the same files.

| Participant | P1 vote | Reason |
| --- | --- | --- |
| Root Chair, Codex GPT-6 family, exact variant and effort unavailable | Support | A single current task and named reviewer make the owner’s stop enforceable in the documented workflow. |
| Deputy, gpt-6-astra xhigh | Support | Separate extensions from existing scope and enforce program exits above CSV dependencies. |
| Luna A, gpt-6-luna xhigh, product owner for this review | Support | Distinguish the prior integration from verified release readiness and give each task a review artifact. |
| Luna C, gpt-6-luna xhigh, independent QA | Support | Preserve device and privacy gates and explicitly review the audience shown in ShareCard. |

## Chair review

The old register contains conflicting readiness claims. A merge alone cannot resolve them.
Keep the dated evidence and isolate the live queue. SS-34 and SS-35 need actual integrated
checks after their earlier components. Map them to 517 and 543. Check the full friend journey
at 544. Retain the invitation-only model as a proposal for 508. Distinguish evidence review from
app testing and make every changed candidate go back through validation.

## F1 evidence

Base `5284345149bc4c6cb7489dcb55d10b66c3fb3b5a`. SHA-256
`6f339d3f340c8d17de8a540d33ae290ead412a8d47b9068b80ce007ba9c64023` over the following sequence,
concatenating each UTF-8 repository path, one NUL byte and its file bytes. This administrative
record and the unrelated editor workspace are outside the candidate.

```text
AGENTS.md
CLAUDE.md
PROGRAM.md
README.md
TEAM.md
docs/agents/README.md
docs/agents/codex-claude-handoff.md
docs/design/README.md
epic.md
features.md
status.md
docs/product/delivery.md
```

Checked the v1.3 CSV, v1.2 architecture with amendments, canvas, prior QA records, source and Git
ancestry. The board and briefs match in order with 93 unique IDs, all 57 CSV rows and 216
backward prerequisites. Only 931 is Ready. Node 24.24.0 pnpm format:check and git diff --check
passed. Documentation scope only. No app, hosted, device or live provider validation in this review.

## F1 votes and revision

| Voter | Vote | Finding |
| --- | --- | --- |
| Chair | Object | The badge assignment can be read as authorizing the reviewer to change code. |
| Deputy | Support | Queue authority and 517/543 integration checks address the Chair challenge. |
| Luna A | Support | The parent checks preserve scope and acceptance on each task. |
| Luna C | Object | SCKRL-937 gives Codex an implementation instruction. |

F1 was not accepted. The Chair checked the additional duplicate-bullet report for 220.
The source contained exactly one Codex bullet there. A count across all cards confirms one
Claude deliverable, one Codex check and one owner check per card.

## F2 review

SCKRL-937 now assigns badge work to Claude and rendering, accessibility and design checks to Codex.
Other affected validation lines use explicit test outcomes. Added historical notices on prior
packages and the Phase 2 summary and linked the album journey directly. The queue order and voter
set are unchanged. The SHA-256 is `22e53d67bb7f487e35e0653ec025bb13aaadca7cba8879839355fdb6bbc5c42d`
using the F1 sequence with these files inserted in order immediately before docs/product/delivery.md.

```text
docs/agents/claude-next-work-package.md
docs/agents/codex-next-work-package.md
docs/agents/claude-work-package.md
docs/design/phase-2-summary.md
```

The Chair rechecked 93 board-to-brief pairs, 57 design mappings, 216 ordered dependencies and
193 local link occurrences in added or changed content. Formatting and whitespace checks passed.

| Voter | F2 vote | Finding |
| --- | --- | --- |
| Chair | Object | The new 327 wording could exclude legitimate normalization. |
| Deputy | Object | The scope restriction should address synthetic input separately from deterministic parsing. |
| Luna A | Support | The role correction and historical notices preserve the roadmap. |
| Luna C | Support | Verified the candidate, badge ownership, single 220 check and revised links. |

## F3 final documentation review

F2 was not accepted. The Chair checked new evidence in
[receipt parsing](../../../apps/web/lib/receipt-parsing.ts#L43-L60). The sample provider is
separate from the versioned parser. Architecture §3 protects against silent synthetic fallback.
Only the 327 QA line changed. The new revision permits deterministic normalization of real OCR
and checks that a failed production capture never substitutes synthetic input.

F3 SHA-256 `826ce460ddc03c7bf2ffa3d486d776950e8f656fbfa3394c46c0843fc8afd1ec` using the F2 sequence.
This revision label is unrelated to the household finding of the same name.

| Voter | F3 vote | Finding |
| --- | --- | --- |
| Chair | Support | The final task, dependency and owner review checks pass. The revised wording matches source. |
| Deputy | Support | The distinction between sample input and real OCR resolves the objection. |
| Luna A | Support | The provider and parser roles agree with architecture and source. |
| Luna C | Support | Verified the source boundary and repeated structural checks against the final digest. |

**Ratified for documentation only.** The next writer is Claude for SCKRL-931 upon session start.
The owner has no implementation to accept yet. Keep every product and release gate open until
its own evidence and acceptance are recorded.
