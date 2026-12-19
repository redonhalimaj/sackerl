# Review and save a receipt

[[canvas/pipelines/review-receipt.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/review/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a receipt with a parse generation is opened or corrected in review, a complete validated draft is saved against its generation and revision.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Load the authenticated receipt snapshot and initialize the editable draft. | Mobile | [[Sackerl/CODEMAP#^s-6a1bc4b188f9\|ReceiptReviewRoute.loadReview]] | Uses 2 | `apps/mobile/app/receipt-review/[id].tsx:161` |
| 2 | Use effective line values while preserving parser evidence and stable line IDs. | Mobile | [[Sackerl/CODEMAP#^s-af1f7abd538c\|createReceiptReviewDraft]] | Used by 1, 6 | `apps/mobile/lib/receipt-review.ts:49` |
| 3 | Apply a correction and return that row to unresolved review. | Mobile | [[Sackerl/CODEMAP#^s-493f628a47a0\|ReceiptReviewRoute.updateLine]] | — | `apps/mobile/app/receipt-review/[id].tsx:303` |
| 4 | Validate all rows, including excluded rows, before building the full save. | Mobile | [[Sackerl/CODEMAP#^s-eaa69f644476\|validateReceiptReviewDraft]] | Used by 5, 6 | `apps/mobile/lib/receipt-review.ts:137` |
| 5 | Include the active generation and expected review revision with every line. | Mobile | [[Sackerl/CODEMAP#^s-34e9260aee64\|buildSaveReceiptReviewInput]] | Used by 6 · Uses 4 | `apps/mobile/lib/receipt-review.ts:172` |
| 6 | Save through the shared client and adopt its returned snapshot only for the current scope. | Mobile | [[Sackerl/CODEMAP#^s-1acc32fe1b86\|ReceiptReviewRoute.handleSaveReview]] | Uses 2, 4, 5, 7 | `apps/mobile/app/receipt-review/[id].tsx:333` |
| 7 | Validate line identities and submit the full set of lines to the review RPC. | Client | [[Sackerl/CODEMAP#^s-b0c76619a982\|SackerlReceiptsClient.saveReceiptReview]] | Used by 6, 10 · Uses 8 | `packages/api-client/src/receipts.ts:1547` |
| 8 | Reject placed receipts, then delegate to the renamed review-save implementation. | Postgres | [[Sackerl/CODEMAP#^s-940dc229ae6b\|save_receipt_review]] | Used by 7 · Uses 9 | `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:246` |
| 9 | Atomically persist corrections and reject stale generation or revision. | Postgres | [[Sackerl/CODEMAP#^s-4b4b2261782d\|save_receipt_review_before_311]] | Used by 8 | `supabase/migrations/20260930100000_sckrl_312_receipt_expiry.sql:43` |
| 10 | Web alternative derives household and receipt identity from authenticated context and route. | Web | [[Sackerl/CODEMAP#^s-ac5010b53f7a\|PUT]] | Uses 7 | `apps/web/app/receipts/[id]/items/route.ts:39` |
| 11 | Open placement only from a clean saved review with included items and no unresolved rows. | Mobile | [[Sackerl/CODEMAP#^s-975160331027\|ReceiptReviewRoute.handleContinueToPlacement]] | — | `apps/mobile/app/receipt-review/[id].tsx:434` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ReceiptReviewRoute.loadReview"]
  S2["2. createReceiptReviewDraft"]
  S3["3. ReceiptReviewRoute.updateLine"]
  S4["4. validateReceiptReviewDraft"]
  S5["5. buildSaveReceiptReviewInput"]
  S6["6. ReceiptReviewRoute.handleSaveReview"]
  S7["7. SackerlReceiptsClient.saveReceiptReview"]
  S8["8. save_receipt_review"]
  S9["9. save_receipt_review_before_311"]
  S10["10. PUT"]
  S11["11. ReceiptReviewRoute.handleContinueToPlacement"]
  S1 -->|call| S2
  S5 -->|call| S4
  S6 -->|call| S2
  S6 -->|call| S4
  S6 -->|call| S5
  S6 -->|call| S7
  S7 -->|RPC| S8
  S8 -->|SQL call| S9
  S10 -->|call| S7
```

## 4. Requirements trace

**SCKRL-304** · Let users correct and explicitly review receipt lines before placement becomes available. `features.md:534-564`

## 5. Failure modes

**Step 6** · On conflict or uncertain save, preserve the draft and require explicit reconciliation before replacing it.

## 6. Test coverage

**Steps 2–6** · Checks conflict draft preservation, all-excluded saves, validation, and duplicate-save guards. `apps/mobile/lib/receipt-review-screen.test.tsx:447-520`

## 7. Docs vs code disagreements and risks

The mounted tests mock the client. Verify stale writes against the database separately.

## 8. Open questions

Should a saved review offer reprocessing before an explicit reset and merge contract exists?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-sample]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/resume-review]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/capture-receipt]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/place-receipt]] · steps 11 · same method — [[Sackerl/CODEMAP#^s-975160331027|ReceiptReviewRoute.handleContinueToPlacement]]
- [[pipelines/parse-receipt]] · steps 7, 8 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/recover-placement]] · steps 7, 8 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
