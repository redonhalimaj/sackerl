# Recipes and consumption
Repo: sackerl

- [F] Mobile caches recipe clients by calendar zone. List and detail each compute today in the configured zone and score active household stock. `sackerl/apps/mobile/lib/recipes.ts:5-16` `sackerl/packages/api-client/src/recipes.ts:434-497`
- [F] Scoring requires a valid, non-null expiry on or after today. The score is the fraction of ingredients covered, or zero for an empty recipe. `sackerl/packages/api-client/src/recipes.ts:134-172` `sackerl/packages/api-client/src/recipes.ts:363-365`
- [F] The list filters out zero coverage. Detail can return a recipe with no eligible matches. `sackerl/packages/api-client/src/recipes.ts:447-479` `sackerl/packages/api-client/src/recipes.test.ts:537-579`
- [F] Regression tests compare the detail result to the corresponding suggestion after filtering and count the clock reads. `sackerl/packages/api-client/src/recipes.test.ts:609-627`
- [F] Cooked it collects distinct matched IDs and marks each whole stock item used in parallel. `sackerl/apps/mobile/app/recipe/[id].tsx:64-91` `sackerl/apps/mobile/app/recipe/[id].tsx:149-181` `sackerl/packages/api-client/src/items.ts:1141-1151`
- [I] Because each matched ID gets a separate update, a failed batch may have already marked some lots used. Inspect stock after a partial failure.

[[Method Correlations#Recipes and consumption|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
