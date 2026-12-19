# Scan and parsing
Repo: sackerl

- [F] Camera, gallery and PDF actions save a synthetic URL and open review with the persisted ID. This path sends no image bytes. `sackerl/apps/mobile/app/(tabs)/scan.tsx:130-132` `sackerl/apps/mobile/app/(tabs)/scan.tsx:164-206` `sackerl/apps/mobile/app/(tabs)/scan.tsx:250-257`
- [F] Load sample requires both the development flag and the dev environment. It ensures a household and keeps the attempt scoped to that user and household. `sackerl/apps/mobile/app/(tabs)/scan.tsx:149` `sackerl/apps/mobile/app/(tabs)/scan.tsx:208-239`
- [F] After an uncertain create, the sample loader pages through receipts for its image URL. The Scan test recovers on page two and asserts one create. `sackerl/apps/mobile/lib/sample-receipt.ts:90-132` `sackerl/apps/mobile/lib/scan-review-entry.test.tsx:178-202`
- [F] The loader promotes three fixture lines only when there is no active generation. If promotion throws, it reads the review again to check whether promotion succeeded. `sackerl/apps/mobile/lib/sample-receipt.ts:16-46` `sackerl/apps/mobile/lib/sample-receipt.ts:133-156`
- [F] The separate web POST resolves auth and household before running the parse job. The job extracts text, parses and checks the items, then promotes against the receipt's existing generation and review revision. `sackerl/apps/web/app/receipts/[id]/parse/route.ts:14-36` `sackerl/apps/web/lib/receipt-parsing.ts:91-118`

[[Method Correlations#Scan and parsing|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
