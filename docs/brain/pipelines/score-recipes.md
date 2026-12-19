# Score recipes against household stock

[[canvas/pipelines/score-recipes.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/recipes/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When recipes are requested, match eligible household stock to ingredients and return ranked suggestions with missing ingredients.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Read the household and use its configured calendar for the suggestion list. | Mobile | [[Sackerl/CODEMAP#^s-317e061e76db\|SuggestionsRoute.loadSuggestions]] | Uses 2 | `apps/mobile/app/suggestions.tsx:191` |
| 2 | Load recipes and active stock using the household calendar time zone | Client | [[Sackerl/CODEMAP#^s-738c9fc1a5ed\|SackerlRecipesClient.listSuggestions]] | Used by 1, 6 · Uses 3, 4 | `packages/api-client/src/recipes.ts:434` |
| 3 | Capture one calendar date per request using the configured zone and injectable clock | Client | [[Sackerl/CODEMAP#^s-ab6f8df0d601\|SackerlRecipesClient.today]] | Used by 2, 5 | `packages/api-client/src/recipes.ts:495` |
| 4 | Exclude ineligible stock dates, match ingredient words, calculate coverage, and identify missing ingredients | Client | [[Sackerl/CODEMAP#^s-953d4d082ed3\|scoreRecipeAgainstStock]] | Used by 2, 5 · Uses 7 | `packages/api-client/src/recipes.ts:134` |
| 5 | Score one recipe with the same eligibility and date rules for detail view | Client | [[Sackerl/CODEMAP#^s-43164b0377fc\|SackerlRecipesClient.getSuggestion]] | Used by 8 · Uses 3, 4 | `packages/api-client/src/recipes.ts:457` |
| 6 | Web alternative passes household calendar time zone into shared recipe scoring | Web | [[Sackerl/CODEMAP#^s-7345b087b5ee\|GET]] | Uses 2 | `apps/web/app/suggestions/route.ts:7` |
| 7 | Require a real calendar date on or after today. | Client | [[Sackerl/CODEMAP#^s-758c6f94e6cf\|recipeStockItemIsEligibleForScoring]] | Used by 4 | `packages/api-client/src/recipes.ts:363` |
| 8 | Fetch one suggestion by ID in the household calendar. | Mobile | [[Sackerl/CODEMAP#^s-99fb8f6d393a\|RecipeDetailRoute.loadRecipeDetail]] | Uses 5 | `apps/mobile/app/recipe/[id].tsx:99` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. SuggestionsRoute.loadSuggestions"]
  S2["2. SackerlRecipesClient.listSuggestions"]
  S3["3. SackerlRecipesClient.today"]
  S4["4. scoreRecipeAgainstStock"]
  S5["5. SackerlRecipesClient.getSuggestion"]
  S6["6. GET"]
  S7["7. recipeStockItemIsEligibleForScoring"]
  S8["8. RecipeDetailRoute.loadRecipeDetail"]
  S1 -->|call| S2
  S2 -->|call| S3
  S2 -->|call| S4
  S4 -->|call| S7
  S5 -->|call| S3
  S5 -->|call| S4
  S6 -->|call| S2
  S8 -->|call| S5
```

## 4. Requirements trace

**SCKRL-506** · Exclude overdue, missing, null, and invalid dated stock from recipe matches `features.md:916-943`

## 5. Failure modes

**Step 3** · Invalid calendar zones or scoring dates stop the request.

## 6. Test coverage

**Steps 2–5** · The score, matches and missing ingredients agree between the list and the detail request. `packages/api-client/src/recipes.test.ts:609-627`

## 7. Docs vs code disagreements and risks

Existing expiry dates drive eligibility without distinguishing printed dates from estimates or asserting food safety.

## 8. Open questions

Should recipe matching continue to use normalized ingredient words only when synonyms are ambiguous?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/cook-recipe]] · steps 5, 8 · same method — [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]], [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]]
- [[pipelines/set-calendar]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-ab6f8df0d601|SackerlRecipesClient.today]]
- [[pipelines/load-home]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]]
- [[pipelines/add-missing-ingredients]] · steps 8 · same file only — `apps/mobile/app/recipe/[id].tsx`
