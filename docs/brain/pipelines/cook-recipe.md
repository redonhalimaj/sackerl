# Cook a suggested recipe

[[canvas/pipelines/cook-recipe.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/recipes/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a user marks a suggested recipe as cooked, remove the matched household stock items and refresh the recipe detail state.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Fetch one suggestion by ID in the household calendar. | Mobile | [[Sackerl/CODEMAP#^s-99fb8f6d393a\|RecipeDetailRoute.loadRecipeDetail]] | Uses 2 | `apps/mobile/app/recipe/[id].tsx:99` |
| 2 | Return matched stock IDs per ingredient. | Client | [[Sackerl/CODEMAP#^s-43164b0377fc\|SackerlRecipesClient.getSuggestion]] | Used by 1 | `packages/api-client/src/recipes.ts:457` |
| 3 | Collect distinct matching stock IDs. | Mobile | [[Sackerl/CODEMAP#^s-c57a6e876840\|matchedItemIds]] | — | `apps/mobile/app/recipe/[id].tsx:64` |
| 4 | Use the current suggestion matched item IDs as the set consumed by cooking | Mobile | [[Sackerl/CODEMAP#^s-2b1f2324068f\|RecipeDetailRoute.handleCookedIt]] | Uses 5 | `apps/mobile/app/recipe/[id].tsx:149` |
| 5 | Soft-remove each matched stock item with used removal metadata | Client | [[Sackerl/CODEMAP#^s-ca99b9591151\|SackerlItemsClient.deleteItem]] | Used by 4 · Uses 6 | `packages/api-client/src/items.ts:1141` |
| 6 | Write removal metadata separately for each item. | Client | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | Used by 5 | `packages/api-client/src/items.ts:1046` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. RecipeDetailRoute.loadRecipeDetail"]
  S2["2. SackerlRecipesClient.getSuggestion"]
  S3["3. matchedItemIds"]
  S4["4. RecipeDetailRoute.handleCookedIt"]
  S5["5. SackerlItemsClient.deleteItem"]
  S6["6. SackerlItemsClient.updateItem"]
  S1 -->|call| S2
  S4 -->|call| S5
  S5 -->|call| S6
```

## 4. Requirements trace

**SCKRL-510** · Stop Cooked it from deleting whole lots until quantity-aware consumption is implemented `docs/product/delivery.md:233-239`

## 5. Failure modes

**Step 4** · If any removal fails, surface the failure and avoid claiming the recipe was fully recorded as cooked.

## 6. Test coverage

**Steps 5–6** · The test checks soft removal. It does not exercise the Cooked it button or partial failures. `packages/api-client/src/items.test.ts:465-535`

## 7. Docs vs code disagreements and risks

The current handler removes entire matched lots. The delivery brief calls for disabling the action until quantity-aware consumption exists.

## 8. Open questions

What state should detail display after some item updates succeed and another fails?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/score-recipes]] · steps 1, 2 · same method — [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]], [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]]
- [[pipelines/remove-item]] · steps 5, 6 · same method — [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]], [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/edit-stock]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/track-expiry]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/confirm-expiry]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/load-home]] · steps 2, 5, 6 · same file only — `packages/api-client/src/recipes.ts`, `packages/api-client/src/items.ts`
- [[pipelines/set-calendar]] · steps 2 · same file only — `packages/api-client/src/recipes.ts`
- [[pipelines/add-item]] · steps 5, 6 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/add-missing-ingredients]] · steps 1, 3, 4 · same file only — `apps/mobile/app/recipe/[id].tsx`
