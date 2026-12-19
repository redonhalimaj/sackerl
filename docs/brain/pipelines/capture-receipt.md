# Capture a receipt

[[canvas/pipelines/capture-receipt.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/intake/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When the signed-in user chooses Capture, Gallery, or PDF on Scan, the simulated path creates an uploaded receipt and opens its review screen.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Capture selects the camera source and starts the guarded create path. | Mobile | [[Sackerl/CODEMAP#^s-f0b9a2a50b26\|ScanRoute.handleCapture]] | Uses 2 | `apps/mobile/app/(tabs)/scan.tsx:204` |
| 2 | Reject concurrent or disabled capture. Ensure the current household. | Mobile | [[Sackerl/CODEMAP#^s-3dcdc0f04877\|ScanRoute.createUploadedReceipt]] | Used by 1, 8 · Uses 3, 4, 5 | `apps/mobile/app/(tabs)/scan.tsx:164` |
| 3 | Create or retrieve the signed-in user household before receipt persistence. | Client | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | Used by 2 | `packages/api-client/src/profile.ts:336` |
| 4 | Build the synthetic source URI. This path does not upload image bytes. | Mobile | [[Sackerl/CODEMAP#^s-d568b39511c1\|receiptMockUrl]] | Used by 2 | `apps/mobile/app/(tabs)/scan.tsx:130` |
| 5 | Persist an uploaded receipt under the household. | Client | [[Sackerl/CODEMAP#^s-74a20325b8e7\|SackerlReceiptsClient.createReceipt]] | Used by 2, 7 | `packages/api-client/src/receipts.ts:1026` |
| 6 | Open the returned receipt ID and load its current review snapshot. | Mobile | [[Sackerl/CODEMAP#^s-6a1bc4b188f9\|ReceiptReviewRoute.loadReview]] | — | `apps/mobile/app/receipt-review/[id].tsx:161` |
| 7 | Web alternative creates a receipt through the authenticated route. | Web | [[Sackerl/CODEMAP#^s-d27589dd996c\|POST]] | Uses 5 | `apps/web/app/receipts/route.ts:40` |
| 8 | Gallery and PDF also delegate to the guarded create path. | Mobile | [[Sackerl/CODEMAP#^s-8e4cac99a886\|ScanRoute.handleImport]] | Uses 2 | `apps/mobile/app/(tabs)/scan.tsx:254` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ScanRoute.handleCapture"]
  S2["2. ScanRoute.createUploadedReceipt"]
  S3["3. SackerlProfileClient.ensureHousehold"]
  S4["4. receiptMockUrl"]
  S5["5. SackerlReceiptsClient.createReceipt"]
  S6["6. ReceiptReviewRoute.loadReview"]
  S7["7. POST"]
  S8["8. ScanRoute.handleImport"]
  S1 -->|call| S2
  S2 -->|call| S3
  S2 -->|call| S4
  S2 -->|call| S5
  S7 -->|call| S5
  S8 -->|call| S2
```

## 4. Requirements trace

**SCKRL-302** · Upload the image, persist its receipt and return the new ID. The current flow covers only the receipt row. `features.md:506-516`

## 5. Failure modes

**Step 2** · Household or receipt creation errors stay on Scan with a status message and allow retry.

## 6. Test coverage

**Steps 1–2, 5** · Scan opens the persisted ID, prevents duplicate captures and permits a retry after failure. `apps/mobile/lib/scan-review-entry.test.tsx:268-328`

## 7. Docs vs code disagreements and risks

Camera, gallery, PDF media bytes and private object storage are not implemented by this simulated capture path.

## 8. Open questions

Which supported media types and size limits must the real upload accept before OCR starts?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-sample]] · steps 3, 5, 6 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]], [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]], [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/review-receipt]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/resume-review]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]]
- [[pipelines/ensure-household]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/configure-zones]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/add-item]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/place-receipt]] · steps 5, 6 · same file only — `packages/api-client/src/receipts.ts`, `apps/mobile/app/receipt-review/[id].tsx`
- [[pipelines/set-calendar]] · steps 3 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/load-home]] · steps 3 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/parse-receipt]] · steps 5 · same file only — `packages/api-client/src/receipts.ts`
- [[pipelines/recover-placement]] · steps 5 · same file only — `packages/api-client/src/receipts.ts`
