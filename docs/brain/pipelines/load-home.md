# Load Home and storage summaries

[[canvas/pipelines/load-home.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

On focus, Home reads the household and loads stock counts, a seven-day expiry preview, zone summaries and a recipe suggestion.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Start a focus-scoped request and check freshness again after each read. | Mobile | [[Sackerl/CODEMAP#^s-970c8a490451\|HomeRoute.loadDashboardHero]] | Uses 2, 3, 4, 5, 6, 7, 8 | `apps/mobile/app/(tabs)/index.tsx:439` |
| 2 | Resolve membership before requesting household data. | Client | [[Sackerl/CODEMAP#^s-47e9083eeefa\|SackerlProfileClient.getHousehold]] | Used by 1, 3 | `packages/api-client/src/profile.ts:305` |
| 3 | Start saved-review discovery independently of the dashboard requests. | Mobile | [[Sackerl/CODEMAP#^s-3c919db8b408\|HomeRoute.refreshPendingReviews]] | Used by 1 · Uses 2 | `apps/mobile/app/(tabs)/index.tsx:350` |
| 4 | Read the total and separately request up to three rows within seven days. | Client | [[Sackerl/CODEMAP#^s-964648c2f130\|SackerlItemsClient.listItems]] | Used by 1, 7 | `packages/api-client/src/items.ts:957` |
| 5 | Fetch zone labels in parallel with the stock requests. | Client | [[Sackerl/CODEMAP#^s-700c15598679\|SackerlItemsClient.listZones]] | Used by 1 | `packages/api-client/src/items.ts:944` |
| 6 | Request one suggestion with a minimum score of 0.7. | Client | [[Sackerl/CODEMAP#^s-738c9fc1a5ed\|SackerlRecipesClient.listSuggestions]] | Used by 1 | `packages/api-client/src/recipes.ts:434` |
| 7 | Build the per-zone counts for the storage grid. | Mobile | [[Sackerl/CODEMAP#^s-869a91590007\|loadStorageCards]] | Used by 1 · Uses 4 | `apps/mobile/app/(tabs)/index.tsx:255` |
| 8 | Format the visible item and flag estimated dates. | Mobile | [[Sackerl/CODEMAP#^s-753b9972e9a3\|mapExpiringItem]] | Used by 1 | `apps/mobile/app/(tabs)/index.tsx:177` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. HomeRoute.loadDashboardHero"]
  S2["2. SackerlProfileClient.getHousehold"]
  S3["3. HomeRoute.refreshPendingReviews"]
  S4["4. SackerlItemsClient.listItems"]
  S5["5. SackerlItemsClient.listZones"]
  S6["6. SackerlRecipesClient.listSuggestions"]
  S7["7. loadStorageCards"]
  S8["8. mapExpiringItem"]
  S1 -->|call| S2
  S1 -->|call| S3
  S1 -->|call| S4
  S1 -->|call| S5
  S1 -->|call| S6
  S1 -->|call| S7
  S1 -->|call| S8
  S3 -->|call| S2
  S7 -->|call| S4
```

## 4. Requirements trace

**SCKRL-204** · Preview up to three items expiring within seven days. `features.md:413-422`

## 5. Failure modes

**Step 1** · With no household, Home clears counts and pending rows and renders default storage cards.

## 6. Test coverage

**Steps 2–3** · The mounted screen offers a saved-review retry when the initial household lookup fails. `apps/mobile/lib/home-pending-receipts.test.tsx:261-268`

## 7. Docs vs code disagreements and risks

A pending-review test does not check the accuracy of counts or the layout of the seven-day preview.

## 8. Open questions

Does a failed recipe request leave enough information to inspect the rest of the dashboard?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/set-calendar]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/ensure-household]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/label-expiry]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-753b9972e9a3|mapExpiringItem]]
- [[pipelines/resume-review]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]]
- [[pipelines/track-expiry]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]]
- [[pipelines/score-recipes]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]]
- [[pipelines/add-item]] · steps 2, 4, 5 · same file only — `packages/api-client/src/profile.ts`, `packages/api-client/src/items.ts`
- [[pipelines/cook-recipe]] · steps 4, 5, 6 · same file only — `packages/api-client/src/items.ts`, `packages/api-client/src/recipes.ts`
- [[pipelines/configure-zones]] · steps 2 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/capture-receipt]] · steps 2 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/load-sample]] · steps 2 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/edit-stock]] · steps 4, 5 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/remove-item]] · steps 4, 5 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/confirm-expiry]] · steps 4, 5 · same file only — `packages/api-client/src/items.ts`
