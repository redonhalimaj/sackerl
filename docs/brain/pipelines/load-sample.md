# Load the development sample receipt

[[canvas/pipelines/load-sample.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/intake/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a developer selects Load sample in the gated Scan screen, a synthetic receipt with fixture lines opens in the real review editor without adding stock.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Require development mode and dev environment. Resolve authenticated household. | Mobile | [[Sackerl/CODEMAP#^s-f39b8c5839b0\|ScanRoute.handleLoadSample]] | Uses 2, 3, 4 | `apps/mobile/app/(tabs)/scan.tsx:208` |
| 2 | Create or retrieve the signed-in user household before sample persistence. | Client | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | Used by 1 | `packages/api-client/src/profile.ts:336` |
| 3 | Bind a stable sample URI and recovery state to the user and household. | Mobile | [[Sackerl/CODEMAP#^s-73945191d96e\|createSampleReceiptAttempt]] | Used by 1 | `apps/mobile/lib/sample-receipt.ts:66` |
| 4 | Create once. After uncertain response page through receipts to find that same URI. | Mobile | [[Sackerl/CODEMAP#^s-f259248e9730\|loadSampleReceipt]] | Used by 1 · Uses 5, 6, 7, 8 | `apps/mobile/lib/sample-receipt.ts:80` |
| 5 | Insert the sample header with the attempt URI on the initial request. | Client | [[Sackerl/CODEMAP#^s-74a20325b8e7\|SackerlReceiptsClient.createReceipt]] | Used by 4 | `packages/api-client/src/receipts.ts:1026` |
| 6 | Recovery branch searches pages for the same URI after an uncertain insert. | Client | [[Sackerl/CODEMAP#^s-ac28d65c34b8\|SackerlReceiptsClient.listReceipts]] | Used by 4 | `packages/api-client/src/receipts.ts:1313` |
| 7 | Read the current generation and review revision before promotion. | Client | [[Sackerl/CODEMAP#^s-b931771335be\|SackerlReceiptsClient.getReceiptReview]] | Used by 4, 11 | `packages/api-client/src/receipts.ts:1435` |
| 8 | Promote the fixture only when no active generation exists. | Client | [[Sackerl/CODEMAP#^s-81753287320b\|SackerlReceiptsClient.promoteReceiptParse]] | Used by 4 · Uses 9 | `packages/api-client/src/receipts.ts:1458` |
| 9 | Reject placed receipts, then delegate to the renamed parser-promotion implementation. | Postgres | [[Sackerl/CODEMAP#^s-1202d8e191d7\|promote_receipt_parse]] | Used by 8 · Uses 10 | `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:253` |
| 10 | Persist parser generation and lines with expected-generation and revision guards. | Postgres | [[Sackerl/CODEMAP#^s-6875a8b9c220\|promote_receipt_parse_before_311]] | Used by 9 | `supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:531` |
| 11 | Navigate to the recovered receipt ID and render the editor. | Mobile | [[Sackerl/CODEMAP#^s-6a1bc4b188f9\|ReceiptReviewRoute.loadReview]] | Uses 7 | `apps/mobile/app/receipt-review/[id].tsx:161` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ScanRoute.handleLoadSample"]
  S2["2. SackerlProfileClient.ensureHousehold"]
  S3["3. createSampleReceiptAttempt"]
  S4["4. loadSampleReceipt"]
  S5["5. SackerlReceiptsClient.createReceipt"]
  S6["6. SackerlReceiptsClient.listReceipts"]
  S7["7. SackerlReceiptsClient.getReceiptReview"]
  S8["8. SackerlReceiptsClient.promoteReceiptParse"]
  S9["9. promote_receipt_parse"]
  S10["10. promote_receipt_parse_before_311"]
  S11["11. ReceiptReviewRoute.loadReview"]
  S1 -->|call| S2
  S1 -->|call| S3
  S1 -->|call| S4
  S4 -->|call| S5
  S4 -->|call| S6
  S4 -->|call| S7
  S4 -->|call| S8
  S8 -->|RPC| S9
  S9 -->|SQL call| S10
  S11 -->|call| S7
```

## 4. Requirements trace

**SCKRL-304** · Development QA entry provides a clearly synthetic receipt and unresolved Milk, Bananas, and Bread rows. `features.md:534-543`

## 5. Failure modes

**Step 4** · If creation is uncertain, reconcile by stable URI and retain the same attempt instead of inserting another sample.

## 6. Test coverage

**Steps 3–8** · Asserts one create after paged recovery, promotion recovery, and no navigation after session change or unmount. `apps/mobile/lib/scan-review-entry.test.tsx:178-267`

## 7. Docs vs code disagreements and risks

Attempt recovery is in memory and is lost on app restart. This QA fixture is not real acquisition or OCR.

## 8. Open questions

Should sample recovery survive a full app restart before the development QA gate is considered complete?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/capture-receipt]] · steps 2, 5, 11 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]], [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]], [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/parse-receipt]] · steps 8, 9, 10 · same method — [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]], [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]], [[Sackerl/CODEMAP#^s-6875a8b9c220|promote_receipt_parse_before_311]]
- [[pipelines/resume-review]] · steps 7, 11 · same method — [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]], [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/review-receipt]] · steps 11 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/ensure-household]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/configure-zones]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/add-item]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/place-receipt]] · steps 5, 6, 7, 8, 11 · same file only — `packages/api-client/src/receipts.ts`, `apps/mobile/app/receipt-review/[id].tsx`
- [[pipelines/recover-placement]] · steps 5, 6, 7, 8, 9 · same file only — `packages/api-client/src/receipts.ts`, `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql`
- [[pipelines/set-calendar]] · steps 2 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/load-home]] · steps 2 · same file only — `packages/api-client/src/profile.ts`
