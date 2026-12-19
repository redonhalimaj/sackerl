# Remove an item from stock

[[canvas/pipelines/remove-item.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When an item is used, composted, or removed, retain the row as a soft removal with an optional reason.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | In Stock, use the selected lot and the requested removal action. | Mobile | [[Sackerl/CODEMAP#^s-e9ba78cb14e6\|StockRoute.removeSelectedItem]] | Uses 2 | `apps/mobile/app/(tabs)/stock.tsx:737` |
| 2 | Validate item ID and removal reason, then delegate to the soft update | Client | [[Sackerl/CODEMAP#^s-ca99b9591151\|SackerlItemsClient.deleteItem]] | Used by 1, 4, 5 · Uses 3 | `packages/api-client/src/items.ts:1141` |
| 3 | Set removed_on and removal_reason while leaving expiry provenance untouched | Client | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | Used by 2 | `packages/api-client/src/items.ts:1046` |
| 4 | Choose used or composted reason and refresh the active expiring list | Mobile | [[Sackerl/CODEMAP#^s-7f773608f3fc\|ExpiringRoute.removeItem]] | Uses 2 | `apps/mobile/app/(tabs)/expiring.tsx:477` |
| 5 | Web alternative processes removal through the item client | Web | [[Sackerl/CODEMAP#^s-3a03a45fddcd\|DELETE]] | Uses 2 | `apps/web/app/items/[id]/route.ts:41` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. StockRoute.removeSelectedItem"]
  S2["2. SackerlItemsClient.deleteItem"]
  S3["3. SackerlItemsClient.updateItem"]
  S4["4. ExpiringRoute.removeItem"]
  S5["5. DELETE"]
  S1 -->|call| S2
  S2 -->|call| S3
  S4 -->|call| S2
  S5 -->|call| S2
```

## 4. Requirements trace

**SCKRL-213** · Mark an item used or delete it from active stock with confirmation `features.md:476-490`

## 5. Failure modes

**Step 2** · Invalid removal metadata is rejected and the active item remains unchanged.

## 6. Test coverage

**Steps 2–3** · The client sends a household-scoped PATCH with removal metadata. `packages/api-client/src/items.test.ts:465-535`

## 7. Docs vs code disagreements and risks

The operation removes the whole item row from active stock and does not decrement a partial quantity.

## 8. Open questions

Should the UI require a removal reason or continue treating it as optional?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/cook-recipe]] · steps 2, 3 · same method — [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]], [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/edit-stock]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/track-expiry]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/confirm-expiry]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/label-expiry]] · steps 1, 4 · same file only — `apps/mobile/app/(tabs)/stock.tsx`, `apps/mobile/app/(tabs)/expiring.tsx`
- [[pipelines/load-home]] · steps 2, 3 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/add-item]] · steps 2, 3 · same file only — `packages/api-client/src/items.ts`
