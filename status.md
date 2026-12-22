# Sackerl Delivery Status

## Current work checkpoint

**Blocked — owner holdout required** · [SCKRL-954 — Improve receipt category suggestions](docs/agents/codex-claude-handoff.md#sckrl-954-r3-codex-to-owner)
· Blocked · R3 technical QA passed · Stage 1C · Candidate `fix/SCKRL-954-category-suggestions` @ `19e2a10` · Codex released writer

| What you need to know | Latest |
| --- | --- |
| What landed | SCKRL-934 passed Codex QA and was integrated into local `dev` (`9464fc5`, not pushed): dependency audit 23 → 3 accepted `css-what` moderates, Supabase CLI pinned to 3.0.0. SCKRL-931, 932 and 933 accepted and integrated into `dev`. SCKRL-952 closed with an owner pass on 2026-12-19. **933 B1 and B3 resolved:** the stale queued runs were cancelled, and CI runs `50399112295` (`eb7d511`) and `50494793772` (`9320952`) passed checks and ran `migrations-dev`, which reported "Remote database is up to date", so F3 `20261216100000` is recorded in the hosted history. |
| What happens next | [Codex R3 technical QA passed](docs/agents/codex-claude-handoff.md#sckrl-954-r3-codex-to-owner): all prior repair probes pass, no prediction/method/score changes across both corpora, 560 tests passed. Known individual heuristic limitations recorded. **Blocked on the independent holdout:** after 10–15 new owner receipts including LIDL arrive, label/check the independent sample and measure frozen `19e2a10`; Council high-tier metric clarification and Open Food Facts licence remain open. No production verdict or local `dev` integration yet. |
| Your next check | **Collect 10–15 receipts not used for tuning** (any date; at least 3 LIDL, plus BILLA and HOFER) into `.local/receipt-corpus/holdout/`. **Progress:** 4 of about 10–15 received (3 LIDL, 1 BILLA; 75 product lines transcribed). jö eBons, Lidl Plus receipts, photos or other people's receipts all count. Remove the card digits, the jö member number and the cashier name first. The three existing photos are tuning data and do not count. Then follow the [resume checklist](docs/agents/codex-claude-handoff.md#sckrl-954-parked-until-owner-holdout-receipts). The Stage 1 regression and smoke suite stays deferred as agreed. |
| Still open | F3 Council vote (folded into 935), matcher improvement (SCKRL-954), placement-fault suite (SCKRL-953), real media and OCR, physical reminder tests and the pilot. |
| Latest exchange | [Codex feedback](docs/agents/codex-claude-handoff.md#sckrl-954-receipt-recognition-feedback-for-claude) and [Claude's assessment and next-session order](docs/agents/codex-claude-handoff.md#sckrl-954-claude-assessment-of-codex-feedback-for-the-next-session) · 2026-12-22 · Advisory only. R3 stays frozen. Proposed first: a new ticket for transaction lines (Storno, Pfand, Rabatt) in the live parser. |

[Roadmap](epic.md) · [Queue](#delivery-queue) · [Your review steps](docs/agents/codex-claude-handoff.md#owner-review) · [Start prompts](docs/agents/codex-claude-handoff.md#start-prompts) · [Open items](#open-items)

Work on one ticket at a time. **Claude → Codex → you**. If you request a change, Claude fixes
the same ticket and Codex tests it again. Your explicit pass on the tested revision unlocks
scheduling the next eligible task. It does not merge or publish anything.

## Delivery queue

Priority runs from top to bottom within each milestone. Only **Ready** can be claimed. Follow the
[current work checkpoint](#current-work-checkpoint) even if an old table says otherwise. Each row
links to the task, required evidence and your test. Replace the dash with the latest handoff link
and decision. A dash means no review recorded. Update the checkpoint and row together.

### 1A · Protect the merged build

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-931](docs/product/delivery.md#sckrl-931) | Pin the Save & Savour baseline | Done | [Owner Pass · R2](docs/agents/codex-claude-handoff.md#sckrl-931-r2-owner-pass) |
| [SCKRL-932](docs/product/delivery.md#sckrl-932) | Prove fresh Scan and placement on Expo 58 | Done | [Owner pass](docs/agents/codex-claude-handoff.md#sckrl-932-r2-owner-pass-and-standing-direction) |
| [SCKRL-933](docs/product/delivery.md#sckrl-933) | Check CI and database deployment boundaries | Done | [Codex Pass · R3](docs/agents/codex-claude-handoff.md#sckrl-933-r3-codex-to-claude) |
| [SCKRL-934](docs/product/delivery.md#sckrl-934) | Triage dependency alerts against this branch | Done | [Codex Pass · R1](docs/agents/codex-claude-handoff.md#sckrl-934-r1-codex-to-claude) |
| [SCKRL-935](docs/product/delivery.md#sckrl-935) | Settle household creation and isolation | Todo | — |
| [SCKRL-936](docs/product/delivery.md#sckrl-936) | Verify the restyled shell | Todo | — |
| [SCKRL-922](docs/product/delivery.md#sckrl-922) | Keep long sign-in emails readable | Todo | — |
| [SCKRL-937](docs/product/delivery.md#sckrl-937) | Finish provenance labels | Todo | — |
| [SCKRL-938](docs/product/delivery.md#sckrl-938) | Reconcile existing stock with acquisition history | Todo | — |
| [SCKRL-939](docs/product/delivery.md#sckrl-939) | Protect date evidence | Todo | — |
| [SCKRL-940](docs/product/delivery.md#sckrl-940) | Test the manual grocery loop | Todo | — |
| [SCKRL-941](docs/product/delivery.md#sckrl-941) | Preserve shopping intent | Todo | — |
| [SCKRL-923](docs/product/delivery.md#sckrl-923) | Make list Add work on the first tap | Todo | — |
| [SCKRL-510](docs/product/delivery.md#sckrl-510) | Stop Cooked it from deleting whole lots | Todo | — |

### 1B · Make storage and placement reliable

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-214](docs/product/delivery.md#sckrl-214) | Move and finish whole lots safely | Todo | — |
| [SCKRL-215](docs/product/delivery.md#sckrl-215) | Move food on StockBoard | Todo | — |
| [SCKRL-407](docs/product/delivery.md#sckrl-407) | Explain estimated and overdue dates | Todo | — |
| [SCKRL-408](docs/product/delivery.md#sckrl-408) | Separate snooze from printed expiry | Todo | — |
| [SCKRL-313](docs/product/delivery.md#sckrl-313) | Define and enforce optional exact dates | Todo | — |
| [SCKRL-314](docs/product/delivery.md#sckrl-314) | Guide exact-date corrections | Todo | — |
| [SCKRL-942](docs/product/delivery.md#sckrl-942) | Replay placement schema | Todo | — |
| [SCKRL-943](docs/product/delivery.md#sckrl-943) | Prove all-or-nothing placement | Todo | — |
| [SCKRL-944](docs/product/delivery.md#sckrl-944) | Check hosted placement access | Todo | — |
| [SCKRL-315](docs/product/delivery.md#sckrl-315) | Recover a lost save response | Todo | — |
| [SCKRL-945](docs/product/delivery.md#sckrl-945) | Reconcile placed stock and review | Todo | — |
| [SCKRL-953](docs/product/delivery.md#sckrl-953) | Repair the placement-fault suite on Expo 58 | Todo | — |

### 1C · Turn real receipts into stock

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-954](docs/product/delivery.md#sckrl-954) | Improve receipt category suggestions | Blocked | [R3 technical pass · holdout pending](docs/agents/codex-claude-handoff.md#sckrl-954-r3-codex-to-owner) |
| [SCKRL-946](docs/product/delivery.md#sckrl-946) | Prepare installable test builds | Todo | — |
| [SCKRL-316](docs/product/delivery.md#sckrl-316) | Decide private media handling | Todo | — |
| [SCKRL-317](docs/product/delivery.md#sckrl-317) | Restrict private media access | Todo | — |
| [SCKRL-307](docs/product/delivery.md#sckrl-307) | Capture or import local pages | Todo | — |
| [SCKRL-319](docs/product/delivery.md#sckrl-319) | Verify pages before processing | Todo | — |
| [SCKRL-320](docs/product/delivery.md#sckrl-320) | Resume private uploads | Todo | — |
| [SCKRL-321](docs/product/delivery.md#sckrl-321) | Choose where OCR runs | Todo | — |
| [SCKRL-322](docs/product/delivery.md#sckrl-322) | Lease and recover OCR attempts | Todo | — |
| [SCKRL-323](docs/product/delivery.md#sckrl-323) | Select an OCR provider | Todo | — |
| [SCKRL-324](docs/product/delivery.md#sckrl-324) | Connect the approved OCR adapter | Todo | — |
| [SCKRL-325](docs/product/delivery.md#sckrl-325) | Show receipt processing progress | Todo | — |
| [SCKRL-326](docs/product/delivery.md#sckrl-326) | Prove real OCR end to end | Todo | — |
| [SCKRL-327](docs/product/delivery.md#sckrl-327) | Normalize difficult receipt lines | Todo | — |
| [SCKRL-328](docs/product/delivery.md#sckrl-328) | Sort and place corrected groceries | Todo | — |
| [SCKRL-306](docs/product/delivery.md#sckrl-306) | Find a receipt after shopping | Todo | — |
| [SCKRL-329](docs/product/delivery.md#sckrl-329) | Purge media and rehearse recovery | Todo | — |
| [SCKRL-909](docs/product/delivery.md#sckrl-909) | Trace a real shop after purge | Todo | — |

### 1D · Deliver quiet reminders and qualify the pilot

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-416](docs/product/delivery.md#sckrl-416) | Decide who receives reminders | Todo | — |
| [SCKRL-417](docs/product/delivery.md#sckrl-417) | Register and remove devices | Todo | — |
| [SCKRL-411](docs/product/delivery.md#sckrl-411) | Preview and control reminders | Todo | — |
| [SCKRL-418](docs/product/delivery.md#sckrl-418) | Prevent duplicate deliveries | Todo | — |
| [SCKRL-412](docs/product/delivery.md#sckrl-412) | Schedule the daily summary | Todo | — |
| [SCKRL-421](docs/product/delivery.md#sckrl-421) | Keep a private reminder inbox | Todo | — |
| [SCKRL-947](docs/product/delivery.md#sckrl-947) | Open Use soon safely | Todo | — |
| [SCKRL-948](docs/product/delivery.md#sckrl-948) | Verify real device delivery | Todo | — |
| [SCKRL-011](docs/product/delivery.md#sckrl-011) | Recover an account safely | Todo | — |
| [SCKRL-012](docs/product/delivery.md#sckrl-012) | Delete a test account end to end | Todo | — |
| [SCKRL-949](docs/product/delivery.md#sckrl-949) | Prove beta operations and measurement | Todo | — |
| [SCKRL-950](docs/product/delivery.md#sckrl-950) | Qualify a small mobile beta | Todo | — |
| [SCKRL-951](docs/product/delivery.md#sckrl-951) | Decide whether Stage 1 passes | Todo | — |

### 2A · Share one home without losing changes

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-216](docs/product/delivery.md#sckrl-216) | Account for partial use and undo | Todo | — |
| [SCKRL-217](docs/product/delivery.md#sckrl-217) | Log use and waste from Consume | Todo | — |
| [SCKRL-218](docs/product/delivery.md#sckrl-218) | Distinguish freezing from moving | Todo | — |
| [SCKRL-013](docs/product/delivery.md#sckrl-013) | Approve household permissions | Todo | — |
| [SCKRL-014](docs/product/delivery.md#sckrl-014) | Invite and revoke one adult | Todo | — |
| [SCKRL-015](docs/product/delivery.md#sckrl-015) | Manage members in HouseholdShare | Todo | — |
| [SCKRL-219](docs/product/delivery.md#sckrl-219) | Converge on shared stock and list | Todo | — |
| [SCKRL-220](docs/product/delivery.md#sckrl-220) | Coordinate shopping on two phones | Todo | — |
| [SCKRL-221](docs/product/delivery.md#sckrl-221) | Evaluate offline drafts | Todo | — |
| [SCKRL-222](docs/product/delivery.md#sckrl-222) | Verify missed updates and live signals | Todo | — |
| [SCKRL-419](docs/product/delivery.md#sckrl-419) | Control household activity alerts | Todo | — |
| [SCKRL-016](docs/product/delivery.md#sckrl-016) | Restrict helper submissions | Todo | — |
| [SCKRL-017](docs/product/delivery.md#sckrl-017) | Review helper changes together | Todo | — |

### 2B · Explain use and control household data

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-223](docs/product/delivery.md#sckrl-223) | Normalize confirmed products and prices | Todo | — |
| [SCKRL-224](docs/product/delivery.md#sckrl-224) | Control household learning | Todo | — |
| [SCKRL-225](docs/product/delivery.md#sckrl-225) | Reconcile Insights with actual use | Todo | — |
| [SCKRL-018](docs/product/delivery.md#sckrl-018) | Verify export and erasure in a shared home | Todo | — |

### 3 · Help households buy only what they need

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-530](docs/product/delivery.md#sckrl-530) | Reconcile the monthly budget | Todo | — |
| [SCKRL-531](docs/product/delivery.md#sckrl-531) | Backtest buying recommendations | Todo | — |
| [SCKRL-532](docs/product/delivery.md#sckrl-532) | Review advice before editing List | Todo | — |

### 4A · Cook from household stock

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-533](docs/product/delivery.md#sckrl-533) | Set recipe rights and diner scope | Todo | — |
| [SCKRL-534](docs/product/delivery.md#sckrl-534) | Record recipe versions and diner choices | Todo | — |
| [SCKRL-535](docs/product/delivery.md#sckrl-535) | Enforce eligibility everywhere | Todo | — |
| [SCKRL-536](docs/product/delivery.md#sckrl-536) | Allocate ingredients without spending stock | Todo | — |
| [SCKRL-537](docs/product/delivery.md#sckrl-537) | Explain recipe matches on every screen | Todo | — |
| [SCKRL-507](docs/product/delivery.md#sckrl-507) | Save personal recipes | Todo | — |
| [SCKRL-538](docs/product/delivery.md#sckrl-538) | Plan several dinners | Todo | — |
| [SCKRL-517](docs/product/delivery.md#sckrl-517) | Confirm cooking once | Todo | — |
| [SCKRL-539](docs/product/delivery.md#sckrl-539) | Review the meal plan and deductions | Todo | — |

### 4B · Share recipe albums with friends

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-508](docs/product/delivery.md#sckrl-508) | Decide how friends can share | Todo | — |
| [SCKRL-540](docs/product/delivery.md#sckrl-540) | Build an ordered private album | Todo | — |
| [SCKRL-541](docs/product/delivery.md#sckrl-541) | Browse albums like playlists | Todo | — |
| [SCKRL-542](docs/product/delivery.md#sckrl-542) | Authorize revocable album access | Todo | — |
| [SCKRL-543](docs/product/delivery.md#sckrl-543) | Preview and send one album | Todo | — |
| [SCKRL-544](docs/product/delivery.md#sckrl-544) | Save a friend’s album to your library | Todo | — |

### 5 · Suggest storage with an explanation

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-226](docs/product/delivery.md#sckrl-226) | Preview likely storage locations | Todo | — |

### 6 · Evaluate an optional wellness pilot

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-930](docs/product/delivery.md#sckrl-930) | Review nutrition only as discovery | Todo | — |

### 7 · Evaluate an isolated non-food pilot

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-227](docs/product/delivery.md#sckrl-227) | Scope a bathroom-only trial | Todo | — |

## Open items

> ### ⚠️ HIGH IMPORTANCE — open items (2026-12-16)
>
> Stage 1, SCKRL-924, Expo SDK 58 and the SCKRL-921 spike are merged into `dev` (`ac3668b`), with
> Codex and Claude reviewer verification. These items stay open while backlog work continues.
> Answer them as they come up.
>
> 1. **F3: household without usable membership. Fixed and merged into `dev`.** The atomic
>    `ensure_household()` RPC, the orphan backfill and the membership-first `getHousehold` are in
>    `dev`. Migration `20261216100000` was **applied to hosted dev** on 2026-12-16. Live PostgREST
>    checks with a throwaway user, since deleted:
>    - anon is rejected with 401;
>    - the first call returns 200 with the name trimmed;
>    - two parallel calls return the same household;
>    - exactly one owner membership exists.
>
>    Disposable PG 126/126 and independent review SUPPORT. [Brief](docs/council/F3-household-membership.md)
>    - **Still open:** the Council has not voted on the provisional answers in §6 of the brief.
>    - **Rename (owner decision 2026-12-19):** any household member may rename the household, like
>      a group chat; non-members never can. Today `updateHousehold*` filter on `owner_id`, so a
>      non-owner member gets 404. Implement in SCKRL-935 (membership-scoped update policy and client).
>      This widens only renaming, not other owner rights.
>    - **Older installed app builds** keep the two-step path until they update.
>
> 2. **F4/F5 live evidence.** Maestro Flow 15 (fresh-user household) and Flow 55 (pending-review
>    count) were pending on Expo 58 at this checkpoint. Both subsequently passed on Expo 58 in
>    [SCKRL-932 R2 independent QA](docs/agents/codex-claude-handoff.md#sckrl-932-r2-codex-to-owner).
> 3. **Unmerged branches: dropped (owner direction 2026-12-19).** `feature/ebon-parser` and
>    `feature/household-category` were not part of the program. Their worktrees and local branches
>    were removed; tags `archive/feature/ebon-parser` (`78b4a1f`) and
>    `archive/feature/household-category` (`3d25851`) keep them recoverable. Merged local branches
>    `ai/second_brain`, `qa/SCKRL-932-expo58-flows` and `qa/SCKRL-933-ci-boundaries` were deleted.
> 4. **SCKRL-921 matcher:** the real-receipt measurement was **NO-GO**. Excluding exact matches,
>    precision is 74% and coverage 52%. It needs more receipts (including LIDL), or the owner
>    accepts suggest-only or drops it.
> 5. **Branch policy:** `dev` merges into `main` once Stage 1 completes (owner decision 2026-12-19).
> 6. **Dependencies:** GitHub reports 152 Dependabot alerts on the default branch, 7 of them
>    critical. Those alerts scan `main`, which lacks the SCKRL-911 fixes; local `dev` audit on
>    2026-12-19 shows 2 critical and 4 high, all build or dev tooling. Independent QA passed SCKRL-934 R1: 0 critical and 0 high; 3 `css-what` moderates remain open, with source-based deferral rationale pending Stage 1 owner review. Local `dev` integration by Claude pending.

## Engineering documentation

Separate owner request, merged into `dev` (`05e341d`). The product checkpoint and queue are unchanged.

| Ticket | Task | State | Review |
| --- | --- | --- | --- |
| [SCKRL-952](docs/brain/README.md) | Second brain, pipeline canvases and method usage across workflows | Done | [Owner pass · 2026-12-19](docs/agents/codex-claude-handoff.md#2026-12-19-owner-decisions-and-sckrl-952-owner-pass) |

## Session Handoff

**Archive from here down.** Earlier snapshots, package instructions and table states describe their
own dates. The board above controls new work. The December NO-GO supersedes the matcher’s
conditional result. The Stage 1 integration on dev does not certify the full real-receipt pilot.

- **SCKRL-921 (2026-11-05):** the spike is merged into stage1 with a conditional GO. It is blocked on the owner's real receipts. To resume, see [the SCKRL-921 resume note](docs/agents/sckrl-921-resume-2026-11-05.md).

Last updated: 2026-12-19

### Historical independent Stage 1 QA checkpoint — 2026-11-05

The owner returned Stage 1 QA to Codex using the [November 4 handover](docs/agents/codex-qa-handover-2026-11-04.md).
This supersedes the testing recipient in the historical November 2 checkpoint below. Claude retains
product implementation ownership. Codex owns only the [independent QA report](docs/qa/codex-stage1-qa-2026-11.md)
and this status update on `qa/codex-stage1`; no product code, migrations, deployment or merge.

Reviewed Stage 1 source is `5501d17155642b492dff6293203f0428e7e66320`, base dev
`6c07803c8a248c1b09d98508e0cef922a6a38333`; candidate SCKRL-924 is separately frozen at
`6c0a1a4bf3389cae8bf573dc5a24d45dffb6ceca`. Formatting, forced uncached lint/typecheck/unit checks,
82 dev API tests, default Maestro 10/10 and fault Maestro 3/3 pass with synthetic-user cleanup.
Confirmed recovery findings prevent a source AGREE. Supplemental direct replay also passes 3/3;
candidate profile/Scan unit checks pass 38/38, but its isolated native attempt failed before app
entry (Expo Go server connection), with cleanup confirmed. See the report for the exact council
revisions and votes. Preserve the historical owner decision A and SCKRL-304/312/305 Done states; Stage 1 merge readiness is a separate gate. The ten
actual manual-checklist boxes remain unticked. No SCKRL-925 or subsequent feature starts here.

### Historical checkpoint — Stage 1 merge review

- The owner reported passes for scenarios 01–07. The ten Stage 1 checklist boxes are recorded
  as owner-reported passes. Scenarios 01–06 ran on the local Expo SDK 58 QA build. Scenario 07
  ran on the SDK 57 SCKRL-924 candidate at `0ed75ba`. [Manual QA results](docs/qa/manual/README.md#run-order-and-time)
- Merge target is `dev` at `6c07803` as last verified against origin. The committed tips
  `qa/stage1-gherkin` at `f2a5d47` and `fix/SCKRL-924-household-on-scan` at `0ed75ba`
  each passed a dry merge against that target. The QA branch already includes
  `fix/stage1-F1-F2` at `94df2bb`. The combined candidate still needs verification.
- The QA worktree contains local Expo 58 source and lockfile changes, manual results, and a
  review screenshot. Inspect and preserve the dirty worktree before preparing the merge
  candidate. Review the SDK upgrade as its own change. Keep the worktrees through review.
- Codex releases the local handoff edits to Claude for merge preparation and retains independent
  QA. Flow 15 still needs live F4 household and membership counts, and Flow 55 still needs live F5
  pending-review counts. F3, the household membership race, awaits the Backend/Infrastructure
  Council disposition. Final acceptance remains in review pending that evidence and explicit
  Council votes on the combined revision. [Open QA findings](docs/agents/codex-qa-handover-2026-12-06.md#addendum-f4f6-same-day)
- Claude's first action is to open `sackerl-qa-gherkin`, inspect its staged and unstaged diffs
  and untracked evidence, and identify what belongs in the candidate against current `dev`.
  Once the combined revision is available, coordinate the independent checks and return the
  findings for Council review. Merge, push, and worktree removal require the applicable
  acceptance and owner authorization.

The [shared handoff](docs/agents/codex-claude-handoff.md#historical-stage-1-merge-review)
contains Codex's request, Claude's reply, and the pending candidate work. Record further
Codex–Claude communication there.

### Historical testing/publication checkpoint — 2026-11-02

The owner's latest instruction assigns the remaining testing to the owner using **Claude** and
authorizes Codex to update the handover and **commit/push the current branch**. Codex has published
the source/testing handover and releases implementation/test writing ownership to the owner/Claude;
this checkpoint is the final publication bookkeeping. No further app/device/connected tests ran here.
Use the [Claude testing handover](docs/agents/claude-next-work-package.md), including its ordered
test checklist and ready-to-use resume prompt. Do not return those remaining tests automatically
to Codex. Independent review still applies to any later implementation fixes.

Source-v4 is unanimously ratified after preliminary unanimity, reciprocal Chair review and all
five fresh final Support votes. It accepts the bounded local source/evidence increment only.
The subsequent user-directed testing/publication documentation is a separate revision tracked by
the [publication manifest](docs/qa/sckrl-311-handover-publication-manifest.json); the accepted v4
handover hashes intentionally differ. Implementation, contracts and SQL are unchanged.

Checkout: `feature/SCKRL-311-astra-luna`, reviewed base dev `7547916`. Source/evidence/testing
handover commit **`3e297f39b360a8ffaf9ad6ce098e43013d6a9ff5`** was committed and pushed successfully
to `origin/feature/SCKRL-311-astra-luna` using a TTY on November 2. Git returned exit zero, created
the remote branch and configured tracking; local HEAD and the updated upstream ref matched.
This bookkeeping checkpoint follows that published source commit. SCKRL-311 remains **Review**,
SCKRL-304/406/312 remain Review, SCKRL-908 In Progress, SCKRL-305 Blocked and Stage 1 incomplete.
No hosted installation or UI activation occurred. The October hosted probe is historical only.

The local November 1 replay passes 95 steps/32 inputs; independent QA verified the 98-file archive
and shutdown. Raw evidence stays in ignored
`.env.qa-sckrl311-evidence-20261101/run-zu04vnsp` and is **not pushed**. Code/reports/manifests
are included in this publication; testing from another machine requires separately transferring that synthetic
archive or recording its absence. Credentials remain ignored and are never included in publication.

All delegated writers/reviewers have completed; no test/database job is running. Writing ownership
for the implementation and testing is **released**. The owner's manual Claude takeover starts with
the published checkout/manifest/archive verification, then a fresh read-only target/schema
preflight and preparation of the remaining execution artifacts before any separately authorized
hosted write. No new feature starts from this testing assignment.

The publication documentation snapshot is `SCKRL-311-testing-handover-publication-v5-r2`, SHA-256
`859ae08530ee3603b77865431d818713f25780101b02618b1cb23e7e890fbd5e` (69 entries, one deletion).
B and independent C freshly Supported this exact snapshot after source/hash and scope checks;
Chair integration passes. GitHub connectivity was restored using a TTY and the source push succeeded.
At the owner's subsequent request, [PR #7](https://github.com/redonhalimaj/sackerl/pull/7) is open
from `feature/SCKRL-311-astra-luna` into `dev`, with the validation record and owner/Claude testing
handover documented. No merge or deployment was performed. Use Git history/upstream HEAD for
the latest publication checkpoint; implementation/test writing ownership remains released.

### Historical review continuation — 2026-11-01

The owner requests status during the authorized continuation. All 66 frozen source-v2 entries
still match manifest `d9b1414da2536ba83cc889ad46099a81bac79dd83e73110d8279fb6da4d881b5`.
No delegated sessions survived the intervening session reset, and no preliminary worker votes or
final source acceptance were recorded. Source-v2 remains unratified. SCKRL-311 remains **Review**;
no hosted migration, activation, publication or next feature has started.

The October 24 passing SQL run and independent QA are recorded below, but its temporary raw
artifacts are no longer present. Restore evidence with the unchanged reviewed runner/helper,
then archive the synthetic logs/results in an ignored workspace directory so another temporary
directory cleanup cannot erase the review packet. This is a reproducibility/evidence gap, not a
new product defect. Unchanged app checks and the accepted ordinary simulator run are not repeated.

Before new findings, source-v3 retains voter seats Chair, Astra, A (Backend/Infrastructure),
B (client/web/handover) and C (independent QA). Routes remain Luna A/C `gpt-6-luna`/`xhigh`,
B `gpt-6-luna`/`high`, Astra `gpt-6-astra`/`xhigh` for work review only; root is GPT-6-based with
precise variant/effort unexposed. Root owns integration/archive/status/handover/manifest; C owns
QA reports; owners/reviewers do not edit the implementation they independently accept.
Preserve immutable v1/v2 manifests and proposals; replacement evidence receives a new revision
and fresh votes. No former vote, interrupted task or silence is assent.

Evidence restoration completed with the unchanged runner/helper. The permissioned replay and
durable capture passed; selected archive is
`.env.qa-sckrl311-evidence-20261101/run-zu04vnsp`. Its raw results SHA-256 is
`efa909150f3d978780f1c7d2f6b7592b9e0670096cf46094bfc617b0f0ba4a8f` and archive registry SHA-256 is
`8a0b142dc49881794823bbf848a9a1822e4517663a5cca57c700bfa4c7b9e48c`.
All 95 steps/logs pass, all 32 inputs match and all 98 archived file hashes match. The owned
cluster stopped, its PID file is absent and no PostgreSQL data directory was archived. C inspected
both the archive and originals independently; C did not rerun SQL. The first sandbox attempt
`run-4v3a77e6` is preserved as an initdb/shared-memory permission failure, not a SQL pass.
The reviewed plan-by-default capture wrapper is SHA-256
`ca93893bf80a129eb8f5e9793ba784780fbd99ca70e5487d27f2d72f68eaf361`.

Source-v3 will bind the new durable evidence and updated handover/QA guidance. App/backend source,
the runner and concurrency semantics are unchanged. Historical v1/v2 remain immutable and
unratified; their temporary evidence paths are not current review artifacts. The October 23 hosted
metadata probe is reported history only and must be repeated as part of a future full preflight.
Next: freeze the source-v3 manifest after QA report release, obtain fresh preliminary votes,
perform reciprocal Chair review and collect all five fresh final votes; then record ownership
release and the exact first manual Claude action. Hosted writes and new features remain gated.

V3 preliminary review was not unanimous: B and Astra found undated present-tense references to
the expired October probe. Root corrected both handovers; implementation and evidence remain
unchanged. Source-v4 is frozen at
`2bfc5a157fd747cb90f0f4f3d6127f742ede89dd1a16882e8fa004294152a3c9` (68 entries, one deletion).
Chair/A/B/C/Astra have each freshly Supported preliminary v4 after exact hash checks. Reciprocal
Chair review preserves failed-vs-passed archive evidence, historical-only hosted observations and
all activation gates. Fresh final peer votes are pending on the same unchanged v4 revision;
handover ownership has not yet been released. Earlier v1/v2/v3 remain unratified history.

### Historical checkpoint — 2026-10-24

Recovered after a server restart. The checkout remains `feature/SCKRL-311-astra-luna`, HEAD
`7547916`, with inherited local changes preserved. Codex retains SCKRL-311 local closeout and
handover ownership; no Claude or next implementation has started. SCKRL-311 remains **Review**.

The restart-recovered concurrency helper was SHA-256
`d94fa3a7094767c48be47e4631ad479f35cb80e37267d0a3fb2d094edfbbc7ee`.
It includes isolated synthetic zones, direct result/stock/event mapping assertions and immediate
subtransaction rollback for an unexpected successful zone deletion. Fresh permissioned execution at
`/private/tmp/sckrl311-validation.8b941dfv` reached all 95 steps: only concurrency step 94 failed;
step 95 stopped the cluster successfully, and its PID file is absent. The overly strict requirement
to observe both delete blockers simultaneously was not satisfied. Both placements were observed
blocked by the gate; no successful new-case outcome is claimed for that failed attempt. A corrected this observer with
an A-only lower-zone witness before the second placement, preserving the intended proof. Source
and transaction contracts remain unchanged. The failed evidence is retained for independent review.

The corrected helper is SHA-256
`d8a138c27c8fd98b8667650256d97019dae1ce0e9e6c0af269928ace38767ad1`.
After fresh C/Astra packet Support, the separately permissioned 2026-10-24 replay at
`/private/tmp/sckrl311-validation.a3vvont4` passes all 95 subprocess steps; all 95 logs exist and
all 32 input hashes match. `checksPassed`/`clusterStopped` are true and the PID file is absent.
Result SHA-256 is `5c79d11c6b2e58e462a5136dc24487723656707f1566bddb42580871e0f2967a`.
Nine scenarios comprise the existing eight races plus one combined zone scenario with four
observed-blocker phases. The A-only lower-zone probe proves lower-before-higher locking despite
high-first input, then rolls back before B starts; the final deletion waits on a recorded placement
PID and rejects with `23503` after both placements succeed. Exact stock/event/result mappings
pass. C independently inspected the actual new artifacts and released both formatted QA reports.

The reviewed metadata-only development probe was resumed with sandbox permission and succeeded
over TLSv1.3, binding the expected project/database/user/port and read-only catalog session. The
311 placement/acquisition tables and lineage column are absent; 312 expiry and expiry facts are
present. This limited probe does not establish the full baseline or authorize hosted writes.

No delegated sessions survived the restart. Before new findings, retain the fixed v2 voter seats
Chair, Astra, A, B and independent QA C, with fresh explicit votes only. Resume routes are Luna A/C
`gpt-6-luna`/`xhigh`, Luna B `gpt-6-luna`/`high`, Astra `gpt-6-astra`/`xhigh`; root remains GPT-6-based
with precise variant/effort unexposed. A owns helper corrections if required; C owns QA reports;
B reviews the client/web and connected packet; Chair owns integration, status, manifest and handover.
Run the A/C/Astra review wave within four active sessions; B returns only after a seat completes.

Source-v2 is frozen in `docs/qa/sckrl-311-source-v2-manifest.json`: 66 entries including one
deletion, SHA-256 `d9b1414da2536ba83cc889ad46099a81bac79dd83e73110d8279fb6da4d881b5`.
All entries, format/diff checks, 458 local Markdown targets and the generated map match. Historical
v1 is preserved unratified. The bounded v2 proposal and fresh vote ledger are in the
[current Council record](docs/agents/council-decisions/COUNCIL-20261019-01-placement-source.md).

Next: obtain fresh preliminary/final unanimous votes after reciprocal Chair review. Reuse unchanged successful
2026-10-22 build, focused tests, 18-task cache validation and code-map checks; repeat only checks
affected by subsequent source edits. Hosted target/schema/connected acceptance remain separate.

### Historical continuation — 2026-10-22

The owner requests continuation after the status/handover check. Codex retains writing ownership
for SCKRL-311 local review closeout and preparation of a truthful Claude implementation/Codex QA
handoff. Checkout is `feature/SCKRL-311-astra-luna`, HEAD `7547916`; inherited uncommitted and
untracked work is preserved. No subsequent feature, hosted migration, deployment or publication
is started. SCKRL-311 remains **Review**; Stage 1 remains incomplete.

Before new findings, the source-v2 voters are declared: Chair, Astra, Luna A (Backend/Infrastructure),
Luna B (client/web and connected-execution planning) and Luna C (independent QA). Root is GPT-6-based;
the precise variant and reasoning setting are not exposed. Delegated routes are `gpt-6-luna`/`xhigh`
for A and C, `gpt-6-luna`/`high` for B, and `gpt-6-astra`/`xhigh` for work review only. Complete the
three-Luna wave before invoking Astra; at most four sessions including root run concurrently.

File boundaries: A owns the SCKRL-311 concurrency helper and any necessary synthetic fixture
extensions; B owns client/web corrections if needed and a new development/connected execution
packet; C owns independent QA reports and does not implement source. Chair owns status, Council
bookkeeping, exact-source manifest, handover, generated maps and integration checks. The ratified
placement contract is unchanged. No prior v1 vote accepts revised source.

First actions: verify the inherited HTTP-200-to-502 correction, add the two missing zone-order
cases using observed blocking in the disposable runner, independently review their execution
packet, then execute only with applicable sandbox permission. Refresh affected checks, publish an
immutable v2 manifest and obtain fresh preliminary and final votes after reciprocal Chair review.
Hosted schema/real Auth/PostgREST and mobile activation remain separate gates; a concrete target
and execution packet must precede any hosted authorization request. The accepted ordinary
simulator journey is not repeated.

The Claude package exists but is not yet released: its accepted-source wording and 370-test
snapshot are stale. Five entries differ from the historical v1 manifest, including the package,
QA report and HTTP correction/tests. Refresh these facts before release; do not treat handover
preparation as source ratification or full-ticket completion.

Current verification: integrated `pnpm exec turbo run lint typecheck test` passes 18/18 tasks,
all 18 from matching cache (372 recorded tests: API client 169, web 76, mobile 116, UI eight,
tokens three). B freshly reproduced 58 receipt-client and 12 placement-route tests. Root's fresh
`pnpm --filter @sackerl/web build` succeeds, including both new placement routes, and root
`pnpm format:check` and `git diff --check` pass. These checks do not execute SQL. The historical
v1 manifest will remain immutable; v2 uses a new manifest file rather than overwriting old votes.

### Chair-led continuation — 2026-10-19

The owner requests efficient Council use: the root Chair leads analysis, orchestration, evidence
synthesis and direct Luna instructions. Astra performs brief model routing and participates only
in work reviews. This overrides the broader Deputy coordination duties in the historical policy
below; independent QA, reciprocal review and unanimous acceptance remain required.

The owner's subsequent direction is to finish this work first, then prepare a Claude handoff for
the next program topics, with Claude implementing and Codex providing independent QA. The handoff
is future work; no Claude writer or next feature is started during this SCKRL-311 continuation.

Continuation preserves `feature/SCKRL-311-astra-luna` and its inherited uncommitted source.
SCKRL-311 is **Review**: local implementation and disposable SQL verification are complete;
independent evidence review and exact-source Council acceptance are in progress;
hosted/connected gates remain. The ratified placement v1
contract is unchanged. Current routes:
Astra `gpt-6-astra`/`high` for routing and a fresh `xhigh` session for work review,
Luna A `gpt-6-luna`/`xhigh` for database/fixtures,
Luna B `gpt-6-luna`/`high` for client/web and Luna C `gpt-6-luna`/`xhigh` for independent QA.
Root is GPT-6-based; its exact runtime variant/effort is not exposed. Astra completed routing
before the three-Luna implementation/QA wave. Final source voters are Chair, Astra, A, B and C;
historical design votes are preserved and do not accept the unfinished implementation. Source v1
was not ratified: Astra found malformed HTTP 200 replies forwarded as successful errors, and QA
requested explicit treatment of both missing zone-race cases. B is fixing the HTTP status with
a real SDK/route regression; fresh v2 votes will follow independent QA.

The Chair owns active operating guidance, status, handoff, integration and generated code maps.
Database and API owners have disjoint files; independent QA does not implement their changes.
The separately authorized disposable SQL run passed. Hosted schema installation, connected
acceptance, placement UI and full-ticket completion remain separate gates. The accepted ordinary simulator run is not repeated.

Source integration on 2026-10-19 passes all 18 Turbo lint/typecheck/test tasks (nine cached),
with 370 recorded tests: API client 169, web 74, mobile 116, UI eight and tokens three. Root
format and diff checks pass. Independent QA reproduced 103 focused client and 17 placement web
tests. These checks do not execute SQL. A reviewed, plan-by-default disposable PostgreSQL 14
runner at `supabase/tests/run_sckrl_311.py` passed all 95 subprocess steps after review and separate
sandbox execution permission. Its five databases cover clean/populated installation and 310/406/312
regressions; eight concurrent cases observe actual PostgreSQL blocking. All 32 input hashes match,
all 95 logs exist and the owned cluster is stopped. See [database evidence](docs/qa/sckrl-311-database-review.md).
Independent QA identified missing calendar boundary, multi-zone assignment, post-placement
pagination and save/promote race coverage. Those additions now pass in the replacement final-source
run, `/private/tmp/sckrl311-validation.6yvy7l5d`, with unchanged migration/runtime contracts. The
actual zone-deletion race still covers one zone with deletion winning; concurrent multi-zone
lock ordering and placement winning before a later zone deletion both remain evidence gates
before activation. No full-ticket acceptance is inferred.
The web production build, generated-map check (715 callables, 1,316 relationships, 88 modules, zero
stale files), Python syntax and 367 local Markdown file targets also pass. No hosted write occurred.

### Active Council and roadmap continuation — 2026-10-15

Resumed 2026-10-18 at the owner's request. The saved branch and inherited edits are preserved.
The SCKRL-311 design is in [Council02](docs/agents/council-decisions/COUNCIL-20261015-02-placement.md);
its exact v1 contract is now unanimously ratified after preliminary consensus, reciprocal Chair
review and five fresh final Support votes. Implementation has resumed; no migration execution
occurred during the interruption or the design review.

The owner requests the current root Chair, an Astra Deputy/router and exactly three Luna workers,
with unanimous decisions, issue-dependent streams and review depth scaled to complexity. This
supersedes the earlier Terra proposal and the old fixed specialist/junior roster. Current policy
and review evidence are in [COUNCIL-20261015-01](docs/agents/council-decisions/COUNCIL-20261015-01-astra-three-lunas.md).
The 16-file workflow policy snapshot is **unanimously ratified** after independent QA, reciprocal
Chair review and fresh final Support from Astra and all three Lunas. Formatting, 198 local
Markdown links/anchors across policy and ledgers, and diff checks passed; all 16 frozen hashes
remain unchanged. This is a documentation-only policy acceptance, separate from roadmap delivery.

Actual local baseline is **dev `7547916`**, whose Git history includes the merge of PR #6. The
initial working tree was clean. Current local branch is **`feature/SCKRL-311-astra-luna`**, created
from that baseline for this policy update and the owner's authorized next-roadmap continuation.
The earlier open-PR and feature-checkout descriptions below are historical. No new remote merge,
commit, push or deployment is claimed by this observation.

Ownership: Chair owns this checkpoint and the decision record; Luna A owns canonical workflow,
team and leadership briefs; Luna B owns operating summaries and functional role briefs; Luna C
provides independent QA. Actual delegated routes are Astra `gpt-6-astra`/`xhigh` and the three
Lunas `gpt-6-luna`/`high`. The root is GPT-6-based; its exact model variant/effort is not exposed.

The owner also asks to continue the next program work item. SCKRL-311 is now **In Progress** for
bounded contract refinement and local backend work, with
Luna A as primary Backend owner, Luna B covering Infrastructure/API contracts and Luna C providing
independent QA. The complex Council ratified the exact contract; Luna A is implementing the
transaction/migration/fixtures and Luna B the typed client/web boundary. SQL execution remains
unrun and separate from this design/local-source authorization. The already accepted ordinary simulator run must
not be repeated. SCKRL-304/406/312
remain **Review**, SCKRL-908 remains **In Progress**, and Stage 1 remains incomplete. Full SCKRL-908
completion is not an added prerequisite for bounded SCKRL-311 contract work. No new hosted
migration, provider change, production deployment or scope expansion is authorized here.

### Historical checkout and merged baseline — 2026-10-12

Active checkout: **`feature/SCKRL-908-council-junior`**, created from dev **`a0f5359`** on
2026-10-11 for junior support and a bounded SCKRL-908 source recovery increment. The dev
publication below is the integrated baseline. This follow-up is pushed and open in
[PR #6](https://github.com/redonhalimaj/sackerl/pull/6), targeting `dev` and awaiting the owner's
GitHub review and merge.

The owner requested checkout/pull and a next-session handoff on 2026-10-04. The clean checkout
was switched to **`dev`** and `git pull --ff-only origin dev` succeeded at
**`5ec3a7b6e6b8f629e3b21d524b8e1c909181fc37`**. GitHub confirms
[PR #4](https://github.com/redonhalimaj/sackerl/pull/4) was **merged into dev** at
2026-10-04 17:41:05 UTC. The merge was already present remotely when Codex pulled; Codex did
not perform it. Published source/QA commit: `6a04f82`; publication checkpoint: `8324922`.
[PR CI](https://github.com/redonhalimaj/sackerl/actions/runs/37221312505) passed install,
formatting, lint, typecheck and tests on `8324922`. This is PR-head CI evidence, not a new test
run on merge commit `5ec3a7b`. No deployment or merge into `main` was performed.

**The feature branch is integrated into dev.** Do not recreate PR #4 or continue treating it as
a draft awaiting publication. Integration does not prove the remaining acceptance checks.
SCKRL-304/406/312 retain **Review** and bounded SCKRL-908 **In Progress**; the repo's **Merged**
ticket state requires merge into `main`, which has not happened. Stage 1 remains incomplete.
The owner authorized committing and pushing this documentation closeout on `dev` on 2026-10-11.
The manual iPhone QA follow-up is closed with owner-reported results and release deferrals;
remaining engineering gates and ticket states are preserved. No new feature is started.

### What this session delivered and verified

| Area                                       | Result now in dev                                                                                                                                                                      | Acceptance still open                                                                                        |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| SCKRL-310 / SCKRL-906 foundations          | Review-data prerequisites and deterministic test foundation preserved.                                                                                                                 | Preserve existing contracts/regressions.                                                                     |
| SCKRL-506 recipe expiry eligibility        | Done locally; overdue/unknown-date eligibility and household-calendar regressions included.                                                                                            | No new recipe capability implied.                                                                            |
| SCKRL-304 receipt review / labelled sample | Correctable receipt rows, manual rows, guarded save, persisted review and clearly synthetic sample. Connected corrections/conflicts and bounded native save passed.                    | Remaining failure/navigation/accessibility checks and final acceptance.                                      |
| SCKRL-406 expiry provenance                | Add/Edit declarations, expiry history and owner/member calendar settings. SQL/concurrency, connected tests and bounded native metadata/confirmation/clear/estimated Add passed.        | Full native/accessibility and final acceptance.                                                              |
| SCKRL-312 receipt expiry / Home resume     | Unknown/dated/no-date receipt choices, clean saved Done for now and paginated same-receipt Home resume. SQL/development installation, connected tests and native saved restart passed. | Remaining offline/account/navigation/accessibility checks and final acceptance.                              |
| SCKRL-908 scoped mobile smoke              | Expo Go simulator journeys above and isolated fixture lifecycle exercised.                                                                                                             | Development-build/device and remaining failure/accessibility coverage; broader Stage 1 coverage is separate. |
| Publication                                | 49-file source/evidence increment and handoff committed/pushed; PR #4 merged into dev; PR-head CI passed.                                                                              | Product acceptance follow-up remains; no second PR #4 publication needed.                                    |

**Important visible limitation:** saving a receipt marks its details reviewed; it does **not**
create stock. The owner's screenshots show the expected success message, **Review saved. Items
are not in stock yet.** Continue to placement is disabled because SCKRL-311 atomic placement and
SCKRL-305 placement UI are not implemented. Done for now exits the saved review; Home can resume
it later. Unknown expiry is supported, and review does not invent an expiry estimate.

Validation evidence is in [source QA](docs/qa/sckrl-312-review.md),
[312 database QA](docs/qa/sckrl-312-database-review.md),
[development installation](docs/qa/sckrl-312-development-migration-plan.md),
[406 SQL/concurrency QA](docs/qa/sckrl-406-database-review.md),
[connected QA](docs/qa/sckrl-304-406-312-connected-review.md) and
[native QA](docs/qa/sckrl-304-406-312-native-review.md),
[live HTTP QA](docs/qa/sckrl-304-312-next-http-review.md) and
[native recovery follow-up](docs/qa/sckrl-304-312-native-followup-review.md). Local integration reused all 18 matching
Turbo tasks (314 recorded tests); formatting and code-map checks passed with 671 callables,
1,231 relationships, 83 modules and zero stale files. All 22 accepted source hashes were unchanged
at that baseline closeout. The current source follow-up has the separate evidence snapshot below.

### Remaining QA checks — what “gates” means

These are unverified acceptance checks, not a report that the app is broken or the merge failed:

1. **Navigation/account changes:** native edge-swipe, unsaved edits during account switching,
   and leaving while a save is genuinely pending. Header Back/Keep editing/local discard passed;
   simulator drag failed with `noWindowsAvailable` using both app name and resolved bundle ID.
   The owner reports clean swipe-back returning Home on iPhone Expo Go (2026-10-11).
   Dirty-swipe warning remains unverified: the reported yellow label is a row-state observation,
   not proof of navigation interception. Keep/edit/discard was reported working.
2. **Save failure recovery:** native stale-revision conflict passed: edits retained, no Done for now
   until reload, explicit replacement warning and latest member correction loaded. Ordinary
   readback proves no owner overwrite, duplicate stock or expiry/parser changes. Offline/lost
   response, uncertain outcomes and safe retry still need a reviewed fault-injection path.
3. **Accessibility/device behavior:** full VoiceOver, larger text, focus and keyboard/modal matrix,
   plus standalone development-build evidence. The owner defers VoiceOver and large text to
   [release QA](temp/release-qa.md), accepting the current follow-up for now. These are not executed
   passes; the iPhone Expo Go report supplies bounded physical-device observations only.
4. **Authenticated Next.js routes — bounded pass:** 34 live HTTP checks passed through the real
   bearer-auth handler: authentication rejection, owner/member reads, review expiry writes,
   invalid payload/date rejection, stale revision conflict and stock/parser preservation.
   Missing-resource denial is not cross-household proof; broader browser/cookie/all-route coverage
   is not claimed. The isolated Next server was stopped after testing.
5. **Independent QA and Council acceptance:** review final evidence before changing Review
   to Done. CI success, scoped QA and a merge alone do not satisfy full product acceptance.

All connected and authenticated native fixtures, including the new HTTP and native follow-up runs,
are cleaned up. Exact household and two-user cleanup, absent private login files and controller
exit zero were verified. Only temporary QA simulators were removed; the original remains booted
with its session/data preserved. The first native run's expired final-readback gap remains documented.
No synthetic credentials are tracked.

### Feedback captured for later branches

The full owner wording, proposed routing and unresolved decisions are in [feedback.md](feedback.md).
The Council unanimously supported recording these ideas as discovery only; no implementation
or provider/security decision was approved.

| Owner request                                                                                      | Later refinement / related backlog                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile page and visible user/account icon                                                         | Proposed SCKRL-105; account details/actions need refinement.                                                                                                                                            |
| Signed-in greeting: `Hello, <account name>`                                                        | Proposed SCKRL-207; current profile lacks display_name, so name/edit/fallback contract is pending.                                                                                                      |
| English/German receipt brand/product recognition and automatic categorization, e.g. Colgate/Kinder | 303/309/810 and Stage 2 product identities/locale aliases; uncertain matches must be correctable. Colgate raises non-food recognition versus inventory expansion; brand alone cannot identify category. |
| Shopping/buy session with a list and progress while buying                                         | Related 511 and shopping plans; distinguish planned/picked/bought/stored and reconcile later receipt/photo/manual entry without duplicate quantities.                                                   |
| Alternative product-photo recognition to add acquired products                                     | New discovery beyond 409's existing-item photo evidence; private media, confidence, correction and acquisition confirmation needed. A photo is not expiry or purchase proof.                            |
| Personalized receipt/photo/manual entry options                                                    | Explicit user preferences with available alternatives; no mandatory photo/barcode.                                                                                                                      |
| Private recipe collections shared with friends like Spotify playlists                              | Related 507/508; invitation/ownership/revoke/source-license rules; separate from household inventory access.                                                                                            |
| Family household sharing via mutual approval/code, with proposed geolocation validation            | Related 009; distinguish invitations from true account 2FA. Location purpose/consent/privacy and remote-family alternative remain unresolved; location alone cannot prove membership.                   |

Earlier September feedback is also retained: expiry warnings/reminders, optional product evidence,
personal recipes, swipe polish and optional nutrition/calorie discovery. See the
[original triage](docs/product/phone-feedback-triage-2026-09-13.md) and
[simulator findings](docs/product/simulator-findings-2026-09-29.md). Do not treat every observation
as fixed; only the evidence above establishes completed work.

### Next-session plan and scope

1. Read this checkpoint, `AGENTS.md`, `CLAUDE.md`, `TEAM.md`, the Council workflow and
   [Codex handover](docs/agents/codex-next-work-package.md). Inspect current dev/remote/working tree;
   preserve this local handoff. Continue in Codex with the Council; no Claude takeover requested.
2. Continue the active `feature/SCKRL-908-council-junior` follow-up branch. First prepare bounded
   remaining receipt/expiry QA above and resolve findings, with independent QA and Council review.
   The former native fault tooling is absent and needs freshly reviewed replacements before use.
   Do not reopen the merged PR or start all deferred features.
3. After the applicable prerequisites and Council contract/ADR review, the next receipt-to-stock
   candidate is **SCKRL-311 Backend atomic placement**, then **SCKRL-305 Frontend placement**.
   Transactionality, lineage, expiry attribution, idempotency/recovery and placed-review immutability
   must exist before enabling the placement button; drag and tap alternatives are required.
4. Real acquisition is a separate lane: **SCKRL-308 private media**, **SCKRL-307 acquisition** and
   **SCKRL-309 durable provider OCR**, respecting their contracts/dependencies. Product-photo
   recognition is additional discovery, not delivered by receipt OCR alone.
5. Profile/greeting and the new recognition/shopping/sharing ideas remain future proposals to
   refine into bounded tickets. Stage 2 normalization, Stage 3 buying intelligence and Stage 4+
   recipe sharing keep their program gates; no stage jump or new feature begins from this handoff.

**Access and authorization:** development DATABASE_URL is configured in ignored `.env`; no further
credential disclosure is needed. Only the reviewed 312 migration was applied in this session.
Owner approval to use generated synthetic QA logins against development persists; do not ask again
for that same scope. Any new fixture run must verify hashes, actual dev target, live lease and exact
finally cleanup. Preserve the rotated secret; never print/commit it. No additional migrations,
batch push/history repair, production changes or deployment are authorized by this documentation task.

The historical checkpoints below are retained as evidence. This dev/merge/CI/feedback/next-session
summary supersedes their outdated draft/publication, uncommitted-source and next-feature instructions.

### Historical checkpoint

- **PR publication — 2026-10-12:** the owner authorizes committing, pushing and creating a PR,
  and retains the merge on GitHub. Source/evidence commit `9900c46` is pushed on
  `feature/SCKRL-908-council-junior`; [PR #6](https://github.com/redonhalimaj/sackerl/pull/6)
  targets `dev` and is open for review. No merge or deployment was performed. Publication checks
  passed formatting, lint, typecheck, tests and code-map validation: all 18 Turbo tasks passed,
  15 reused matching cache and the mobile suite freshly passed 116 tests. The unchanged accepted
  source snapshot and separate ordinary simulator acceptance below remain the QA evidence;
  private executors, captures and credentials remain ignored. [GitHub CI](https://github.com/redonhalimaj/sackerl/actions/runs/38264673047)
  passed install/format/lint/typecheck/test on source head `9900c46`; this is separate from the
  later publication-documentation commit and from a merge into `dev`.
  SCKRL-304/406/312 remain Review, SCKRL-908 remains In Progress and Stage 1 remains incomplete.
- **Simulator smoke accepted — 2026-10-12:** the owner requests an actual simulator test before
  moving on and resumes after usage interruptions. The unanimously ratified
  [Council method v4](docs/agents/council-decisions/COUNCIL-20261011-02-simulator.md) ran on the
  accepted current source using a new Expo Go 57.0.9 / iPhone 17 / iOS 26.5 QA simulator.
  Fresh served-source/SDK/singleton/development-origin proof passed before fixture creation or
  login. Actual native owner login, dirty header Back/Keep editing/Discard/canonical reload,
  clean Back, invalid-date inline validation with retained draft, final reviewed edits, saved
  feedback/disabled placement/Done for now and authenticated cold restart/resume passed.
  Saved choices are Milk QA corrected / 2040-02-29, Bread / no expiry date, Apples / Unknown.
  Ordinary authoritative owner/member readbacks match: revision 1→2, same generation/line IDs,
  unchanged parser/raw/money fields, correct expiry actors and zero stock/expiry facts.
  Exact fixture cleanup passed; generated accounts/profile/household/receipt data and private
  login were removed. Only owned QA device `4FE6CDC0-F0DB-49B5-B374-AA7CB1A798F0` and Metro
  PID `11318` were removed; all initial device states/free ports and the original simulator's
  actual Booted state were preserved. Fixture worker PID was `55939`; `83849` was the terminal
  tool session ID. Source and actual evidence remain in ignored `.env.qa-simulator-20261012-v4`;
  the sealed 100-file evidence registry SHA-256 is
  `c9a9376d974af693c163164bbf61d7d90b5313ee6d64a690840cf8489b5c8a75`.
  Frontend, Infrastructure and independent QA inspected the actual evidence/readbacks/cleanup
  and reported no blocker. Some AX snapshots caught transitions; settled paired PNGs supply
  the visual kept-draft and empty-Fridge evidence. **Council result acceptance v1 is unanimously
  ratified** after separate preliminary consensus, reciprocal Chair review and five fresh final
  Support votes on `6258d9d990de63d27de3178be63310c2e35d1a02f1bac0121937e490cbf0d5f3`
  (3,678 canonical bytes). This accepts the exercised ordinary owner flow and exact cleanup;
  SCKRL-304/406/312 remain Review, SCKRL-908 remains In Progress and Stage 1 remains incomplete.
  The completed
  [independent simulator QA report](docs/qa/sckrl-908-simulator-20261012-review.md) recommends
  accepting the bounded ordinary result with no blocking finding.
  Earlier verifier attempts stopped before fixture/login/device and were cleaned; their history
  remains in the Council record. Member UI sign-in, Settings, controlled pending/lost responses,
  dirty account changes, native SDK races, physical gestures, locale/DST and development-build/
  device coverage remain unexecuted in this run. VoiceOver/large text remain release-deferred.
  Whole SCKRL-908 completion is not an added prerequisite for starting bounded SCKRL-311 contract
  work; its existing 202/310/312/406 dependencies, ADR and independent Council gates still apply.
- **Council continuation and junior support — 2026-10-11:** the owner requests the cheapest
  suitable GPT junior for the Chair and all subagents, plus Council development continuation.
  Work is isolated on `feature/SCKRL-908-council-junior` from dev `a0f5359`. Junior support uses
  `gpt-6-luna` / `low`, short task-local context and supervisor review; it has no ticket ownership,
  Council vote or independent QA signoff. The junior produced its own role brief; canonical
  matrices and operating rules are synchronized. Senior defaults remain unchanged.
  This Council reuses recorded available-model fallbacks:
  Deputy/Infrastructure `gpt-6.1-sol` / `xhigh`, independent QA `gpt-6.1-sol` / `high`;
  root model/effort is not exposed. The historical native fault packet/controller/fixture under
  `/tmp` are absent, so the old unratified recommendation cannot be executed from its hashes.
  [COUNCIL-20261011-01](docs/agents/council-decisions/COUNCIL-20261011-01.md) design v1 is ratified
  with explicit Chair/Deputy/Infrastructure/QA/Frontend final Support on the exact recommendation.
  Frontend was added before votes; actual route is the recorded `gpt-6-luna` / `high` fallback.
  Infrastructure reproduced provider ordering defects against unchanged source: 15 failing and
  8 passing mounted-provider tests, including stale initial/refresh/sign-out results and a
  cleaned-up effect callback. The bounded same-contract guard now passes all 23 provider tests.
  Independent QA reproduced the same 15/8 baseline through isolated copies, cleaned them exactly
  and verified unchanged final source hashes. Root's full mobile suite passes 116 tests;
  receipt-client regression passes 51. Mobile lint/typecheck and root formatting pass. Junior
  regenerated the code map: 672 callables, 1,232 relationships, 83 modules, zero stale files.
  Frontend and [independent QA](docs/qa/sckrl-908-source-recovery-review.md) reviewed the final
  source and junior guidance without blocking findings. Separate source acceptance v1 is ratified
  by fresh Chair/Deputy/Infrastructure/QA/Frontend Support on
  `4ca3ae6a88e729b5c98b2756b7ecf1ffa9c7be6c00a796532f3c3b4dac88020b` (6,745 bytes), binding
  14 reviewed files. The increment adds 23 mounted-provider and eight receipt-screen regression
  cases; modeled commit/lost-response schedules are source evidence only. Junior completed the
  role brief, literal renderer-version correction and generated map under senior review.
  At this source checkpoint, changes were local and unpublished; the later simulator and PR
  checkpoints above supersede that publication state. No migration, native build or new product
  feature was started. VoiceOver/large text remain release deferrals;
  native/provider gates and 304/406/312 Review plus 908 In Progress are preserved. Next product
  candidates remain 311 atomic placement, then 305 placement UI after prerequisites.
- **Owner manual-QA closeout — 2026-10-11:** owner reports clean swipe returning Home,
  a light-yellow check label on the edit step and Keep/edit/discard working; they like the iPhone
  options. The manual follow-up is closed at the owner's request. Dirty-swipe warning is not
  established by the label observation. VoiceOver and large text are explicitly deferred to
  [release QA](temp/release-qa.md), accepted for now rather than tested passes. No new runtime
  execution, source change or Council Done vote occurred. Recovery/pending-save/account-change/
  development-build gates remain open; 304/406/312 stay Review and 908 In Progress. Updated
  [phone results](temp/iphone-qa.md), QA record and handover preserve that scope. The owner
  explicitly authorized commit/push of this documentation on dev. No open GitHub issues were
  returned by the repository issue list; closure is this local manual follow-up, not a fabricated
  remote issue closure or completion of all engineering tickets.
- **Remaining gates checkpoint — 2026-10-05:** owner requested validation, then deferred the
  iPhone checks until tomorrow and requested the steps in [temp/iphone-qa.md](temp/iphone-qa.md).
  The owner has Sackerl on a physical iPhone via Expo Go; manual swipe/VoiceOver/large-text results
  are pending. Independent [QA checklist](docs/qa/sckrl-remaining-native-gates-review.md) is pending
  only. A separate QA fault packet is prepared at `/tmp/sackerl-native-fault-fAXZzi`, registry
  SHA-256 `befd5c95b2daf4d5921b0d6ef7d435be5f9d96cfc3e9f70ae9829706632eb6a0`;
  nine offline tests and exact source/SDK/fixture checks passed. It covers bounded read/save
  rejection, committed response loss, pending completion, real Auth refresh/account events and
  instrumented Router back. None of those new native runtime tests has executed. The
  [Council recommendation](docs/agents/council-decisions/COUNCIL-20261004-remaining-native-qa.md)
  remains unratified: literal-body digest was corrected to
  `a1a591e9d17c52aa53de219f281dc5ce0aa102e501736e00e088b19e63dbb743`; fresh exact votes and
  actual served-bundle/source-map/singleton proof are required before login/fault execution.
  Root's fresh simulator again failed Sky drag with `noWindowsAvailable`; no gesture pass.
  QA-device content-size capability was inspected (original value `large`); no setting changed.
  Temporary device `4B17DAA3-0605-40E7-A048-EC320DB6DBBD` was removed with cleanup exit zero and
  original simulator still booted. No new hosted fixture, control server or Metro8082 was started;
  original Metro8081/session/data remain untouched. No new gate closed or ticket state changed.
  Next session: collect owner results, recheck temporary packet presence/hashes, finish exact
  Council review, provision a fresh isolated device/fixture and execute the bounded pending cases.
- **Remaining QA execution — 2026-10-04:** mobile 85 and web 57 tests freshly passed through
  direct Vitest, without Turbo reuse. An isolated real Next server then passed 34 live HTTP checks
  against development with ordinary synthetic owner/member authentication; independent QA accepted
  the bounded HTTP report. A separate native fixture passed invalid-date rejection, valid leap-day
  display, dirty header Back/Keep editing/discard and concurrent-edit recovery. Ordinary member
  advanced review revision 1→2; owner stale save retained its draft and displayed conflict guidance;
  explicit reload warning led to the member correction. Final readback confirmed revision 2 with
  unchanged stock, expiry facts and parser/expiry data. Both fixture runs exited zero with exact
  cleanup; Next stopped and the new QA simulator was removed while the original remained booted.
  Simulator drag failed through both app identifiers, so edge-swipe remains unverified. Offline/
  uncertain outcomes, pending-navigation, dirty account switching and full accessibility/device
  gates remain open. Infrastructure/Deputy supplied reviewed temporary runners/plans; QA independently
  reviews evidence; root executes and integrates docs. All production source hashes remain unchanged.
  No new feature, direct dev push, ticket Done decision or final Council acceptance occurred.
- **Dev next-session handoff — 2026-10-04:** checkout/pull completed at `5ec3a7b`; PR #4
  is confirmed merged into dev and PR-head `8324922` CI passed. User-requested status/handover
  updates summarize implemented work, incomplete acceptance checks, all new feedback and proposed
  follow-up branches. Receipt save versus unimplemented stock placement was explained from the
  owner's screenshots. This is documentation only; no new feature, deployment, merge or ticket
  acceptance was performed. Root owns these two local handoff files; delegated source writers stopped.
- **Draft PR publication — 2026-10-04:** owner requested commit/push and a PR into `dev`.
  Independent QA supported bounded publication: all 22 accepted source hashes remain unchanged,
  the 406 fixture correction is exactly the accepted one-line change, and the 49-file publication
  contains no detected credentials or private fixture assets. Root committed and pushed `6a04f82`.
  Formatting/map checks pass; lint/typecheck/test succeeded with all 18 matching Turbo cache hits
  (314 recorded tests). Existing PR #4 is the target, with current evidence/open gates in its
  description; remote CI still requires verification. Publication is not Done, merge, deployment
  or final Council acceptance. SCKRL-304/406/312 remain Review and bounded SCKRL-908 In Progress.
- **Owner future-enhancement feedback — 2026-10-04:** documentation-only Council triage
  records EN/DE receipt brand/product categorization, a shopping session with purchase tracking,
  alternative product-photo recognition, personalized intake options, private friend recipe
  collections and mutually verified family household invitations with proposed geolocation
  validation in [feedback.md](feedback.md). These remain later-branch discovery; no existing
  feature contract, ticket state or program gate changes. Deputy owns feedback wording;
  Infrastructure reviews privacy/security and QA independently reviews completeness/scope.
  Preferred Deputy/Infrastructure/QA routes are unavailable: actual retained fallbacks are
  `gpt-6.1-sol` xhigh/xhigh/high respectively; root runtime identity/effort is not exposed.
  Backend/Frontend/DevOps are not required for this internal feedback record because no
  implementation, data contract, provider, architecture or deployment decision is made.
  Deputy, Infrastructure, independent QA and Chair unanimously supported documentation v1
  after preliminary consensus, reciprocal Chair review and fresh final votes. Accepted full-file
  `feedback.md` SHA-256: `adfe24cede605012a1c95b0ff789674f80b6754c4903290344cf216dc2d8cf70`.
  Existing-ticket overlap was challenged and resolved by explicit discovery-only wording and
  the broader photo-intake/shopping-session boundaries. Acceptance covers this feedback record
  only; implementation and security/privacy choices remain unapproved and pending refinement.
- **Authenticated native continuation — 2026-10-04:** the owner explicitly approved using
  generated synthetic logins against development Supabase; this authorization supersedes the
  setup-only checkpoint below. Independent [native QA](docs/qa/sckrl-304-406-312-native-review.md)
  supports bounded receipt correction/save, dated/no-date/unknown handling, invalid-date blocking,
  dirty Back/Keep editing, clean Done for now and saved Home resume after a cold Expo Go restart.
  Ordinary authenticated readbacks confirm metadata-only Edit preserves expiry evidence and
  retyping the same date creates user-confirmed provenance without moving the date. A fresh
  supplementary run confirms member expiry clearing with retained history, untouched estimated
  Add remaining unconfirmed, owner London calendar persistence and member read-only Settings;
  a clean screenshot supports the member Settings boundary. Both authenticated fixture processes
  exited zero with exact cleanup, and only their temporary QA simulators were removed; the
  original simulator remains booted. The earlier run's expired final-readback gap is preserved,
  not relabelled as a pass. Remaining gates include native edge-swipe, dirty account switching,
  in-flight/failed/conflicted/uncertain save recovery, full keyboard/VoiceOver/accessibility,
  Next.js middleware and final independent/Council acceptance. Tickets remain Review/In Progress.
  No product source, publication, merge or deployment changed during these native runs.
  Owner profile-page/account-icon and `Hello, <account name>` requests are recorded in
  [feedback.md](feedback.md) as proposed later-branch work, outside this closeout.
- **Branch QA continuation — 2026-10-04:** corrected SCKRL-406 command fixture now captures
  the same item's active fact before checking soft removal (one added line; no product/migration
  change). Root ran the populated suites before and after 312 plus two-session guarded/unguarded
  races; all 26 recorded steps pass and the disposable server stopped. Independent QA accepted
  [database evidence](docs/qa/sckrl-406-database-review.md). Original failed evidence is preserved.
  Development Auth-admin/schema read-only probe passes. The final isolated connected run
  `sckrl-qa-20261004081439810-1f570395` passed all 22 stages and exact cleanup of two synthetic
  households/three test users (process exit zero). This covers real Auth/PostgREST/shared SDK,
  receipt expiry/save/omission/corrections/pagination/conflicts/rollback/isolation, stock provenance,
  confirmation/clear/idempotency/history and owner/member calendar permissions. Prior three failed
  harness runs and their verified cleanup remain recorded separately; no product fix was required.
  Independent QA accepted the [connected evidence](docs/qa/sckrl-304-406-312-connected-review.md).
  Next-route middleware and native flows remain separate gates.
  Original iPhone 17/iOS 26.5 with Metro is running. Native saved-review open, expiry states/help,
  invalid-date save blocking, dirty-back/Keep editing/discard and clean Done for now were observed.
  Only the agent's temporary local draft was discarded; existing saved receipt/stock data was not
  changed. Native coverage is partial, not accepted. Deputy/Infrastructure are preparing a fresh
  separate simulator and isolated native fixtures; preserve the original device/session. Further
  gestures/restart/Add/Edit/Settings/accessibility and final independent/Council review remain open.
- **Isolated native setup — 2026-10-04:** Deputy and independent QA explicitly supported the
  exact prepared device/fixture lifecycle before execution. Root created fresh iPhone 17/iOS 26.5
  `Sackerl QA 44541f02f0` (`A1FDF6D3-CD23-4E4D-8939-FF5724CEF3EE`), installed only the existing
  Expo Go app binary and verified the actual running Auth configuration targets development.
  Original device/session/data remain intact. The previous Metro process had stopped; only the
  local server was restarted, without `--ios`. Synthetic fixture run
  `sckrl-native-20261004085221557-f9d77650` holds two generated accounts, one household, a saved
  three-row unknown-expiry sample and one unconfirmed estimate. Private login file is 0600 inside
  0700 temporary storage; no real credentials are requested. The fresh app is at its signed-out
  login form. Specific GUI transmission approval is pending, as required by the Computer Use
  skill; no credentials have been entered and no native acceptance is claimed. Root requested the reviewed offline finish signal while awaiting approval. The held process
  completed with exit zero; its final records verify household/both-user cleanup and removal of
  the private login file. Guarded device cleanup completed with exit zero and verifies QA-device
  absence and original-device booted state. Fresh original Home still shows the original session,
  one stock item and saved sample. No native login or product mutation was performed. Repeat the
  reviewed isolated setup after explicit GUI-login authorization. Independent QA accepted the
  setup-only cleanup evidence; cleanup is complete for this run.
- **SCKRL-312 development installation — 2026-10-04:**
  [COUNCIL-20261003-01 v1](docs/agents/council-decisions/COUNCIL-20261003-01.md) was unanimously
  ratified with fresh final votes after Chair review. Root immediately verified all four reviewed
  artifact hashes, then executed only the prepared 312 migration in one locked, bounded transaction.
  Baseline recheck, original-column fingerprints/counts, legacy defaults and schema/security
  assertions passed; explicit COMMIT and exit zero were confirmed. A fresh read-only connection
  verifies the installed enum, four columns, validated constraints, exact save function and
  preserved RLS/grants/unrelated receipt functions. All 15 receipts and 3 lines are preserved.
  PostgREST schema reload was notified on commit. No other migration, hosted fixture, migration
  history change, deployment, merge or publication occurred. Independent QA accepted the inspected execution log and postcommit metadata;
  connected/native/406 behavior and Done gates remain open. See
  [execution evidence](docs/qa/sckrl-312-development-migration-plan.md).
- **Development access/preflight — 2026-10-03:** owner added `DATABASE_URL` to ignored `.env`.
  Target binding, client TLSv1.3, accepted SCKRL-310 schema/security and byte-exact receipt RPC
  bodies passed read-only inspection. Initial checksum mismatch was newline trimming in the local
  check, not hosted drift. The SCKRL-312 enum/columns/constraints were absent before installation.
  No credentials or receipt contents were printed.
- **SCKRL-312 disposable replay — 2026-10-01:** root executed 49 successful SQL steps in
  three disposable PostgreSQL 14.20 databases: populated pre-312 upgrade with legacy preservation
  and expiry command assertions; clean replay of all twelve migrations; and populated SCKRL-310
  legacy/command/adversarial regressions against the post-312 schema. Sandbox shared-memory and
  socket restrictions required approved local execution. The server uses only a temporary Unix
  socket, with no TCP listener; no hosted operations occurred. Independent QA2 accepted the
  runner, all logs and unchanged source hashes in [database QA](docs/qa/sckrl-312-database-review.md).
  The disposable server was stopped on 2026-10-02. This closes the local replay prerequisite;
  hosted/connected/native gates remain open. The source acceptance snapshot is unchanged.
  Development access, read-only preflight and bounded installation now pass. See
  [the execution plan](docs/qa/sckrl-312-development-migration-plan.md). SCKRL-312 stays Review;
  connected and native gates remain open.
- **SCKRL-312 migration follow-up authorized — 2026-10-01:** the owner asks Codex to do
  point 1 (apply the prepared development migration after disposable testing). This supersedes
  the earlier no-replay/no-application restriction only for this bounded 312 validation and dev
  upgrade, subject to successful preflight and verified development target. Independent QA2 owns
  disposable local replay; root inspects hosted access/target and owns execution/status. Existing
  local app configs point at the same dev project. At that authorization checkpoint, no real
  database URL was configured and Browser discovery found no session; the owner supplied access
  on 2026-10-03 as recorded above. Production, unrelated migrations,
  deployment, publication and merge remain outside scope. SCKRL-312 stays Review.
- **SCKRL-312 source accepted — 2026-10-01:** all seven Council participants cast fresh
  **Support** votes on [COUNCIL-20261001-01 v1](docs/agents/council-decisions/COUNCIL-20261001-01.md),
  the unchanged 22-file snapshot after reciprocal Chair review. SCKRL-312 moves to **Review**,
  not Done. Receipt review now saves optional unknown/dated/no-date expiry, requires re-review of
  changed included lines, and offers **Done for now** from a clean saved snapshot. Home discovers
  persisted saved reviews with pagination, authenticated same-ID revalidation and explicit Retry.
  Independent [source QA](docs/qa/sckrl-312-review.md) passed 49 focused and 85 mobile tests;
  integration passed 314 workspace tests, all five lint/typecheck gates, formatting, diff and
  code-map checks (671 callables, 1,231 relationships, 83 modules, zero stale artifacts).
  iOS export passed with 1,289 modules. These are source/bundle checks only.
- **Remaining gates and next action:** development SCKRL-312 is now installed. Local clean/
  populated replay and SCKRL-310 regressions pass; independent local database QA accepted that
  evidence. Close connected date/no-date/save/old-client omission/reload and household authorization,
  then native date/keyboard/accessibility/back-swipe and same-receipt app-restart QA. Complete the
  remaining SCKRL-406 connected/native gates and bounded SCKRL-304/908 validation. Placement,
  conversion/idempotency/placed freeze and canonical placed exclusion remain deferred SCKRL-311
  work. SCKRL-304/406/312 stay Review; SCKRL-908 stays In Progress. Actual fallback models are
  recorded in Council decisions; root runtime model/effort was not exposed. Local work remains
  uncommitted at `d550bd1` on `feature/SCKRL-ASTRA`; no deployment, merge or new publication occurred.
- **SCKRL-312 integrated source checks — 2026-10-01:** receipt expiry UI, clean saved Home
  exit and authenticated paginated same-receipt resume are written. Independent review corrections
  preserve unsaved expiry across session refresh, prevent leaving during a save/conflict, use the
  native-stack-supported removal hook, retain Home entries with Retry, and reject stale account,
  focus and household responses. Workspace tests pass **314** (161 client, 57 web, 85 mobile,
  8 UI and 3 tokens); all five lint/typecheck tasks pass and full format check passes. Final
  independent QA and exact Council source votes remain pending, so SCKRL-312 stays **In Progress**.
  No SQL replay/application, connected/native acceptance or publication is implied.
- **SCKRL-312 resumed with Council — 2026-10-01:** root continued the saved mobile
  implementation after Frontend reached its runtime usage limit. Independent QA and Deputy
  identified saved-exit/navigation, stale Home request and visible-helper/copy blockers. Root
  owns receipt route/tests integration; Backend `gpt-6.1-sol` `xhigh` owns only Home route/tests
  corrections. Receipt screen's 17 source tests pass after switching to native-stack-supported
  removal prevention and blocking safe exit during saves/conflicts. Home corrections and final
  independent source QA/Council acceptance are still underway. SCKRL-312 remains **In Progress**.
  No migration application/replay, hosted write, deployment or publication occurred.
- **SCKRL-312 contract ratified — 2026-09-30:** the owner asked to continue. Backend,
  Infrastructure, Frontend, Product, independent QA, Deputy and Chair unanimously supported
  [Council v2](docs/agents/council-decisions/COUNCIL-20260930-01.md) after Product/QA's v1
  wording objection was resolved. The contract persists unknown/dated/no-date receipt choices
  through the guarded review save, transfers entered dates to unconfirmed stock facts, defers
  automatic receipt estimates, and pairs a saved-review Home exit with durable same-receipt
  resume. [ADR-0001](docs/architecture/adr-0001-reliable-food-loop.md), [the product contract](docs/features/sckrl-312-receipt-line-expiry.md)
  and `features.md` now carry the decision; independent documentation QA accepted the corrected
  contracts and focused formatting/link checks pass. SCKRL-304/406 remain Review and SCKRL-308 remains Ready. Preferred specialist
  routes were unavailable; actual configured models and replacements are in the Council record.
  No migration application/replay, hosted write or deployment occurred. Design acceptance does
  not complete SCKRL-312 implementation or its runtime QA.
- **SCKRL-312 implementation ownership — 2026-09-30:** ticket moved to **In Progress** with
  Frontend as primary. Backend `gpt-6.1-sol` `xhigh` owns a bounded additive receipt-line
  persistence, shared-client and web-payload prerequisite; root owns integration/status and will
  start dependent mobile UI only after that contract stabilizes. Independent QA remains separate.
  Historical migrations must remain untouched, and no migration application or replay is allowed.
- **SCKRL-312 Backend source handoff — 2026-09-30:** the additive migration, strict client/web
  expiry payload, old-client omission behavior, SQL fixture source and authenticated pending-review
  list client are written. Backend's focused client/web tests, lint, typecheck and formatting pass;
  independent QA found no blocking source defect and accepted this prerequisite for integration.
  SQL fixtures have **not** been replayed and the migration has not been applied; connected
  correctness remains unverified. Frontend now owns only the mobile review/Home implementation.
  SCKRL-311 must add authoritative placed-state exclusion to pending review discovery before
  placement ships. SCKRL-312 remains **In Progress**, not Review or Done.
- **Codex continuation / Council — 2026-09-29:** the owner asked to continue and explicitly use
  the Council, superseding the prior documentation-only pause for the simulator findings. The
  [ratified priority decision](docs/agents/council-decisions/COUNCIL-20260929-02.md) selects a
  bounded BPA refinement of receipt-line expiry (provisional SCKRL-312) and the SCKRL-305
  post-save exit/return journey. That documentation is complete in [the product brief](docs/features/sckrl-312-receipt-line-expiry.md)
  and `features.md`, with independent documentation QA. The next action is a
  Backend/Infrastructure/Frontend/Product/QA contract
  Council. That later Council must settle date states, guarded-save versus placement ownership,
  and stock expiry provenance before SCKRL-311 implementation; SCKRL-311 precedes SCKRL-305.
  SCKRL-308 remains Ready as a separate private-media lane before SCKRL-307/309. Council votes
  were unanimous on sequencing only; no application, schema, hosted or migration work was
  authorized or accepted by this decision. Preferred Deputy/Product/QA model routes were not
  available; explicit `gpt-6-sol`/`gpt-6-luna` fallbacks are recorded in the decision.
- **Latest owner simulator test — 2026-09-29, 18:43–18:45:** three owner-supplied screenshots
  show the labelled sample in **Review 3 items**, the Milk edit sheet, and all three rows marked
  **Reviewed** with **0 needs review** and the message **Review saved. Placement will be available
  in a later step.** The previous sample-entry obstacle is superseded: the owner reached the editor.
  This is owner-observed runtime evidence of sample loading, opening the editor, marking rows
  reviewed and a UI-reported successful save. Persistence after reload/reopening and independent
  end-to-end verification have not been demonstrated; no field-value correction is evidenced.
- **Open findings from this test:** the owner likes the edit interaction but considers it incomplete.
  The edit sheet exposes name, quantity/unit and category, but **no expiration date**. Expiry entry
  is an important owner requirement and remains an unresolved receipt-flow product gap; do not
  equate the existing SCKRL-406 stock Add/Edit expiry support with receipt-editor coverage.
  After saving, the owner reports being **stuck**: **Continue to placement** is disabled and the
  screen says storage placement is unavailable. This matches the current SCKRL-304 boundary and
  unimplemented SCKRL-305 continuation, but the receipt-to-stock journey remains incomplete.
  The scrolled screenshot also shows content beneath the status/Dynamic Island area; retain this
  as a visual observation for later validation, without claiming its cause is established.
- **Earlier test disposition (superseded for planning by the continuation above):** update
  **only `status.md`**; do not fix or implement anything from those findings in that pass. No new
  tests, database operations or application edits were performed for that documentation update.
  SCKRL-304 and SCKRL-406 remain **Review**;
  SCKRL-908 remains **In Progress**. Later QA still needs save persistence after reload, correction
  and failure/conflict coverage, and native keyboard/accessibility/layout checks. Resolve receipt
  expiry entry and the placement continuation scope before claiming a complete receipt journey.
- **Development sample receipt — 2026-09-29:** the owner's development database has no parsed
  receipt available for editor QA. Council [COUNCIL-20260929-01](docs/agents/council-decisions/COUNCIL-20260929-01.md)
  ratified a bounded SCKRL-304/908 addition: development-only **Scan → Load sample receipt**.
  It saves clearly labelled Milk/Bananas/Bread parser rows through the signed-in household's
  existing authenticated commands, then opens the real review screen. No stock is added.
  Root implemented Scan/helper/tests; Deputy and independent QA use explicitly configured
  `gpt-6-sol` / `high` fallbacks because the preferred GPT-5.5 routes are unavailable; underlying
  runtime identity is not exposed. [Independent source QA](docs/qa/sckrl-304-sample-review.md)
  supports Review, with 16 focused tests, lint and typecheck independently passed. Final mobile
  suite: 55 tests pass. Code map: 649 callables, 1,177 relationships, 82 modules; zero stale files. iOS export
  passes (1,287 modules). Expo restarted on iPhone 17 Pro at `exp://127.0.0.1:8081`.
  The latest owner screenshots above provide partial connected review/save and native rendering
  evidence; independent connected validation, reload persistence and full accessibility remain open.
  Retries retain the same attempt/receipt within the mounted Scan session; reopening preserves
  edits. An uncertain create is reconciled by its marker and never automatically repeated.
  Restarting the app loses this in-memory recovery state. No migrations, hosted configuration,
  deployment or stock mutations were performed. This increment is local and uncommitted;
  SCKRL-304/406 stay **Review**, SCKRL-908 stays **In Progress**, SCKRL-308 has not started.
- **Publication completed:** `5f3c395631ae97ad9b0c12c5dd9750f55be62ce3` on
  `feature/SCKRL-ASTRA`; [draft PR #4](https://github.com/redonhalimaj/sackerl/pull/4) targets `dev`.
  GitHub CI passed for that published commit. The sample increment above is not in the PR yet.
- **Branch publication authorization — 2026-09-29:** the owner explicitly requests committing
  this branch and opening a PR into `dev`. This supersedes earlier no-stage/no-commit/no-push
  restrictions for this publication only. Target branch: `feature/SCKRL-ASTRA`; prepare a draft PR
  because SCKRL-304/406 remain Review. No merge, deployment, migration application or hosted
  configuration is authorized. The commit includes the accumulated reviewed source, docs and
  simulator work, preserving the user's staged Obsidian configuration.
  Pre-publication checks: 218 workspace tests pass (3 token + 8 UI tests from Turbo cache;
  124 API-client + 39 web + 44 mobile tests executed), all five lint/typecheck tasks pass,
  full format check and code-map check pass (zero stale files). Format exclusions now cover local
  tool/editor state and Expo-generated declarations. Inspect Git/GitHub for the resulting commit
  and draft PR; these checks do not close the recorded runtime/native gates.
- **Active continuation — 2026-09-29:** the owner requests the next session in **GPT/Codex**,
  not Claude. [Codex handover](docs/agents/codex-next-work-package.md) is authoritative; the old
  Claude next-work package is superseded. The earlier documentation-only handoff is superseded
  by the bounded sample increment above. Inspect the actual tree and preserve its local edits.
  SCKRL-308 remains the next foundation candidate after the owner can test review; preserve all gates.
- **Owner QA findings — 2026-09-29:** [simulator findings](docs/product/simulator-findings-2026-09-29.md)
  records missing reset email/cooldown, incomplete account recovery, expected simulated Scan-to-empty
  review, the missing practical editor QA path, calendar Settings rendering, Home header overlap
  and misleading zero-dinner shopping copy. These screenshots do not close the 304/406 QA gates or
  establish that password recovery worked. No application changes were made for this findings pass.
  Prior [phone feedback](docs/product/phone-feedback-triage-2026-09-13.md), including notifications,
  remains routed to its tickets. The [readable roadmap](docs/product/notion-program-roadmap.md) is
  refreshed to show 304 in Review; Notion publication remains blocked by its last reported block limit.
- **SCKRL-304 source checkpoint — 2026-09-28:** the receipt review screen is **Review**, not Done.
  [Council decision/votes](docs/agents/council-decisions/COUNCIL-20260928-02.md) records the accepted
  v2 behavior and v3 ownership transfer. Deputy `gpt-5.5` xhigh coordinated, Frontend
  `gpt-5.6-luna` high saved partial route/helper code then hit its usage limit, and root completed
  implementation/integration after unanimous ownership approval. Root's specific runtime route and
  effort were not exposed; preferred Chair route remains `gpt-6-astra` xhigh. Independent QA
  `gpt-5.5` high authored [the source review](docs/qa/sckrl-304-review.md), with no application edits.
- **Delivered:** Scan routes a persisted receipt ID to `/receipt-review/[id]` and discloses simulated
  capture. Review loads the active generation, edits effective fields, explicitly approves/excludes
  rows, adds manual rows, saves full generation/revision-guarded payloads and preserves drafts on
  failures/conflicts. Persisted manual rows use database IDs. No-generation receipts offer refresh
  and manual grocery entry; placement remains visibly disabled and performs no stock writes.
- **Current validation:** 44 mobile tests across 7 files pass (24 new review/Scan cases); independent
  QA separately reran all 24 focused cases and mobile typecheck. Mobile lint/typecheck, focused
  formatting, diff checks and iOS export (1,286 modules) pass. The Obsidian map has 645 callables,
  1,164 relationships and 81 modules; zero stale files. Workspace-wide checks from the earlier 406
  checkpoint remain historical; only mobile code changed for 304 and those checks were not rerun.
- **304 remaining gates:** independently validated connected review persistence, stale conflicts and
  generation behavior, plus native/device visual and accessibility review (modal, keyboard, touch
  targets, empty/error states). September 29 owner screenshots now show sample loading, the edit
  sheet and a save-success message, but do not close these gates. This does not make SCKRL-304
  depend on finishing placement ticket SCKRL-305; the complete receipt journey still needs placement.
- **Next assistant package:** [future GPT/Codex session](docs/agents/codex-next-work-package.md).
  It carries source evidence, simulator findings, notification/product requests, SCKRL-308's local
  foundation scope and a resume prompt. Future sessions must keep this package, status and the
  Obsidian map current. No Claude work or mandatory back-and-forth is expected. SCKRL-308 remains
  Ready until claimed after Council review; no ticket state changes result from this handover edit.
  No migration application/replay, hosted configuration, deployment, commit, merge or 407/408 work
  is authorized outside the bounded publication exception above. Earlier work was staged/untracked;
  inspect the current index and commit rather than assuming the pre-publication layout persists.
- **Council workflow setup — 2026-09-28:** user-requested operating-model change, documentation
  only. The specialist group is **The Team**; Deputy `gpt-5.5` xhigh coordinates detailed work;
  the root assistant is Chair with preferred route `gpt-6-astra` xhigh (no running-model switch
  is claimed). Deputy, independent QA/process reviewer `gpt-5.5` high and Chair unanimously
  ratified v1 after reciprocal review; both reviewers completed their assignments. Root owns
  integration and status. All 71 policy links, four roster tables, focused formatting and diff
  checks pass; application tests were not rerun for this documentation-only change. See
  [Council workflow](docs/agents/council-workflow.md) and
  [decision/votes](docs/agents/council-decisions/COUNCIL-20260928-01.md). Product ticket states and existing
  migration/deploy/commit/merge restrictions are unchanged; SCKRL-406 remains Review.
- **Checkpoint 2026-09-27:** SCKRL-406 remains **Review**. Backend (`gpt-5.5`, xhigh)
  and Frontend (`gpt-5.6-luna`, high) completed their implementation; root completed integration.
  Independent QA (`gpt-5.5`, high) and integration review (`gpt-5.6-sol`, xhigh) accepted the
  corrected source. This is not full runtime acceptance. This historical 406 checkpoint is
  superseded for ownership by the current Codex handover above; its remaining runtime gates still apply.
- **Implemented:** Add separates untouched/blank-fallback estimates from typed, confirmed user
  dates and estimates from the household-local day. Edit omits untouched expiry, guards explicit
  changes including a null prior fact, and clears expiry plus other fields in one atomic PATCH.
  Calendar Settings is owner editable and member readable; all three mobile recipe consumers
  and web suggestions use the household zone, preserving Vienna as the default.
- **Review corrections:** null optimistic expectations, stale/no-date confirmation guards,
  honest confirmation of unknown-origin dates, declared-estimate classification, confidence
  rounding before retry comparison, sequence-ordered history, and nullable web metadata.
  Trigger/origin refinements and all three product decisions are recorded in the contract/ADR.
- **Member-read correction completed:** profile lookup resolves an owned household first, then
  membership, and derives the role from the actual owner. The pending migration adds household
  member SELECT access while preserving owner-only calendar updates. `ensureHousehold` reuses
  the member's household; 20 profile tests and independent source review pass.
- **Evidence:** 194 workspace tests pass, as do all five typecheck and lint tasks. Final iOS cold
  export passes (1,284 modules). The refreshed Obsidian map has 607 callables, 1,110 relationships,
  78 modules and zero stale files. See [independent QA](docs/qa/sckrl-406-review.md) and the
  [shared ledger](docs/agents/claude-work-package.md) for evidence and its limits.
- **Runtime gate:** neither pending migration may be applied anywhere this session. Corrected SQL
  is therefore unexecuted; Claude's historical database evidence below predates the corrections.
  The owner confirmed the fixture error occurred in hosted Supabase; which migrations they have
  applied is still unverified. Codex has applied neither migration. Hosted PostgREST/Auth and
  authenticated simulator journeys remain unverified. The new consumers
  need the migrated schema; no compatibility with an unmigrated application database is claimed.
- **SQL error explained:** the adversarial suite expects a synthetic household from the legacy
  seed. It now checks prerequisites before writing and reports setup instructions. These suites
  belong in a disposable database, with the seed before migration 406; do not add fixture IDs
  to real household data. See [SQL test instructions](supabase/tests/README.md).
- **Next:** establish the actual hosted migration state, then obtain authorization for disposable
  SQL replay and complete authenticated Add/Edit/Settings QA before considering Done. No deployment,
  migration application, commit, merge or SCKRL-407/408 work occurred in this session.

### Position in the development program

- **Stage 0 is complete locally:** product truth, journeys, architecture and measurement are
  recorded; the Obsidian code overview is maintained alongside implementation.
- **Stage 1 — reliable food loop is in progress:** the foundation and prototype exist;
  SCKRL-310 review data and SCKRL-506 recipe eligibility are Done locally. SCKRL-304 review UI,
  SCKRL-406 expiry provenance and SCKRL-312 receipt expiry/saved continuation are Review.
  SCKRL-312 has unanimous Council source acceptance, 314 passing workspace tests and accepted
  disposable SQL replay evidence and verified development installation. Connected/native QA remain open;
  SCKRL-908 simulator/device coverage remains In Progress.
- **Next delivery milestones:** close connected/native
  review/expiry/exit/restart QA for 312 and the independent 304/406 gates. On later branches, advance
  SCKRL-311 atomic placement and SCKRL-305 mobile placement. Their expiry/provenance/continuation
  design is already ratified; placement implementation is not complete. SCKRL-308 private media
  remains Ready in a separate lane before SCKRL-307 real capture and SCKRL-309 provider OCR.
  Warnings, snooze and reminders remain separate tickets. SCKRL-308 has not started.
- **The internal mobile alpha is not yet complete.** Real receipt-to-stock recovery, device and
  provider evidence, reminders and release checks still gate the beta and Stage 1 exit. Stages
  2–7 remain planned: learning data, buying intelligence, personalized recipes, storage assistance,
  nutrition safeguards and adjacent household domains. Local Done does not mean merged or released.
- **Notion roadmap:** [prepared locally](docs/product/notion-program-roadmap.md) from the program
  and live ticket table. Target: [Sackerl](https://app.notion.com/p/Sackerl-05812383fdeb466391e5613d9d5f3c9a).
  The local Notion MCP configured in ignored `.mcp.json` was successfully connected on 2026-09-27;
  parent-page and child-content reads passed. Creation of the prepared child roadmap (8 stages,
  3 delivery checkpoints, 11 queued tickets) was rejected by Notion with HTTP 403
  `restricted_resource`: the workspace has used all free blocks (`block_creation` limit).
  Publication remains pending workspace capacity, not authentication. No existing pages or
  databases were changed. Once capacity is available, check for an existing roadmap before retrying.

This checkpoint and the live ticket table supersede older dated handoff instructions below.
The [session handoff rules](docs/agents/codex-claude-handoff.md) preserve one writer and shared
QA evidence. The active [GPT/Codex package](docs/agents/codex-next-work-package.md) supersedes the
old Claude assignment. No development ticket starts merely because this checkpoint exists.

### Accepted implementation batch — 2026-09-13

SCKRL-310 is Done locally after Backend implementation, Infrastructure acceptance, independent
SQL QA and final integration review. No live Supabase migration, deployment or device validation
was performed. Apply the migration before running these new receipt APIs against dev Supabase.

- Delivered versioned atomic parse promotion, consistent review snapshots, durable corrections,
  explicit approval/ignore state, manual lines, optimistic conflicts and nullable financial fields.
- Reprocessing cannot replace a saved review. Deliberate reset/merge is deferred to SCKRL-309/304.
- Validation passed: 102 automated tests, workspace typecheck/lint/format, Next production build,
  clean/populated PostgreSQL migration replay, legacy preservation and both SQL command suites.
  SQL QA found and verified fixes for legacy defaults on manual lines and post-review reprocessing.
- The command fixtures now roll back their own synthetic data. Root verified the fixture-hygiene
  follow-up with strict null-failing assertions. See `supabase/tests/README.md` for repeatable commands.
- Owners/reviewers: Backend GPT-5.5 xhigh (`s310_backend`), Infrastructure GPT-5.5 xhigh
  (`s310_infra_review`), QA GPT-5.5 high (`s310_qa`), integration GPT-5.6-sol xhigh
  (`s310_contract_review`). Existing SCKRL-906/planning changes were preserved.
- Contract: `docs/features/sckrl-310-receipt-review-data.md`. Migration:
  `supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql`.
- SCKRL-020 is Done locally. The phone feedback is classified and routed in
  `docs/product/phone-feedback-triage-2026-09-13.md`, `features.md` and the backlog below.
  Independent QA accepted the reconciled immediate SCKRL-506 scope and staged follow-ups.
- SCKRL-506 is Done locally after independent GPT-5.5 QA and GPT-5.6-sol integration acceptance.
  Recipe scoring excludes past, missing and invalid dates from coverage and all matched IDs,
  suppresses zero-coverage lists, and uses an explicit Europe/Vienna pilot calendar. No schema
  change or automatic stock removal is involved. Source/confirmation labels remain SCKRL-406/407.
- Final regression evidence: 122 workspace tests pass, including 29 recipe tests; workspace
  typecheck/lint and focused formatting pass. Full format:check still flags unrelated local
  `.claude/settings.local.json` and `apps/mobile/expo-env.d.ts`; those files were preserved.
  No live device or Supabase validation is claimed for the recipe fix. See
  `docs/qa/sckrl-506-recipe-expiry-qa.md` and `docs/features/sckrl-506-recipe-expiry-eligibility.md`.
- SCKRL-025 is Done locally after independent QA. Open `docs/code-map/Sackerl Code Map.md` in
  Obsidian. Human flow notes and generated caller/callee references cover 577 callables in 77
  modules. All 88 notes passed structural/source-link review; 2,419 wikilinks resolve and the
  generated index has zero stale files. Run `pnpm code:map` after source changes, then
  `pnpm code:map:check`. Recipe flow notes already include the new eligibility gate.
- SCKRL-304's documented SCKRL-020/310 prerequisites are met locally; the review screen is Ready,
  not implemented. Apply the SCKRL-310 migration before connected dev review testing.
  Next priority: SCKRL-406 expiry provenance, then SCKRL-407 warnings and SCKRL-408 snooze semantics.
- The staged Expo upgrade and other concurrent user changes are preserved. No commit, merge,
  deployment or live migration was performed in this batch.

Completed resumed batch (2026-09-11): SCKRL-906 is Done locally after independent QA and
integration review. GPT-5.6-luna high completed the implementation; GPT-5.5 high independently
accepted the deterministic web/mobile harness. The earlier partial-review gap is resolved.

- Mobile tests now mount and rerender the actual screen component through React, verify visible
  copy and conditional illustration behavior, unmount renderers, and restore test globals.
- Local QA passed: mobile 5 tests, web 1 test, app lint/typecheck, root tests (75 total across
  packages), root typecheck, and both empty-suite probes failing with exit 1 as intended.
- Added exact React 19.1.0-compatible renderer/type dev dependencies and matching lockfile entries.
  This validates deterministic component behavior with native host mocks, not native device or
  provider journeys. Existing renderer/Vite deprecation warnings are non-blocking.
- [Harness documentation](docs/qa/application-test-harness.md) records accepted scope and commands.
  Changes remain local and uncommitted; no merge, deployment, migration, or remote service change.
- Resume from the next bounded ticket, not the SCKRL-906 gap or the product-plan review. Prioritize
  SCKRL-310 review data and SCKRL-406 expiry contracts, with SCKRL-308 media as a separate lane;
  SCKRL-907/908 supply follow-on API/mobile journey coverage. SCKRL-020 still requires owner findings.
  No subsequent ticket was started in this batch. The 2026-09-09 notes below are historical evidence.

Historical implementation batch (2026-09-09, superseded by completion above): SCKRL-906 was Review (partial; not Done). The user requested a small
batch using the remaining session allowance, then a durable handoff for continuation after reset.
One ticket only is authorized for this batch; do not automatically start the next ticket.

- Primary owner: QA, GPT-5.5 high (`s906_qa`), independent acceptance review.
- Implementation support: DevOps, GPT-5.6-luna high (`s906_implementation`).
- Scope: deterministic web/mobile application test harness, meaningful provider-free behavior
  tests, empty-suite failure, CI/local commands, and fixture/device-tool documentation.
- Excludes receipt features, migrations, provider setup, production deployment, and device journeys.
- Resume rule: inspect the working tree and `docs/qa/application-test-harness.md` if present; verify
  completed criteria before continuing. Do not repeat the product-plan audit or mark SCKRL-906 Done
  until independent QA and integration review pass. Save partial progress as Review/QA if needed.
- There is no automatic restart scheduled. Continue from this file when the user returns after reset.

Batch handoff — work stopped intentionally after independent QA:

- Delivered strict `vitest run` scripts for both apps; a real `/household` route rejection test;
  three Add item normalization tests; two shallow mobile shell checks; mobile JSX test configuration;
  and [harness instructions](docs/qa/application-test-harness.md). Add item uses the extracted helpers
  with unchanged behavior. No dependencies, lockfile, migrations, or remote services changed.
- Independent QA: web 1 test and mobile 5 tests pass; both apps' lint/typecheck pass; empty-suite
  probes exit 1; root `pnpm test` includes both apps and passes. Only local deterministic evidence
  is claimed; no device, provider, or CI-server run occurred.
- Remaining acceptance criterion: render a real mobile component through a proper React test
  renderer/harness and verify user-visible behavior or interaction. Directly calling the component
  and inspecting child positions is insufficient. Finish this first after the allowance resets.
- Resume: preserve current uncommitted review and implementation files; complete the mobile test
  harness criterion, rerun focused checks, obtain independent QA, then mark SCKRL-906 Done only if
  accepted. Do not reopen the broad product review. SCKRL-907/908 retain their SCKRL-906 gate.
- No additional ticket was launched. The next data/media work remains SCKRL-310/406 and SCKRL-308
  after this bounded harness follow-up; SCKRL-020 still needs actual owner findings.

Planning review (2026-09-09): the user requested three GPT-5.5 xhigh reviewers to reassess the plan
with mobile as the highest priority. The integrated
[mobile-first delivery review](docs/product/mobile-first-delivery-plan.md) defines internal alpha,
mobile beta, and web-companion checkpoints. `PROGRAM.md` now reflects that sequencing. This review
changes no implementation ticket states: SCKRL-020 still needs actual owner findings, and the
accepted SCKRL-021 through SCKRL-024 artifacts remain complete. Required ticket refinements and
new correctness/release work are listed in the review before implementation begins.

Resume checkpoint for this review:

- All three requested GPT-5.5 xhigh reviewers have returned their product, implementation, and
  QA assessments. The integrated decision is saved in the delivery review; review work is complete.
- Planning documents are saved locally; no application code, migrations, or remote environments
  were changed by the integrated planning work, and no implementation ticket was marked Done.
- Start engineering with SCKRL-906 (primary owner QA), then the SCKRL-310/406 data contracts and
  SCKRL-308 media work under separate ownership. Refine correctness and release follow-ups listed
  in the delivery review before implementing them.
- Do not repeat Stage 0's completed document audits. SCKRL-020 remains open for actual owner
  observations; those observations have not been supplied or invented by this review.
- Verification on 2026-09-09: `pnpm test` and `pnpm typecheck` returned success with Turbo cache
  hits. Test logs report 69 shared-package tests and zero mobile/web test files. This is not fresh
  device, real OCR, database integration, or release evidence.
- Review findings requiring early action: simulated receipt input; non-atomic parsed-line
  replacement; snooze changing expiry; whole-lot recipe removal; missing application journey tests.
- The one-time reviewer model override does not change `TEAM.md`. Follow its normal routing when
  starting new implementation tickets unless the user directs otherwise.

SCKRL-001 has been completed locally. The repo now has a pnpm/Turborepo monorepo scaffold with web, mobile, shared packages, environment documentation, ignored local env-file rules, lockfile, and CI.

The Phase 2 product handoff is now available in `Design/Phase 2/sackerl phase 2`. It includes the visual source `index.html`, engineering handoff docs, mobile and desktop screen source, and a six-slice delivery order. Treat Phase 2 as the active product-screen source. The older `docs/design/initial-design-overview` remains the Phase 1 design-system reference used for SCKRL-002 through SCKRL-007.

When a new session starts, read these files first:

- [AGENTS.md](AGENTS.md)
- [CLAUDE.md](CLAUDE.md)
- [PROGRAM.md](PROGRAM.md)
- [TEAM.md](TEAM.md)
- [epic.md](epic.md)
- [features.md](features.md)
- [status.md](status.md)

Immediate next step for Slice 1:

1. SCKRL-020 triage, SCKRL-025 code map and SCKRL-506 recipe gate are Done locally. Continue from accepted `docs/product/phone-feedback-triage-2026-09-13.md`; do not repeat those audits.
2. Use the accepted Stage 0 artifacts: `docs/qa/done-ticket-truth-audit.md`, `docs/qa/core-journey-test-matrix.md`, `docs/architecture/adr-0001-reliable-food-loop.md`, `docs/product/stage-0-product-truth.md`, and `docs/product/measurement-plan.md`.
3. SCKRL-906 is Done locally; use its accepted harness for SCKRL-907/908 follow-on coverage and future receipt tests. Do not repeat the harness setup.
4. SCKRL-310 review data is Done locally. Establish SCKRL-406 expiry provenance, followed by SCKRL-311 atomic placement; develop SCKRL-308 private media as a separate workstream. Give each ticket one primary owner and serialize overlapping migration work.
5. SCKRL-304 is Ready after SCKRL-020/310 acceptance; it has not started. Keep SCKRL-305 blocked until SCKRL-304 and the SCKRL-311 backend placement command are Done.
6. Implement SCKRL-307 after SCKRL-308 publishes the upload contract, and implement SCKRL-309 after private media exists. Do not claim a production receipt loop until real acquisition, storage, OCR, review data, expiry provenance, atomic placement, and mobile placement have acceptance evidence.
7. Keep the web companion secondary; touch web only for API/route support until the mobile reliable food loop is production-grade.
8. Keep the new dev Supabase API secret out of chat; add it only to ignored local `.env` files if future runtime QA requires it.

Pause handoff for next session:

- Work continued on 2026-05-31 after local preview. SCKRL-100 and SCKRL-101 were accepted locally on laptop browser and Expo Go after fixing the UI package React version mismatch and native/web paper-bag runtime issues.
- SCKRL-102 is Done locally after user Expo Go QA and signed-in runtime QA. The screen supports default selected zones, deselection, custom place entry, disabled empty continue state, auth return-to-storage-zones, and signed-in household zone persistence through `households.zones`.
- `supabase/migrations/20260531110000_sckrl_102_household_zones.sql` was applied to the dev Supabase project on 2026-05-31.
- SCKRL-201 is Done locally. The migration was applied to dev Supabase on 2026-05-31; live PostgREST checks confirmed 10 category seed rows and that `zones`/`items` exist behind RLS. Local temporary Postgres replay confirmed zone sync and item insert constraints.
- SCKRL-202 is Done locally and merged into `dev` via PR #3 at `https://github.com/redonhalimaj/sackerl/pull/3`; scope is REST endpoints for item list/filter, single create, batch create, update, and soft delete. Authenticated runtime QA passed against the dev Supabase project on 2026-06-01 with an isolated QA user that was deleted after validation.
- SCKRL-203 is Done locally after implementing the mobile Home dashboard hero on 2026-06-04 and user visual QA acceptance in Expo Go on 2026-06-05. Focused mobile typecheck, lint, tests, Expo export, and local static HTTP smoke check passed.
- SCKRL-204 is Done locally after implementing the dashboard Expiring soon card on 2026-06-05 and user Expo Go visual QA acceptance on 2026-06-05. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed.
- SCKRL-205 is Done locally after implementing the dashboard Storage grid on 2026-06-05. Initial user Expo Go visual QA showed the empty "No storage zones yet." fallback, so the dashboard now falls back to Fridge, Pantry, Basement, and Freezer when no normalized or household zone keys are available. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed after the fallback patch; user Expo Go visual QA accepted the default four-card empty state on 2026-06-05.
- SCKRL-211 is Done locally after implementing the Stock tab storage detail screen on 2026-06-05. Focused mobile typecheck, lint, tests, Prettier check, Expo export, approved local HTTP smoke checks for `/` plus `/stock?zone=fridge`, and user Expo Go visual QA passed.
- SCKRL-212 is Done locally after implementing the manual Add item screen on 2026-06-05. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed after a manual item was created and appeared in the Fridge detail list.
- SCKRL-213 is Done locally after implementing the Stock item detail/edit bottom sheet on 2026-06-05. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed after the sheet opened from an item row and a save edit renamed `Cucumb R` to `Cucumber`.
- SCKRL-401 is Done locally after implementing the Expiring tab on 2026-06-05. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed after `Test Cucumber` appeared in the expiring list, `Snooze 2d` moved it outside the 14-day window, and the empty state rendered correctly.
- SCKRL-405 is Done locally after implementing shared category-and-zone expiry estimation on 2026-06-05. API-client typecheck/lint/test/build, mobile typecheck/lint/test, Expo export, and user Expo Go runtime QA passed after Produce in Fridge estimated 6 days and Produce in Freezer estimated 180 days.
- SCKRL-006 and SCKRL-007 are Done after screenshot-based visual QA passed with local Chrome rendering on 2026-06-01. SCKRL-006 received a small design-route CSS fix to prevent mobile viewport overflow on `/design-paper-bag`; SCKRL-007 was validated against the existing Expo web export with a fake local-only session.
- Work paused on 2026-05-30 after env-file cleanup. `.env.dev`, `.env.staging`, and `.env.prod` were removed from Git tracking while local copies remain on disk.
- `.env*` files are ignored local files. Do not re-add or commit them; use CI, host-managed secrets, or local ignored files for real values.
- The exposed dev Supabase API secret used for SCKRL-202 runtime QA was deleted by the user and replaced on 2026-06-02. Do not paste the new secret into chat; add it only to ignored local env files if needed.
- SCKRL-415 is Done locally after implementing durable used-vs-compost tracking and monthly removal stats. The dev Supabase migration was applied, public PostgREST schema smoke confirmed `items.removal_reason`, user Expo Go QA confirmed Used and Compost removal flows, and authenticated runtime QA verified `/items/removal-stats?month=2026-06` with one used and one composted item. The temporary QA user was deleted after validation.
- Work paused on 2026-05-24 after SCKRL-008 and SCKRL-009 completed runtime QA, and after SCKRL-101 was implemented and moved to QA.
- SCKRL-100 has been run with the user for laptop browser and Expo Go preview.
- Do not rework Supabase Auth, Mailtrap SMTP, profile, or household setup unless a regression appears; those flows are recorded as passed.
- SCKRL-101 visual QA was accepted by the user in Expo Go after preview fixes.
- The `/storage-zones` route now contains the real SCKRL-102 storage-zone setup flow and SCKRL-201 now adds the normalized `zones` table used by future item APIs.
- SCKRL-303 is Done locally after the user applied the dev Supabase migration on 2026-08-17. PostgREST schema smoke confirmed `receipt_items` exposure, and authenticated runtime QA passed through local Next routes with a temporary user: receipt parse persisted four items, updated parsed receipt metadata, listed items back, and cleanup deleted the temporary auth user.
- As of 2026-09-06, the first Stage 0 team audit is integrated. SCKRL-021 through SCKRL-024 are Done with accepted audit, QA, architecture, and measurement artifacts. SCKRL-020 remains Ready for product-owner findings. Follow-up tickets SCKRL-307 through SCKRL-311, SCKRL-406, and SCKRL-906 through SCKRL-909 capture the known production gaps before SCKRL-304/305 can complete the receipt loop.
- No project dev server should be assumed to still be running from this session.

## Earlier delivery snapshot

## Status Legend

| State       | Meaning                                                         |
| ----------- | --------------------------------------------------------------- |
| Todo        | Identified but not yet started.                                 |
| Ready       | Acceptance criteria and dependencies are clear enough to start. |
| In Progress | Work is active.                                                 |
| Review      | Ready for review.                                               |
| QA          | Ready for QA validation or currently being tested.              |
| Blocked     | Waiting on a decision, dependency, or design input.             |
| Done        | Validated locally with explicit owner acceptance.                                |
| Merged      | Merged into `main` and docs updated.                            |

## Historical ticket register

Use the [delivery queue](#delivery-queue) for scheduling. These earlier dispositions remain available for evidence reconciliation in SCKRL-931.


| Ticket    | Status      | Owner                       | Summary                                           | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------- | ----------- | --------------------------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SCKRL-001 | Done        | DevOps                      | Repo, CI, environments.                           | pnpm/turbo, Expo Router, Next.js App Router, shared packages, environment documentation, ignored local env-file rules, lockfile, and PR CI are scaffolded and locally validated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| SCKRL-002 | Done        | Frontend                    | Design tokens package.                            | QA passed against source design tokens, tests, build, and `/design-tokens` route smoke check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| SCKRL-003 | Done        | Frontend                    | Typography setup.                                 | QA passed against typography spec, mobile token usage, tests, build, and `/design-typography` route smoke check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| SCKRL-004 | Done        | Frontend                    | Core component library.                           | QA passed against component spec, metadata tests, build, and `/design-components` route smoke check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| SCKRL-005 | Done        | Frontend                    | Icon set.                                         | QA passed against `SK.icons`, icon registry tests, build, and `/design-icons` route smoke check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| SCKRL-006 | Done        | Frontend                    | Animated paper bag component.                     | Automated QA passed on 2026-05-22: format, lint, typecheck, tests, web build, Expo export, Expo dependency check, and `/design-paper-bag` HTTP smoke check. Screenshot-based visual QA passed on 2026-06-01 with Chrome-rendered mobile and desktop captures after a route CSS fix prevented mobile viewport overflow.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-007 | Done        | Frontend                    | App navigation shell (mobile).                    | Automated QA passed on 2026-05-22: format, lint, typecheck, tests, web build, Expo export, Expo dependency check, and exported mobile-shell HTTP smoke check. Screenshot-based visual QA passed on 2026-06-01 against the Expo web export with a fake local-only session; all five tab buttons fit within a 390px viewport.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| SCKRL-008 | Done        | Backend                     | Auth.                                             | Supabase Auth scaffold and mobile auth screens implemented and validated locally: email/password sign up/sign in, password reset request, Apple identity-token exchange, logged-out `/auth` route, logged-in tab route gate, sign out, web/mobile env adapters, and mobile AsyncStorage session persistence. Uses standalone `@supabase/auth-js` for Hermes compatibility. Runtime QA passed against the configured Supabase dev project on 2026-05-24: public config, anonymous route-state, confirmed-account sign-in, authenticated route-state, sign-out, and password reset request through Mailtrap SMTP.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| SCKRL-009 | Done        | Backend                     | User profile and household model.                 | Supabase SQL/RLS migration for `users`, `households`, and `household_members`; shared `@sackerl/api-client` profile/household client with `getMe`, `updateMe`, `getHousehold`, and `updateHousehold`; web `/me` and `/household` route handlers; mobile/web profile client adapters; and unit coverage for locale/profile/household behavior are implemented. Runtime QA passed against the configured Supabase dev project on 2026-05-24: `/me` create/update, `/household` missing state, household create/update, household readback, and sign-out.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-010 | Blocked     | DevOps                      | Logging, error reporting, analytics scaffolding.  | Depends on SCKRL-001 and provider decisions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| SCKRL-020 | Done        | Business Process Analyst    | Product-owner QA triage.                          | Accepted by independent QA on 2026-09-13. All phone observations routed with severity, owners, dependencies and criteria. See docs/product/phone-feedback-triage-2026-09-13.md.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| SCKRL-021 | Done        | Agent Orchestrator          | Done-ticket truth audit.                          | Accepted on 2026-09-06 after Orchestrator and independent QA review. `docs/qa/done-ticket-truth-audit.md` and `docs/product/stage-0-product-truth.md` reconcile SCKRL-301 through SCKRL-303 as validated foundations and link their production follow-ups.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| SCKRL-022 | Done        | QA                          | Core journey test matrix.                         | Accepted on 2026-09-06. `docs/qa/core-journey-test-matrix.md` defines evidence levels, current and future journeys, failure/accessibility checks, release blockers, data isolation, and the SCKRL-906 through SCKRL-909 automation order.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| SCKRL-023 | Done        | Infrastructure              | Reliable food-loop architecture ADR.              | Accepted on 2026-09-06 after Infrastructure/Backend audit. `docs/architecture/adr-0001-reliable-food-loop.md` selects server-owned transactions, private Supabase Storage, durable OCR jobs, versioned parse promotion, review state, expiry facts, lightweight inventory events, and privacy-minimized retention defaults.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| SCKRL-024 | Done        | Business Process Analyst    | Product measurement plan.                         | Accepted on 2026-09-06 after Business Analysis and Orchestrator review. `docs/product/measurement-plan.md` defines bounded, privacy-minimized events and activation, capture, processing, parser, completion, expiry, waste, shopping, recommendation, retention, and safety metrics. Telemetry implementation remains blocked by SCKRL-010/provider decisions.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| SCKRL-100 | Done        | QA                          | Local onboarding preview setup.                   | Local preview completed on 2026-05-31. Laptop browser and Expo Go both reached the onboarding flow after the Expo local server was started with sandbox approval. Public-only mobile env keys were confirmed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| SCKRL-101 | Done        | Frontend                    | Welcome screen.                                   | Implemented mobile `/onboarding` welcome screen from the Phase 2 handoff, logged-out route gate to onboarding, primary CTA to `/storage-zones`, and secondary route to `/auth`. User visual QA accepted the Expo Go welcome screen on 2026-05-31 after paper-bag label cleanup and runtime fixes for UI package React resolution plus web/native paper-bag rendering.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| SCKRL-102 | Done        | Frontend                    | Storage-zone setup.                               | Implemented `/storage-zones` screen with top bar, progress rail, 2-column zone multi-select, default selected Fridge/Pantry/Basement/Freezer, optional Cabinet, custom-place modal, disabled empty Continue, logged-out Continue to `/auth?returnTo=/storage-zones`, and signed-in persistence via `households.zones`. Local validation passed focused typechecks, API tests, mobile lint/test, and Expo export on 2026-05-31. User Expo Go visual QA and signed-in persistence runtime QA passed after applying `supabase/migrations/20260531110000_sckrl_102_household_zones.sql`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| SCKRL-103 | Blocked     | Frontend                    | Locale picker.                                    | Phase 2 handoff available; depends on SCKRL-009 and SCKRL-801.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| SCKRL-201 | Done        | Backend                     | Item data model.                                  | Implemented Supabase schema for global categories, per-household zones, stock items, quantity/source enums, seed data, RLS, and shared item model types for SCKRL-202. Local validation passed root format/lint/typecheck/test and temporary Postgres migration replay/smoke insert on 2026-05-31. Dev Supabase migration was applied, 10 category seed rows were verified through PostgREST, and `zones`/`items` table exposure behind RLS was verified.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| SCKRL-202 | Done        | Backend                     | Items API.                                        | Implemented `GET /items?zone&category&expires_within=days` with pagination, `POST /items`, `POST /items/batch`, `PATCH /items/:id`, and `DELETE /items/:id` as a soft delete that sets `removed_on`. Local validation passed format/lint/typecheck/test, API-client CRUD request tests, Next production build, unauthenticated route smoke checks, and draft PR #3 CI. Authenticated dev Supabase runtime QA passed on 2026-06-01 with an isolated QA user for list/filter, single create, batch create, update, soft delete, active-list exclusion, include-removed readback, and cleanup.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| SCKRL-203 | Done        | Frontend                    | Dashboard hero widget.                            | Implemented mobile Home dashboard hero with live item-count loading through the shared Supabase item client, existing animated `PaperBag`, reduced-motion/static loading behavior, and tap navigation to Stock. Focused mobile typecheck, lint, tests, Expo export, and local static HTTP smoke check passed on 2026-06-04. User Expo Go visual QA accepted on 2026-06-05.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| SCKRL-204 | Done        | Frontend                    | Dashboard expiring soon card.                     | Implemented white dashboard Expiring soon card reading `expiresWithinDays: 7`, listing up to 3 items with category tiles, zone labels, amber expiry chips, empty state copy, loading state, and "See all" route to the Expiring tab placeholder for SCKRL-401. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed on 2026-06-05. User Expo Go empty-state visual QA accepted on 2026-06-05.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-205 | Done        | Frontend                    | Dashboard storage grid.                           | Implemented 2x2 dashboard Storage grid from the first four household zones with zone glyphs, labels, active item counts, conditional "N soon" pills from the 7-day expiry window, and tappable cards that route to the Stock tab with a zone parameter until SCKRL-211 storage detail lands. Added default Fridge/Pantry/Basement/Freezer fallback after user Expo Go QA exposed an empty-zone state. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed on 2026-06-05. User Expo Go visual QA accepted the default four-card empty state on 2026-06-05.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| SCKRL-211 | Done        | Frontend                    | Storage detail screen.                            | Replaced the Stock placeholder with the Phase 2 per-zone detail view using SCKRL-202 item API data, requested zone params from dashboard cards, zone switching chips, category filters, Use soon and Stocked sections, empty-zone state, and an Add-item FAB target for SCKRL-212. Added a minimal `/add-item` route target only as the next-ticket placeholder. Focused mobile typecheck, lint, tests, Prettier check, Expo export, approved local HTTP smoke checks for `/` plus `/stock?zone=fridge`, and user Expo Go visual QA passed on 2026-06-05.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| SCKRL-212 | Done        | Frontend                    | Add item (manual).                                | Implemented manual item entry screen with name input, category tile chips, quantity stepper, unit segmented control, zone segmented control, editable estimated expiry date, Add/Cancel actions, inline validation, saving lock state, and item creation through SCKRL-202 with `source: manual`. New or missing households/zones are repaired through the existing profile/zone sync path. SCKRL-405 later replaced the temporary local expiry default with shared category-and-zone estimation. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed on 2026-06-05.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| SCKRL-213 | Done        | Frontend                    | Item detail / edit.                               | Implemented item-row tap to open a bottom-sheet detail editor with name, category, quantity, unit, zone move, expiry, added/source/status metadata, save, mark-as-used confirmation, and delete confirmation wired through SCKRL-202 mutations. Lowered the Stock detail Add FAB after user visual QA found it too high. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed on 2026-06-05 after a save edit renamed `Cucumb R` to `Cucumber`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| SCKRL-401 | Done        | Frontend                    | Expiring-soon list.                               | Replaced the Expiring tab placeholder with a 14-day expiring list grouped by Today, Tomorrow, This week, and Next week. Added summary chips, loading/error/empty states, zone labels, urgency chips, progress bars, and visible accessible row actions for Used, Snooze 2d, and Compost. SCKRL-415 later made Used and Compost durable removal outcomes for monthly stats. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and user Expo Go visual/runtime QA passed on 2026-06-05 after Snooze 2d moved `Test Cucumber` outside the 14-day list and the empty state rendered.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| SCKRL-405 | Done        | Backend                     | Expiry estimation.                                | Implemented shared category-and-zone expiry estimation in `@sackerl/api-client` with deterministic pure helpers, a covered lookup table for Fridge/Freezer/Pantry/Basement/Cabinet, custom-zone fallback, and unit tests. Mobile Add Item now uses the shared estimator by selected category and zone, and Stock item edit estimates when expiry is left blank. API-client typecheck/lint/test/build, mobile typecheck/lint/test/Expo export, and user Expo Go runtime QA passed on 2026-06-05 after Produce in Fridge estimated 6 days and Produce in Freezer estimated 180 days.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| SCKRL-406 | Review      | Backend                     | Expiry provenance and confirmation.               | Expiry provenance/history, Add/Edit and household calendar settings are integrated into dev via PR #4. Local SQL/concurrency, connected QA and bounded native metadata preservation, same-date confirmation, member clear/Add and owner/member Settings passed. Full native/accessibility and final acceptance stay open.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| SCKRL-415 | Done        | Backend                     | Waste-avoided counter.                            | Added durable used-vs-compost tracking, shared monthly aggregate support, web `/items/removal-stats` route, and mobile Used/Compost persistence. Focused API-client typecheck/lint/test/build, mobile typecheck/lint/test/Expo export, web typecheck/lint/build, and root format check passed on 2026-06-07. The dev Supabase migration was applied and a public PostgREST schema smoke check confirmed `items.removal_reason`; user Expo Go QA confirmed Used/Compost removal flows. Authenticated runtime QA passed through a temporary user: `/items/removal-stats?month=2026-06` returned one used, one composted, total two; the QA user was deleted after validation.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| SCKRL-301 | Done        | Frontend                    | Camera capture screen.                            | Replaced the Scan placeholder with a fullscreen dark receipt-capture shell from the Phase 2 handoff: hidden tab bar on Scan, top Cancel/Scan receipt/Help controls, faux camera viewport, receipt preview, amber alignment corners, status microcopy, Gallery/Capture/PDF controls, 200ms shutter flash, and `Skip - type it instead` route to manual Add item. Capture/import initially showed SCKRL-302 handoff messages because no camera/upload dependency was installed yet. Focused mobile typecheck/lint/test, root format check, Expo web export, and exported-bundle HTTP smoke passed on 2026-06-21. User Expo Go visual QA accepted the Scan screen and controls on 2026-06-21. Stage 0 truth audit keeps this Done as a visual/capture-shell foundation only; real camera/gallery/PDF acquisition is tracked by SCKRL-307.                                                                                                                                                                                                                                                          |
| SCKRL-302 | Done        | Backend                     | Receipt upload and storage.                       | Added the `receipt_status` enum and `receipts` table migration with household RLS, timestamp maintenance, indexes, and status/currency/total constraints. Added shared `@sackerl/api-client` receipt types, mapping, validation, create/list client methods, and tests. Added authenticated web `/receipts` GET/POST route plus payload parsing, mobile receipt client wrapper, and Scan wiring that creates real uploaded receipt rows with temporary `sackerl://receipt/...` URLs until camera/file upload dependencies are installed. Focused API-client tests/typecheck/lint/build, web typecheck/lint/test/build, mobile typecheck/lint/test, root format check, Expo web export, and exported-bundle HTTP smoke passed on 2026-06-21. User applied the dev Supabase migration, authenticated runtime QA passed with an isolated temp user, and user Expo Go QA confirmed Scan persistence showed `Receipt uploaded. ID ... is ready for parsing.` Stage 0 truth audit keeps this Done as a receipt-row persistence foundation only; private binary media storage is tracked by SCKRL-308. |
| SCKRL-303 | Done        | Backend                     | OCR and line-item parsing.                        | Added the `receipt_items` migration, `receipts.purchased_on`, shared receipt-item models, deterministic DE/EN/FR/IT receipt-text parser with confidence bands, authenticated parse/list web routes, and a server-side provider boundary with deterministic local support plus Mindee/Vision placeholders. Focused and full automated validation passed on 2026-08-04. User applied the dev Supabase migration on 2026-08-17; PostgREST schema smoke confirmed `receipt_items` exposure, then authenticated runtime QA passed through local Next routes with a temporary user: profile and household setup, receipt creation, parse, parsed metadata update, four persisted item rows, list readback, and temp-user cleanup. Stage 0 truth audit keeps this Done as a deterministic parser/provider-boundary foundation only; asynchronous real OCR completion signaling is tracked by SCKRL-309 and review-state upgrade by SCKRL-310.                                                                                                                                                          |
| SCKRL-307 | Blocked     | Frontend                    | Real receipt acquisition.                         | SCKRL-020 triage accepted; await SCKRL-308 private-media upload contract before real camera/gallery/PDF acquisition, retries and manual fallbacks.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| SCKRL-308 | Ready       | Infrastructure              | Private receipt media storage.                    | Ready after ADR-0001 acceptance on 2026-09-06. Replaces synthetic `sackerl://` references with private Supabase Storage, upload validation, signed access, retention, and cleanup. Publish the upload contract before SCKRL-307 integrates it. Candidate in the future Codex handover: docs/agents/codex-next-work-package.md; own Infra/Backend/QA Council plan required, local implementation only and no migration/provider execution. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-309 | Todo        | Backend                     | Async OCR and completion signaling.               | Follow-up ticket added by the Stage 0 truth audit on 2026-09-06. Closes the SCKRL-303 production gap by adding durable parse attempts or jobs, provider failure handling, retry semantics, parser/provider versioning, and client-visible completion state. Depends on SCKRL-308.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| SCKRL-304 | Review      | Frontend (root completed)   | Receipt review screen.                            | Receipt review and labelled sample are integrated into dev via PR #4. Connected save/correction/conflict checks and bounded native correction/save/date validation passed. Live HTTP34 and native stale-save conflict/reload passed. Offline/uncertain recovery, pending navigation, dirty account changes, swipe/accessibility/device and final acceptance stay open. No stock placement. See docs/qa/sckrl-304-406-312-native-review.md.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| SCKRL-305 | Blocked     | Frontend                    | Receipt placement screen.                         | Await SCKRL-311 atomic placement and SCKRL-312 expiry/continuation integration under the ratified v2 contract. Drag and complete tap placement remain required; a saved review needs an enabled safe exit/return while placement is unavailable. See features.md and COUNCIL-20260929-02.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| SCKRL-025 | Done        | Agent Orchestrator          | Linked code overview.                             | Accepted by independent QA on 2026-09-13. 88 notes; 577 callables, 1053 relationships, 77 generated modules. Source/wiki links valid and refresh/check passes. Start docs/code-map/Sackerl Code Map.md.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-026 | Done        | Agent Orchestrator          | Shared Codex/Claude handoff workflow.             | Accepted locally 2026-09-13 after independent GPT-5.5 documentation QA and root review. 70 relative links valid; diff check clean. Shared checkpoint, provider profiles, interruption recovery and resume prompts. No app changes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| SCKRL-407 | Todo        | Frontend                    | Expiry warnings and overdue interaction.          | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-408 | Todo        | Backend                     | Separate reminder snooze from expiry.             | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-409 | Todo        | Infrastructure              | Optional package photo/barcode evidence; later.   | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-507 | Todo        | Backend                     | Personal recipe book; Stage 4.                    | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-508 | Todo        | Business Process Analyst    | Recipe collection sharing discovery; later.       | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-902 | Todo        | Frontend                    | Bounded swipe interactions with tap alternatives. | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-930 | Todo        | Backend                     | Optional nutrition/calorie discovery; Stage 6.    | Phone-feedback triage 2026-09-13; criteria in features.md. Not started.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| SCKRL-506 | Done        | Backend                     | Recipe expiry eligibility.                        | Accepted by independent QA and Sol integration on 2026-09-13. 29 recipe tests and 122 workspace tests pass; expiry gate shared by list/detail and both apps. See docs/qa/sckrl-506-recipe-expiry-qa.md. Device validation not performed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| SCKRL-310 | Done        | Backend                     | Receipt review data upgrade.                      | Accepted locally 2026-09-13 after independent SQL QA, Infrastructure and integration review. Atomic generation/review snapshots, corrections/manual lines, conflict guards and hardened grants. 102 tests, checks/build, migration replay and SQL fixtures pass. Live dev migration still pending. See docs/features/sckrl-310-receipt-review-data.md.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-311 | Review      | Backend; owner/Claude tests | Atomic receipt placement command.                 | Source-v4 bounded local acceptance unanimously ratified; November 1 replay passes 95 steps/32 inputs with nine concurrency scenarios and durable ignored evidence. Source and owner-directed Claude testing handover published in 3e297f3 on feature/SCKRL-311-astra-luna. Owner will perform remaining tests using Claude. Hosted baseline/executor/installation, real Auth/PostgREST, prerequisites and UI/native gates remain open; no full-ticket Done or main merge claim.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| SCKRL-312 | Review      | Frontend                    | Receipt-line expiry and continuation.             | Accepted source snapshot is unchanged and integrated into dev via PR #4. SQL replay, bounded dev installation, connected Auth/PostgREST/shared-client and saved native Home resume after cold restart passed. Live HTTP34 and native stale-save conflict/reload passed. Edge-swipe, dirty account change, pending-navigation/offline/uncertain recovery, accessibility/device and final acceptance stay open; SCKRL-311 placement excluded.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| SCKRL-501 | Done        | Backend                     | Recipe matching engine.                           | Added an idempotent `recipes` table migration with 50 seeded recipes, shared recipe suggestion scoring from active household stock, and authenticated web `GET /suggestions?limit=5&min_score=0.7`. Focused API-client tests/typecheck/lint/build, web typecheck/lint/test/build, root format check, and recipe seed count validation passed on 2026-06-11. User applied the migration in Supabase SQL Editor; public PostgREST confirmed 50 recipes, and authenticated local route runtime QA passed with an isolated QA user: `tomato-pasta` returned as top suggestion with score `1`, 5/5 covered ingredients, and QA-user cleanup succeeded.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| SCKRL-206 | Done        | Frontend                    | Dashboard Suggestion card.                        | Implemented the Phase 2 sage "From your stock" dashboard card on mobile Home using the shared SCKRL-501 recipe suggestion client. The card reads one match, shows up to four covered ingredient chips, hides when no match is available, and routes "Show recipe" to a minimal `/recipe/[id]` SCKRL-505 placeholder. Focused mobile typecheck/lint/test, api-client typecheck, root format check, Expo web export, local Expo HTTP smoke check, temporary Supabase QA-user cleanup, and user Expo Go visual/runtime QA passed on 2026-06-11. Screenshots confirmed `Tomato Pasta`, ingredient chips, tab clearance, and placeholder navigation.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| SCKRL-505 | Done        | Frontend                    | Recipe detail screen.                             | Replaced the `/recipe/[id]` placeholder with a recipe detail view that loads a scored recipe by id, shows checked in-stock ingredients, amber "buy" chips for missing ingredients, exposes the SCKRL-511 shopping-list placeholder CTA, and marks matched stock items as used through "Cooked it". Added shared `getSuggestion` support for recipe detail scoring. API-client tests/typecheck/lint, mobile typecheck/lint/test, root format check, and Expo web export passed on 2026-06-11. User Expo Go screenshots on 2026-06-12 confirmed 5/5 checked ingredients, 4/5 with amber `buy` for missing Garlic, shopping-list placeholder feedback, and Cooked-it changing matched items to used with the disabled 0/5 state.                                                                                                                                                                                                                                                                                                                                                                   |
| SCKRL-511 | Done        | Frontend / Backend          | Shopping list.                                    | Added the `shopping_list_items` migration with household RLS, shared `@sackerl/api-client` shopping-list helpers, authenticated web routes for list/create/batch/update/delete/suggestions, a mobile `/shopping-list` route with manual add, suggestion chips, check/uncheck strikethrough, and remove actions, plus recipe-detail wiring that creates missing recipe ingredients and opens the list. User QA on 2026-06-21 confirmed the core flow but found duplicate `Garlic` rows after repeated recipe CTA use. Added shared-client idempotency plus follow-up migration `20260621100000_sckrl_511_shopping_list_idempotency.sql`; user retest confirmed a single open `Garlic` row and `Milk removed` feedback.                                                                                                                                                                                                                                                                                                                                                                           |
| SCKRL-521 | Done        | Frontend                    | Suggestions screen.                               | Implemented the mobile full "From your stock" recipe suggestions screen using the shared SCKRL-501 recipe scorer, best-match ordering, filter chips for All/Vegetarian/Quick/Dinner, empty state, and navigation into SCKRL-505 recipe detail. The Home dashboard suggestion card now exposes `See all` navigation to `/suggestions`. Vegetarian and dinner filters use deterministic client heuristics because the current SCKRL-501 recipe schema does not yet store dietary/course tags. User QA confirmed suggestions and filters work, then found return navigation polish issues. Home now preserves scroll position on return and Expiring `See all` routes through stack screen `/use-soon` so edge-swipe/back can pop cleanly. User retest accepted on 2026-06-21.                                                                                                                                                                                                                                                                                                                     |
| SCKRL-906 | Done        | QA                          | Application test harness.                         | Completed locally 2026-09-11 after independent GPT-5.5 high QA and integration review. Strict app Vitest scripts; real household route test; mounted React mobile render/rerender behavior; form tests; exact renderer dependencies; harness/fixture docs. Mobile 5 tests, web 1 test, root 75 tests, app lint/typecheck, root typecheck and empty-suite failure probes passed. No device/provider/E2E claim.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| SCKRL-907 | Todo        | QA                          | Authenticated API journey tests.                  | Adds isolated authenticated integration coverage for household zones, stock, deterministic receipt parsing, recipes, shopping lists, authorization, invalid data, retries, and cleanup. Depends on SCKRL-906.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| SCKRL-908 | In Progress | QA                          | Current mobile journey smoke tests.               | The local source increment is independently reviewed and accepted in [Council01](docs/agents/council-decisions/COUNCIL-20261011-01.md): auth ordering guard, 23 provider/eight screen regressions; mobile 116 and receipt-client 51 pass, lint/typecheck/format/map pass. The 2026-10-12 ordinary Expo Go owner review/save/cold-resume run, canonical owner/member readbacks and exact cleanup are independently reviewed in [simulator QA](docs/qa/sckrl-908-simulator-20261012-review.md) and unanimously accepted by [Council02 result v1](docs/agents/council-decisions/COUNCIL-20261011-02-simulator.md). Development-build/device, gesture, failure/recovery and remaining accessibility gates stay open; broader Stage 1 coverage is separate.                                                                                                                                                                                                                                                                                                                                          |
| SCKRL-909 | Todo        | QA                          | Receipt-to-stock journey automation.              | Extends automation across real acquisition, private upload, OCR, review, drag/tap placement, idempotent retry, and receipt-created stock after SCKRL-304/305 and SCKRL-307 through SCKRL-311 are Done.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

## Setup Notes

| Date       | Note                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Owner              |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| 2026-05-17 | Initial agent documentation, Scrum tracking, epic map, feature index, and role docs created.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Agent Orchestrator |
| 2026-05-17 | SCKRL-001 monorepo foundation scaffold completed with web, mobile, shared packages, environment docs, CI, and lockfile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | DevOps             |
| 2026-05-18 | Initial design overview located in `docs/design/initial-design-overview`; SCKRL-002 moved into progress.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Agent Orchestrator |
| 2026-05-18 | SCKRL-002 implementation moved to review after lint, typecheck, tests, format check, and web production build passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Frontend           |
| 2026-05-18 | SCKRL-005 implementation moved to review after lint, typecheck, tests, format check, web build, and route check passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend           |
| 2026-05-18 | SCKRL-003 implementation moved to review after lint, typecheck, tests, format check, web build, and route check passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend           |
| 2026-05-18 | SCKRL-004 implementation moved to review after lint, typecheck, tests, format check, web build, and route check passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend           |
| 2026-05-21 | SCKRL-002 through SCKRL-005 QA passed locally after static acceptance review, format check, lint, typecheck, tests, web build, and local route smoke checks.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | QA                 |
| 2026-05-21 | Mobile app aligned to Expo SDK 54 for Expo Go compatibility while implementing SCKRL-006.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Frontend           |
| 2026-05-21 | SCKRL-006 moved to review after web/native implementation, format check, lint, typecheck, tests, web build, mobile export, Expo dependency check, and `/design-paper-bag` route smoke check passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Frontend           |
| 2026-05-21 | SCKRL-007 moved to review after implementing the Expo Router Tabs shell, custom Phase 1 tabbar/FAB, placeholder routes, format check, lint, typecheck, tests, web build, mobile export, and Expo dependency check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Frontend           |
| 2026-05-21 | Phase 2 product handoff added under `Design/Phase 2/sackerl phase 2`; Slice 1 planning now starts from that handoff.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Agent Orchestrator |
| 2026-05-21 | Supabase Auth plus Supabase/Postgres selected as the default implementation recommendation for SCKRL-008/SCKRL-009 unless overridden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Agent Orchestrator |
| 2026-05-22 | SCKRL-006 and SCKRL-007 moved into QA after format, lint, typecheck, tests, web build, Expo export, Expo dependency check, and local HTTP smoke checks passed. Screenshot-based visual QA remains pending because no browser renderer was available in the agent environment.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | QA                 |
| 2026-05-22 | SCKRL-008 moved into progress using the default Supabase Auth provider path.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Backend            |
| 2026-05-22 | SCKRL-008 Supabase Auth scaffold added with shared auth helpers, web/mobile environment adapters, Expo Apple Sign-In support, mobile AsyncStorage persistence, and local validation through format, lint, typecheck, tests, web build, mobile export, and Expo dependency check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Backend            |
| 2026-05-24 | Supabase project public URL and publishable key added to ignored local env files for root, web, and mobile development.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Backend            |
| 2026-05-24 | SCKRL-008 mobile auth screen and route gate added. The tab shell now lives behind an auth guard; `/auth` supports sign in, sign up, password reset, Apple Sign-In handoff on supported iOS devices, and Settings sign out. Local validation passed format, lint, typecheck, tests, web build, mobile export, and Expo dependency check.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Backend            |
| 2026-05-24 | SCKRL-008 runtime Supabase QA attempted against the configured dev project. Public config and anonymous route state passed, and a valid-domain sign-up request reached Supabase. Password reset and subsequent sign-up checks were blocked by Supabase email rate limiting, so sign-in, authenticated route state, and sign-out still need a confirmed QA account or a retry after the rate limit clears.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | QA                 |
| 2026-05-24 | SCKRL-008 confirmed-account runtime QA passed sign-in, authenticated route state, and sign-out against Supabase using the dev project. Password reset remains blocked because Supabase returns `Error sending recovery email` with the current Mailtrap SMTP setup.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | QA                 |
| 2026-05-24 | SCKRL-008 password reset was retried after Mailtrap setup changes. The request still failed after waiting on Supabase's recovery-email send path, so the remaining blocker is SMTP delivery configuration rather than app auth code.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | QA                 |
| 2026-05-24 | SCKRL-008 runtime QA completed after Supabase SMTP was corrected to use Mailtrap STARTTLS. Password reset request passed, so SCKRL-008 moved to Done and SCKRL-009 is ready to start.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | QA                 |
| 2026-05-24 | SCKRL-009 moved into progress after SCKRL-008 runtime QA completed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Backend            |
| 2026-05-24 | SCKRL-009 local implementation added and validated with format check, lint, typecheck, tests, web build, and mobile export. Runtime QA is blocked until `supabase/migrations/20260524211500_sckrl_009_profile_households.sql` is applied to the dev Supabase project.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Backend            |
| 2026-05-24 | SCKRL-009 migration was applied to the dev Supabase project and runtime QA passed through local web route handlers with the confirmed QA account: sign-in, `/me` create/update, `/household` missing state, household create/update, household readback, and sign-out. SCKRL-009 moved to Done; SCKRL-101, SCKRL-102, and SCKRL-201 are ready to start.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | QA                 |
| 2026-05-24 | SCKRL-101 moved into progress using the Phase 2 welcome screen handoff.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend           |
| 2026-05-24 | SCKRL-101 implementation added and moved to QA: mobile `/onboarding`, logged-out route gate, CTA route to `/storage-zones`, account route to `/auth`, and minimal SCKRL-102 route target. Format check, lint, typecheck, tests, web build, mobile Expo export, Expo dependency check, and local Expo web HTTP smoke checks passed. Screenshot-based visual QA remains pending because the in-app browser backend was unavailable.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Frontend           |
| 2026-05-24 | Session paused for break. Resume with SCKRL-100 local onboarding preview guidance, then either complete/defer screenshot-based visual QA for SCKRL-101 before implementing SCKRL-102 from the Phase 2 storage-zone setup handoff. Do not revisit Supabase/Mailtrap/profile/household setup unless a new failure appears.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Agent Orchestrator |
| 2026-05-24 | SCKRL-100 added before SCKRL-101 follow-up work as a guided local onboarding preview task for the user: laptop browser instructions, Expo Go mobile instructions, LAN/tunnel fallback, env sanity check, and server stop instructions. Resume here before SCKRL-102.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Agent Orchestrator |
| 2026-05-30 | Env-file safety cleanup completed locally: `.env.dev`, `.env.staging`, and `.env.prod` were removed from Git tracking, `.gitignore` now ignores `.env` and `.env.*`, and docs now describe `.env*` files as local-only. Resume tomorrow by pushing that cleanup if needed, then continue with SCKRL-100.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | DevOps             |
| 2026-05-31 | SCKRL-100 and SCKRL-101 local preview completed in browser and Expo Go. Runtime preview fixes included removing hook-generated SVG IDs from the web paper bag, replacing native paper-bag Reanimated usage with core `Animated`, aligning `@sackerl/ui` to React 19.1.0, and simplifying the bag stamp to `SACKERL` only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Frontend / QA      |
| 2026-05-31 | SCKRL-102 completed locally after the dev Supabase migration was applied and user runtime QA passed in Expo Go: `/storage-zones` supports the Phase 2 zone multi-select flow, custom-place modal, empty-selection validation, auth return-to-flow, and signed-in persistence through `households.zones`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend / QA      |
| 2026-05-31 | SCKRL-201 moved into progress after SCKRL-102 was merged into `dev`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Backend            |
| 2026-05-31 | SCKRL-201 moved to QA after adding item quantity/source enums, category seed data, normalized per-household zones, stock items, RLS policies, shared item model types, and tests. Local validation passed root format/lint/typecheck/test plus temporary Postgres migration replay and smoke insert.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Backend / QA       |
| 2026-05-31 | SCKRL-201 moved to Done after the migration was applied to dev Supabase and live PostgREST checks verified the category seed plus `zones`/`items` table availability behind RLS. SCKRL-202 is now Ready.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | QA                 |
| 2026-05-31 | SCKRL-202 moved into progress after SCKRL-201 was merged into `dev`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Backend            |
| 2026-05-31 | SCKRL-202 moved to QA after adding the shared items CRUD client, Next `/items` route handlers, payload parsing, and local validation. Authenticated runtime QA remains pending because only public Supabase keys are available locally.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Backend / QA       |
| 2026-06-01 | Draft PR #3 for SCKRL-202 is open with CI passing. Keep it in draft until authenticated dev Supabase item CRUD runtime QA passes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Backend / QA       |
| 2026-06-01 | SCKRL-202 authenticated runtime QA passed against the dev Supabase project through local Next routes using an isolated QA user: `/me`, `/household`, `GET /items`, `POST /items`, `POST /items/batch`, filtered `GET /items`, `PATCH /items/:id`, `DELETE /items/:id`, active-list exclusion, include-removed readback, and QA-user cleanup. SCKRL-202 moved to Done locally.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | QA                 |
| 2026-06-01 | PR #3 for SCKRL-202 was marked ready after runtime QA, CI passed on the final head, and the branch was merged into `dev` as merge commit `03a6f94`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Backend / QA       |
| 2026-06-01 | SCKRL-204 and SCKRL-205 moved to Ready because their SCKRL-202 item API dependency is merged into `dev`; SCKRL-203 remains Blocked until SCKRL-006 screenshot-based visual QA is complete or explicitly waived.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Agent Orchestrator |
| 2026-06-01 | SCKRL-006 screenshot-based visual QA passed with local Chrome mobile and desktop captures after fixing `/design-paper-bag` mobile overflow; format check, web lint, web typecheck, and web production build passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | QA                 |
| 2026-06-01 | SCKRL-007 screenshot-based visual QA passed with a local Chrome capture of the Expo web export using a fake local-only session; layout measurements confirmed all five tab buttons fit in a 390px viewport. SCKRL-203 moved to Ready because SCKRL-006 and SCKRL-202 are now Done.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | QA                 |
| 2026-06-02 | Nightly handoff documentation pass updated `status.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/monorepo.md`, and `docs/design/phase-2-summary.md` to reflect the current `dev` state: SCKRL-006 through SCKRL-009, SCKRL-100 through SCKRL-102, and SCKRL-201/SCKRL-202 are Done; SCKRL-203 through SCKRL-205 are Ready.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Agent Orchestrator |
| 2026-06-04 | SCKRL-203 moved to QA after implementing the mobile Home dashboard hero widget: live total item count from SCKRL-202, kraft hero layout, animated `PaperBag`, static bag during loading/reduced-motion handling through the component, and tap navigation to Stock. Focused mobile typecheck, lint, tests, Expo export, and static HTTP smoke check passed. Screenshot-based visual QA remains pending because no in-app browser backend was registered.                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend / QA      |
| 2026-06-05 | SCKRL-203 moved to Done after user Expo Go visual QA accepted the Home dashboard hero layout: greeting, kraft card, item count, copy, chips, paper bag placement, and tab clearance rendered correctly on mobile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | QA                 |
| 2026-06-05 | SCKRL-204 moved to QA after implementing the dashboard Expiring soon card with `expiresWithinDays: 7`, up to 3 rows, amber time chips, empty state copy, and See all routing to the Expiring tab placeholder. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed; user Expo Go visual QA remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Frontend / QA      |
| 2026-06-05 | SCKRL-204 moved to Done after user Expo Go visual QA accepted the dashboard Expiring soon card empty state: white card, amber dot, See all affordance, empty copy, spacing, and tab clearance rendered correctly on mobile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | QA                 |
| 2026-06-05 | SCKRL-205 moved to QA after implementing the dashboard Storage grid with the first four household zones, per-zone item counts, conditional 7-day soon pills, and tappable cards routing to the Stock tab with zone context until SCKRL-211 storage detail lands. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed; user Expo Go visual QA remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend / QA      |
| 2026-06-05 | SCKRL-205 Expo Go visual QA found the dashboard still showing "No storage zones yet." for the user's empty/new-user state. The Home dashboard now falls back to the default Fridge, Pantry, Basement, and Freezer cards when the profile has no household or no persisted zone keys. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed again; user should manually reload Expo Go and recheck.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Frontend / QA      |
| 2026-06-05 | SCKRL-205 moved to Done after user Expo Go visual QA accepted the refreshed Storage grid: heading, `0 items` total, and the default Fridge, Pantry, Basement, and Freezer cards rendered correctly on mobile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | QA                 |
| 2026-06-05 | SCKRL-211 moved to In Progress after SCKRL-205 completed. Implementation starts from the Stock tab placeholder and the Phase 2 `ScreenLocation` handoff.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend           |
| 2026-06-05 | SCKRL-211 moved to QA after implementing the Stock tab storage detail screen with per-zone data loading, category filters, Use soon and Stocked sections, empty-zone copy, zone switching chips, and Add-item FAB routing to the SCKRL-212 placeholder. Focused mobile typecheck, lint, tests, Prettier check, Expo export, and approved local HTTP smoke checks passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend / QA      |
| 2026-06-05 | SCKRL-211 moved to Done after user Expo Go visual QA accepted the Storage detail empty-state screen: zone header, zone switching chips, category chip, empty card CTA, floating Add FAB, and tab clearance rendered correctly on mobile.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | QA                 |
| 2026-06-05 | SCKRL-212 moved to In Progress after SCKRL-211 completed. Implementation starts from the `/add-item` placeholder; SCKRL-405 backend expiry estimation is still future work, so expiry defaults are local and user-editable for this ticket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Frontend           |
| 2026-06-05 | SCKRL-212 moved to QA after implementing the manual Add item screen with required fields, category/quantity/unit/zone controls, editable estimated expiry, validation, save lock state, and SCKRL-202 manual item creation. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Frontend / QA      |
| 2026-06-05 | SCKRL-212 moved to Done after user Expo Go visual/runtime QA confirmed a manually added Produce item appeared in the Fridge detail list, updating the zone total and category chip counts.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | QA                 |
| 2026-06-05 | SCKRL-213 moved to In Progress after SCKRL-212 completed. Implementation starts in the Stock detail screen so item rows can open an edit/detail sheet tied to the current zone list.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Frontend           |
| 2026-06-05 | SCKRL-213 moved to QA after implementing the item detail/edit bottom sheet with inline edits for name, category, quantity, unit, zone, and expiry, plus save, mark-as-used, and delete actions using SCKRL-202. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Frontend / QA      |
| 2026-06-05 | SCKRL-213 moved to Done after user Expo Go visual/runtime QA accepted the lowered Stock detail Add FAB, verified the item detail bottom sheet opened from the `Cucumb R` row, and confirmed saving an edit updated the row to `Cucumber`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | QA                 |
| 2026-06-05 | SCKRL-401 moved to In Progress after SCKRL-213 completed. Implementation starts from the Expiring tab placeholder and uses the existing SCKRL-202 `expiresWithinDays: 14` item API path.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend           |
| 2026-06-05 | SCKRL-401 moved to QA after implementing the Expiring tab list with 14-day item loading, Today/Tomorrow/This week/Next week grouping, summary chips, empty state, and row actions for Used, Snooze 2d, and Compost. Focused mobile typecheck, lint, tests, Prettier check, and Expo export passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Frontend / QA      |
| 2026-06-05 | SCKRL-401 moved to Done after user Expo Go visual/runtime QA confirmed the Expiring tab rendered, `Snooze 2d` updated `Test Cucumber`, the item left the 14-day list, and the empty state rendered correctly. SCKRL-405 is the next Ready ticket because Add Item/Edit still use temporary local expiry defaults.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | QA                 |
| 2026-06-05 | SCKRL-405 moved to In Progress after SCKRL-401 completed. Implementation starts in the shared API client so expiry defaults can be generated from category and storage-zone rules and reused by mobile Add/Edit flows.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Backend            |
| 2026-06-05 | SCKRL-405 moved to QA after implementing shared category-and-zone expiry estimation, replacing the Add Item temporary defaults, and wiring blank Stock edit expiry to use the estimator. API-client typecheck/lint/test/build and mobile typecheck/lint/test/Expo export passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Backend / QA       |
| 2026-06-05 | SCKRL-405 moved to Done after user Expo Go runtime QA confirmed Add/Edit expiry estimation: Produce in Fridge defaulted to 6 days, Produce in Freezer defaulted to 180 days, and the created Freezer item displayed the 180-day expiry. SCKRL-415 is the next Ready ticket to persist used-vs-compost removal outcomes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | QA                 |
| 2026-06-06 | Handoff refreshed without new implementation. Resume with SCKRL-415 Waste-avoided counter unless the user asks to switch topics.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Agent Orchestrator |
| 2026-06-07 | SCKRL-415 moved to In Progress after user screenshots confirmed the existing Mark as used and Compost removal flows. Implementation starts with durable removal outcome persistence and shared monthly aggregate support.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Backend            |
| 2026-06-07 | SCKRL-415 moved to QA after adding `items.removal_reason`, shared `used`/`composted` removal types, monthly aggregate/delta support, `/items/removal-stats`, and mobile Used/Compost reason persistence. Focused automated validation passed; live dev Supabase migration application was later confirmed by public PostgREST schema smoke. Authenticated runtime QA is still pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Backend / QA       |
| 2026-06-07 | User Expo Go runtime QA confirmed the SCKRL-415 mobile path for Stock/Expiring Mark-as-used confirmation/removal and Expiring tab Compost removal into the empty state. Keep SCKRL-415 in QA until authenticated `/items/removal-stats` runtime verification passes.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | QA                 |
| 2026-06-07 | SCKRL-415 moved to Done after authenticated runtime QA passed with a temporary Supabase user: one item was removed with `used`, one item with `composted`, `/items/removal-stats?month=2026-06` returned `usedCount: 1`, `compostedCount: 1`, and `totalCount: 2`, and the QA user cleanup succeeded.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | QA                 |
| 2026-06-11 | SCKRL-501 moved to In Progress after SCKRL-415 completed. Implementation starts in the shared API client and web API route so dashboard recipe suggestions can later read from `GET /suggestions`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Backend            |
| 2026-06-11 | SCKRL-501 moved to QA after adding the 50-recipe migration, shared stock-based recipe scorer, authenticated `/suggestions` route, and focused validation. Runtime QA remains pending until the dev Supabase migration can be applied with a non-empty local `DATABASE_URL`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Backend / QA       |
| 2026-06-11 | SCKRL-501 moved to Done after the user applied the migration in Supabase SQL Editor, PostgREST verified 50 recipe rows, and authenticated runtime QA against local `/suggestions?limit=5&min_score=0.7` returned `tomato-pasta` as the top full match with temporary QA-user cleanup confirmed. SCKRL-206 is now Ready.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | QA                 |
| 2026-06-11 | SCKRL-206 moved to In Progress after SCKRL-501 completed. Implementation starts in the mobile Home dashboard and uses the shared recipe suggestion client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Frontend           |
| 2026-06-11 | SCKRL-206 moved to QA after implementing the mobile dashboard suggestion card, mobile recipe client wrapper, and SCKRL-505 placeholder route. Focused automated validation passed; local Expo web smoke returned HTTP 200; temporary Supabase QA user cleanup succeeded. User Expo Go visual/runtime QA remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Frontend / QA      |
| 2026-06-11 | SCKRL-206 moved to Done after user Expo Go screenshots confirmed the Home suggestion card rendered below Storage, showed `Tomato Pasta` with four ingredient chips, avoided tab overlap, and opened the `/recipe/[id]` placeholder through `Show recipe`. SCKRL-505 is now In Progress.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | QA                 |
| 2026-06-11 | SCKRL-505 moved to QA after replacing the recipe placeholder with checked/missing ingredients, the shopping-list placeholder CTA, and the Cooked-it used-item action. Focused automated validation and Expo web export passed; user Expo Go visual/runtime QA remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Frontend / QA      |
| 2026-06-12 | SCKRL-505 moved to Done after user Expo Go screenshots confirmed the recipe detail full-match state, partial missing-ingredient state with amber `buy`, shopping-list placeholder feedback, and Cooked-it used-item flow changing matched ingredients to the disabled 0/5 state.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | QA                 |
| 2026-06-12 | SCKRL-511 moved to QA after adding the shopping-list migration, shared client/tests, authenticated web routes, mobile `/shopping-list` route, recipe-detail missing-ingredient creation, receipt-history suggestions, check/uncheck strikethrough, and remove action. Focused automated validation passed; dev Supabase migration application and user Expo Go runtime QA remain pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Frontend / Backend |
| 2026-06-21 | SCKRL-511 user QA confirmed dashboard recipe discovery, Tomato Pasta 4/5 missing Garlic, recipe-created shopping-list item, and manual Milk creation. QA also found repeated recipe CTA use could create duplicate Garlic rows, so the shared client now skips visible recipe duplicates and a follow-up migration cleans duplicate open recipe rows plus adds a uniqueness guard. User retest confirmed only one open Garlic row remained and Milk removal feedback worked, so SCKRL-511 moved to Done.                                                                                                                                                                                                                                                                                                                                                                                                              | QA / Backend       |
| 2026-06-21 | SCKRL-521 moved to QA after adding shared recipe suggestion filters, the mobile `/suggestions` screen, Home `See all` navigation, full suggestion cards, filter chips, and empty-state CTA. Focused API-client tests/typecheck/lint/build, mobile typecheck/lint/test, web typecheck, root format check, Expo web export, and exported-bundle HTTP smoke passed. Browser visual QA was not available because the in-app browser connector was unavailable in this session.                                                                                                                                                                                                                                                                                                                                                                                                                                            | Frontend / QA      |
| 2026-06-21 | SCKRL-521 QA feedback found Suggestions back navigation returned Home to the top and Expiring `See all` used a tab switch with no edge-swipe back stack. Home now restores its previous scroll offset after returning from pushed screens, keeps ready content visible during focus refresh, and Expiring `See all` now pushes `/use-soon`, a stack wrapper around the existing Expiring screen. Focused mobile typecheck/lint/test, root format check, and Expo web export passed.                                                                                                                                                                                                                                                                                                                                                                                                                                   | Frontend / QA      |
| 2026-06-21 | SCKRL-521 moved to Done after user retest confirmed the Suggestions filter flow, Home return navigation, and Expiring `See all` stack-back behavior work correctly. SCKRL-301 moved to In Progress as the next receipt-first product-screen ticket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | QA / Frontend      |
| 2026-06-21 | SCKRL-301 moved to QA after implementing the mobile Scan tab capture shell and hiding the bottom tab bar on Scan. The screen includes the Phase 2 dark viewport, faux receipt preview, amber alignment frame, Gallery/Capture/PDF controls, 200ms shutter flash, Help/Cancel, and manual-entry fallback. Real camera capture, file import, upload, and persisted `receipts` rows remain explicitly scoped to SCKRL-302 because the required camera/upload dependency is not installed yet. Focused validation passed.                                                                                                                                                                                                                                                                                                                                                                                                 | Frontend / QA      |
| 2026-06-21 | SCKRL-301 moved to Done after user Expo Go screenshots confirmed the fullscreen Scan screen, hidden tab bar, alignment frame, Gallery/PDF/Help messaging, capture control, and manual fallback looked and behaved correctly. SCKRL-302 moved to In Progress for receipt persistence/upload foundation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | QA / Backend       |
| 2026-06-21 | SCKRL-302 moved to QA after adding the receipts migration, shared receipt client/tests, authenticated web `/receipts` route, mobile receipt client wrapper, and Scan wiring that creates uploaded receipt records with temporary `sackerl://receipt/...` URLs. Real binary camera/file upload remains future dependency work; this ticket establishes persistence and handoff. Focused automated validation passed; dev Supabase migration application and authenticated runtime QA remain pending.                                                                                                                                                                                                                                                                                                                                                                                                                   | Backend / QA       |
| 2026-06-21 | User applied the SCKRL-302 migration in Supabase SQL Editor. PostgREST table smoke passed, then authenticated runtime QA passed with an isolated temp user: household creation, receipt insert with `uploaded` status, RLS list readback, and temp-user cleanup all succeeded. User Expo Go Scan persistence QA remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | QA                 |
| 2026-06-21 | SCKRL-302 moved to Done after user Expo Go QA confirmed Scan persistence worked and showed `Receipt uploaded. ID ae6b8b5c is ready for parsing.` Tomorrow should resume with SCKRL-303 OCR and line-item parsing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | QA                 |
| 2026-08-04 | SCKRL-303 moved to QA after adding persisted parsed receipt items, parsed receipt metadata, deterministic DE/EN/FR/IT parser coverage, authenticated `POST /receipts/:id/parse`, authenticated `GET /receipts/:id/items`, and the server-side OCR provider boundary. Full typecheck, lint, tests, API-client build, and web production build passed. Dev Supabase migration application and authenticated runtime QA remain pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Backend / QA       |
| 2026-08-04 | SCKRL-303 dev Supabase schema smoke confirmed `receipt_items` is not yet exposed in PostgREST. The root `.env` has an empty `DATABASE_URL`, so the migration cannot be applied from this workspace yet; apply `supabase/migrations/20260804100000_sckrl_303_receipt_parsing.sql` through Supabase SQL Editor or add a server-only `DATABASE_URL` to the ignored local env file, then rerun authenticated parse-route runtime QA.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | QA                 |
| 2026-08-17 | SCKRL-303 moved to Done after the user applied the dev Supabase migration. Live PostgREST schema smoke returned 200 for `receipt_items`, and authenticated runtime QA through local Next routes parsed a deterministic receipt into four persisted items, updated receipt metadata to `parsed` with `purchased_on` and total, listed the items back, and deleted the temporary auth user. SCKRL-304 is now the next receipt-flow ticket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | QA                 |
| 2026-08-18 | Product owner started a broad current-version QA pass before more feature work. Pause new implementation until feedback is collected; then triage missing behavior, regressions, and polish items into explicit SCKRL tickets before resuming SCKRL-304 or reprioritizing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Product Owner / QA |
| 2026-09-06 | Stage 0 product-truth work launched. Added SCKRL-020 through SCKRL-024, drafted the core journey QA matrix, reliable food-loop ADR, and measurement plan, and added follow-up tickets SCKRL-307 through SCKRL-311, SCKRL-406, and SCKRL-906 through SCKRL-909 for known production gaps before SCKRL-304/SCKRL-305 continue.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Agent Orchestrator |
| 2026-09-06 | Stage 0 team audit accepted SCKRL-021 through SCKRL-024 after independent Business Analysis, Backend/Infrastructure, QA, and Orchestrator review. SCKRL-020 remains Ready for the product owner's current-version findings. The next bounded work may start from SCKRL-906, SCKRL-308, SCKRL-310, or SCKRL-406; receipt UI remains gated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Agent Orchestrator |
| 2026-09-13 | Mobile app upgraded from Expo SDK 54 to SDK 57 (React Native 0.86.3, React 19.2.3, Expo Router 57) on direct user request. The custom tab bar now imports `Tabs` and `BottomTabBarProps` from `expo-router/js-tabs` because Expo Router 7 vendors React Navigation and deprecates the root `Tabs` export; `@react-navigation/bottom-tabs` was dropped, `expo-constants` and `react-native-worklets` became direct dependencies, and `newArchEnabled` was removed from `app.json`. Typecheck, lint, tests, Expo dependency check, `expo-doctor` (21/21), and an iOS Metro export all passed.                                                                                                                                                                                                                                                                                                                           | Frontend           |
| 2026-09-16 | SCKRL-406 expiry provenance backend implemented by Claude (`claude-opus-5`) and returned for Codex review. Expiry provenance is persisted as an append-only `item_expiry_facts` record kept atomic with `items.expires_on` by a `before insert or update` trigger, rather than by a new command RPC, so the existing direct PostgREST item writes stay consistent without being rewritten; callers state provenance through a write-only `items.expiry_declaration` column. A third `origin` axis (`declared`, `inferred`, `backfill`) was added so an undeclared write and a legacy backfill cannot claim provenance they do not have, and `source = 'model'` is reserved in the enum but rejected at write time. `households.calendar_time_zone` replaces the hard-coded Vienna recipe-factory constant with the same default value. Recorded as a 2026-09-16 addendum to ADR-0001. The ticket is Review, not Done. | Backend (Claude)   |

## Decision Log

| Date       | Decision                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Owner              |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| 2026-05-17 | Use `SCKRL-XXX` ticket IDs and Scrum-style status tracking in Markdown.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Agent Orchestrator |
| 2026-05-17 | Initial decision used GPT-5.5 as the logical Agent Orchestrator; superseded by the role-specific model-routing decision recorded on 2026-09-06.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Agent Orchestrator |
| 2026-05-17 | Treat [features.md](features.md) as the canonical backlog and [epic.md](epic.md) as the Obsidian-friendly epic overview.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Agent Orchestrator |
| 2026-05-17 | Use pnpm workspaces with Turborepo for the monorepo foundation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | DevOps             |
| 2026-05-17 | Use Next.js App Router for `apps/web` and Expo Router for `apps/mobile`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | DevOps             |
| 2026-05-18 | Treat `docs/design/initial-design-overview` as provisional design source material until the final detailed design handoff lands.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Agent Orchestrator |
| 2026-05-18 | Resolve SCKRL-003 typography conflict by using the app text scale from the ticket and keeping implementation letter spacing at `0`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Frontend           |
| 2026-05-21 | Treat `Design/Phase 2/sackerl phase 2` as the active product-screen handoff and keep `docs/design/initial-design-overview` as Phase 1 design-system history.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Agent Orchestrator |
| 2026-05-21 | Use Supabase Auth and Supabase/Postgres as the default provider path for Slice 1 unless the user explicitly overrides it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Agent Orchestrator |
| 2026-05-30 | Treat `.env*` files as ignored local-only files; use local ignored files, CI secrets, or host-managed secret stores for real environment values.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | DevOps             |
| 2026-05-31 | Store selected household storage zones on `households.zones` as a non-empty `text[]`; custom zones use generated lowercase slugs.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Frontend / Backend |
| 2026-05-31 | Keep `households.zones` as the onboarding selection source and sync it into normalized per-household `zones` rows for item foreign keys.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Backend            |
| 2026-09-06 | Supersede the original GPT-5.5-only Orchestrator assignment with the `PROGRAM.md` model-routing matrix: `gpt-5.6-sol` xhigh for Orchestrator; `gpt-5.5` xhigh for Backend and Infrastructure; `gpt-5.5` high for QA; `gpt-5.6-luna` high for Business Process Analyst, Frontend, and DevOps.                                                                                                                                                                                                                                                                                                                                                                                                    | Agent Orchestrator |
| 2026-09-06 | Launch Stage 0 before new feature implementation. SCKRL-304 and SCKRL-305 stay behind the product-truth, QA, architecture, and measurement gates represented by SCKRL-020 through SCKRL-024.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Agent Orchestrator |
| 2026-11-02 | Owner adopted the board Council in Claude (`docs/council/<ticket>.md`, 6 seats, unanimous rounds, Chair weigh-in). Worker sessions w1 and w2 each work in their own worktree and branch and never push. The orchestrator session owns merges, pushes and status.                                                                                                                                                                                                                                                                                                                                                                                                                                | Chair              |
| 2026-11-02 | [SCKRL-311 board](docs/council/SCKRL-311.md) ratified unanimously: merge PR #7 into `dev` as committed (merge awaits owner go). Follow-ups F1–F4. L3 is a constraint for 305/308. SCKRL-311 stays in Review until hosted install and real-auth tests.                                                                                                                                                                                                                                                                                                                                                                                                                                           | Chair              |
| 2026-11-02 | PR #7 merged into `dev` (`9114109`). Remaining Stage 1 work continues on `feature/stage1-receipt-loop`. The owner applied the SCKRL-311 migration (sha256 `b1303836…`) to dev project `raqq…` after a read-only preflight and a rolled-back dry run. Verified: both tables, the lineage column and the RPCs exist; `authenticated` can execute and `anon` is denied; PostgREST resolves them. The dev project has no migration-history table, so migrations are applied manually.                                                                                                                                                                                                               | Chair              |
| 2026-11-02 | [SCKRL-907 board](docs/council/SCKRL-907.md) unanimous plus Chair AGREE. Web Playwright E2E merged into `feature/stage1-receipt-loop`: 82/82 pass against dev with SCKRL-311 installed (9 placement specs with real auth), exact synthetic-user cleanup. This supplies SCKRL-311's real-auth evidence. Follow-up F5: malformed JSON returns 500 instead of 400 on items and shopping-list.                                                                                                                                                                                                                                                                                                      | Chair              |
| 2026-11-02 | [SCKRL-911 board](docs/council/SCKRL-911.md) ratified. Dependabot fixes merged into stage1: `next` 15.5.28, `vitest` 4, overrides, Playwright 1.64.1. Critical advisories 7 → 0, audit 111 → 5 (dev tooling only). Follow-up: Expo SDK 57 patch bump.                                                                                                                                                                                                                                                                                                                                                                                                                                           | Chair              |
| 2026-11-02 | [SCKRL-912 board](docs/council/SCKRL-912.md) unanimous plus Chair AGREE; merged into stage1. Covers F1 (23503/23505 → PT409 PLACEMENT_CONFLICT via new migration `20261102225020`), L4, F5 (malformed JSON → 400 on items and shopping-list), plus web fallback removal. 399 unit tests pass, local SQL replays pass, and the dev dry run is clean. The dev `db:push` is pending the owner. F4 is narrowed: items have no outcomeUnknown contract, so current failure behavior is pinned instead.                                                                                                                                                                                               | Chair              |
| 2026-11-03 | SCKRL-912 migration applied to dev via `supabase db push`; the dev history is now up to date. The self-hosted runner `sackerl-macbook` is installed as a launchd service and online. `DEV_DATABASE_URL` environment secret is pending the owner. Opened SCKRL-921 spike: Austrian retailer catalog and receipt-alias mapping (an early P2.1/P2.4 discovery).                                                                                                                                                                                                                                                                                                                                    | Chair              |
| 2026-11-03 | [SCKRL-913 board](docs/council/SCKRL-913.md) unanimous plus Chair AGREE; merged. Generalized `run_sql_suite.py` (101/101 on PG14), the `sql.yml` workflow on the self-hosted runner (F2) and `readJsonBody` on the remaining routes. Follow-up F6: api-client vitest also collects `dist/*.test.js`, which double-counts its tests.                                                                                                                                                                                                                                                                                                                                                             | Chair              |
| 2026-11-03 | SCKRL-921 spike round 3 unanimous (QA, Backend, Infrastructure) plus Chair AGREE: **conditional GO**. On the synthetic corpus, precision is 93% (about 88% excluding seed-leakage exact matches) against a 24% regex baseline. Production wiring waits for 20–30 real BILLA/HOFER/LIDL receipts to meet ≥90% precision at ≥60% coverage. Open Food Facts deferred; no scraping. The merge into stage1 waits on w3's report and normalizer fixes.                                                                                                                                                                                                                                                | Chair              |
| 2026-11-03 | SCKRL-921 merged into stage1 after the round-3 conditions were fixed. [SCKRL-914](docs/council/SCKRL-914.md) fast lane, unanimous plus Chair AGREE; merged. F6: vitest excludes `dist` (api-client 354 → 177 real tests). F3: the 311/912 inverse is documented and validated by round-trip on disposable PG14, NOT applied, owner-only. Note: don't run `turbo build` and `typecheck` in one invocation (a Next `.next/types` race).                                                                                                                                                                                                                                                           | Chair              |
| 2026-11-03 | [SCKRL-305](docs/council/SCKRL-305.md) placement UI: round 1 unanimous plus Chair AGREE. w2 implemented it (local 246fd8e, then QA fixes 940f180, branch feature/SCKRL-305-placement-ui, not pushed). Independent QA (Sonnet) found 1 high and 2 medium findings plus 3 low, all fixed with regression tests; QA re-verified: AGREE, mobile tests 154/154, no dependency, api-client or SQL changes. Status **Review**. Before Done: the simdrive tap and unknown-retry run (needs 908 merged and the Accessibility grant; it must confirm Home with no 'Still confirming' alert) and acceptance of 304/312. Merge order: 908, then rebase 305 (flip the CTA assert in 50-receipt-review.json). | Chair              |
| 2026-11-04 | [SCKRL-908](docs/council/SCKRL-908.md) mobile E2E: driver switched from simdrive to Maestro 2.12.1, with owner approval (host Accessibility trust unavailable). Live run 8/8 on the iPhone 17 simulator against dev (`20261104105619-sjay`), with synthetic-user cleanup. Independent QA AGREE (own run 8/8), then Chair AGREE; merged into stage1 as 5d12366. The 304/312 native navigation and accessibility evidence now comes from these flows. Follow-ups: SCKRL-922 (auth email field overflow) and SCKRL-923 (shopping-list Add needs two taps).                                                                                                                                         | Chair              |
| 2026-11-04 | [SCKRL-305](docs/council/SCKRL-305.md) placement screen merged into stage1 (68699b2) after independent QA AGREE and Chair AGREE. Maestro default suite 10/10 (`20261104132316-moao`) and fault suite 3/3. It switches Home to `listUnplacedReceiptReviews` (placed receipts no longer appear as pending) and adds flow 51 (same receipt resumes after restart). **Owner decision A:** remaining SCKRL-304/312 items accepted on unit and connected evidence plus the one-time [manual checklist](docs/qa/stage1-manual-checklist.md). **SCKRL-304, 312, 305 Done.** Follow-up SCKRL-924 (Stage 1 blocker): Scan shows 'Household not found' for a fresh user.                                   | Chair              |
| 2026-11-04 | Owner direction: Codex/GPT takes the independent QA seat for Stage 1, using [codex-qa-handover-2026-11-04](docs/agents/codex-qa-handover-2026-11-04.md). Codex is QA only and writes no product code; its results go in `docs/qa/codex-stage1-qa-2026-11.md`. Claude sessions resume implementation afterwards. SCKRL-924 is in progress in Claude w2 (`fix/SCKRL-924-household-on-scan`, not merged).                                                                                                                                                                                                                                                                                          | Chair              |
| 2026-11-05 | Independent Codex Stage 1 QA: **OBJECT** to dev merge; [report](docs/qa/codex-stage1-qa-2026-11.md). Fresh checks: 471 unit tests + 1 skipped, 82 dev API, Maestro default 10/10, fault 3/3 and forced direct replay 3/3; synthetic cleanup confirmed. Reproduced failed attempt persistence and stale placement-status copy. Known household-membership race documented; candidate 924 focused tests pass 38/38, native startup remains pending. Ten actual manual boxes remain unverified; historical Done/owner decision A preserved. QA-only council revisions and votes are recorded in the report; no product edits, migration, deployment or merge.                                      | Codex QA / Council |
| 2026-12-19 | Owner decisions: any household member may rename the household (membership required; only renaming is widened), implemented in SCKRL-935. Branches outside the program are dropped (archive tags kept); merged remote branches deleted and stale Dependabot PR #10 closed (superseded by SCKRL-934). 933 B2: keep automatic `dev` migrations without an approval gate, because `dev` is a test environment. `dev` merges into `main` after Stage 1 completes. SCKRL-952 owner pass. Placement-fault suite repair opened as SCKRL-953. |
| 2026-12-19 | Owner direction: improve the SCKRL-921 receipt category matcher instead of dropping it, as SCKRL-954, next after SCKRL-934. It uses noun-priority and prefix fixes, an Open Food Facts brand list (ODbL; Council confirms licence use) and a fair retest on new owner receipts. No store-site scraping. |

## Open Decisions

- Provide staging/prod Supabase values when those environments are created; add the rotated server-only service role key or database URL only to ignored local env files when future runtime QA requires it.
- Choose the production OCR provider to replace the deterministic local fallback when real receipt image extraction is implemented.
- Confirm GitHub branch protection and required checks after CI lands on the remote.
