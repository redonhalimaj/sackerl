# Resume a saved review from Home

[[canvas/pipelines/resume-review.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/review/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

A user selects a saved review on Home. Home checks the household and reloads the review before navigating.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Resolve current household and request a paginated list of unplaced reviews. | Mobile | [[Sackerl/CODEMAP#^s-3c919db8b408\|HomeRoute.refreshPendingReviews]] | Uses 2 | `apps/mobile/app/(tabs)/index.tsx:350` |
| 2 | Read authoritative pending reviews for that household. | Client | [[Sackerl/CODEMAP#^s-1c4109910df0\|SackerlReceiptsClient.listUnplacedReceiptReviews]] | Used by 1, 7, 8 · Uses 3 | `packages/api-client/src/receipts.ts:1257` |
| 3 | Exclude receipts with a committed placement from the pending set. | Postgres | [[Sackerl/CODEMAP#^s-a805178a6263\|list_unplaced_receipt_reviews]] | Used by 2 | `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:635` |
| 4 | Before navigation recheck current account, household, and receipt snapshot. | Mobile | [[Sackerl/CODEMAP#^s-4ac729e67fcd\|HomeRoute.resumeReceiptReview]] | Uses 5 | `apps/mobile/app/(tabs)/index.tsx:531` |
| 5 | Confirm the same receipt still has an active generation and reviewed snapshot. | Client | [[Sackerl/CODEMAP#^s-b931771335be\|SackerlReceiptsClient.getReceiptReview]] | Used by 4, 6 | `packages/api-client/src/receipts.ts:1435` |
| 6 | Open the canonical review ID after the pending-state checks succeed. | Mobile | [[Sackerl/CODEMAP#^s-6a1bc4b188f9\|ReceiptReviewRoute.loadReview]] | Uses 5 | `apps/mobile/app/receipt-review/[id].tsx:161` |
| 7 | For later pages, enforce the current auth scope and deduplicate receipt IDs. | Mobile | [[Sackerl/CODEMAP#^s-17bbb2432ccc\|HomeRoute.loadMorePendingReviews]] | Uses 2 | `apps/mobile/app/(tabs)/index.tsx:588` |
| 8 | The authenticated web alternative reads the same unplaced list. | Web | [[Sackerl/CODEMAP#^s-63e40950abd8\|GET]] | Uses 2 | `apps/web/app/receipts/pending-placement/route.ts:10` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. HomeRoute.refreshPendingReviews"]
  S2["2. SackerlReceiptsClient.listUnplacedReceiptReviews"]
  S3["3. list_unplaced_receipt_reviews"]
  S4["4. HomeRoute.resumeReceiptReview"]
  S5["5. SackerlReceiptsClient.getReceiptReview"]
  S6["6. ReceiptReviewRoute.loadReview"]
  S7["7. HomeRoute.loadMorePendingReviews"]
  S8["8. GET"]
  S1 -->|call| S2
  S2 -->|RPC| S3
  S4 -->|call| S5
  S6 -->|call| S5
  S7 -->|call| S2
  S8 -->|call| S2
```

## 4. Requirements trace

**SCKRL-312** · Save receipt-line expiry choices and allow clean saved reviews to resume on Home. `features.md:696-723`

## 5. Failure modes

**Step 4** · If auth, household, or canonical review state changed, keep the user on Home and remove or retain the row according to whether the read failed.

## 6. Test coverage

**Steps 1–5** · Checks authenticated listing, canonical revalidation, retry after failures, and exclusion of placed receipts. `apps/mobile/lib/home-pending-receipts.test.tsx:167-283`

## 7. Docs vs code disagreements and risks

This is a bounded pending-review entry, not searchable receipt history or offline resume.

## 8. Open questions

Should pending reviews remain visible when the canonical read fails repeatedly, or be hidden until a successful refresh?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-sample]] · steps 5, 6 · same method — [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]], [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/review-receipt]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/capture-receipt]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/load-home]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]]
- [[pipelines/parse-receipt]] · steps 2, 3, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/place-receipt]] · steps 2, 5, 6 · same file only — `packages/api-client/src/receipts.ts`, `apps/mobile/app/receipt-review/[id].tsx`
- [[pipelines/recover-placement]] · steps 2, 3, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/label-expiry]] · steps 1, 4, 7 · same file only — `apps/mobile/app/(tabs)/index.tsx`
