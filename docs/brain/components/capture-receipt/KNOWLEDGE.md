# Capture a receipt
Repo: sackerl

[[pipelines/capture-receipt|Steps and methods]] · [[canvas/pipelines/capture-receipt.canvas|Canvas]]

- [F] SCKRL-302 scope — Upload the image, persist its receipt and return the new ID. The current flow covers only the receipt row. `sackerl/features.md:506-516`
- [F] Scan opens the persisted ID, prevents duplicate captures and permits a retry after failure. `sackerl/apps/mobile/lib/scan-review-entry.test.tsx:268-328`
- [?] Which supported media types and size limits must the real upload accept before OCR starts? Owner: Sackerl product and QA.
