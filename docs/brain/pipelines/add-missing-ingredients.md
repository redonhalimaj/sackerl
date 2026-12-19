# Add missing ingredients

[[canvas/pipelines/add-missing-ingredients.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/shopping/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

Recipe detail sends missing ingredients to the household list. The client returns existing visible matches and inserts only new recipe rows.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Format missing ingredients with their recipe ID and navigate to the list after success. | Mobile | [[Sackerl/CODEMAP#^s-8891435c58e2\|RecipeDetailRoute.handleAddMissingToShoppingList]] | Uses 2 | `apps/mobile/app/recipe/[id].tsx:201` |
| 2 | Require a valid household and a nonempty batch. | Client | [[Sackerl/CODEMAP#^s-4d9240ff2091\|SackerlShoppingListClient.createItemsBatch]] | Used by 1, 6 · Uses 3 | `packages/api-client/src/shopping-list.ts:439` |
| 3 | Prepare rows and insert the remaining items after filtering. | Client | [[Sackerl/CODEMAP#^s-fa59049917e5\|SackerlShoppingListClient.createItemRows]] | Used by 2 · Uses 4 | `packages/api-client/src/shopping-list.ts:571` |
| 4 | Match visible recipe rows and skip duplicates within the batch. | Client | [[Sackerl/CODEMAP#^s-cb13362e0eac\|SackerlShoppingListClient.filterExistingRecipeRows]] | Used by 3 · Uses 5 | `packages/api-client/src/shopping-list.ts:604` |
| 5 | Combine the household, recipe ID and normalized name. | Client | [[Sackerl/CODEMAP#^s-323d0dcb8ff5\|recipeDedupeKey]] | Used by 4 | `packages/api-client/src/shopping-list.ts:317` |
| 6 | The web entry sends a validated batch using the same client. | Web | [[Sackerl/CODEMAP#^s-ac03104d6d50\|POST]] | Uses 2 | `apps/web/app/shopping-list/batch/route.ts:7` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. RecipeDetailRoute.handleAddMissingToShoppingList"]
  S2["2. SackerlShoppingListClient.createItemsBatch"]
  S3["3. SackerlShoppingListClient.createItemRows"]
  S4["4. SackerlShoppingListClient.filterExistingRecipeRows"]
  S5["5. recipeDedupeKey"]
  S6["6. POST"]
  S1 -->|call| S2
  S2 -->|call| S3
  S3 -->|call| S4
  S4 -->|call| S5
  S6 -->|call| S2
```

## 4. Requirements trace

**SCKRL-511** · Add shopping list rows from a recipe. `features.md:974-985`

## 5. Failure modes

**Step 1** · With no missing ingredients the handler displays feedback and skips the request.

## 6. Test coverage

**Steps 2–5** · A batch submits missing rows. A matching visible recipe row needs just the lookup. `packages/api-client/src/shopping-list.test.ts:111-195`

## 7. Docs vs code disagreements and risks

The client considers recently checked rows. The database uniqueness index applies only to unchecked recipe rows.

## 8. Open questions

Should a recently checked match prevent a new purchase for a different cooking session?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/score-recipes]] · steps 1 · same file only — `apps/mobile/app/recipe/[id].tsx`
- [[pipelines/cook-recipe]] · steps 1 · same file only — `apps/mobile/app/recipe/[id].tsx`
- [[pipelines/manage-shopping-list]] · steps 2, 3, 4, 5 · same file only — `packages/api-client/src/shopping-list.ts`
