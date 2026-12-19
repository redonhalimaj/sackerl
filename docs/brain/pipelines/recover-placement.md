# Recover an uncertain placement

[[canvas/pipelines/recover-placement.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/placement/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When finalize returns an unknown outcome or the app restarts with a pending attempt, status reconciliation or exact same-key retry resolves the result without duplicate stock.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Persist the immutable command and key before sending the first request. | Mobile | [[Sackerl/CODEMAP#^s-0629a1e4e887\|ReceiptPlacementRoute.submit]] | Uses 2, 8 | `apps/mobile/app/receipt-placement/[id].tsx:223` |
| 2 | Classify transport, server, timeout, and malformed-success results as uncertain. | Client | [[Sackerl/CODEMAP#^s-72cb19cb2d2d\|SackerlReceiptsClient.finalizeReceiptPlacement]] | Used by 1 · Uses 7 | `packages/api-client/src/receipts.ts:1108` |
| 3 | Query canonical placement status with the pending attempt key. | Mobile | [[Sackerl/CODEMAP#^s-36523bae5c7e\|ReceiptPlacementRoute.checkStatus]] | Uses 4 | `apps/mobile/app/receipt-placement/[id].tsx:269` |
| 4 | Validate placement state and whether the returned result matches the key. | Client | [[Sackerl/CODEMAP#^s-3edc7e9b5a66\|SackerlReceiptsClient.getReceiptPlacement]] | Used by 3, 8 · Uses 5 | `packages/api-client/src/receipts.ts:1224` |
| 5 | Read the durable placement and key-match status for the receipt. | Postgres | [[Sackerl/CODEMAP#^s-eacfdd800780\|get_receipt_placement]] | Used by 4 | `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:603` |
| 6 | On retry from an unknown outcome, keep the same attempt and frozen command. | Mobile | [[Sackerl/CODEMAP#^s-e9e86b39a1b1\|placementReducer]] | — | `apps/mobile/lib/receipt-placement.ts:315` |
| 7 | Replay matching committed key and normalized command. Reject reuse with different input. | Postgres | [[Sackerl/CODEMAP#^s-858075f43201\|finalize_receipt_placement]] | Used by 2 | `supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:64` |
| 8 | For an already-placed receipt, load its canonical result and show the committed card. | Mobile | [[Sackerl/CODEMAP#^s-eb3d3ead5211\|ReceiptPlacementRoute.loadCommitted]] | Used by 1 · Uses 4 | `apps/mobile/app/receipt-placement/[id].tsx:193` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ReceiptPlacementRoute.submit"]
  S2["2. SackerlReceiptsClient.finalizeReceiptPlacement"]
  S3["3. ReceiptPlacementRoute.checkStatus"]
  S4["4. SackerlReceiptsClient.getReceiptPlacement"]
  S5["5. get_receipt_placement"]
  S6["6. placementReducer"]
  S7["7. finalize_receipt_placement"]
  S8["8. ReceiptPlacementRoute.loadCommitted"]
  S1 -->|call| S2
  S1 -->|call| S8
  S2 -->|RPC| S7
  S3 -->|call| S4
  S4 -->|RPC| S5
  S8 -->|call| S4
```

## 4. Requirements trace

**SCKRL-311** · Unknown outcomes retain and safely retry the same placement command and idempotency key. `features.md:681-690`

## 5. Failure modes

**Step 3** · If status is unavailable, keep the outcome unknown and offer retry without claiming success or failure.

## 6. Test coverage

**Steps 1–4, 6** · Mounted checks compare the complete retried input and treat a matching placed status as success. `apps/mobile/lib/receipt-placement-screen.test.tsx:222-266`

## 7. Docs vs code disagreements and risks

An unplaced status read cannot rule out a request still in flight. Changing the key on retry loses the original command identity.

## 8. Open questions

What operator-facing recovery is needed if the device loses its saved attempt and the server status endpoint is unavailable?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/place-receipt]] · steps 1, 2, 6, 7 · same method — [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]], [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]], [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]], [[Sackerl/CODEMAP#^s-858075f43201|finalize_receipt_placement]]
- [[pipelines/load-sample]] · steps 2, 4, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/parse-receipt]] · steps 2, 4, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/review-receipt]] · steps 2, 4, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/resume-review]] · steps 2, 4, 5 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/capture-receipt]] · steps 2, 4 · same file only — `packages/api-client/src/receipts.ts`
