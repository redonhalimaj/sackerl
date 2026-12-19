# Edit a stock item
Repo: sackerl

[[pipelines/edit-stock|Steps and methods]] · [[canvas/pipelines/edit-stock.canvas|Canvas]]

- [F] SCKRL-213 scope — Edit item details including name, quantity, unit, zone, and expiry `sackerl/features.md:476-490`
- [F] The mutation preserves unrelated metadata on clear and omits expiry when untouched. `sackerl/apps/mobile/lib/add-item-form.test.ts:126-201`
- [?] Does the web item editor send the rendered fact expectation for every explicit expiry edit? Owner: Sackerl product and QA.
