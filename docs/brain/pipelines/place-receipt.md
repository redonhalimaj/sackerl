# Place reviewed items into storage

[[canvas/pipelines/place-receipt.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/placement/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When the user assigns every included reviewed line to a household zone and submits, one atomic command creates stock and durable placement history.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Open placement only from a clean saved review with included items and no unresolved rows. | Mobile | [[Sackerl/CODEMAP#^s-975160331027\|ReceiptReviewRoute.handleContinueToPlacement]] | — | `apps/mobile/app/receipt-review/[id].tsx:434` |
| 2 | Load canonical review and household zones before enabling assignments. | Mobile | [[Sackerl/CODEMAP#^s-2aeffcda7631\|ReceiptPlacementRoute.load]] | Used by 8 · Uses 3 | `apps/mobile/app/receipt-placement/[id].tsx:124` |
| 3 | Map included lines to item IDs, labels, quantities and categories. Expiry values stay on the server. | Mobile | [[Sackerl/CODEMAP#^s-0bbba05f8054\|placementLinesFromReview]] | Used by 2 | `apps/mobile/lib/receipt-placement.ts:128` |
| 4 | Require a nonempty line set with every line assigned while editing. | Mobile | [[Sackerl/CODEMAP#^s-ed34183a8f74\|canSubmit]] | Used by 8, 10 | `apps/mobile/lib/receipt-placement.ts:183` |
| 5 | Freeze and persist the command attempt before sending it. | Mobile | [[Sackerl/CODEMAP#^s-0629a1e4e887\|ReceiptPlacementRoute.submit]] | Used by 8 · Uses 6 | `apps/mobile/app/receipt-placement/[id].tsx:223` |
| 6 | Send idempotency key, generation, revision, and exact zone assignments. | Client | [[Sackerl/CODEMAP#^s-72cb19cb2d2d\|SackerlReceiptsClient.finalizeReceiptPlacement]] | Used by 5, 9 · Uses 7 | `packages/api-client/src/receipts.ts:1108` |
| 7 | Lock and validate state, then commit stock, expiry facts, events, and immutable result atomically. | Postgres | [[Sackerl/CODEMAP#^s-858075f43201\|finalize_receipt_placement]] | Used by 6 | `supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:64` |
| 8 | On a successful placement, clear the stored attempt, show the count and return to Home. | Mobile | [[Sackerl/CODEMAP#^s-82c4e79e09fb\|ReceiptPlacementRoute]] | Uses 2, 4, 5 | `apps/mobile/app/receipt-placement/[id].tsx:90` |
| 9 | Web alternative calls the same shared finalize client after auth and household checks. | Web | [[Sackerl/CODEMAP#^s-7db3d1cc3650\|POST]] | Uses 6 | `apps/web/app/receipts/[id]/placement/route.ts:19` |
| 10 | Build a new attempt only in an eligible state. Preserve recoverable failures for correction. | Mobile | [[Sackerl/CODEMAP#^s-e9e86b39a1b1\|placementReducer]] | Uses 4, 11 | `apps/mobile/lib/receipt-placement.ts:315` |
| 11 | Bind the zone assignments to a generation, revision and key. | Mobile | [[Sackerl/CODEMAP#^s-a4802ff50387\|buildPlacementCommand]] | Used by 10 | `apps/mobile/lib/receipt-placement.ts:219` |
| 12 | The item trigger projects applicable expiry evidence during the database write. | Postgres | [[Sackerl/CODEMAP#^s-437954bb1d64\|sync_item_expiry_fact]] | — | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ReceiptReviewRoute.handleContinueToPlacement"]
  S2["2. ReceiptPlacementRoute.load"]
  S3["3. placementLinesFromReview"]
  S4["4. canSubmit"]
  S5["5. ReceiptPlacementRoute.submit"]
  S6["6. SackerlReceiptsClient.finalizeReceiptPlacement"]
  S7["7. finalize_receipt_placement"]
  S8["8. ReceiptPlacementRoute"]
  S9["9. POST"]
  S10["10. placementReducer"]
  S11["11. buildPlacementCommand"]
  S12["12. sync_item_expiry_fact"]
  S2 -->|call| S3
  S5 -->|call| S6
  S6 -->|RPC| S7
  S8 -->|call| S2
  S8 -->|call| S4
  S8 -->|call| S5
  S9 -->|call| S6
  S10 -->|call| S4
  S10 -->|call| S11
```

## 4. Requirements trace

**SCKRL-305** · Place reviewed receipt lines through the idempotent SCKRL-311 command with explicit user zone assignments. `features.md:566-580`

## 5. Failure modes

**Step 5** · If a new attempt cannot be saved locally, stop before sending it. Keep assignments available for retry.

## 6. Test coverage

**Steps 2–6, 8** · Checks tap-only placement and navigation only after successful finalization. `apps/mobile/lib/receipt-placement-screen.test.tsx:187-221`

## 7. Docs vs code disagreements and risks

Migration and local tests describe source contracts only and do not establish which schema is deployed.

## 8. Open questions

Which environment has the required placement migrations applied and independently verified?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/recover-placement]] · steps 5, 6, 7, 10 · same method — [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]], [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]], [[Sackerl/CODEMAP#^s-858075f43201|finalize_receipt_placement]], [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]]
- [[pipelines/review-receipt]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-975160331027|ReceiptReviewRoute.handleContinueToPlacement]]
- [[pipelines/add-item]] · steps 12 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/track-expiry]] · steps 12 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/confirm-expiry]] · steps 12 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/capture-receipt]] · steps 1, 6 · same file only — `apps/mobile/app/receipt-review/[id].tsx`, `packages/api-client/src/receipts.ts`
- [[pipelines/load-sample]] · steps 1, 6 · same file only — `apps/mobile/app/receipt-review/[id].tsx`, `packages/api-client/src/receipts.ts`
- [[pipelines/resume-review]] · steps 1, 6 · same file only — `apps/mobile/app/receipt-review/[id].tsx`, `packages/api-client/src/receipts.ts`
- [[pipelines/set-calendar]] · steps 12 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/parse-receipt]] · steps 6 · same file only — `packages/api-client/src/receipts.ts`
