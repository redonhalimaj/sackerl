# Parse a receipt

[[canvas/pipelines/parse-receipt.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/intake/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When an authenticated web client requests parsing for a receipt, provider text is parsed and a guarded generation is promoted, or parse failure is recorded.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Authenticate caller and resolve the household before starting the job. | Web | [[Sackerl/CODEMAP#^s-6aa73fca7faa\|POST]] | Uses 2 | `apps/web/app/receipts/[id]/parse/route.ts:14` |
| 2 | Load the receipt, resolve a text provider, extract text, parse, and validate nonempty items. | Web | [[Sackerl/CODEMAP#^s-74590945c56c\|runReceiptParseJob]] | Used by 1 · Uses 3, 4, 5, 8 | `apps/web/lib/receipt-parsing.ts:85` |
| 3 | Choose the configured or deterministic provider. Unavailable providers fail explicitly. | Web | [[Sackerl/CODEMAP#^s-0d6f0c5e738b\|resolveReceiptTextProvider]] | Used by 2 | `apps/web/lib/receipt-parsing.ts:146` |
| 4 | Convert extracted receipt text into metadata and confidence-scored line items. | Client | [[Sackerl/CODEMAP#^s-386c2f7035ca\|parseReceiptText]] | Used by 2 | `packages/api-client/src/receipt-parsing.ts:114` |
| 5 | Submit parsed output with the expected active generation and review revision. | Client | [[Sackerl/CODEMAP#^s-81753287320b\|SackerlReceiptsClient.promoteReceiptParse]] | Used by 2 · Uses 6 | `packages/api-client/src/receipts.ts:1458` |
| 6 | Reject placed receipts, then delegate to the renamed parser-promotion implementation. | Postgres | [[Sackerl/CODEMAP#^s-1202d8e191d7\|promote_receipt_parse]] | Used by 5 · Uses 7 | `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:253` |
| 7 | Commit a new generation only when the expected receipt snapshot still matches. | Postgres | [[Sackerl/CODEMAP#^s-6875a8b9c220\|promote_receipt_parse_before_311]] | Used by 6 | `supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:531` |
| 8 | On job error mark only an unpromoted receipt failed while preserving the original error. | Web | [[Sackerl/CODEMAP#^s-61ffaa34136c\|markReceiptFailed]] | Used by 2 · Uses 9 | `apps/web/lib/receipt-parsing.ts:128` |
| 9 | Request conditional failure marking against the original generation and revision. | Client | [[Sackerl/CODEMAP#^s-dc907bbcc416\|SackerlReceiptsClient.markReceiptParseFailed]] | Used by 8 | `packages/api-client/src/receipts.ts:1499` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. POST"]
  S2["2. runReceiptParseJob"]
  S3["3. resolveReceiptTextProvider"]
  S4["4. parseReceiptText"]
  S5["5. SackerlReceiptsClient.promoteReceiptParse"]
  S6["6. promote_receipt_parse"]
  S7["7. promote_receipt_parse_before_311"]
  S8["8. markReceiptFailed"]
  S9["9. SackerlReceiptsClient.markReceiptParseFailed"]
  S1 -->|call| S2
  S2 -->|call| S3
  S2 -->|call| S4
  S2 -->|call| S5
  S2 -->|call| S8
  S5 -->|RPC| S6
  S6 -->|SQL call| S7
  S8 -->|call| S9
```

## 4. Requirements trace

**SCKRL-303** · Parse receipt metadata and line items with confidence scores and signal completion. `features.md:518-532`

## 5. Failure modes

**Step 2** · Provider, extraction, empty-result, or validation errors are returned through the route error mapper and conditionally marked failed.

## 6. Test coverage

**Steps 2, 5, 8** · Promotion carries the current generation and revision. Failure marking uses the same snapshot instead of an unconditional update. `apps/web/lib/receipt-parsing.test.ts:81-140`

## 7. Docs vs code disagreements and risks

The current text provider boundary does not establish a deployed OCR provider or completion notification.

## 8. Open questions

Which OCR provider and completion signal will satisfy the production parsing contract?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-sample]] · steps 5, 6, 7 · same method — [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]], [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]], [[Sackerl/CODEMAP#^s-6875a8b9c220|promote_receipt_parse_before_311]]
- [[pipelines/review-receipt]] · steps 5, 6, 9 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/resume-review]] · steps 5, 6, 9 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/recover-placement]] · steps 5, 6, 9 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/capture-receipt]] · steps 5, 9 · same file only — `packages/api-client/src/receipts.ts`
- [[pipelines/place-receipt]] · steps 5, 9 · same file only — `packages/api-client/src/receipts.ts`
