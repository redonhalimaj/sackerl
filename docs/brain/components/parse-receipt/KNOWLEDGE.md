# Parse a receipt
Repo: sackerl

[[pipelines/parse-receipt|Steps and methods]] · [[canvas/pipelines/parse-receipt.canvas|Canvas]]

- [F] SCKRL-303 scope — Parse receipt metadata and line items with confidence scores and signal completion. `sackerl/features.md:518-532`
- [F] Promotion carries the current generation and revision. Failure marking uses the same snapshot instead of an unconditional update. `sackerl/apps/web/lib/receipt-parsing.test.ts:81-140`
- [?] Which OCR provider and completion signal will satisfy the production parsing contract? Owner: Sackerl product and QA.
