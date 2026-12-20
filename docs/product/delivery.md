# Save & Savour delivery tickets

[Live board](../../status.md) · [Roadmap](../../epic.md) · [Original briefs](../../features.md) · [Handoff](../agents/codex-claude-handoff.md)

These are the forward briefs indexed by features.md. The board controls readiness. Read a card
with its original ticket when one exists. Related IDs from the [v1.3 CSV](../../Design/Phase%203/save-and-savour/backlog/Implementation-Backlog-v1.3.csv)
identify earlier contracts and implementation to inspect. An extension has its own acceptance criteria.
It never silently expands or closes its parent. Compare [design boards](../../Design/Phase%203/save-and-savour/canvas)
and [amendments](../../Design/Phase%203/save-and-savour/architecture/Architecture-v1.3-changes.md) with
the accepted ADRs. Resolve discrepancies before implementation.

## How to take one ticket

- **Ready** requires the preceding required milestone gates, listed dependencies integrated on the
  target base, linked historical prerequisites verified, a small reviewable scope and explicit file
  ownership. If the task spans more than one small PR, split it into numbered children on the board
  before starting. Each child goes through the full review loop. Never close a parent on a partial test.
- **Claude** owns the deliverable and its tests. For QA cards Claude prepares the harness, fixtures and
  reproduction notes. Independent results belong to Codex. For decisions, deliver options, consequences
  and a recorded decision or hold. An unresolved decision blocks dependent work.
- **Codex** independently verifies every requirement and failure case on the same revision, records
  observed versus expected results, and brings you the last line as a short guided test. Backend
  tasks include a redacted before/after example you can inspect without running SQL. Every card
  needs evidence, even where the design lists no separate evidence file. The Codex line specifies
  the acceptance test Claude must make pass. Only Claude implements changes to achieve that result.
- **All UI** covers loading, empty, retry, lost access, cancellation, accessible names, large type,
  keyboard or touch focus and tap alternatives. Measure against the named board and replay after
  restart. Never treat a prototype screen, sample receipt or stub as a live pass.
- **Boundaries** follow TEAM.md. Frontend owns apps/mobile and approved shared UI. Backend owns
  commands, API routes, packages/api-client and schema contracts. Infrastructure owns ADRs, jobs and
  storage. DevOps owns build and rollout tooling. Product owns decision records. QA owns evidence.
  Publish contracts and fixtures before dependent screens. Apply Council and ADR gates before
  sensitive work. A task involving several roles still has one primary owner.
- **Proof** goes in a dated ticket section of the [exchange](../agents/codex-claude-handoff.md#exchange)
  with links to larger redacted reports in docs/qa or decisions in docs/architecture. Use Node from
  .nvmrc, pnpm format:check, lint, typecheck and test for code plus relevant [SQL](../../supabase/tests),
  [API](../qa/e2e-web.md) and [mobile](../qa/e2e-mobile.md) checks. Verify disposable clean and populated
  migrations with rollback or forward fix. For docs check references, ordering and source consistency.
  Report skipped checks and cleanup. No real data, hosted writes, deployment or merge by implication.

## Parent contracts

The board tracks deliverable slices. Retain the original SCKRL scope and evidence in features.md
and the historical register. At each integration checkpoint record a criterion-by-criterion result
for its parent in the exchange. If an unmet criterion needs new work, add a separate numbered card
before marking the dependency satisfied. A prior merge alone cannot settle it.

| Original scope | Where to reconcile |
| --- | --- |
| 304, 305, 311, 312, 406, 924 | 931 inventories decisions. 932 covers the two outstanding flows. 939, 945 and 328 prove the affected integrated behaviors. |
| 308 private storage | 316, 317, 319 and 320 supply controls, policies, verification and upload. Verify cleanup and restore at 329 before 909. |
| 309 asynchronous processing | Decide the signaling clause at 321. Check 322–327 against 310 and the original brief before 328. |
| 010 and 910 diagnostics | 949 requires an approved telemetry scope, consent and redaction before enabling any transport. Reconcile legacy event names first. |
| 907 and 908 journeys | 950 requires authenticated API coverage and mobile development-build evidence beyond the two flows at 932. |
| 920 release | 946 covers staging only. Keep production release gates separate. |

## Pilot gate

Use the [architecture test suite](../../Design/Phase%203/save-and-savour/architecture/Save-and-Savour-Architecture-v1.2.pdf)
§21 with the v1.3 amendments. Independent QA repeats T01 real shop (909), T02 atomicity
(943/945), T03 OCR recovery (328), T04 manual (940), T05 dates and policy changes (939/313),
T06 tap versus drag at 200% with VoiceOver and TalkBack (936/215/328), T08 isolation across
rows, objects, events, jobs and exports (935/317/944/012), T09 physical reminders (948) and
T10 restore, deletion replay and job recovery (329). T07 belongs to Stage 2 (016/017/018).

Before recruiting, agree the proposed benchmark, consent and denominators. Use at least 60
permissioned receipts from three retailers across all input paths with independent labels, a held-out
set and results by input quality. Target ≥90% usable without full re-entry and 100% traceability for
confirmed receipt stock. Count activation once per home per the [measurement plan](measurement-plan.md).
Record numerator, denominator and exceptions. Any data loss, isolation breach or unapproved write
holds release. A successful demo alone cannot close this gate.

## Friend album acceptance journey

Proposed first pilot for 508 to decide. ShareCard shows “Anyone with the link”. Compare that with
named invitations and recommend private, named access. Settle identity, expiry, copy rights, reporting,
minor access and viewer counts before implementation. No public feed, voting or collaborative edits
unless separately scoped. Adapt the access tests to the recorded decision before Ready.

1. Anna makes a private three-recipe album and changes its order. A draft grants no access.
2. Anna previews her byline, permitted cover, titles and permitted recipe content. A stock count,
   allergy, price, shopping list, household identifier or private note in the preview fails QA.
3. Ben accepts the invite. Under the proposed model a forwarded URL or QR gives Cara no access.
   Ben can save the collection, never edit Anna’s recipes or join her home.
4. Ben sees missing quantities based only on his own eligible stock. Import, Surprise me and cooking
   recheck his selected diners. A public preview makes no suitability claim.
5. Anna revokes access. Test a new fetch, an open screen on reconnect, a saved reference and the
   original QR. No further protected reads. Show that exported images cannot be recalled.
6. Measure successful invited opens and saves, failed withdrawals and unauthorized reads with
   approved minimal data. A single unauthorized read blocks expansion.

## 1A · Protect the merged build

### SCKRL-931

**Pin the Save & Savour baseline** · Orchestrator · Start here

SS-01 · §2 · Related SCKRL-023

- **Claude** — Separate source, applied dev evidence and unknowns. Reconcile 304/305/311/312/406/908/924 against dated decisions.
- **Codex** — Cross-check the report against HEAD, migration evidence, opt-in flags, outstanding tests and feature tickets. Do not infer production state from source. Evidence — Gap register.
- **Your check** — Trace one claim to a commit and one to a test. Confirm F4/F5 are still open.

**First work package.** Start on the actual checkout. Capture branch, full HEAD and staged, unstaged
and untracked scope. Compare `ac3668b`, F3 merge `99d681e` and design merge `5284345` with
[ADR-0001](../architecture/adr-0001-reliable-food-loop.md), the [F3 brief](../council/F3-household-membership.md),
[owner runs](../qa/manual/README.md), [prior QA](../qa/codex-stage1-qa-2026-11.md) and migrations.
Write `docs/qa/sckrl-931-baseline.md` with each claim, observed revision, source link, local versus hosted
evidence, uncertainty and next ticket. Distinguish a reported installation from a fresh readback.
Reconcile the archived table by citing dated dispositions in the report. Keep disputed states open.
Include tab/name/illustration decisions still needed and whether an updated architecture edition exists.
Only this report, status checkpoint/row, review record and exchange are in scope. No product edits,
network, migration or worktree cleanup. Codex rechecks Git ancestry, every cited status and open gate.

### SCKRL-932

**Prove fresh Scan and placement on Expo 58** · QA · Needs SCKRL-931

- **Claude** — Use the approved dev fixture runner. Flow 15 yields one home, one membership and one owner link. Flow 55 starts below three pending and ends at the original count. Record cleanup or hold.
- **Codex** — Replay both flows independently. Verify fixture ownership, the three counts in 15, the precondition and stable count in 55, and confirmed cleanup.
- **Your check** — On a fresh account open Scan first. Save and place one review. Reopen Home and check it left pending exactly once.

**Runbook.** Inspect `apps/mobile/e2e/maestro/15*` and `55*` and the [runner](../qa/e2e-mobile.md)
against the approved target. Pin Expo 58 build, simulator, API and redacted fixture run. With hosted
test authorization run `pnpm --filter @sackerl/mobile e2e` in configured order. Capture both assertions,
pending before/after and cleanup evidence. Codex independently reproduces. If no compatible runtime,
authorization or fixture isolation is available, record Blocked. Earlier manual checks stay separate.

### SCKRL-933

**Check CI and database deployment boundaries** · DevOps · Needs SCKRL-931

SS-02 · §18 · Related SCKRL-001

- **Claude** — Compare workflow triggers with a feature branch and a dev push without deploying. Flag stale runtime pins.
- **Codex** — Check frozen pnpm CI, Vitest, SQL suite and Playwright coverage. Confirm only dev push triggers dev deployment. Evidence — Pipeline log.
- **Your check** — Inspect the trigger matrix. A feature push must never change hosted data.

### SCKRL-934

**Triage dependency alerts against this branch** · DevOps · Needs SCKRL-933

- **Claude** — Reconcile the dated 911 audit with available default-branch alerts and the current lockfile. Assign each release blocker a separate fix and retest. Unknown exposure stays open.
- **Codex** — Match a sample of severe alerts to installed production versus development paths and distinguish a local audit from hosted alert status.
- **Your check** — Review the most severe reachable advisory and its owner or evidence of resolution.

### SCKRL-935

**Settle household creation and isolation** · Backend · Needs SCKRL-932, SCKRL-933

SS-03 · §17 · Related SCKRL-008, SCKRL-009

- **Claude** — Review F3 §6 with Council. Cover orphan repair, concurrent first Scan, existing membership, older clients and non-owner rename. Keep disputed defaults open.
- **Codex** — Test cross-home reads, stale membership, session cleanup and direct RPC access alongside Next.js. Evidence — T08 integration report.
- **Your check** — Compare two simultaneous first scans and an unrelated account. Expect one usable home and no access from outside.

### SCKRL-936

**Verify the restyled shell** · Frontend · Needs SCKRL-931

SS-04 · §10 · Main, Home, Stock, List · Related SCKRL-007, SCKRL-901

- **Claude** — Compare merged fonts, mark, navigation, focus and selected state to Main and Home. Record owner decisions on tab destinations, illustration and store name before changing them.
- **Codex** — Exercise Expo Router, screen readers and 200% text with existing UI and tokens. Check iOS and Android builds. Evidence — T06 recording.
- **Your check** — Enlarge text and open each tab by voice. Scan and Use soon remain reachable.

### SCKRL-922

**Keep long sign-in emails readable** · Frontend · Needs SCKRL-936

- **Claude** — Reproduce on narrow screens in apps/mobile/app/auth.tsx. Fix clipping if present. Preserve cursor, focus and submission. Otherwise return regression proof.
- **Codex** — Repeat on a narrow phone at 200% text with a long address, a validation error and a successful submit.
- **Your check** — Paste a long address, edit its end and submit without the field covering the button.

### SCKRL-937

**Finish provenance labels** · Frontend · Needs SCKRL-936

SS-04B · §10 · Additions (legend), Home, Stock, Expiry, Scan, Insights

- **Claude** — Audit and finish the existing ProvenanceBadge in @sackerl/ui for Confirmed, Estimate and Learned with the shared tokens. Apply to dates, amounts and suggestions on Stage 1 screens, including spoken labels. Never invent learned data to fill a badge.
- **Codex** — Render all three variants. Verify the dashed gold ≈ estimate, spoken labels and non-colour cues on actual screens. Evidence — Component tests and T06 recording.
- **Your check** — Compare an estimate and an entered date with colour off. Hear their different sources.

### SCKRL-938

**Reconcile existing stock with acquisition history** · Backend · Needs SCKRL-935

SS-05 · §8 · Related SCKRL-201, SCKRL-202

- **Claude** — Compare direct writes and API fixtures. Preserve manual lots and fail on altered receipt attribution.
- **Codex** — Verify old unlinked rows survive and direct lineage changes fail. Reconcile linked items against acquisition events. Evidence — Ledger property tests.
- **Your check** — Follow a placed item to its source and verify a legacy item still opens.

### SCKRL-939

**Protect date evidence** · Backend · Needs SCKRL-938

SS-06 · §8 · Related SCKRL-312, SCKRL-406

- **Claude** — Replay T05 with leap days, impossible dates and month-only input. Compare a reviewed date with a later confirmation.
- **Codex** — Test unknown, no_date and dated review. Confirm only later in stock. No estimate or confirmation inherited. Evidence — T05 matrix.
- **Your check** — Save unknown, reopen and confirm a printed date. Check that the source changes only on confirmation.

### SCKRL-940

**Test the manual grocery loop** · Frontend · Needs SCKRL-937, SCKRL-939, SCKRL-936

SS-07 · §7 · ManualAdd, Home, Stock · Related SCKRL-212, SCKRL-401

- **Claude** — Deny notifications too. Edit a quantity and verify history after restart. Compare Home counts and Stock totals.
- **Codex** — Deny camera. Add five items via tiles, reopen and see correct quantities and date labels. Evidence — T04 evidence.
- **Your check** — Add five items without camera access, change milk to two and restart. Expect two milk and five lots.

### SCKRL-941

**Preserve shopping intent** · Frontend · Needs SCKRL-940

SS-08 · §14 · List · Related SCKRL-511

- **Claude** — Test an existing matching lot and duplicate taps. Verify no acquisition event fires.
- **Codex** — Add and check off an entry. Confirm matching stock appears without removing the entry or posting a purchase. Evidence — List journey.
- **Your check** — List milk already in stock. Check and uncheck it. Stock stays unchanged.

### SCKRL-923

**Make list Add work on the first tap** · Frontend · Needs SCKRL-941

- **Claude** — Reproduce with keyboard visible and hidden. Fix if needed. Ensure rapid taps and delayed responses cannot add two entries.
- **Codex** — Count list mutations with the keyboard up, with it down and on a slow reply. Check persistence after restart.
- **Your check** — Type pears with the keyboard open. Tap once and reopen the list. Expect one entry.

### SCKRL-510

**Stop Cooked it from deleting whole lots** · Frontend · Needs SCKRL-938

- **Claude** — In apps/mobile/app/recipe/[id].tsx remove the destructive shortcut until SCKRL-517. Preserve viewing and list actions. Spy on item mutations for a recipe using part of a lot.
- **Codex** — Spy on deleteItem and check stored quantities before and after the former shortcut. Confirm adding missing ingredients still works.
- **Your check** — Open a recipe needing one egg with six in stock. Leaving the recipe must still show six.

## 1B · Make storage and placement reliable

### SCKRL-214

**Move and finish whole lots safely** · Backend · Needs SCKRL-940

SS-15 · §8 · Stock, Consume (Moved tab: place only), StockBoard (adult view) · Related SCKRL-202, SCKRL-213

- **Claude** — Define versioned move and use/discard commands with event replay protection. Compare tap and drag inputs at the command boundary. No partial amounts yet.
- **Codex** — Move a whole lot, log full depletion and reject stale versions. Verify tap and drag equality. Evidence — Movement tests.
- **Your check** — Review before and after counts. Two concurrent moves leave exactly one destination.

### SCKRL-215

**Move food on StockBoard** · Frontend · Needs SCKRL-214

- **Claude** — Wire adult tap and drag paths, invalid targets, conflict refresh and explicit use or toss. Show updated zone totals and history. No helper controls.
- **Codex** — Compare persisted zone IDs for both gestures and force the destination to disappear during a move.
- **Your check** — Move milk by tapping then drag it back. Cancel tossing it and check both totals.

### SCKRL-407

**Explain estimated and overdue dates** · Frontend · Needs SCKRL-939

- **Claude** — Apply the existing warning brief on Stock, Use soon and detail. Offer explicit correction or cancelable discard. Never infer safety from a date.
- **Codex** — Compare exact, estimated, overdue and unknown dates with non-colour cues and verify zero writes on cancel.
- **Your check** — Open an overdue estimate and cancel discard. The item and original date remain.

### SCKRL-408

**Separate snooze from printed expiry** · Backend · Needs SCKRL-939

- **Claude** — Publish snooze and clear semantics with household calendar tests for midnight, daylight changes and repeated calls. Wire the mobile snooze action and preserve all expiry evidence.
- **Codex** — Diff expiry facts before and after repeated snooze and clear across a clock change. Exercise the existing mobile snooze path.
- **Your check** — Compare the date and history before and after snoozing until tomorrow. Only reminder timing changes.

### SCKRL-313

**Define and enforce optional exact dates** · Backend · Needs SCKRL-939, SCKRL-936

SS-13A · §6 · Expiry · Related SCKRL-312

- **Claude** — Resolve scope for manual entry, edits, exclusions and pending drafts with the owner. Enforce at commit including mid-review setting changes. No guessed dates.
- **Codex** — Verify opt-in blocks undated review on every applicable path. Server rechecks stored values. Placement payload stays unchanged. Evidence — Policy matrix.
- **Your check** — Compare the same undated basket with the option off and on. Strict mode blocks saving until applicable dates are entered.

### SCKRL-314

**Guide exact-date corrections** · Frontend · Needs SCKRL-313, SCKRL-407

- **Claude** — Show all affected lines, jump to the first error and retain edits after server rejection on manual and receipt paths.
- **Codex** — Change the policy from another session while editing and verify focus, preserved corrections and server rejection.
- **Your check** — Enter an impossible date, fix it, then return to the basket. No other line changes.

### SCKRL-942

**Replay placement schema** · QA · Needs SCKRL-938, SCKRL-939

SS-14A · §7 · Related SCKRL-311

- **Claude** — Use disposable SQL only. Compare clean install, upgrade, grants and existing unlinked rows.
- **Codex** — Run clean and populated disposable SQL cases including legacy items and direct grants. Evidence — SQL suite report.
- **Your check** — Compare the legacy item count before and after replay. No row disappears.

### SCKRL-943

**Prove all-or-nothing placement** · QA · Needs SCKRL-942

SS-14B · §7 · Related SCKRL-311

- **Claude** — Inject failure after the first insert. Compare same-key changed input, two-key races and total acquisition events.
- **Codex** — Race zone deletion and replay. Verify no partial stock, same-key conflict and second-key canonical result. Evidence — Adversarial fixtures.
- **Your check** — Inspect a failed two-line placement. Expect zero lots then exactly two after safe retry.

### SCKRL-944

**Check hosted placement access** · Backend · Needs SCKRL-943

SS-14C · §7 · Related SCKRL-311

- **Claude** — Use approved synthetic fixtures and show cleanup. Compare actor and outsider responses before and after revocation.
- **Codex** — Compare direct RPC and handler results. Revoke membership before replay and verify denial before disclosure. Evidence — Hosted test report.
- **Your check** — Check that a former member cannot retrieve even a previously successful result.

### SCKRL-315

**Recover a lost save response** · Frontend · Needs SCKRL-944

SS-14D · §7 · Scan · Related SCKRL-311

- **Claude** — Kill the app between commit and response. Scope recovery to the right account and preserve drafts for unresolved outcomes.
- **Codex** — Check persistence of the key and exact input. Verify canonical status after response loss. No auto retry with a new key. Evidence — Recovery journey.
- **Your check** — Restart after a dropped response. Expect one placement and no second basket.

### SCKRL-945

**Reconcile placed stock and review** · Backend · Needs SCKRL-315, SCKRL-938, SCKRL-939

SS-14 · §7 · Scan, Stock · Related SCKRL-311

- **Claude** — Reconcile receipt exclusions, original zone, acquisition and current lot. Document flag state separately. No rollout here.
- **Codex** — Test canonical result, unknown outcome recovery, one item per included line, zone races and rollback. Check that opt-in reads remain gated. Evidence — T02 and the placement portion of T01. Full T01 needs 909.
- **Your check** — Open the same placement twice and count items. Excluded lines never appear.

### SCKRL-953

**Repair the placement-fault suite on Expo 58** · QA · Needs SCKRL-932

Related SCKRL-942, SCKRL-943 · From the SCKRL-932 follow-up

- **Claude** — `apps/mobile/e2e/placement-fault.config.yaml` chains 10 → 15 → 56 and stops at Flow 15's fresh-user precondition. Re-chain it so each run starts from a valid fresh-user state. Keep the fault gate (`EXPO_PUBLIC_APP_ENV=dev`, `drop-first-response`) dev-only.
- **Codex** — Run the fault suite on a dev build on Expo 58 3/3 times. Confirm a dropped first response ends in exactly one placement. Evidence — Maestro run IDs.
- **Your check** — None. Codex's run evidence is enough.

## 1C · Turn real receipts into stock

### SCKRL-946

**Prepare installable test builds** · DevOps · Needs SCKRL-933, SCKRL-934

- **Claude** — Bound 920 to staging build recipes, isolated API configuration, smoke login and rollback. Record exact iOS and Android build IDs when authorized.
- **Codex** — Cold-install both builds, check their API targets and reproduce a failed login without production access.
- **Your check** — Open the test build and confirm its target environment and a working sign-in.

### SCKRL-316

**Decide private media handling** · Business Process Analyst · Needs SCKRL-935, SCKRL-931

SS-09 · §17 · Related SCKRL-308

- **Claude** — Write the ADR and data map before uploads. Include thumbnails, backups, raw text, consent, deletion, region and subprocessors. Require separate real-data clearance.
- **Codex** — Verify the 30-day default retention (receipt media deleted 30 days after placement, or 30 days after capture for abandoned or failed receipts, with earlier deletion on request), processor terms, region, real-data authorization and purge test plan. Privacy review before production. Evidence — Decision record.
- **Your check** — Review what survives after deleting a photo and when failed uploads expire.

### SCKRL-317

**Restrict private media access** · Backend · Needs SCKRL-316, SCKRL-935

SS-10B · §6 · Related SCKRL-308

- **Claude** — Publish the 308 manifest, limits, short-lived grant and deletion contract before client work. Test guessed paths and replay after revocation.
- **Codex** — Check public reads, wrong-home paths and expired grants fail and only paths persist. Evidence — Storage policy tests.
- **Your check** — Compare the owner opening a page with another household denied the same reference.

### SCKRL-307

**Capture or import local pages** · Frontend · Needs SCKRL-317, SCKRL-946, SCKRL-936

SS-10A · §6 · Capture

- **Claude** — Use approved test pages. Preview, reorder and retake. Cover JPEG, PNG, supported HEIC, PDFs and size limits. Keep local-only until upload integration.
- **Codex** — Exercise camera, gallery and PDF, denial, cancel and manual escape on both platforms. Evidence — Device footage.
- **Your check** — Cancel the camera, import two pages and retake one. Check order and the manual exit.

### SCKRL-319

**Verify pages before processing** · Backend · Needs SCKRL-307, SCKRL-317

SS-10C · §6 · Related SCKRL-308

- **Claude** — Validate manifest order, byte limits, signatures, page count and digests server-side. Reject partial manifests without processing.
- **Codex** — Test rejection of forged types, excessive pages and bad checksums. Repeated finalize produces one enqueue intent. Evidence — API fixtures.
- **Your check** — Inspect a missing page and a renamed invalid file. Neither reaches processing.

### SCKRL-320

**Resume private uploads** · Infrastructure · Needs SCKRL-319, SCKRL-935, SCKRL-316, SCKRL-307, SCKRL-317

SS-10 · §6 · Capture · Related SCKRL-307, SCKRL-308

- **Claude** — Integrate 307 and 308. Interrupt mid-batch, expire the grant and resume. Verify abandoned objects are removed on schedule.
- **Codex** — Upload camera, gallery and PDF pages. Verify rejection of invalid files, resumption of missing pages and purge of abandoned media. Evidence — Upload fixtures.
- **Your check** — Disconnect after page one, reconnect and finish. Check that page one appears once.

### SCKRL-321

**Choose where OCR runs** · Infrastructure · Needs SCKRL-933, SCKRL-316

SS-11A · §6 · Related SCKRL-309

- **Claude** — Compare a failed job on approved candidates. Record an ADR including data location, redaction, costs, retry limits and rollback. Resolve polling versus the legacy 309 webhook clause.
- **Codex** — Check the region, retries, cost and observability evidence against a failed and reclaimed job on candidate runtimes. Evidence — Decision record.
- **Your check** — Review one failed attempt and how it can resume without a second charge being assumed safe.

### SCKRL-322

**Lease and recover OCR attempts** · Backend · Needs SCKRL-935, SCKRL-321

SS-11B · §6 · Related SCKRL-309

- **Claude** — Publish the attempt and status contract. Simulate worker death and late completion. Preserve the SCKRL-310 generation contract.
- **Codex** — Race claims and expire a lease. Check stale results fail and the receipt and parser/provider versions are deduplicated. Evidence — SQL concurrency log.
- **Your check** — Compare two workers claiming the same receipt. Only the current lease may publish.

### SCKRL-323

**Select an OCR provider** · Business Process Analyst · Needs SCKRL-316, SCKRL-320, SCKRL-321

- **Claude** — Compare approved candidates on the same permitted corpus by locale, price accuracy, latency, cost and retention. Record a decision or hold. Keep 921 and eBon spikes unwired.
- **Codex** — Check equal samples, independent labels, data permissions and retained copies. Compare timeout and cost results.
- **Your check** — Compare corrected lines for the same difficult receipt and review provider tradeoffs.

### SCKRL-324

**Connect the approved OCR adapter** · Backend · Needs SCKRL-319, SCKRL-322, SCKRL-323, SCKRL-321

SS-11C · §6 · Related SCKRL-309

- **Claude** — Use the selected server adapter. Exercise timeout, quota and no lines. Require redacted traces and a rollback path.
- **Codex** — Check secrets stay server-side. Verify provider errors, bounded retries and promotion of complete candidates only. Evidence — Redacted integration trace.
- **Your check** — Inspect a timeout followed by recovery. A previous good result stays readable.

### SCKRL-325

**Show receipt processing progress** · Frontend · Needs SCKRL-322, SCKRL-936

SS-11D · §6 · Scan · Related SCKRL-309

- **Claude** — Render uploaded, parsing, parsed and failed with bounded polling, retry guidance and manual escape. No background loop.
- **Codex** — Check polling stops on terminal state or background, resumes after restart and permits manual fallback without Realtime. Evidence — Vitest and device test.
- **Your check** — Close during processing and reopen. Resume the same receipt or see how to continue manually.

### SCKRL-326

**Prove real OCR end to end** · Backend · Needs SCKRL-320, SCKRL-324, SCKRL-325, SCKRL-321, SCKRL-322

SS-11 · §6 · Capture, Scan · Related SCKRL-309

- **Claude** — Trace one authorized real page from private object to an editable generation with redacted timing and job IDs.
- **Codex** — Run a real verified page through a leased worker. Poll to review. Exhausted retries preserve the last good generation. Evidence — Scorecard and trace.
- **Your check** — Read a real line in review. Verify a failed reparse leaves the earlier version available.

### SCKRL-327

**Normalize difficult receipt lines** · Backend · Needs SCKRL-326

SS-12 · §6 · Scan · Related SCKRL-303, SCKRL-310

- **Claude** — Run independent golden cases for decimal commas, weighed goods, repeat lines, deposits and discounts. Reject stale generations without erasing corrections.
- **Codex** — Verify deterministic parsing remains available for local development and tests. Confirm failed production capture never substitutes synthetic input. Deterministic normalization of real OCR remains allowed. Validate decimals, discounts, duplicates, unknown prices and atomic promotion. Evidence — Golden receipts.
- **Your check** — Compare two identical milk lines and a discount to the receipt. No invented price or lost line.

### SCKRL-954

**Improve receipt category suggestions** · Backend · Needs SCKRL-921 spike, owner holdout receipts

Owner direction 2026-12-19 · Related SCKRL-327, SCKRL-224, SCKRL-321, SCKRL-323

- **Claude** — Fix the misses from the 921 real-receipt run (`receipt-aliases.ts`): the main noun decides (Kefirdrink → dairy), BILLA and HOFER prefixes and truncated words. Add an Open Food Facts brand-to-category list. It is ODbL, needs attribution, and the Council confirms licence use before shipping. Suggestions only: the user confirms every category. Learning from corrections stays with SCKRL-224.
- **Codex** — Rerun the measurement on a fresh holdout of the owner's receipts, including LIDL, that was not used for tuning. Apply the 921 verdict table, excluding exact matches ([resume note](../agents/sckrl-921-resume-2026-11-05.md)). GO needs precision ≥ 90%, coverage ≥ 60%, auto-accept at 0.85 with precision ≥ 95%, and every chain ≥ 40% coverage. Suggest-only is 85–90% precision or 45–60% coverage. Below 85% precision or 45% coverage is NO-GO. Evidence — Measurement report without private receipt text.
- **Your check** — Scan a new receipt, read the suggested categories and correct one.

### SCKRL-328

**Sort and place corrected groceries** · Frontend · Needs SCKRL-314, SCKRL-327, SCKRL-945, SCKRL-940, SCKRL-313

SS-13 · §6 · Scan, SortGame, Expiry · Related SCKRL-304, SCKRL-305, SCKRL-312

- **Claude** — Integrate Scan, SortGame and Expiry using 304/305/312. Require explicit include or exclude, resolve stale drafts and show true commit state. T03 covers glare, rotation, split pages, PDF text, missing fields and timeout.
- **Codex** — Resolve unreadable rows by drag or tap. Verify location cannot establish identity and edits survive failure. Evidence — T03 and T06.
- **Your check** — Correct an unreadable label, exclude a deposit and sort by tap. Reopen Stock and match the included lines.

### SCKRL-306

**Find a receipt after shopping** · Frontend · Needs SCKRL-328

- **Claude** — Sort newest first and filter by store. Resume pending by ID. Keep placed history read-only after photo expiry. Never re-place from history.
- **Codex** — Open a stale history link from another account. Verify denial and no second placement on repeated opens.
- **Your check** — Open yesterday’s store, reopen a pending basket and then a placed one. Only the pending one resumes.

### SCKRL-329

**Purge media and rehearse recovery** · Infrastructure · Needs SCKRL-320, SCKRL-945, SCKRL-306

SS-20 · §17 · Insights (data panel) · Related SCKRL-308

- **Claude** — Test day 29/30 boundaries, explicit deletion and backup restore with tombstone replay and job restart. Retain the permitted receipt facts for stock traceability.
- **Codex** — Test early purge, the 30-day default media lifecycle (from placement or from capture for abandoned or failed receipts), QA cleanup, parent deletion retaining stock and recovery. Evidence — T10 recovery log.
- **Your check** — Delete a photo early. History must explain its absence while the placed item remains.

### SCKRL-909

**Trace a real shop after purge** · QA · Needs SCKRL-328, SCKRL-329, SCKRL-945

SS-21A · §21

- **Claude** — Automate the approved alpha journey. Reconcile quantities, totals, exclusions and original locations. Repeat with lost response and app restart.
- **Codex** — Run real capture through review and placement, purge image, resolve source line and confirm no duplicate on retry. Evidence — Redacted journey report.
- **Your check** — Compare a receipt to Stock after photo deletion. Every included line appears once and opens its history.

## 1D · Deliver quiet reminders and qualify the pilot

### SCKRL-416

**Decide who receives reminders** · Business Process Analyst · Needs SCKRL-935, SCKRL-408

- **Claude** — Get owner and Council decisions on per-member versus household delivery, device choice, transport, privacy, quiet times and travel. Record an ADR before implementation.
- **Codex** — Walk the recipient matrix with one disabled phone and an account swap. Flag any ambiguous send before implementation.
- **Your check** — Review a two-phone household with one person opted out. Identify exactly who receives what.

### SCKRL-417

**Register and remove devices** · Frontend · Needs SCKRL-416, SCKRL-936, SCKRL-935

SS-17A · §11 · Reminders · Related SCKRL-411

- **Claude** — Test contextual consent, denial, token refresh, logout and account switch. Verify server cleanup with redacted evidence.
- **Codex** — Verify consent timing after the first item, token rotation, disable, logout removal and token redaction. Evidence — Registration trace.
- **Your check** — Decline once, then enable in settings. Log out and confirm this phone stops receiving alerts.

### SCKRL-411

**Preview and control reminders** · Frontend · Needs SCKRL-417, SCKRL-407, SCKRL-408, SCKRL-935, SCKRL-936

SS-17 · §11 · Reminders

- **Claude** — Use the actual eligibility query for the preview. Exercise product and category exclusions and off. Freezer means location only.
- **Codex** — Request permission in context. Set preferred device, zone, lead, exclusions, snooze and off. Preview actual query. Evidence — Preference fixtures.
- **Your check** — Exclude milk and snooze eggs. The preview drops both without changing dates.

### SCKRL-418

**Prevent duplicate deliveries** · Infrastructure · Needs SCKRL-417, SCKRL-938, SCKRL-416

SS-18A · §11 · Related SCKRL-412

- **Claude** — Race two workers across a clock change, rotate the token and remove stock before dispatch. Record unknown provider outcomes without blind resend.
- **Codex** — Verify one claim per slot, a final item check, no empty push and no duplicate on ambiguous timeout. Evidence — Clock fixtures.
- **Your check** — Review two simultaneous runs for one due slot. At most one send is authorized.

### SCKRL-412

**Schedule the daily summary** · Infrastructure · Needs SCKRL-411, SCKRL-418, SCKRL-939

SS-18 · §11 · Reminders · Related SCKRL-408, SCKRL-412

- **Claude** — Cover household timezone and daylight boundaries. Filter stale, consumed and excluded lots. Verify the approved recipient rule and snooze reset.
- **Codex** — Test 08:00, top three in two days, empty selection, weekends and snooze. Confirm recipient policy before rollout. Evidence — Scheduler tests.
- **Your check** — Preview four due items and a later one. Expect the top three, then silence when all are snoozed.

### SCKRL-421

**Keep a private reminder inbox** · Frontend · Needs SCKRL-412

- **Claude** — Persist authorized history and read state as specified in 421. Recheck access and handle removed items gracefully.
- **Codex** — Compare Today and Earlier over midnight. Mark all read and test a different user on the same device.
- **Your check** — Open a reminder twice, refresh and check unread state. An old link cannot revive a removed item.

### SCKRL-947

**Open Use soon safely** · QA · Needs SCKRL-412

SS-19A · §11 · Reminders · Related SCKRL-412

- **Claude** — Exercise cold and warm starts, logout, stale links and a snoozed item on both platforms. Check navigation with new styling.
- **Codex** — Tap notification into SCKRL-401. Verify no automatic discard or date edit after snooze. Evidence — iOS and Android evidence.
- **Your check** — Tap a notification with the app closed. View the item and go back. No disposal or date change.

### SCKRL-948

**Verify real device delivery** · QA · Needs SCKRL-947, SCKRL-215, SCKRL-421, SCKRL-412, SCKRL-214

SS-19 · §11 · Reminders · Related SCKRL-411, SCKRL-412

- **Claude** — Use physical iOS and Android phones, logged local and UTC times and the architecture §11 matrix. Separate permission, provider and app failures.
- **Codex** — Execute supported device matrix including offline recovery, app closure, travel, token rotation and denied access. Evidence — T09 device log.
- **Your check** — Check delivery on an opted-in phone and silence on a disabled one. Review travel and offline results.

### SCKRL-011

**Recover an account safely** · Backend · Needs SCKRL-935

- **Claude** — Define and test a scoped recovery link, expiry, reuse denial, sign-out and access from an old session. Include mobile return to sign-in.
- **Codex** — Exercise expired, reused and wrong-account links. Check no cross-account session survives.
- **Your check** — Reset a test account, then retry the old link. It cannot grant access twice.

### SCKRL-012

**Delete a test account end to end** · Infrastructure · Needs SCKRL-011, SCKRL-329, SCKRL-417

- **Claude** — Publish a deletion manifest and recovery policy for rows, media, jobs, tokens and backups. Test interruption and replay on authorized fixtures. Separate later shared ownership.
- **Codex** — Compare the manifest against actual stored objects and rows after interruption and restore. Verify another account survives.
- **Your check** — Cancel deletion once. Confirm on a disposable account and inspect the removal report.

### SCKRL-949

**Prove beta operations and measurement** · DevOps · Needs SCKRL-909, SCKRL-948, SCKRL-012, SCKRL-934

- **Claude** — Scope 010/910 to approved, minimal diagnostics and the measurement plan. Exercise redaction, consent, failure alerting, rollback and opt-out. Keep real telemetry off until authorized.
- **Codex** — Trigger a synthetic failure, inspect logs for identifiers and verify a single activation after retry.
- **Your check** — Review one redacted failure and the same session opted out. No raw food receipt, token or personal data appears.

### SCKRL-950

**Qualify a small mobile beta** · QA · Needs SCKRL-949, SCKRL-923, SCKRL-510, SCKRL-946

- **Claude** — Verify 907 API and 908 development-build journeys, accessibility, consent, recovery and release blockers. Require reviewed runbooks and explicit pilot authorization before collecting data.
- **Codex** — Reproduce the install, rollback and opt-out paths from the runbook. Record missing device coverage as a hold.
- **Your check** — Use the install links and review open risks, supported devices and how to leave the pilot.

### SCKRL-951

**Decide whether Stage 1 passes** · QA · Needs SCKRL-950, SCKRL-941, SCKRL-327, SCKRL-945, SCKRL-948, SCKRL-329, SCKRL-909

SS-21 · §21 · Related SCKRL-022, SCKRL-909, SCKRL-910

- **Claude** — Apply the [pilot gate](#pilot-gate). Include repeated shopping cycles, crash recovery, activation deduplication and a signed go or hold with linked defects.
- **Codex** — Run T01-T06 and T08-T10 and the benchmark (T07 moves to Stage 2 with SS-16). Reconcile one activation per home and trace every posted line. Report blockers to Claude. Evidence — Go or hold report.
- **Your check** — Trace one shop to stock and review benchmark denominators. Hold on any unexplained loss, leak or unapproved change.

## 2A · Share one home without losing changes

### SCKRL-216

**Account for partial use and undo** · Backend · Needs SCKRL-951

SS-22 · §8 · Consume · Related SCKRL-202

- **Claude** — Version lot events, units, rounding and reversal IDs. Reject negative balances, stale writes and incompatible units. Keep unknown prices unknown.
- **Codex** — Split 500 g, consume 250 g, discard remainder and reverse. Conserve cost and quantity. Accept empty reason. Evidence — Property suite.
- **Your check** — Review a 500 g lot split into two halves. Undo the discarded half and expect 250 g left.

### SCKRL-217

**Log use and waste from Consume** · Frontend · Needs SCKRL-216

- **Claude** — Preview remaining amount, optional reason, undo and stale refresh. Reconcile detail, totals and history after retry.
- **Codex** — Check the balance and event log after offline retry and a second undo. Never restore twice.
- **Your check** — Use half a tub, toss the rest and undo once. Check the amount and waste count after restart.

### SCKRL-218

**Distinguish freezing from moving** · Backend · Needs SCKRL-216, SCKRL-408, SCKRL-217

SS-22A · §8, 11 · Consume (Moved tab), Reminders (Frozen items) · Related SCKRL-406, SCKRL-408

- **Claude** — Publish freeze, thaw and reminder transitions then wire Consume and Reminders. Test declining freeze and thawing without a reminder.
- **Codex** — Verify the freeze question, unchanged visible printed date, optional freezer reminder and fresh prompt on thaw. Evidence — Freeze and thaw fixtures.
- **Your check** — Move bread into Freezer, decline freezing, then freeze and thaw it. The printed date never shifts.

### SCKRL-013

**Approve household permissions** · Business Process Analyst · Needs SCKRL-951, SCKRL-935, SCKRL-012

- **Claude** — Agree roles, invite channel, expiry, single-home conflicts, guardian scope, owner transfer, removal, exports and alert visibility. Write a permission table and privacy ADR first.
- **Codex** — Challenge every role with read, write, invite, export, leave and revoke cases including an already-joined adult.
- **Your check** — Compare owner, adult, helper, former member and friend. A recipe friend gets no home access.

### SCKRL-014

**Invite and revoke one adult** · Backend · Needs SCKRL-013, SCKRL-951

SS-23 · §12 · HouseholdShare · Related SCKRL-009

- **Claude** — Bind invitations to the approved recipient and role. Race redemption, replay after expiry and revoke during API, direct database and job access. Audit without secrets.
- **Codex** — Redeem invitation once. Revoke an active member and verify further reads and alerts stop. Evidence — Access matrix.
- **Your check** — Use an invitation twice. Only one membership appears. Remove it and inspect denied reads and alerts.

### SCKRL-015

**Manage members in HouseholdShare** · Frontend · Needs SCKRL-014

- **Claude** — Show pending, joined, expired and removed states. Handle wrong account and already-in-home errors. Confirm removal and clear stale screens.
- **Codex** — Use two distinct accounts and a third outsider. Exercise a forwarded invitation, cancellation and removal during refresh.
- **Your check** — Invite another account, join on phone B and revoke on A. Refresh B and verify no stock access.

### SCKRL-219

**Converge on shared stock and list** · Backend · Needs SCKRL-014, SCKRL-216, SCKRL-941

- **Claude** — Publish scoped changes, tombstones and consistent snapshot fallback. Use version checks and deduplicated writes. Test missed pages, duplicate events and revocation without Realtime.
- **Codex** — Race a list deletion against an edit, drop a page of updates and expire the cursor. Compare both clients with server state.
- **Your check** — Compare two phones after conflicting edits to the same 500 g lot. No negative balance or silent overwrite.

### SCKRL-220

**Coordinate shopping on two phones** · Frontend · Needs SCKRL-219, SCKRL-015, SCKRL-217

- **Claude** — Refresh on focus, reconnect and manual request. Show stale state, pending changes and conflict resolution. A shop may flag a covered entry but never checks it off silently.
- **Codex** — Reconnect in both orders after concurrent list and stock edits. Check for duplicate entries, stale totals and implicit purchases.
- **Your check** — A lists milk, B buys it and A reconnects. A sees it in stock and chooses whether to check it off.

### SCKRL-221

**Evaluate offline drafts** · Frontend · Needs SCKRL-014

SS-24A · §12

- **Claude** — Optional decision only. Compare polling alone with encrypted local drafts, expiry and conflict handling. Record defer or a separate approved build ticket.
- **Codex** — Test restart, logout wipe, expired access and stale reconciliation before enabling durable offline drafts. Evidence — Offline decision record.
- **Your check** — Review an offline edit followed by logout. No draft may surface for a different account.

### SCKRL-222

**Verify missed updates and live signals** · Infrastructure · Needs SCKRL-219, SCKRL-220, SCKRL-014, SCKRL-216

SS-24 · §12 · LivePush, HouseholdShare

- **Claude** — Prove correctness with signals disabled. Evaluate optional Realtime as an invalidation hint under an ADR. Check stale cursor fallback and removal during reconnect.
- **Codex** — Reconnect without a signal and refetch authoritative changes. Resolve stale 500 g move. Keep polling independently usable. Evidence — Two-device replay.
- **Your check** — Disconnect B while A moves a lot. Reopen B without a live signal. Both show the same place.

### SCKRL-419

**Control household activity alerts** · Frontend · Needs SCKRL-222, SCKRL-416, SCKRL-015

- **Claude** — Agree a minimal activity payload. Connect LivePush to member-specific shopping, list and use controls. Suppress self echoes, duplicates and revoked audiences.
- **Codex** — Replay an event and remove a member after enqueue. Inspect recipient counts and the lock-screen payload.
- **Your check** — Mute list changes on B. Edit the list on A and check B can refresh without being notified.

### SCKRL-016

**Restrict helper submissions** · Backend · Needs SCKRL-328, SCKRL-214, SCKRL-014, SCKRL-313

SS-16 · §10 · ManualAdd (helper toggle), StockBoard (helper view), HouseholdShare

- **Claude** — Require guardian and privacy approval first. Store proposals separately. Test direct writes, double approval, expired sessions, changed dates and rejection. Capture T07.
- **Codex** — Confirm direct helper mutations fail. Verify parent authority, dates and versions are rechecked on approval and replay has no effect. Requires household roles and invitations from SS-23. Evidence — T07 evidence.
- **Your check** — Submit a move as a helper. Nothing moves until a valid adult approves once.

### SCKRL-017

**Review helper changes together** · Frontend · Needs SCKRL-016, SCKRL-215, SCKRL-015

- **Claude** — Separate adult and helper navigation on ManualAdd and StockBoard. Show pending changes, batch rejection, stale conflict and parent review with reauthentication.
- **Codex** — Try deep links, parent session expiry and direct submission as a helper. Verify zero mutation until fresh approval.
- **Your check** — Reject a helper batch. Then change the lot while another is pending. Old approval must fail safely.

## 2B · Explain use and control household data

### SCKRL-223

**Normalize confirmed products and prices** · Backend · Needs SCKRL-216, SCKRL-327

- **Claude** — Define household-scoped identity, merge and correction history, retailer, currency, discounts and compatible unit prices. Separate a location choice from confirmation of an OCR alias.
- **Codex** — Compare grams with kilograms, incompatible units and a missing price. Replay an alias correction in two isolated households.
- **Your check** — Correct a label in one home. Another home sees no change. Compare €/kg only with a compatible unit.

### SCKRL-224

**Control household learning** · Backend · Needs SCKRL-223, SCKRL-216, SCKRL-013

SS-25 · §13 · Learning

- **Claude** — Gate evidence collection on consent. Expose correction, forget, disable and erase-all on Learning with counts. Verify suppression survives reconstruction and no shared training occurs.
- **Codex** — Correct a fact, forget it and replay events. Verify it stays absent. Disable learning and verify no new evidence. Learning stays inside one household. Household mappings never enter a shared training set. Each learned preference shows its evidence count. A storage location alone never establishes product identity. Evidence — Consent replay.
- **Your check** — Forget a preference and replay history. Disable learning, place another item and check no new evidence.

### SCKRL-225

**Reconcile Insights with actual use** · Backend · Needs SCKRL-224, SCKRL-217

SS-26 · §13 · Insights · Related SCKRL-415

- **Claude** — Calculate purchase and use intervals, compatible unit prices and reversal-adjusted waste. Break coverage down by source, locale, shop and parser version. Pair with 415 without claiming savings from missing prices.
- **Codex** — Reconcile used and discarded value with reversals and unpriced lots. Compare compatible price units only. Evidence — Golden insight report.
- **Your check** — Undo a discard. Verify value decreases and an unpriced item counts toward missing coverage.

### SCKRL-018

**Verify export and erasure in a shared home** · Business Process Analyst · Needs SCKRL-222, SCKRL-224, SCKRL-419, SCKRL-017, SCKRL-225

SS-27 · §17

- **Claude** — Extend the manifest and Insights controls to derived facts, events, jobs, backups and stale devices. Re-run T07 and T08, reconciliation and convergence. Require Stage 2 exit evidence.
- **Codex** — Verify member export scope, household deletion, cache expiry and retention changes across devices. Evidence — Deletion manifest.
- **Your check** — Export as a member then remove them. Inspect the permitted export and verify cached access expires.

## 3 · Help households buy only what they need

### SCKRL-530

**Reconcile the monthly budget** · Backend · Needs SCKRL-225, SCKRL-018

SS-28 · §14 · Buying

- **Claude** — Define household-local month boundaries and currency, returns and missing-price rules. Use an idempotent transaction ledger. No payment integration.
- **Codex** — Verify €320 less €178 yields €142. Cover month boundary, discounts, deposit exclusion and refund. Evidence — Accounting fixtures.
- **Your check** — Set €320 and spend €178. Expect €142 left. Replay the receipt and verify it stays €142.

### SCKRL-531

**Backtest buying recommendations** · Backend · Needs SCKRL-530

SS-29 · §14 · Buying · Related SCKRL-521

- **Claude** — Run in shadow mode. Compare with buying the last seen items on held-out histories. Agree thresholds before scoring, measure error and abstain on inadequate data.
- **Codex** — Test buy, wait, less, skip and abstain. Check explanations and suppression of weak or stale matches. Evidence — Rule evaluation.
- **Your check** — Review one buy and one wait explanation. Remove reliable history and expect no confident advice.

### SCKRL-532

**Review advice before editing List** · Frontend · Needs SCKRL-531

SS-30 · §14 · Buying, List · Related SCKRL-511, SCKRL-521

- **Claude** — Gate display on sufficient pilot data and beating the baseline. Explain quantity, freshness, assumptions and cost. Support corrections to budget, timing and staples.
- **Codex** — Accept, edit, dismiss and suppress. Only explicit confirmation may edit the list. Never initiate payment. Evidence — UI and API tests.
- **Your check** — Dismiss advice and check List is unchanged. Edit the quantity and confirm once. Expect one entry and no purchase.

## 4A · Cook from household stock

### SCKRL-533

**Set recipe rights and diner scope** · Business Process Analyst · Needs SCKRL-018, SCKRL-532

SS-31 · §15 · RecipeAlbum, ShareCard · Related SCKRL-507, SCKRL-508

- **Claude** — Separate the initial rights and safety matrix from later 508 discovery. Include licensed sources, cover art, byline, versions and restrictions on copying versus linking.
- **Codex** — Review rights for ingredients, images and sharing. Verify guardian and selected-diner rules cover each content type. Evidence — Rights matrix.
- **Your check** — Check a private note, a licensed recipe and an image of unknown origin. Only permitted fields may leave the home.

### SCKRL-534

**Record recipe versions and diner choices** · Backend · Needs SCKRL-533

- **Claude** — Define structured servings, quantities, units, optional ingredients, instructions and source. Separate preferences from hard exclusions. Protect profile access and deletion.
- **Codex** — Validate a recipe with missing units, a changed source and a removed diner. Check profile access from another account.
- **Your check** — Compare a dislike with a hard exclusion. Change the selected diners and verify the preview updates.

### SCKRL-535

**Enforce eligibility everywhere** · Backend · Needs SCKRL-533, SCKRL-534

SS-32 · §15 · Planner (Always respected) · Related SCKRL-506

- **Claude** — Obtain domain safety approval before use. Keep 506 expiry restrictions. Fail closed on unresolved evidence, changed versions and swaps. Avoid revealing which diner triggered a rejection.
- **Codex** — Test that conflicts and missing evidence block personalized results for selected diners across search, swaps, surprise, import and cooking. Evidence — Eligibility corpus.
- **Your check** — Try the same conflicting recipe in search, import and Surprise me. It must never become a personalized match.

### SCKRL-536

**Allocate ingredients without spending stock** · Backend · Needs SCKRL-535, SCKRL-216

- **Claude** — Version one calculation for servings, compatible units, eligible lots and optional ingredients. Prevent counting the same lot twice. No writes in preview.
- **Codex** — Check half servings, incompatible units, overdue lots, optional ingredients and one lot referenced twice.
- **Your check** — Scale a two-serving recipe to four. Inspect required, available and missing quantities. Stock stays fixed.

### SCKRL-537

**Explain recipe matches on every screen** · Frontend · Needs SCKRL-536, SCKRL-535

SS-33 · §15 · Recipes, RecipeDetail · Related SCKRL-501, SCKRL-505

- **Claude** — Use one result across Home, Recipes, detail, List and later Planner and albums. Show why, time, expiry and budget tradeoffs. Offer only missing amounts, accounting for an existing list entry.
- **Codex** — Recalculate servings. With four eggs required and three present expect one missing. Verify optional ingredients stay separate. Evidence — Detail fixture.
- **Your check** — With three eggs and four required, add one missing egg. Reopen detail. No duplicate egg or deduction.

### SCKRL-507

**Save personal recipes** · Backend · Needs SCKRL-537, SCKRL-533

- **Claude** — Apply the 507 brief for create, edit, archive, source and priority. Recheck eligibility on edit. Preserve album version references. No sharing yet.
- **Codex** — Verify cross-home denial, archival and version history. Check a pinned ineligible recipe cannot enter suggestions.
- **Your check** — Pin your own dish, change its servings and archive it. Pinning never changes the match score.

### SCKRL-538

**Plan several dinners** · Backend · Needs SCKRL-537, SCKRL-536

- **Claude** — Implement read-only simulation and swaps through next shop. Test two recipes competing for the last egg. Treat unconfirmed leftovers as unavailable. Publish a deduction preview contract for 517.
- **Codex** — Simulate two dinners and reorder them. Check allocations, swaps and that the event ledger stays unchanged.
- **Your check** — Swap dinner one. Dinner two recomputes its missing items and real stock stays unchanged.

### SCKRL-517

**Confirm cooking once** · Backend · Needs SCKRL-538, SCKRL-510, SCKRL-216, SCKRL-537

SS-34 · §15 · Planner, RecipeDetail · Related SCKRL-501

- **Claude** — Preview exact lot deductions, revalidate eligibility and versions, commit atomically on confirmation and support recovery. Verify replay against the real command. Separate cooked, skipped, substituted and leftover feedback.
- **Codex** — Simulate multiple dinners without double allocation. Recheck changed profiles and lots. Replay cook once. Evidence — Planner integration.
- **Your check** — Cancel first, then confirm two eggs out of six. Reopen after retry. Four remain and one cooking event exists.

### SCKRL-539

**Review the meal plan and deductions** · Frontend · Needs SCKRL-517, SCKRL-538

- **Claude** — Wire Planner and RecipeDetail to simulation and final confirmation. Recalculate after a profile or stock change. Handle ambiguous outcomes and undo via the accepted command.
- **Codex** — Reopen a lost response and compare event counts. Test a new exclusion introduced before confirmation.
- **Your check** — Choose two dinners, change a lot on phone B and return. Confirm only a refreshed deduction preview.

## 4B · Share recipe albums with friends

### SCKRL-508

**Decide how friends can share** · Business Process Analyst · Needs SCKRL-507, SCKRL-533, SCKRL-018

- **Claude** — Complete 508 discovery and the [audience decision](#friend-album-acceptance-journey). Define moderation, reporting, rate limits, deletion, saving versus copying, voting scope and pilot signals. Record proceed, defer or reject.
- **Codex** — Walk the three-account journey for each proposed model and record unresolved audience or licensing decisions.
- **Your check** — Compare a forwarded invite, a saved album and an exported image. Review exactly what revocation can remove.

### SCKRL-540

**Build an ordered private album** · Backend · Needs SCKRL-508, SCKRL-507, SCKRL-537

- **Claude** — Only after a proceed decision. Create, rename, add, remove, reorder and archive versioned entries with cover rights and optional byline. Reject stale reorder and unlicensed publication.
- **Codex** — Race two reorders and revoke art rights. Verify no partial order, stale cover or accidental publication.
- **Your check** — Build Quick weeknights with three recipes, move the last first and reopen. It stays first and private.

### SCKRL-541

**Browse albums like playlists** · Frontend · Needs SCKRL-540, SCKRL-535

- **Claude** — Wire RecipeAlbum with empty state, cover, owner, count, stable order and accessible move controls. Surprise me selects only eligible entries and handles none.
- **Codex** — Test accessible move controls and focus after removal. With zero eligible recipes verify no suggestion or stock action.
- **Your check** — Reorder without dragging and reopen. Exclude every entry and verify Surprise me offers no unsafe fallback.

### SCKRL-542

**Authorize revocable album access** · Backend · Needs SCKRL-541, SCKRL-533, SCKRL-535, SCKRL-537, SCKRL-018, SCKRL-508

- **Claude** — Implement the approved audience model, versioned sanitized projection, hashed expiring grant and per-fetch revocation. Test wrong account, forwarded token, expiry, withdrawal and rights changes. Audit without tokens.
- **Codex** — Revoke access between preview and retrieval. Try an outsider, a revoked grant and a changed recipe version. Inspect the returned fields.
- **Your check** — Invite B, try the forwarded link as C, revoke B and reopen. Compare with the approved access table.

### SCKRL-543

**Preview and send one album** · Frontend · Needs SCKRL-542, SCKRL-533, SCKRL-535, SCKRL-537, SCKRL-018, SCKRL-508

SS-35 · §15 · RecipeAlbum, ShareCard · Related SCKRL-508

- **Claude** — Build ShareCard preview, explicit audience and confirmation, copy link, QR and system share. All surfaces use the same permitted projection. Compare decoded QR, copied link and recipient view for forbidden fields. Cancel leaves no active invitation. Warn about downloaded copies.
- **Codex** — Reorder recipes and preview the sanitized link, QR and card. Verify rejection of unlicensed content and denial after revocation. Evidence — Share audit.
- **Your check** — Compare link and QR as a friend. Neither reveals your pantry or notes. Revoke from the album.

### SCKRL-544

**Save a friend’s album to your library** · Frontend · Needs SCKRL-543, SCKRL-535

- **Claude** — Use the approved save semantics. Propose a live reference with unfollow and unavailable states. Recheck rights and recipient eligibility. Test the [three-account journey](#friend-album-acceptance-journey) including withdrawn access and cache expiry.
- **Codex** — Run the complete three-account journey. Compare sender and recipient stock, check withdrawal after reconnect and confirm unfollow is local to the viewer.
- **Your check** — Save a friend’s collection, reopen it from your library and remove it. Their original remains intact.

## 5 · Suggest storage with an explanation

### SCKRL-226

**Preview likely storage locations** · Backend · Needs SCKRL-224, SCKRL-517, SCKRL-544

SS-36 · §16 · Assistant

- **Claude** — Compare questions and correction rates with manual sorting. Use confirmed household history only. Revalidate deleted zones and preserve tap alternatives.
- **Codex** — Check explanations for repeated choices and prompts under uncertainty. Simulate place deletion and verify no write before approval. Evidence — Placement test.
- **Your check** — Choose a different shelf and cancel. No lot moves and the label never changes.

## 6 · Evaluate an optional wellness pilot

### SCKRL-930

**Review nutrition only as discovery** · Business Process Analyst · Needs SCKRL-535, SCKRL-517

SS-37 · §16 · Nutrition

- **Claude** — Disabled by default. Assess evidence sources, conflicts, consent, withdrawal and deletion with synthetic cases. Any trial requires a new approved ticket and safety review.
- **Codex** — Verify consent and source requirements, suppression on unknowns and independent revocation and deletion in the proposed tests. Record the decision and synthetic test results.
- **Your check** — Review a missing source and a withdrawn consent case. Neither may produce a hint.

## 7 · Evaluate an isolated non-food pilot

### SCKRL-227

**Scope a bathroom-only trial** · Business Process Analyst · Needs SCKRL-018

SS-38 · §16 · Household

- **Claude** — Disabled by default. Design an isolated test with explicit admission, excluded categories on all input routes, cleanup and unchanged food statistics. Require a separate build decision.
- **Codex** — Check the proposed tests reject medicines and strong cleaners across all paths and compare food metrics on exit. Evidence — Simulated exit report.
- **Your check** — Review an excluded product and an exit report. Food metrics stay identical.
