---
tags: [code-map, receipts, pipeline]
---

# Receipt Pipeline

See [[Sackerl Code Map]], [[Mobile Navigation]], [[Authentication and Household]], [[Stock and Expiry]], and [[Maintenance]]. Follow [[Method Correlations]] for mobile and web method paths, SQL bodies and test references.

```mermaid
flowchart LR
  Scan[Mobile Scan screen] --> MCreate[createReceipt]
  MCreate --> Receipts[(Supabase receipts)]
  Scan -->|dev only| Sample[loadSampleReceipt]
  Sample --> Promote
  Sample --> MobileReview
  MCreate --> MobileReview[Mobile receipt-review/:id]
  MobileReview --> Snapshot[getReceiptReview]
  Snapshot --> Draft[createReceiptReviewDraft]
  Draft --> Validate[validateReceiptReviewDraft]
  Validate --> Payload[buildSaveReceiptReviewInput]
  Payload --> Save
  WebCreate[POST /receipts] --> WCreate[SackerlReceiptsClient]
  WCreate --> Receipts
  Parse[POST /receipts/:id/parse] --> Job[runReceiptParseJob]
  Job --> Text[OCR provider boundary]
  Text --> Parser[parseReceiptText]
  Parser --> Promote[promoteReceiptParse]
  Promote --> PromoteRPC[(promote_receipt_parse RPC)]
  Review[PUT /receipts/:id/items] --> Save[saveReceiptReview]
  Save --> SaveRPC[(save_receipt_review RPC)]
  MobileReview -->|saved and reviewed| Placement[ReceiptPlacementRoute]
  Placement --> Finalize[finalizeReceiptPlacement]
  Finalize --> Stock[(finalize_receipt_placement RPC)]
```

## User-flow map

| Stage                    | Current caller           | Key methods and source                                                                                                                                                                                                                                                  |
| ------------------------ | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Capture shell            | Mobile `ScanRoute`       | [`createUploadedReceipt`](<../../apps/mobile/app/(tabs)/scan.tsx>), [`getMobileReceiptsClient`](../../apps/mobile/lib/receipts.ts)                                                                                                                                      |
| Receipt row              | Mobile or web            | [`createReceipt`](../../packages/api-client/src/receipts.ts), `GET/POST /receipts` ([route](../../apps/web/app/receipts/route.ts))                                                                                                                                      |
| Parse                    | Web route only           | `POST /receipts/:id/parse` ([route](../../apps/web/app/receipts/[id]/parse/route.ts)), [`runReceiptParseJob`](../../apps/web/lib/receipt-parsing.ts)                                                                                                                    |
| Deterministic parsing    | Server/shared package    | [`parseReceiptText`](../../packages/api-client/src/receipt-parsing.ts), [`confidenceLevelForScore`](../../packages/api-client/src/receipt-parsing.ts)                                                                                                                   |
| Atomic promotion         | Shared client → Postgres | [`promoteReceiptParse`](../../packages/api-client/src/receipts.ts), `promote_receipt_parse` ([migration](../../supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql))                                                                                   |
| Review snapshot          | Mobile and web           | [`getReceiptReview`](../../packages/api-client/src/receipts.ts), `GET /receipts/:id/items` ([route](../../apps/web/app/receipts/[id]/items/route.ts))                                                                                                                   |
| Corrections/manual lines | Mobile/web → RPC         | [`saveReceiptReview`](../../packages/api-client/src/receipts.ts), `PUT /receipts/:id/items` ([route](../../apps/web/app/receipts/[id]/items/route.ts)), `save_receipt_review` ([migration](../../supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql)) |

## What actually runs

The mobile scan screen still renders the camera-style shell. Capture, Gallery, and PDF actions call `createUploadedReceipt`, wait briefly, and create a receipt with a synthetic `sackerl://receipt/{source}/{timestamp}` URL. Successful persistence pushes `/receipt-review/[id]` with the returned receipt ID. Capture is explicitly simulated; no binary upload or parse job starts. The review route offers refresh and manual grocery entry when there is no active generation.

The separate [development sample](../../apps/mobile/lib/sample-receipt.ts) creates a receipt
and promotes fixture lines directly. [Intake evidence](../brain/components/intake/KNOWLEDGE.md)
covers the environment gate and recovery after a lost response.

The web parse route loads the receipt, resolves `OCR_PROVIDER`, extracts text, parses it, rejects an empty item result, and calls `promoteReceiptParse` with the receipt's expected generation and revision. The default deterministic provider accepts an explicit text override or the synthetic mobile URL. Mindee and Vision provider names currently return `501`; other values are rejected. On failure, `markReceiptParseFailed` conditionally marks only an unpromoted receipt as failed and preserves the original parse error.

SCKRL-310 keeps parser evidence (`inferred*`, raw text, confidence, parser version) separate from review values (`corrected*`, `included`, `reviewState`). Promotion creates a new generation atomically; review saves require the active generation, expected revision, every existing line exactly once, and stable `clientLineId` values for manual lines. Reprocessing after a saved review is rejected until an explicit reset/merge contract exists. SCKRL-312 persists explicit unknown, dated and no-date choices. The SCKRL-311 backend below converts those choices during placement; the mobile route submits assignments after review.

## Atomic placement backend

The [placement route](../../apps/web/app/receipts/[id]/placement/route.ts) authenticates the
bearer user and resolves the current household before calling `finalizeReceiptPlacement` or
`getReceiptPlacement` in the [shared receipt client](../../packages/api-client/src/receipts.ts).
The [placement validators](../../packages/api-client/src/receipt-placement.ts) accept only the
idempotency key, generation/revision token and exact line-to-zone assignments. The
[311 migration](../../supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql)
defines placement storage and guards. The [912 replacement](../../supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql)
locks membership, receipt and zones, then commits stock, expiry facts, acquisition events and one
immutable result together. Replay returns that original result without recreating stock.

`getReceiptPlacement` supplies canonical recovery state. A lost response or malformed success is
an unknown outcome: keep the exact command and key, check status, and retry that same command.
The [pending-placement route](../../apps/web/app/receipts/pending-placement/route.ts) calls
`listUnplacedReceiptReviews`. [Home](<../../apps/mobile/app/(tabs)/index.tsx>) calls that same client
method directly. The [placement screen](../../apps/mobile/app/receipt-placement/[id].tsx) persists
the attempt before sending. See [recovery evidence](../brain/components/placement/KNOWLEDGE.md).

## Mobile review method relationships

[`ReceiptReviewRoute`](../../apps/mobile/app/receipt-review/[id].tsx) resolves the current household
and reads one snapshot with `getReceiptReview`. [`createReceiptReviewDraft`](../../apps/mobile/lib/receipt-review.ts)
uses effective values, preserving parser evidence and explicit unresolved/reviewed state. Edits go
through `updateDraftLine`, which requires re-review; inclusion and explicit approval have separate
helpers. `validateReceiptReviewDraft` validates excluded rows too, because the save contract requires
a complete payload. `buildSaveReceiptReviewInput` sends all persisted rows by database ID, new manual
rows by stable client ID, and generation/revision from that same snapshot.

`handleSaveReview` calls `saveReceiptReview` and adopts the returned snapshot. Request counters and
session/receipt scope guards ignore stale responses and prevent a delayed lookup from starting a
write after navigation/sign-out. Pending saves block edits and duplicate writes. Failures preserve the
draft; reload requires an explicit discard choice. Confidence never approves an item. A clean saved review with included items and no unresolved lines can continue to placement.
The stock write happens during placement.

## Source boundaries

- `apps/mobile` owns navigation and capture-shell state; it calls shared clients directly.
- `apps/web` owns HTTP authentication, household lookup, payload parsing, provider orchestration, and JSON error mapping.
- `packages/api-client` owns validation, row mapping, direct PostgREST requests, RPC calls, and review summaries.
- `supabase/migrations` owns transaction boundaries, RLS/grants, optimistic conflict checks, and durable history.

The generated root inventory is the canonical method catalogue; use [[Method Index]] for the complete list instead of expanding this note.
