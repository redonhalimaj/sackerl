# Remove an item from stock
Repo: sackerl

[[pipelines/remove-item|Steps and methods]] · [[canvas/pipelines/remove-item.canvas|Canvas]]

- [F] SCKRL-213 scope — Mark an item used or delete it from active stock with confirmation `sackerl/features.md:476-490`
- [F] The client sends a household-scoped PATCH with removal metadata. `sackerl/packages/api-client/src/items.test.ts:465-535`
- [?] Should the UI require a removal reason or continue treating it as optional? Owner: Sackerl product and QA.
