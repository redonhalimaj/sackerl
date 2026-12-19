# Edit a stock item

[[canvas/pipelines/edit-stock.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a household member corrects stock details, preserve untouched expiry state and atomically apply explicit date changes or clearing.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Build and save the selected item edit mutation | Mobile | [[Sackerl/CODEMAP#^s-32ad3c9a6139\|StockRoute.handleSaveItem]] | Uses 2, 3, 4 | `apps/mobile/app/(tabs)/stock.tsx:670` |
| 2 | Patch changed fields and preserve expiry when expiry is omitted | Mobile | [[Sackerl/CODEMAP#^s-3cd74582538d\|buildEditItemMutation]] | Used by 1 | `apps/mobile/lib/add-item-form.ts:154` |
| 3 | For an explicit date clear, combine other changes with the rendered expiry fact expectation | Client | [[Sackerl/CODEMAP#^s-44e45c32a92c\|SackerlItemsClient.clearItemExpiry]] | Used by 1 · Uses 4 | `packages/api-client/src/items.ts:1212` |
| 4 | Apply the household-scoped changes. A declaration can accompany the date or be omitted. | Client | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | Used by 1, 3, 5 | `packages/api-client/src/items.ts:1046` |
| 5 | Web alternative validates the item patch before invoking shared update behavior | Web | [[Sackerl/CODEMAP#^s-8a2544933a25\|PATCH]] | Uses 4 | `apps/web/app/items/[id]/route.ts:14` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. StockRoute.handleSaveItem"]
  S2["2. buildEditItemMutation"]
  S3["3. SackerlItemsClient.clearItemExpiry"]
  S4["4. SackerlItemsClient.updateItem"]
  S5["5. PATCH"]
  S1 -->|call| S2
  S1 -->|call| S3
  S1 -->|call| S4
  S3 -->|call| S4
  S5 -->|call| S4
```

## 4. Requirements trace

**SCKRL-213** · Edit item details including name, quantity, unit, zone, and expiry `features.md:476-490`

## 5. Failure modes

**Step 3** · A stale expiry fact expectation returns a conflict and leaves the user draft available for review.

## 6. Test coverage

**Steps 2** · The mutation preserves unrelated metadata on clear and omits expiry when untouched. `apps/mobile/lib/add-item-form.test.ts:126-201`

## 7. Docs vs code disagreements and risks

Changing a date to the same visible value can change its provenance. Preserve the distinction between touched and untouched input.

## 8. Open questions

Does the web item editor send the rendered fact expectation for every explicit expiry edit?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/remove-item]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/track-expiry]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/confirm-expiry]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/cook-recipe]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/add-item]] · steps 2, 3, 4 · same file only — `apps/mobile/lib/add-item-form.ts`, `packages/api-client/src/items.ts`
- [[pipelines/load-home]] · steps 3, 4 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/label-expiry]] · steps 1 · same file only — `apps/mobile/app/(tabs)/stock.tsx`
