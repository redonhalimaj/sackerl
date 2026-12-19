# Resume a saved review from Home
Repo: sackerl

[[pipelines/resume-review|Steps and methods]] · [[canvas/pipelines/resume-review.canvas|Canvas]]

- [F] SCKRL-312 scope — Save receipt-line expiry choices and allow clean saved reviews to resume on Home. `sackerl/features.md:696-723`
- [F] Checks authenticated listing, canonical revalidation, retry after failures, and exclusion of placed receipts. `sackerl/apps/mobile/lib/home-pending-receipts.test.tsx:167-283`
- [?] Should pending reviews remain visible when the canonical read fails repeatedly, or be hidden until a successful refresh? Owner: Sackerl product and QA.
