# Sackerl code map

[[SACKERL_BRAIN|Pipeline guide]] · [[canvas/00-whole-graph.canvas|Whole graph]] · [[Method Correlations|Direct paths]]

Find a source path or qualified method. Pipeline counts cover explicit steps. Callers and dependencies come from static resolution. An empty row can be a route, trigger, dynamic callback or uncharted use.

## 1. Shared code

| File | Pipelines | Exact methods shared by multiple pipelines |
|---|---|---|
| `packages/api-client/src/profile.ts` | [[pipelines/ensure-household]], [[pipelines/configure-zones]], [[pipelines/set-calendar]], [[pipelines/load-home]], [[pipelines/capture-receipt]], [[pipelines/load-sample]], [[pipelines/add-item]] | `SackerlProfileClient.getHousehold`, `SackerlProfileClient.ensureHousehold` |
| `packages/api-client/src/items.ts` | [[pipelines/load-home]], [[pipelines/add-item]], [[pipelines/edit-stock]], [[pipelines/remove-item]], [[pipelines/track-expiry]], [[pipelines/confirm-expiry]], [[pipelines/cook-recipe]] | `SackerlItemsClient.listItems`, `SackerlItemsClient.updateItem`, `SackerlItemsClient.deleteItem` |
| `packages/api-client/src/receipts.ts` | [[pipelines/capture-receipt]], [[pipelines/load-sample]], [[pipelines/parse-receipt]], [[pipelines/review-receipt]], [[pipelines/resume-review]], [[pipelines/place-receipt]], [[pipelines/recover-placement]] | `SackerlReceiptsClient.createReceipt`, `SackerlReceiptsClient.getReceiptReview`, `SackerlReceiptsClient.promoteReceiptParse`, `SackerlReceiptsClient.finalizeReceiptPlacement` |
| `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql` | [[pipelines/set-calendar]], [[pipelines/place-receipt]], [[pipelines/add-item]], [[pipelines/track-expiry]], [[pipelines/confirm-expiry]] | `sync_item_expiry_fact` |
| `apps/mobile/app/receipt-review/[id].tsx` | [[pipelines/capture-receipt]], [[pipelines/load-sample]], [[pipelines/review-receipt]], [[pipelines/resume-review]], [[pipelines/place-receipt]] | `ReceiptReviewRoute.loadReview`, `ReceiptReviewRoute.handleContinueToPlacement` |
| `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql` | [[pipelines/load-sample]], [[pipelines/parse-receipt]], [[pipelines/review-receipt]], [[pipelines/resume-review]], [[pipelines/recover-placement]] | `promote_receipt_parse` |
| `packages/api-client/src/recipes.ts` | [[pipelines/set-calendar]], [[pipelines/load-home]], [[pipelines/score-recipes]], [[pipelines/cook-recipe]] | `SackerlRecipesClient.today`, `SackerlRecipesClient.listSuggestions`, `SackerlRecipesClient.getSuggestion` |
| `apps/mobile/app/(tabs)/index.tsx` | [[pipelines/load-home]], [[pipelines/label-expiry]], [[pipelines/resume-review]] | `HomeRoute.refreshPendingReviews`, `mapExpiringItem` |
| `apps/mobile/app/(tabs)/stock.tsx` | [[pipelines/label-expiry]], [[pipelines/edit-stock]], [[pipelines/remove-item]] | Different methods |
| `apps/mobile/app/(tabs)/expiring.tsx` | [[pipelines/label-expiry]], [[pipelines/remove-item]], [[pipelines/track-expiry]] | Different methods |
| `apps/mobile/app/recipe/[id].tsx` | [[pipelines/score-recipes]], [[pipelines/cook-recipe]], [[pipelines/add-missing-ingredients]] | `RecipeDetailRoute.loadRecipeDetail` |
| `supabase/migrations/20261216100000_f3_ensure_household.sql` | [[pipelines/ensure-household]], [[pipelines/configure-zones]] | `ensure_household` |
| `apps/mobile/app/(tabs)/scan.tsx` | [[pipelines/capture-receipt]], [[pipelines/load-sample]] | Different methods |
| `supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql` | [[pipelines/load-sample]], [[pipelines/parse-receipt]] | `promote_receipt_parse_before_311` |
| `apps/mobile/app/receipt-placement/[id].tsx` | [[pipelines/place-receipt]], [[pipelines/recover-placement]] | `ReceiptPlacementRoute.submit` |
| `apps/mobile/lib/receipt-placement.ts` | [[pipelines/place-receipt]], [[pipelines/recover-placement]] | `placementReducer` |
| `supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql` | [[pipelines/place-receipt]], [[pipelines/recover-placement]] | `finalize_receipt_placement` |
| `apps/mobile/lib/add-item-form.ts` | [[pipelines/add-item]], [[pipelines/edit-stock]] | Different methods |
| `apps/web/app/items/route.ts` | [[pipelines/add-item]], [[pipelines/track-expiry]] | Different methods |
| `apps/web/app/items/[id]/route.ts` | [[pipelines/edit-stock]], [[pipelines/remove-item]] | Different methods |
| `packages/api-client/src/shopping-list.ts` | [[pipelines/manage-shopping-list]], [[pipelines/add-missing-ingredients]] | Different methods |

## 2. Reverse index by file

| Source | Method | Pipeline and step |
|---|---|---|
| `apps/mobile/app/_layout.tsx:8` | [[Sackerl/CODEMAP#^s-07eec9e02469\|RootLayout]] | [[pipelines/authenticate]] #1 |
| `apps/mobile/app/(tabs)/expiring.tsx:392` | [[Sackerl/CODEMAP#^s-6a66ab8d8730\|ExpiringRoute.groupedItems]] | [[pipelines/track-expiry]] #4 |
| `apps/mobile/app/(tabs)/expiring.tsx:416` | [[Sackerl/CODEMAP#^s-fea579a61cde\|ExpiringRoute.loadExpiringItems]] | [[pipelines/track-expiry]] #1 |
| `apps/mobile/app/(tabs)/expiring.tsx:477` | [[Sackerl/CODEMAP#^s-7f773608f3fc\|ExpiringRoute.removeItem]] | [[pipelines/remove-item]] #4 |
| `apps/mobile/app/(tabs)/expiring.tsx:507` | [[Sackerl/CODEMAP#^s-7714ec14e99d\|ExpiringRoute.snoozeItem]] | [[pipelines/track-expiry]] #5 |
| `apps/mobile/app/(tabs)/expiring.tsx:261` | [[Sackerl/CODEMAP#^s-478515aef4b6\|ExpiringRow]] | [[pipelines/label-expiry]] #3 |
| `apps/mobile/app/(tabs)/expiring.tsx:213` | [[Sackerl/CODEMAP#^s-9b980dd275f8\|loadAllExpiringItems]] | [[pipelines/track-expiry]] #2 |
| `apps/mobile/app/(tabs)/index.tsx:439` | [[Sackerl/CODEMAP#^s-970c8a490451\|HomeRoute.loadDashboardHero]] | [[pipelines/load-home]] #1 |
| `apps/mobile/app/(tabs)/index.tsx:588` | [[Sackerl/CODEMAP#^s-17bbb2432ccc\|HomeRoute.loadMorePendingReviews]] | [[pipelines/resume-review]] #7 |
| `apps/mobile/app/(tabs)/index.tsx:350` | [[Sackerl/CODEMAP#^s-3c919db8b408\|HomeRoute.refreshPendingReviews]] | [[pipelines/load-home]] #3, [[pipelines/resume-review]] #1 |
| `apps/mobile/app/(tabs)/index.tsx:531` | [[Sackerl/CODEMAP#^s-4ac729e67fcd\|HomeRoute.resumeReceiptReview]] | [[pipelines/resume-review]] #4 |
| `apps/mobile/app/(tabs)/index.tsx:255` | [[Sackerl/CODEMAP#^s-869a91590007\|loadStorageCards]] | [[pipelines/load-home]] #7 |
| `apps/mobile/app/(tabs)/index.tsx:177` | [[Sackerl/CODEMAP#^s-753b9972e9a3\|mapExpiringItem]] | [[pipelines/load-home]] #8, [[pipelines/label-expiry]] #1 |
| `apps/mobile/app/(tabs)/scan.tsx:130` | [[Sackerl/CODEMAP#^s-d568b39511c1\|receiptMockUrl]] | [[pipelines/capture-receipt]] #4 |
| `apps/mobile/app/(tabs)/scan.tsx:164` | [[Sackerl/CODEMAP#^s-3dcdc0f04877\|ScanRoute.createUploadedReceipt]] | [[pipelines/capture-receipt]] #2 |
| `apps/mobile/app/(tabs)/scan.tsx:204` | [[Sackerl/CODEMAP#^s-f0b9a2a50b26\|ScanRoute.handleCapture]] | [[pipelines/capture-receipt]] #1 |
| `apps/mobile/app/(tabs)/scan.tsx:254` | [[Sackerl/CODEMAP#^s-8e4cac99a886\|ScanRoute.handleImport]] | [[pipelines/capture-receipt]] #8 |
| `apps/mobile/app/(tabs)/scan.tsx:208` | [[Sackerl/CODEMAP#^s-f39b8c5839b0\|ScanRoute.handleLoadSample]] | [[pipelines/load-sample]] #1 |
| `apps/mobile/app/(tabs)/settings.tsx:47` | [[Sackerl/CODEMAP#^s-9d08ef1e51a3\|SettingsRoute.loadHousehold]] | [[pipelines/set-calendar]] #1 |
| `apps/mobile/app/(tabs)/settings.tsx:79` | [[Sackerl/CODEMAP#^s-0a72713bd0dd\|SettingsRoute.saveCalendar]] | [[pipelines/set-calendar]] #3 |
| `apps/mobile/app/(tabs)/stock.tsx:366` | [[Sackerl/CODEMAP#^s-52edff8c6fad\|LocationRow]] | [[pipelines/label-expiry]] #2 |
| `apps/mobile/app/(tabs)/stock.tsx:670` | [[Sackerl/CODEMAP#^s-32ad3c9a6139\|StockRoute.handleSaveItem]] | [[pipelines/edit-stock]] #1 |
| `apps/mobile/app/(tabs)/stock.tsx:737` | [[Sackerl/CODEMAP#^s-e9ba78cb14e6\|StockRoute.removeSelectedItem]] | [[pipelines/remove-item]] #1 |
| `apps/mobile/app/add-item.tsx:329` | [[Sackerl/CODEMAP#^s-35db5f40795f\|AddItemRoute.handleSubmit]] | [[pipelines/add-item]] #3 |
| `apps/mobile/app/add-item.tsx:237` | [[Sackerl/CODEMAP#^s-351f49afe038\|AddItemRoute.loadZones]] | [[pipelines/add-item]] #1 |
| `apps/mobile/app/add-item.tsx:286` | [[Sackerl/CODEMAP#^s-18f275cebce1\|AddItemRoute.validateForm]] | [[pipelines/add-item]] #2 |
| `apps/mobile/app/auth.tsx:60` | [[Sackerl/CODEMAP#^s-317fa35e9956\|AuthRoute.handleEmailSubmit]] | [[pipelines/authenticate]] #5 |
| `apps/mobile/app/receipt-placement/[id].tsx:90` | [[Sackerl/CODEMAP#^s-82c4e79e09fb\|ReceiptPlacementRoute]] | [[pipelines/place-receipt]] #8 |
| `apps/mobile/app/receipt-placement/[id].tsx:269` | [[Sackerl/CODEMAP#^s-36523bae5c7e\|ReceiptPlacementRoute.checkStatus]] | [[pipelines/recover-placement]] #3 |
| `apps/mobile/app/receipt-placement/[id].tsx:124` | [[Sackerl/CODEMAP#^s-2aeffcda7631\|ReceiptPlacementRoute.load]] | [[pipelines/place-receipt]] #2 |
| `apps/mobile/app/receipt-placement/[id].tsx:193` | [[Sackerl/CODEMAP#^s-eb3d3ead5211\|ReceiptPlacementRoute.loadCommitted]] | [[pipelines/recover-placement]] #8 |
| `apps/mobile/app/receipt-placement/[id].tsx:223` | [[Sackerl/CODEMAP#^s-0629a1e4e887\|ReceiptPlacementRoute.submit]] | [[pipelines/place-receipt]] #5, [[pipelines/recover-placement]] #1 |
| `apps/mobile/app/receipt-review/[id].tsx:434` | [[Sackerl/CODEMAP#^s-975160331027\|ReceiptReviewRoute.handleContinueToPlacement]] | [[pipelines/review-receipt]] #11, [[pipelines/place-receipt]] #1 |
| `apps/mobile/app/receipt-review/[id].tsx:333` | [[Sackerl/CODEMAP#^s-1acc32fe1b86\|ReceiptReviewRoute.handleSaveReview]] | [[pipelines/review-receipt]] #6 |
| `apps/mobile/app/receipt-review/[id].tsx:161` | [[Sackerl/CODEMAP#^s-6a1bc4b188f9\|ReceiptReviewRoute.loadReview]] | [[pipelines/capture-receipt]] #6, [[pipelines/load-sample]] #11, [[pipelines/review-receipt]] #1, [[pipelines/resume-review]] #6 |
| `apps/mobile/app/receipt-review/[id].tsx:303` | [[Sackerl/CODEMAP#^s-493f628a47a0\|ReceiptReviewRoute.updateLine]] | [[pipelines/review-receipt]] #3 |
| `apps/mobile/app/recipe/[id].tsx:64` | [[Sackerl/CODEMAP#^s-c57a6e876840\|matchedItemIds]] | [[pipelines/cook-recipe]] #3 |
| `apps/mobile/app/recipe/[id].tsx:201` | [[Sackerl/CODEMAP#^s-8891435c58e2\|RecipeDetailRoute.handleAddMissingToShoppingList]] | [[pipelines/add-missing-ingredients]] #1 |
| `apps/mobile/app/recipe/[id].tsx:149` | [[Sackerl/CODEMAP#^s-2b1f2324068f\|RecipeDetailRoute.handleCookedIt]] | [[pipelines/cook-recipe]] #4 |
| `apps/mobile/app/recipe/[id].tsx:99` | [[Sackerl/CODEMAP#^s-99fb8f6d393a\|RecipeDetailRoute.loadRecipeDetail]] | [[pipelines/score-recipes]] #8, [[pipelines/cook-recipe]] #1 |
| `apps/mobile/app/shopping-list.tsx:183` | [[Sackerl/CODEMAP#^s-89ceeaf76793\|ShoppingListRoute.handleAddManual]] | [[pipelines/manage-shopping-list]] #10 |
| `apps/mobile/app/shopping-list.tsx:211` | [[Sackerl/CODEMAP#^s-e64dfd3041e4\|ShoppingListRoute.handleAddSuggestion]] | [[pipelines/manage-shopping-list]] #11 |
| `apps/mobile/app/shopping-list.tsx:235` | [[Sackerl/CODEMAP#^s-58c0a1a04576\|ShoppingListRoute.handleToggleItem]] | [[pipelines/manage-shopping-list]] #9 |
| `apps/mobile/app/shopping-list.tsx:133` | [[Sackerl/CODEMAP#^s-4a70de8e1a95\|ShoppingListRoute.loadShoppingList]] | [[pipelines/manage-shopping-list]] #1 |
| `apps/mobile/app/storage-zones.tsx:245` | [[Sackerl/CODEMAP#^s-fefe1b252301\|StorageZonesRoute.handleContinue]] | [[pipelines/configure-zones]] #3 |
| `apps/mobile/app/storage-zones.tsx:208` | [[Sackerl/CODEMAP#^s-2da3ac93850e\|StorageZonesRoute.handleSaveCustomZone]] | [[pipelines/configure-zones]] #2 |
| `apps/mobile/app/storage-zones.tsx:193` | [[Sackerl/CODEMAP#^s-af8f15d91e59\|StorageZonesRoute.toggleZone]] | [[pipelines/configure-zones]] #1 |
| `apps/mobile/app/suggestions.tsx:191` | [[Sackerl/CODEMAP#^s-317e061e76db\|SuggestionsRoute.loadSuggestions]] | [[pipelines/score-recipes]] #1 |
| `apps/mobile/lib/add-item-form.ts:73` | [[Sackerl/CODEMAP#^s-3cfdd0a59f0e\|buildAddExpiryDeclaration]] | [[pipelines/add-item]] #5 |
| `apps/mobile/lib/add-item-form.ts:154` | [[Sackerl/CODEMAP#^s-3cd74582538d\|buildEditItemMutation]] | [[pipelines/edit-stock]] #2 |
| `apps/mobile/lib/auth-session.tsx:147` | [[Sackerl/CODEMAP#^s-9a55b9a62946\|AuthRouteGate]] | [[pipelines/authenticate]] #9 |
| `apps/mobile/lib/auth-session.tsx:30` | [[Sackerl/CODEMAP#^s-531586ab574a\|AuthSessionProvider]] | [[pipelines/authenticate]] #2 |
| `apps/mobile/lib/auth-session.tsx:125` | [[Sackerl/CODEMAP#^s-7eeffd930578\|AuthSessionProvider.value.signOut]] | [[pipelines/authenticate]] #10 |
| `apps/mobile/lib/auth.ts:18` | [[Sackerl/CODEMAP#^s-47b47b8c758c\|getMobileAuthClient]] | [[pipelines/authenticate]] #3 |
| `apps/mobile/lib/auth.ts:31` | [[Sackerl/CODEMAP#^s-680e5c3632d2\|signInWithApple]] | [[pipelines/authenticate]] #7 |
| `apps/mobile/lib/expiry-provenance.ts:11` | [[Sackerl/CODEMAP#^s-5ac843c803cf\|expiryProvenanceKind]] | [[pipelines/label-expiry]] #6 |
| `apps/mobile/lib/expiry-provenance.ts:38` | [[Sackerl/CODEMAP#^s-84a9d4830c75\|expiryProvenanceSpoken]] | [[pipelines/label-expiry]] #4 |
| `apps/mobile/lib/expiry-provenance.ts:31` | [[Sackerl/CODEMAP#^s-096087e1c37a\|isEstimatedExpiry]] | [[pipelines/label-expiry]] #5 |
| `apps/mobile/lib/receipt-placement.ts:219` | [[Sackerl/CODEMAP#^s-a4802ff50387\|buildPlacementCommand]] | [[pipelines/place-receipt]] #11 |
| `apps/mobile/lib/receipt-placement.ts:183` | [[Sackerl/CODEMAP#^s-ed34183a8f74\|canSubmit]] | [[pipelines/place-receipt]] #4 |
| `apps/mobile/lib/receipt-placement.ts:128` | [[Sackerl/CODEMAP#^s-0bbba05f8054\|placementLinesFromReview]] | [[pipelines/place-receipt]] #3 |
| `apps/mobile/lib/receipt-placement.ts:315` | [[Sackerl/CODEMAP#^s-e9e86b39a1b1\|placementReducer]] | [[pipelines/place-receipt]] #10, [[pipelines/recover-placement]] #6 |
| `apps/mobile/lib/receipt-review.ts:172` | [[Sackerl/CODEMAP#^s-34e9260aee64\|buildSaveReceiptReviewInput]] | [[pipelines/review-receipt]] #5 |
| `apps/mobile/lib/receipt-review.ts:49` | [[Sackerl/CODEMAP#^s-af1f7abd538c\|createReceiptReviewDraft]] | [[pipelines/review-receipt]] #2 |
| `apps/mobile/lib/receipt-review.ts:137` | [[Sackerl/CODEMAP#^s-eaa69f644476\|validateReceiptReviewDraft]] | [[pipelines/review-receipt]] #4 |
| `apps/mobile/lib/recipes.ts:7` | [[Sackerl/CODEMAP#^s-ae337ad477d7\|getMobileRecipesClient]] | [[pipelines/set-calendar]] #7 |
| `apps/mobile/lib/sample-receipt.ts:66` | [[Sackerl/CODEMAP#^s-73945191d96e\|createSampleReceiptAttempt]] | [[pipelines/load-sample]] #3 |
| `apps/mobile/lib/sample-receipt.ts:80` | [[Sackerl/CODEMAP#^s-f259248e9730\|loadSampleReceipt]] | [[pipelines/load-sample]] #4 |
| `apps/web/app/household/route.ts:7` | [[Sackerl/CODEMAP#^s-30ed3c1c559c\|GET]] | [[pipelines/ensure-household]] #1 |
| `apps/web/app/household/route.ts:21` | [[Sackerl/CODEMAP#^s-a3d67191b661\|PATCH]] | [[pipelines/ensure-household]] #4 |
| `apps/web/app/items/[id]/route.ts:41` | [[Sackerl/CODEMAP#^s-3a03a45fddcd\|DELETE]] | [[pipelines/remove-item]] #5 |
| `apps/web/app/items/[id]/route.ts:14` | [[Sackerl/CODEMAP#^s-8a2544933a25\|PATCH]] | [[pipelines/edit-stock]] #5 |
| `apps/web/app/items/route.ts:8` | [[Sackerl/CODEMAP#^s-55d3ec4ef7b6\|GET]] | [[pipelines/track-expiry]] #7 |
| `apps/web/app/items/route.ts:45` | [[Sackerl/CODEMAP#^s-27f2e1242cf4\|POST]] | [[pipelines/add-item]] #9 |
| `apps/web/app/receipts/[id]/items/route.ts:39` | [[Sackerl/CODEMAP#^s-ac5010b53f7a\|PUT]] | [[pipelines/review-receipt]] #10 |
| `apps/web/app/receipts/[id]/parse/route.ts:14` | [[Sackerl/CODEMAP#^s-6aa73fca7faa\|POST]] | [[pipelines/parse-receipt]] #1 |
| `apps/web/app/receipts/[id]/placement/route.ts:19` | [[Sackerl/CODEMAP#^s-7db3d1cc3650\|POST]] | [[pipelines/place-receipt]] #9 |
| `apps/web/app/receipts/pending-placement/route.ts:10` | [[Sackerl/CODEMAP#^s-63e40950abd8\|GET]] | [[pipelines/resume-review]] #8 |
| `apps/web/app/receipts/route.ts:40` | [[Sackerl/CODEMAP#^s-d27589dd996c\|POST]] | [[pipelines/capture-receipt]] #7 |
| `apps/web/app/shopping-list/[id]/route.ts:13` | [[Sackerl/CODEMAP#^s-4482806b1225\|PATCH]] | [[pipelines/manage-shopping-list]] #8 |
| `apps/web/app/shopping-list/batch/route.ts:7` | [[Sackerl/CODEMAP#^s-ac03104d6d50\|POST]] | [[pipelines/add-missing-ingredients]] #6 |
| `apps/web/app/shopping-list/route.ts:39` | [[Sackerl/CODEMAP#^s-5980c675aeab\|POST]] | [[pipelines/manage-shopping-list]] #7 |
| `apps/web/app/suggestions/route.ts:7` | [[Sackerl/CODEMAP#^s-7345b087b5ee\|GET]] | [[pipelines/score-recipes]] #6 |
| `apps/web/lib/api-auth.ts:14` | [[Sackerl/CODEMAP#^s-c171a6391e28\|getRequestAuthContext]] | [[pipelines/ensure-household]] #2 |
| `apps/web/lib/receipt-parsing.ts:128` | [[Sackerl/CODEMAP#^s-61ffaa34136c\|markReceiptFailed]] | [[pipelines/parse-receipt]] #8 |
| `apps/web/lib/receipt-parsing.ts:146` | [[Sackerl/CODEMAP#^s-0d6f0c5e738b\|resolveReceiptTextProvider]] | [[pipelines/parse-receipt]] #3 |
| `apps/web/lib/receipt-parsing.ts:85` | [[Sackerl/CODEMAP#^s-74590945c56c\|runReceiptParseJob]] | [[pipelines/parse-receipt]] #2 |
| `packages/api-client/src/auth.ts:140` | [[Sackerl/CODEMAP#^s-7bcc4681cf18\|SackerlAuthClient.getSession]] | [[pipelines/authenticate]] #4 |
| `packages/api-client/src/auth.ts:163` | [[Sackerl/CODEMAP#^s-06a106b730ce\|SackerlAuthClient.signInWithAppleIdentityToken]] | [[pipelines/authenticate]] #8 |
| `packages/api-client/src/auth.ts:156` | [[Sackerl/CODEMAP#^s-9a33eb320d5c\|SackerlAuthClient.signInWithEmail]] | [[pipelines/authenticate]] #6 |
| `packages/api-client/src/items.ts:1212` | [[Sackerl/CODEMAP#^s-44e45c32a92c\|SackerlItemsClient.clearItemExpiry]] | [[pipelines/edit-stock]] #3 |
| `packages/api-client/src/items.ts:1157` | [[Sackerl/CODEMAP#^s-d42de2214726\|SackerlItemsClient.confirmItemExpiry]] | [[pipelines/confirm-expiry]] #1 |
| `packages/api-client/src/items.ts:1012` | [[Sackerl/CODEMAP#^s-a827aac2e28e\|SackerlItemsClient.createItem]] | [[pipelines/add-item]] #6 |
| `packages/api-client/src/items.ts:1285` | [[Sackerl/CODEMAP#^s-ee571f763422\|SackerlItemsClient.createItemRows]] | [[pipelines/add-item]] #7 |
| `packages/api-client/src/items.ts:1141` | [[Sackerl/CODEMAP#^s-ca99b9591151\|SackerlItemsClient.deleteItem]] | [[pipelines/remove-item]] #2, [[pipelines/cook-recipe]] #5 |
| `packages/api-client/src/items.ts:1247` | [[Sackerl/CODEMAP#^s-e87d77aad52d\|SackerlItemsClient.getActiveItemExpiryFact]] | [[pipelines/confirm-expiry]] #2 |
| `packages/api-client/src/items.ts:957` | [[Sackerl/CODEMAP#^s-964648c2f130\|SackerlItemsClient.listItems]] | [[pipelines/load-home]] #4, [[pipelines/track-expiry]] #3 |
| `packages/api-client/src/items.ts:944` | [[Sackerl/CODEMAP#^s-700c15598679\|SackerlItemsClient.listZones]] | [[pipelines/load-home]] #5 |
| `packages/api-client/src/items.ts:1046` | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | [[pipelines/edit-stock]] #4, [[pipelines/remove-item]] #3, [[pipelines/track-expiry]] #6, [[pipelines/confirm-expiry]] #3, [[pipelines/cook-recipe]] #6 |
| `packages/api-client/src/profile.ts:194` | [[Sackerl/CODEMAP#^s-03b1f74c7da6\|mapHouseholdForUser]] | [[pipelines/ensure-household]] #7 |
| `packages/api-client/src/profile.ts:168` | [[Sackerl/CODEMAP#^s-625ebb8059fa\|normaliseCalendarTimeZone]] | [[pipelines/set-calendar]] #5 |
| `packages/api-client/src/profile.ts:198` | [[Sackerl/CODEMAP#^s-b7277a258c26\|normaliseHouseholdZones]] | [[pipelines/configure-zones]] #7 |
| `packages/api-client/src/profile.ts:336` | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | [[pipelines/ensure-household]] #5, [[pipelines/configure-zones]] #4, [[pipelines/capture-receipt]] #3, [[pipelines/load-sample]] #2, [[pipelines/add-item]] #4 |
| `packages/api-client/src/profile.ts:305` | [[Sackerl/CODEMAP#^s-47e9083eeefa\|SackerlProfileClient.getHousehold]] | [[pipelines/ensure-household]] #3, [[pipelines/set-calendar]] #2, [[pipelines/load-home]] #2 |
| `packages/api-client/src/profile.ts:359` | [[Sackerl/CODEMAP#^s-c17d3deaa2c8\|SackerlProfileClient.updateHousehold]] | [[pipelines/ensure-household]] #8 |
| `packages/api-client/src/profile.ts:419` | [[Sackerl/CODEMAP#^s-9a39ae2e9d36\|SackerlProfileClient.updateHouseholdCalendar]] | [[pipelines/set-calendar]] #4 |
| `packages/api-client/src/profile.ts:389` | [[Sackerl/CODEMAP#^s-c6188ab936b0\|SackerlProfileClient.updateHouseholdZones]] | [[pipelines/configure-zones]] #6 |
| `packages/api-client/src/receipt-parsing.ts:114` | [[Sackerl/CODEMAP#^s-386c2f7035ca\|parseReceiptText]] | [[pipelines/parse-receipt]] #4 |
| `packages/api-client/src/receipts.ts:1026` | [[Sackerl/CODEMAP#^s-74a20325b8e7\|SackerlReceiptsClient.createReceipt]] | [[pipelines/capture-receipt]] #5, [[pipelines/load-sample]] #5 |
| `packages/api-client/src/receipts.ts:1108` | [[Sackerl/CODEMAP#^s-72cb19cb2d2d\|SackerlReceiptsClient.finalizeReceiptPlacement]] | [[pipelines/place-receipt]] #6, [[pipelines/recover-placement]] #2 |
| `packages/api-client/src/receipts.ts:1224` | [[Sackerl/CODEMAP#^s-3edc7e9b5a66\|SackerlReceiptsClient.getReceiptPlacement]] | [[pipelines/recover-placement]] #4 |
| `packages/api-client/src/receipts.ts:1435` | [[Sackerl/CODEMAP#^s-b931771335be\|SackerlReceiptsClient.getReceiptReview]] | [[pipelines/load-sample]] #7, [[pipelines/resume-review]] #5 |
| `packages/api-client/src/receipts.ts:1313` | [[Sackerl/CODEMAP#^s-ac28d65c34b8\|SackerlReceiptsClient.listReceipts]] | [[pipelines/load-sample]] #6 |
| `packages/api-client/src/receipts.ts:1257` | [[Sackerl/CODEMAP#^s-1c4109910df0\|SackerlReceiptsClient.listUnplacedReceiptReviews]] | [[pipelines/resume-review]] #2 |
| `packages/api-client/src/receipts.ts:1499` | [[Sackerl/CODEMAP#^s-dc907bbcc416\|SackerlReceiptsClient.markReceiptParseFailed]] | [[pipelines/parse-receipt]] #9 |
| `packages/api-client/src/receipts.ts:1458` | [[Sackerl/CODEMAP#^s-81753287320b\|SackerlReceiptsClient.promoteReceiptParse]] | [[pipelines/load-sample]] #8, [[pipelines/parse-receipt]] #5 |
| `packages/api-client/src/receipts.ts:1547` | [[Sackerl/CODEMAP#^s-b0c76619a982\|SackerlReceiptsClient.saveReceiptReview]] | [[pipelines/review-receipt]] #7 |
| `packages/api-client/src/recipes.ts:363` | [[Sackerl/CODEMAP#^s-758c6f94e6cf\|recipeStockItemIsEligibleForScoring]] | [[pipelines/score-recipes]] #7 |
| `packages/api-client/src/recipes.ts:457` | [[Sackerl/CODEMAP#^s-43164b0377fc\|SackerlRecipesClient.getSuggestion]] | [[pipelines/score-recipes]] #5, [[pipelines/cook-recipe]] #2 |
| `packages/api-client/src/recipes.ts:434` | [[Sackerl/CODEMAP#^s-738c9fc1a5ed\|SackerlRecipesClient.listSuggestions]] | [[pipelines/load-home]] #6, [[pipelines/score-recipes]] #2 |
| `packages/api-client/src/recipes.ts:495` | [[Sackerl/CODEMAP#^s-ab6f8df0d601\|SackerlRecipesClient.today]] | [[pipelines/set-calendar]] #8, [[pipelines/score-recipes]] #3 |
| `packages/api-client/src/recipes.ts:134` | [[Sackerl/CODEMAP#^s-953d4d082ed3\|scoreRecipeAgainstStock]] | [[pipelines/score-recipes]] #4 |
| `packages/api-client/src/shopping-list.ts:317` | [[Sackerl/CODEMAP#^s-323d0dcb8ff5\|recipeDedupeKey]] | [[pipelines/add-missing-ingredients]] #5 |
| `packages/api-client/src/shopping-list.ts:425` | [[Sackerl/CODEMAP#^s-9e26954d6362\|SackerlShoppingListClient.createItem]] | [[pipelines/manage-shopping-list]] #3 |
| `packages/api-client/src/shopping-list.ts:571` | [[Sackerl/CODEMAP#^s-fa59049917e5\|SackerlShoppingListClient.createItemRows]] | [[pipelines/add-missing-ingredients]] #3 |
| `packages/api-client/src/shopping-list.ts:439` | [[Sackerl/CODEMAP#^s-4d9240ff2091\|SackerlShoppingListClient.createItemsBatch]] | [[pipelines/add-missing-ingredients]] #2 |
| `packages/api-client/src/shopping-list.ts:526` | [[Sackerl/CODEMAP#^s-edc61f30e256\|SackerlShoppingListClient.deleteItem]] | [[pipelines/manage-shopping-list]] #6 |
| `packages/api-client/src/shopping-list.ts:604` | [[Sackerl/CODEMAP#^s-cb13362e0eac\|SackerlShoppingListClient.filterExistingRecipeRows]] | [[pipelines/add-missing-ingredients]] #4 |
| `packages/api-client/src/shopping-list.ts:387` | [[Sackerl/CODEMAP#^s-758f07200a18\|SackerlShoppingListClient.listItems]] | [[pipelines/manage-shopping-list]] #2 |
| `packages/api-client/src/shopping-list.ts:554` | [[Sackerl/CODEMAP#^s-b3172cdf2eee\|SackerlShoppingListClient.listSuggestions]] | [[pipelines/manage-shopping-list]] #4 |
| `packages/api-client/src/shopping-list.ts:459` | [[Sackerl/CODEMAP#^s-6a96555ec3c6\|SackerlShoppingListClient.updateItem]] | [[pipelines/manage-shopping-list]] #5 |
| `packages/ui/src/provenance-data.ts:59` | [[Sackerl/CODEMAP#^s-ba95cc9683fd\|resolveProvenanceLabel]] | [[pipelines/label-expiry]] #9 |
| `packages/ui/src/provenance.native.tsx:12` | [[Sackerl/CODEMAP#^s-2441552225a2\|ProvenanceBadge]] | [[pipelines/label-expiry]] #7 |
| `packages/ui/src/provenance.tsx:11` | [[Sackerl/CODEMAP#^s-e3bb9b000e2a\|ProvenanceBadge]] | [[pipelines/label-expiry]] #8 |
| `supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:72` | [[Sackerl/CODEMAP#^s-a7f514528857\|sync_household_zones]] | [[pipelines/configure-zones]] #8 |
| `supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:57` | [[Sackerl/CODEMAP#^s-90bfe93f2817\|zone_label_from_key]] | [[pipelines/configure-zones]] #9 |
| `supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:531` | [[Sackerl/CODEMAP#^s-6875a8b9c220\|promote_receipt_parse_before_311]] | [[pipelines/load-sample]] #10, [[pipelines/parse-receipt]] #7 |
| `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:202` | [[Sackerl/CODEMAP#^s-d0eaef7f8f80\|append_item_expiry_fact]] | [[pipelines/confirm-expiry]] #5 |
| `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` | [[Sackerl/CODEMAP#^s-437954bb1d64\|sync_item_expiry_fact]] | [[pipelines/place-receipt]] #12, [[pipelines/add-item]] #8, [[pipelines/track-expiry]] #8, [[pipelines/confirm-expiry]] #4 |
| `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:169` | [[Sackerl/CODEMAP#^s-02cf27b4394f\|validate_household_calendar_time_zone]] | [[pipelines/set-calendar]] #6 |
| `supabase/migrations/20260930100000_sckrl_312_receipt_expiry.sql:43` | [[Sackerl/CODEMAP#^s-4b4b2261782d\|save_receipt_review_before_311]] | [[pipelines/review-receipt]] #9 |
| `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:603` | [[Sackerl/CODEMAP#^s-eacfdd800780\|get_receipt_placement]] | [[pipelines/recover-placement]] #5 |
| `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:635` | [[Sackerl/CODEMAP#^s-a805178a6263\|list_unplaced_receipt_reviews]] | [[pipelines/resume-review]] #3 |
| `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:253` | [[Sackerl/CODEMAP#^s-1202d8e191d7\|promote_receipt_parse]] | [[pipelines/load-sample]] #9, [[pipelines/parse-receipt]] #6 |
| `supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:246` | [[Sackerl/CODEMAP#^s-940dc229ae6b\|save_receipt_review]] | [[pipelines/review-receipt]] #8 |
| `supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:64` | [[Sackerl/CODEMAP#^s-858075f43201\|finalize_receipt_placement]] | [[pipelines/place-receipt]] #7, [[pipelines/recover-placement]] #7 |
| `supabase/migrations/20261216100000_f3_ensure_household.sql:6` | [[Sackerl/CODEMAP#^s-f96b41faa2b5\|ensure_household]] | [[pipelines/ensure-household]] #6, [[pipelines/configure-zones]] #5 |

## 3. Callers and dependencies

Each block links to its direct neighbors. Test references show the first resolved use per test file. They do not establish coverage or execution.

### RootLayout

`apps/mobile/app/_layout.tsx:8` · Mobile ^s-07eec9e02469

- **Pipelines**  [[pipelines/authenticate]] #1
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (JSX), [[Sackerl/CODEMAP#^s-9a55b9a62946|AuthRouteGate]] (JSX), [[Sackerl/CODEMAP#^s-22b5605e9682|PlacementToastHost]] (JSX)

### SackerlTabBar

`apps/mobile/app/(tabs)/_layout.tsx:72` · Mobile ^s-f1a483e451a0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-cdc9cf3229d8|TabsLayout]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f896c43eb871|TabIcon]] (JSX)

### TabIcon

`apps/mobile/app/(tabs)/_layout.tsx:32` · Mobile ^s-f896c43eb871

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f1a483e451a0|SackerlTabBar]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ce2f3e9422d8|resolveIconName]] (call)

### TabsLayout

`apps/mobile/app/(tabs)/_layout.tsx:131` · Mobile ^s-cdc9cf3229d8

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-f1a483e451a0|SackerlTabBar]] (JSX)

### addDaysIsoDate

`apps/mobile/app/(tabs)/expiring.tsx:104` · Mobile ^s-a59fc9705501

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call)
- **Calls / references**  No resolved dependencies

### CategoryTile

`apps/mobile/app/(tabs)/expiring.tsx:66` · Mobile ^s-d955e6b00707

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/(tabs)/expiring.tsx:45` · Mobile ^s-9d29f4f3a0b9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### daysUntilIsoDate

`apps/mobile/app/(tabs)/expiring.tsx:113` · Mobile ^s-98e3e868b5f9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2f370dcd8997|expiryBucketId]] (call), [[Sackerl/CODEMAP#^s-0644ba62e001|formatExpiryLabel]] (call), [[Sackerl/CODEMAP#^s-83f5c749851b|progressWidth]] (call), [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call), [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call)
- **Calls / references**  No resolved dependencies

### ExpiringRoute

`apps/mobile/app/(tabs)/expiring.tsx:379` · Mobile ^s-899cf5c393e5

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call), [[Sackerl/CODEMAP#^s-eaa6f4a10d5f|RoundIconButton]] (JSX), [[Sackerl/CODEMAP#^s-9d29f4f3a0b9|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-5fbee7d7658d|FilterIcon]] (JSX), [[Sackerl/CODEMAP#^s-6da10199aa75|SummaryChip]] (JSX), [[Sackerl/CODEMAP#^s-1e508619301f|ExpiringRoute.todayCount]] (JSX callback), [[Sackerl/CODEMAP#^s-5c1473156a53|ExpiringRoute.weekCount]] (JSX callback), [[Sackerl/CODEMAP#^s-0cc22ddd103b|ExpiringRoute.nextWeekCount]] (JSX callback), [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (JSX), [[Sackerl/CODEMAP#^s-7f773608f3fc|ExpiringRoute.removeItem]] (call), [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call)

### ExpiringRoute.authContext

`apps/mobile/app/(tabs)/expiring.tsx:463` · Mobile ^s-161e206dde3b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7f773608f3fc|ExpiringRoute.removeItem]] (call), [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call)
- **Calls / references**  No resolved dependencies

### ExpiringRoute.groupedItems

`apps/mobile/app/(tabs)/expiring.tsx:392` · Mobile ^s-6a66ab8d8730

- **Pipelines**  [[pipelines/track-expiry]] #4
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-cace4489608d|groupExpiringItems]] (call)

### ExpiringRoute.loadExpiringItems

`apps/mobile/app/(tabs)/expiring.tsx:416` · Mobile ^s-fea579a61cde

- **Pipelines**  [[pipelines/track-expiry]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-9b980dd275f8|loadAllExpiringItems]] (call), [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-77b2223c5613|zoneLabelsById]] (call)

### ExpiringRoute.nextWeekCount

`apps/mobile/app/(tabs)/expiring.tsx:407` · Mobile ^s-0cc22ddd103b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2f370dcd8997|expiryBucketId]] (call)

### ExpiringRoute.removeItem

`apps/mobile/app/(tabs)/expiring.tsx:477` · Mobile ^s-7f773608f3fc

- **Pipelines**  [[pipelines/remove-item]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-161e206dde3b|ExpiringRoute.authContext]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-392e82e7642e|todayIsoDate]] (call)

### ExpiringRoute.snoozeItem

`apps/mobile/app/(tabs)/expiring.tsx:507` · Mobile ^s-7714ec14e99d

- **Pipelines**  [[pipelines/track-expiry]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-161e206dde3b|ExpiringRoute.authContext]] (call), [[Sackerl/CODEMAP#^s-392e82e7642e|todayIsoDate]] (call), [[Sackerl/CODEMAP#^s-a59fc9705501|addDaysIsoDate]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-98e3e868b5f9|daysUntilIsoDate]] (call)

### ExpiringRoute.todayCount

`apps/mobile/app/(tabs)/expiring.tsx:394` · Mobile ^s-1e508619301f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2f370dcd8997|expiryBucketId]] (call)

### ExpiringRoute.weekCount

`apps/mobile/app/(tabs)/expiring.tsx:398` · Mobile ^s-5c1473156a53

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2f370dcd8997|expiryBucketId]] (call)

### ExpiringRow

`apps/mobile/app/(tabs)/expiring.tsx:261` · Mobile ^s-478515aef4b6

- **Pipelines**  [[pipelines/label-expiry]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-98e3e868b5f9|daysUntilIsoDate]] (call), [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] (call), [[Sackerl/CODEMAP#^s-d955e6b00707|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-c9a469165b17|formatQuantity]] (call), [[Sackerl/CODEMAP#^s-83f5c749851b|progressWidth]] (call), [[Sackerl/CODEMAP#^s-0644ba62e001|formatExpiryLabel]] (call), [[Sackerl/CODEMAP#^s-e1f350fd217c|formatFullDate]] (call), [[Sackerl/CODEMAP#^s-84a9d4830c75|expiryProvenanceSpoken]] (call)

### expiryBucketId

`apps/mobile/app/(tabs)/expiring.tsx:121` · Mobile ^s-2f370dcd8997

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-cace4489608d|groupExpiringItems]] (call), [[Sackerl/CODEMAP#^s-1e508619301f|ExpiringRoute.todayCount]] (call), [[Sackerl/CODEMAP#^s-5c1473156a53|ExpiringRoute.weekCount]] (call), [[Sackerl/CODEMAP#^s-0cc22ddd103b|ExpiringRoute.nextWeekCount]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-98e3e868b5f9|daysUntilIsoDate]] (call)

### FilterIcon

`apps/mobile/app/(tabs)/expiring.tsx:53` · Mobile ^s-5fbee7d7658d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### formatExpiryLabel

`apps/mobile/app/(tabs)/expiring.tsx:143` · Mobile ^s-0644ba62e001

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-98e3e868b5f9|daysUntilIsoDate]] (call)

### formatFullDate

`apps/mobile/app/(tabs)/expiring.tsx:165` · Mobile ^s-e1f350fd217c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call)
- **Calls / references**  No resolved dependencies

### formatQuantity

`apps/mobile/app/(tabs)/expiring.tsx:135` · Mobile ^s-c9a469165b17

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call)
- **Calls / references**  No resolved dependencies

### groupExpiringItems

`apps/mobile/app/(tabs)/expiring.tsx:191` · Mobile ^s-cace4489608d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a66ab8d8730|ExpiringRoute.groupedItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2f370dcd8997|expiryBucketId]] (call)

### loadAllExpiringItems

`apps/mobile/app/(tabs)/expiring.tsx:213` · Mobile ^s-9b980dd275f8

- **Pipelines**  [[pipelines/track-expiry]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)

### progressWidth

`apps/mobile/app/(tabs)/expiring.tsx:177` · Mobile ^s-83f5c749851b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-98e3e868b5f9|daysUntilIsoDate]] (call)

### RoundIconButton

`apps/mobile/app/(tabs)/expiring.tsx:76` · Mobile ^s-eaa6f4a10d5f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### SummaryChip

`apps/mobile/app/(tabs)/expiring.tsx:243` · Mobile ^s-6da10199aa75

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### todayIsoDate

`apps/mobile/app/(tabs)/expiring.tsx:100` · Mobile ^s-392e82e7642e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7f773608f3fc|ExpiringRoute.removeItem]] (call), [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call)
- **Calls / references**  No resolved dependencies

### zoneLabelsById

`apps/mobile/app/(tabs)/expiring.tsx:187` · Mobile ^s-77b2223c5613

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call)
- **Calls / references**  No resolved dependencies

### BellIcon

`apps/mobile/app/(tabs)/index.tsx:75` · Mobile ^s-5e58d234f309

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CategoryTile

`apps/mobile/app/(tabs)/index.tsx:119` · Mobile ^s-ee9b2ec075b2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronRightIcon

`apps/mobile/app/(tabs)/index.tsx:89` · Mobile ^s-7666ec7229b4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### daysUntilIsoDate

`apps/mobile/app/(tabs)/index.tsx:151` · Mobile ^s-aeec15bd17eb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-da490b60ab53|formatExpiryChip]] (call)
- **Calls / references**  No resolved dependencies

### estimateDinnerCount

`apps/mobile/app/(tabs)/index.tsx:147` · Mobile ^s-439d4be2a5b0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  No resolved dependencies

### formatDashboardDate

`apps/mobile/app/(tabs)/index.tsx:137` · Mobile ^s-5ec5c5a525a4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-62986c37d706|HomeRoute.dashboardDate]] (call)
- **Calls / references**  No resolved dependencies

### formatExpiryChip

`apps/mobile/app/(tabs)/index.tsx:159` · Mobile ^s-da490b60ab53

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-753b9972e9a3|mapExpiringItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-aeec15bd17eb|daysUntilIsoDate]] (call)

### formatIngredientChip

`apps/mobile/app/(tabs)/index.tsx:191` · Mobile ^s-c53d5a2643d8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4e28865fcdc9|suggestionIngredientChips]] (argument reference)
- **Calls / references**  No resolved dependencies

### HomeRoute

`apps/mobile/app/(tabs)/index.tsx:308` · Mobile ^s-12f015ec3ac2

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-439d4be2a5b0|estimateDinnerCount]] (call), [[Sackerl/CODEMAP#^s-4e28865fcdc9|suggestionIngredientChips]] (call), [[Sackerl/CODEMAP#^s-b1bb1cd84110|HomeRoute.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-8d452200fadd|HomeRoute.handleScroll]] (JSX callback), [[Sackerl/CODEMAP#^s-1edf2a511614|SearchIcon]] (JSX), [[Sackerl/CODEMAP#^s-5e58d234f309|BellIcon]] (JSX), [[Sackerl/CODEMAP#^s-11d8b7a51a19|Mark]] (JSX), [[Sackerl/CODEMAP#^s-43421f1c8451|HomeRoute.retryPendingReviews]] (call), [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-7666ec7229b4|ChevronRightIcon]] (JSX), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-ee9b2ec075b2|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-10ac72d29b80|ZoneGlyph]] (JSX), [[Sackerl/CODEMAP#^s-3cd88cc6128e|SuggestionSparkleIcon]] (JSX), [[Sackerl/CODEMAP#^s-c30835647cc2|SuggestionArrowIcon]] (JSX)

**Test references**  `apps/mobile/lib/home-pending-receipts.test.tsx:133`

### HomeRoute.dashboardDate

`apps/mobile/app/(tabs)/index.tsx:337` · Mobile ^s-62986c37d706

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-5ec5c5a525a4|formatDashboardDate]] (call)

### HomeRoute.handleScroll

`apps/mobile/app/(tabs)/index.tsx:656` · Mobile ^s-8d452200fadd

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### HomeRoute.isCurrentFocus

`apps/mobile/app/(tabs)/index.tsx:343` · Mobile ^s-fbb0ed50acbe

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-5c40df1a6376|HomeRoute.refreshPendingReviews.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-b1bb1cd84110|HomeRoute.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-7730f7fe1185|HomeRoute.resumeReceiptReview.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-dfb9a574d097|HomeRoute.loadMorePendingReviews.isCurrentRequest]] (call)
- **Calls / references**  No resolved dependencies

### HomeRoute.isCurrentRequest

`apps/mobile/app/(tabs)/index.tsx:417` · Mobile ^s-b1bb1cd84110

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call)

### HomeRoute.loadDashboardHero

`apps/mobile/app/(tabs)/index.tsx:439` · Mobile ^s-970c8a490451

- **Pipelines**  [[pipelines/load-home]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-b1bb1cd84110|HomeRoute.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-1206b95a6304|storageCardFromZoneKey]] (argument reference), [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-ae337ad477d7|getMobileRecipesClient]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-6632e3096923|zoneLabelsById]] (call), [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (call), [[Sackerl/CODEMAP#^s-753b9972e9a3|mapExpiringItem]] (call)

### HomeRoute.loadMorePendingReviews

`apps/mobile/app/(tabs)/index.tsx:588` · Mobile ^s-17bbb2432ccc

- **Pipelines**  [[pipelines/resume-review]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-dfb9a574d097|HomeRoute.loadMorePendingReviews.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call)

### HomeRoute.loadMorePendingReviews.isCurrentRequest

`apps/mobile/app/(tabs)/index.tsx:604` · Mobile ^s-dfb9a574d097

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call)

### HomeRoute.refreshPendingReviews

`apps/mobile/app/(tabs)/index.tsx:350` · Mobile ^s-3c919db8b408

- **Pipelines**  [[pipelines/load-home]] #3, [[pipelines/resume-review]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-43421f1c8451|HomeRoute.retryPendingReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-5c40df1a6376|HomeRoute.refreshPendingReviews.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call)

### HomeRoute.refreshPendingReviews.isCurrentRequest

`apps/mobile/app/(tabs)/index.tsx:365` · Mobile ^s-5c40df1a6376

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call)

### HomeRoute.resumeReceiptReview

`apps/mobile/app/(tabs)/index.tsx:531` · Mobile ^s-4ac729e67fcd

- **Pipelines**  [[pipelines/resume-review]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-7730f7fe1185|HomeRoute.resumeReceiptReview.isCurrentRequest]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call)

### HomeRoute.resumeReceiptReview.isCurrentRequest

`apps/mobile/app/(tabs)/index.tsx:544` · Mobile ^s-7730f7fe1185

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fbb0ed50acbe|HomeRoute.isCurrentFocus]] (call)

### HomeRoute.retryPendingReviews

`apps/mobile/app/(tabs)/index.tsx:519` · Mobile ^s-43421f1c8451

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call)

### isKnownZoneKind

`apps/mobile/app/(tabs)/index.tsx:213` · Mobile ^s-867c0b16645d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-21732e337708|labelForZoneKey]] (call), [[Sackerl/CODEMAP#^s-1206b95a6304|storageCardFromZoneKey]] (call), [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (call)
- **Calls / references**  No resolved dependencies

### labelForZoneKey

`apps/mobile/app/(tabs)/index.tsx:227` · Mobile ^s-21732e337708

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1206b95a6304|storageCardFromZoneKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-867c0b16645d|isKnownZoneKind]] (call)

### loadStorageCards

`apps/mobile/app/(tabs)/index.tsx:255` · Mobile ^s-869a91590007

- **Pipelines**  [[pipelines/load-home]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-867c0b16645d|isKnownZoneKind]] (call), [[Sackerl/CODEMAP#^s-b044461dab46|shortForCustomZone]] (call), [[Sackerl/CODEMAP#^s-1206b95a6304|storageCardFromZoneKey]] (argument reference)

### mapExpiringItem

`apps/mobile/app/(tabs)/index.tsx:177` · Mobile ^s-753b9972e9a3

- **Pipelines**  [[pipelines/load-home]] #8, [[pipelines/label-expiry]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-da490b60ab53|formatExpiryChip]] (call), [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] (call)

### SearchIcon

`apps/mobile/app/(tabs)/index.tsx:66` · Mobile ^s-1edf2a511614

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### shortForCustomZone

`apps/mobile/app/(tabs)/index.tsx:217` · Mobile ^s-b044461dab46

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1206b95a6304|storageCardFromZoneKey]] (call), [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (call)
- **Calls / references**  No resolved dependencies

### storageCardFromZoneKey

`apps/mobile/app/(tabs)/index.tsx:239` · Mobile ^s-1206b95a6304

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (argument reference), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-21732e337708|labelForZoneKey]] (call), [[Sackerl/CODEMAP#^s-867c0b16645d|isKnownZoneKind]] (call), [[Sackerl/CODEMAP#^s-b044461dab46|shortForCustomZone]] (call)

### SuggestionArrowIcon

`apps/mobile/app/(tabs)/index.tsx:110` · Mobile ^s-c30835647cc2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### suggestionIngredientChips

`apps/mobile/app/(tabs)/index.tsx:199` · Mobile ^s-4e28865fcdc9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c53d5a2643d8|formatIngredientChip]] (argument reference)

### SuggestionSparkleIcon

`apps/mobile/app/(tabs)/index.tsx:97` · Mobile ^s-3cd88cc6128e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ZoneGlyph

`apps/mobile/app/(tabs)/index.tsx:129` · Mobile ^s-10ac72d29b80

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### zoneLabelsById

`apps/mobile/app/(tabs)/index.tsx:209` · Mobile ^s-6632e3096923

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call)
- **Calls / references**  No resolved dependencies

### buildContext

`apps/mobile/app/(tabs)/scan.tsx:114` · Mobile ^s-671c5b979186

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call)
- **Calls / references**  No resolved dependencies

### CloseIcon

`apps/mobile/app/(tabs)/scan.tsx:25` · Mobile ^s-4832580f10c2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CornerFrame

`apps/mobile/app/(tabs)/scan.tsx:73` · Mobile ^s-f51068d63c14

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### HelpIcon

`apps/mobile/app/(tabs)/scan.tsx:33` · Mobile ^s-b76c220bca80

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ImageIcon

`apps/mobile/app/(tabs)/scan.tsx:47` · Mobile ^s-f5beb00610e3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### PdfIcon

`apps/mobile/app/(tabs)/scan.tsx:62` · Mobile ^s-5dbb8c651bfc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### receiptMockUrl

`apps/mobile/app/(tabs)/scan.tsx:130` · Mobile ^s-d568b39511c1

- **Pipelines**  [[pipelines/capture-receipt]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptPreview

`apps/mobile/app/(tabs)/scan.tsx:86` · Mobile ^s-e15ae46a018c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ScanRoute

`apps/mobile/app/(tabs)/scan.tsx:140` · Mobile ^s-65e397b9af94

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-4832580f10c2|CloseIcon]] (JSX), [[Sackerl/CODEMAP#^s-48c574d10c1c|ScanRoute.handleHelp]] (JSX callback), [[Sackerl/CODEMAP#^s-b76c220bca80|HelpIcon]] (JSX), [[Sackerl/CODEMAP#^s-e15ae46a018c|ReceiptPreview]] (JSX), [[Sackerl/CODEMAP#^s-f51068d63c14|CornerFrame]] (JSX), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call), [[Sackerl/CODEMAP#^s-8e4cac99a886|ScanRoute.handleImport]] (call), [[Sackerl/CODEMAP#^s-f5beb00610e3|ImageIcon]] (JSX), [[Sackerl/CODEMAP#^s-f0b9a2a50b26|ScanRoute.handleCapture]] (JSX callback), [[Sackerl/CODEMAP#^s-5dbb8c651bfc|PdfIcon]] (JSX)

**Test references**  `apps/mobile/lib/scan-review-entry.test.tsx:77`

### ScanRoute.createUploadedReceipt

`apps/mobile/app/(tabs)/scan.tsx:164` · Mobile ^s-3dcdc0f04877

- **Pipelines**  [[pipelines/capture-receipt]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-f0b9a2a50b26|ScanRoute.handleCapture]] (call), [[Sackerl/CODEMAP#^s-8e4cac99a886|ScanRoute.handleImport]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b196c45a2748|wait]] (call), [[Sackerl/CODEMAP#^s-671c5b979186|buildContext]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-d568b39511c1|receiptMockUrl]] (call)

### ScanRoute.handleCapture

`apps/mobile/app/(tabs)/scan.tsx:204` · Mobile ^s-f0b9a2a50b26

- **Pipelines**  [[pipelines/capture-receipt]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call)

### ScanRoute.handleHelp

`apps/mobile/app/(tabs)/scan.tsx:250` · Mobile ^s-48c574d10c1c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### ScanRoute.handleImport

`apps/mobile/app/(tabs)/scan.tsx:254` · Mobile ^s-8e4cac99a886

- **Pipelines**  [[pipelines/capture-receipt]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call)

### ScanRoute.handleLoadSample

`apps/mobile/app/(tabs)/scan.tsx:208` · Mobile ^s-f39b8c5839b0

- **Pipelines**  [[pipelines/load-sample]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-671c5b979186|buildContext]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-240870df6596|ScanRoute.handleLoadSample.isCurrent]] (call), [[Sackerl/CODEMAP#^s-73945191d96e|createSampleReceiptAttempt]] (call), [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] (call), [[Sackerl/CODEMAP#^s-240870df6596|ScanRoute.handleLoadSample.isCurrent]] (argument reference), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call)

### ScanRoute.handleLoadSample.isCurrent

`apps/mobile/app/(tabs)/scan.tsx:217` · Mobile ^s-240870df6596

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (argument reference)
- **Calls / references**  No resolved dependencies

### wait

`apps/mobile/app/(tabs)/scan.tsx:134` · Mobile ^s-b196c45a2748

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call)
- **Calls / references**  No resolved dependencies

### SettingsRoute

`apps/mobile/app/(tabs)/settings.tsx:27` · Mobile ^s-eab5a67c69e3

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-9d08ef1e51a3|SettingsRoute.loadHousehold]] (call), [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-0a72713bd0dd|SettingsRoute.saveCalendar]] (call)

**Test references**  `apps/mobile/lib/settings-screen.test.tsx:46`

### SettingsRoute.loadHousehold

`apps/mobile/app/(tabs)/settings.tsx:47` · Mobile ^s-9d08ef1e51a3

- **Pipelines**  [[pipelines/set-calendar]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-eab5a67c69e3|SettingsRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call)

### SettingsRoute.saveCalendar

`apps/mobile/app/(tabs)/settings.tsx:79` · Mobile ^s-0a72713bd0dd

- **Pipelines**  [[pipelines/set-calendar]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-eab5a67c69e3|SettingsRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call)

### CategoryTile

`apps/mobile/app/(tabs)/stock.tsx:143` · Mobile ^s-10bbd67b0fdb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (JSX), [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/(tabs)/stock.tsx:70` · Mobile ^s-36c5866e5ba7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### countItemsByCategory

`apps/mobile/app/(tabs)/stock.tsx:356` · Mobile ^s-9559d73c032d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-64740139e207|StockRoute.categoryCounts]] (call)
- **Calls / references**  No resolved dependencies

### daysUntilIsoDate

`apps/mobile/app/(tabs)/stock.tsx:241` · Mobile ^s-90258316f3c7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8111a0f8655c|isUseSoonItem]] (call), [[Sackerl/CODEMAP#^s-e527b02f2b05|formatExpiryChip]] (call), [[Sackerl/CODEMAP#^s-c90ee0512be5|formatAddedMeta]] (call), [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call)
- **Calls / references**  No resolved dependencies

### DotsIcon

`apps/mobile/app/(tabs)/stock.tsx:78` · Mobile ^s-557acb0cd126

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### FilterIcon

`apps/mobile/app/(tabs)/stock.tsx:97` · Mobile ^s-1f4ea66c5452

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### firstParamValue

`apps/mobile/app/(tabs)/stock.tsx:227` · Mobile ^s-d0fc294a1483

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9992ea926b3d|normalizeZoneParam]] (call)
- **Calls / references**  No resolved dependencies

### formatAddedMeta

`apps/mobile/app/(tabs)/stock.tsx:311` · Mobile ^s-c90ee0512be5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-90258316f3c7|daysUntilIsoDate]] (call)

### formatExpiryChip

`apps/mobile/app/(tabs)/stock.tsx:271` · Mobile ^s-e527b02f2b05

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-90258316f3c7|daysUntilIsoDate]] (call)

### formatQuantity

`apps/mobile/app/(tabs)/stock.tsx:293` · Mobile ^s-bc4b8079c942

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0d5fbaed7663|formatQuantityValue]] (call)

### formatQuantityValue

`apps/mobile/app/(tabs)/stock.tsx:299` · Mobile ^s-0d5fbaed7663

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc4b8079c942|formatQuantity]] (call), [[Sackerl/CODEMAP#^s-0120858164f9|StockRoute.openItemDetail]] (call), [[Sackerl/CODEMAP#^s-117bb5ce412e|StockRoute.updateDetailQuantity]] (call)
- **Calls / references**  No resolved dependencies

### isKnownZoneKind

`apps/mobile/app/(tabs)/stock.tsx:161` · Mobile ^s-ffc67f93240f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b46946e2ff73|labelForZoneKey]] (call), [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (call), [[Sackerl/CODEMAP#^s-23a812db633f|zoneFromStorageZone]] (call)
- **Calls / references**  No resolved dependencies

### isUseSoonItem

`apps/mobile/app/(tabs)/stock.tsx:249` · Mobile ^s-8111a0f8655c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d4cab5fa9606|StockRoute.useSoonItems]] (argument reference), [[Sackerl/CODEMAP#^s-33ca6f2d55ce|StockRoute.stockedItems]] (call), [[Sackerl/CODEMAP#^s-e878ca52dd23|StockRoute.soonTotal]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-90258316f3c7|daysUntilIsoDate]] (call)

### labelForZoneKey

`apps/mobile/app/(tabs)/stock.tsx:175` · Mobile ^s-b46946e2ff73

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ffc67f93240f|isKnownZoneKind]] (call)

### loadAllZoneItems

`apps/mobile/app/(tabs)/stock.tsx:325` · Mobile ^s-915728456881

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)

### LocationRow

`apps/mobile/app/(tabs)/stock.tsx:366` · Mobile ^s-52edff8c6fad

- **Pipelines**  [[pipelines/label-expiry]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-90258316f3c7|daysUntilIsoDate]] (call), [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] (call), [[Sackerl/CODEMAP#^s-bc4b8079c942|formatQuantity]] (call), [[Sackerl/CODEMAP#^s-e527b02f2b05|formatExpiryChip]] (call), [[Sackerl/CODEMAP#^s-84a9d4830c75|expiryProvenanceSpoken]] (call), [[Sackerl/CODEMAP#^s-10bbd67b0fdb|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-c90ee0512be5|formatAddedMeta]] (call)

### normalizeZoneParam

`apps/mobile/app/(tabs)/stock.tsx:235` · Mobile ^s-9992ea926b3d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-14150b2f3bd7|StockRoute.requestedZoneKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d0fc294a1483|firstParamValue]] (call)

### parseQuantityValue

`apps/mobile/app/(tabs)/stock.tsx:305` · Mobile ^s-fe3ced3a2ec3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call), [[Sackerl/CODEMAP#^s-b0224354f251|StockRoute.validateEditFields]] (call)
- **Calls / references**  No resolved dependencies

### PlusIcon

`apps/mobile/app/(tabs)/stock.tsx:88` · Mobile ^s-ed242fa6c20a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### resolveZoneOptions

`apps/mobile/app/(tabs)/stock.tsx:214` · Mobile ^s-ca431f8ff190

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-23a812db633f|zoneFromStorageZone]] (argument reference), [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (argument reference)

### RoundIconButton

`apps/mobile/app/(tabs)/stock.tsx:119` · Mobile ^s-d5a06dcaf24a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### SectionCard

`apps/mobile/app/(tabs)/stock.tsx:429` · Mobile ^s-7a190bdf6ba6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### shortForCustomZone

`apps/mobile/app/(tabs)/stock.tsx:165` · Mobile ^s-33269373cb09

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (call), [[Sackerl/CODEMAP#^s-23a812db633f|zoneFromStorageZone]] (call)
- **Calls / references**  No resolved dependencies

### sortByExpiryAscending

`apps/mobile/app/(tabs)/stock.tsx:253` · Mobile ^s-09d8d36c4b15

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-d4cab5fa9606|StockRoute.useSoonItems]] (call), [[Sackerl/CODEMAP#^s-33ca6f2d55ce|StockRoute.stockedItems]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call)
- **Calls / references**  No resolved dependencies

### StockRoute

`apps/mobile/app/(tabs)/stock.tsx:444` · Mobile ^s-1849c9c0fb4a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-fe3ced3a2ec3|parseQuantityValue]] (call), [[Sackerl/CODEMAP#^s-d5a06dcaf24a|RoundIconButton]] (JSX), [[Sackerl/CODEMAP#^s-36c5866e5ba7|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-557acb0cd126|DotsIcon]] (JSX), [[Sackerl/CODEMAP#^s-8d17b6199a1a|ZoneGlyph]] (JSX), [[Sackerl/CODEMAP#^s-1f4ea66c5452|FilterIcon]] (JSX), [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (JSX), [[Sackerl/CODEMAP#^s-0120858164f9|StockRoute.openItemDetail]] (call), [[Sackerl/CODEMAP#^s-7a190bdf6ba6|SectionCard]] (JSX), [[Sackerl/CODEMAP#^s-ed242fa6c20a|PlusIcon]] (JSX), [[Sackerl/CODEMAP#^s-662a6e82b7be|StockRoute.closeItemDetail]] (call), [[Sackerl/CODEMAP#^s-ba9184c5126f|XIcon]] (JSX), [[Sackerl/CODEMAP#^s-10bbd67b0fdb|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-117bb5ce412e|StockRoute.updateDetailQuantity]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-ea73dda59349|StockRoute.confirmMarkUsed]] (JSX callback), [[Sackerl/CODEMAP#^s-bb2f7e85c247|StockRoute.confirmDelete]] (JSX callback)

### StockRoute.authContext

`apps/mobile/app/(tabs)/stock.tsx:583` · Mobile ^s-c81226e697cb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call)
- **Calls / references**  No resolved dependencies

### StockRoute.categoryCounts

`apps/mobile/app/(tabs)/stock.tsx:543` · Mobile ^s-64740139e207

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-9559d73c032d|countItemsByCategory]] (call)

### StockRoute.closeItemDetail

`apps/mobile/app/(tabs)/stock.tsx:597` · Mobile ^s-662a6e82b7be

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call), [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call)
- **Calls / references**  No resolved dependencies

### StockRoute.confirmDelete

`apps/mobile/app/(tabs)/stock.tsx:785` · Mobile ^s-bb2f7e85c247

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### StockRoute.confirmDelete.onPress

`apps/mobile/app/(tabs)/stock.tsx:789` · Mobile ^s-9ac5b716dcce

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call)

### StockRoute.confirmMarkUsed

`apps/mobile/app/(tabs)/stock.tsx:773` · Mobile ^s-ea73dda59349

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### StockRoute.confirmMarkUsed.onPress

`apps/mobile/app/(tabs)/stock.tsx:777` · Mobile ^s-5de2c3a10f9b

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call)

### StockRoute.filteredItems

`apps/mobile/app/(tabs)/stock.tsx:556` · Mobile ^s-8c3ec26ed9ee

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### StockRoute.handleSaveItem

`apps/mobile/app/(tabs)/stock.tsx:670` · Mobile ^s-32ad3c9a6139

- **Pipelines**  [[pipelines/edit-stock]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c81226e697cb|StockRoute.authContext]] (call), [[Sackerl/CODEMAP#^s-b0224354f251|StockRoute.validateEditFields]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-3cd74582538d|buildEditItemMutation]] (call), [[Sackerl/CODEMAP#^s-44e45c32a92c|SackerlItemsClient.clearItemExpiry]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-09d8d36c4b15|sortByExpiryAscending]] (call), [[Sackerl/CODEMAP#^s-87dff9403374|StockRoute.removeItemFromList]] (call), [[Sackerl/CODEMAP#^s-662a6e82b7be|StockRoute.closeItemDetail]] (call)

### StockRoute.loadStockDetail

`apps/mobile/app/(tabs)/stock.tsx:478` · Mobile ^s-c706ab084151

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (argument reference), [[Sackerl/CODEMAP#^s-551da389f531|zoneFromKey]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-ca431f8ff190|resolveZoneOptions]] (call), [[Sackerl/CODEMAP#^s-915728456881|loadAllZoneItems]] (call), [[Sackerl/CODEMAP#^s-09d8d36c4b15|sortByExpiryAscending]] (call)

### StockRoute.openItemDetail

`apps/mobile/app/(tabs)/stock.tsx:608` · Mobile ^s-0120858164f9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0d5fbaed7663|formatQuantityValue]] (call)

### StockRoute.removeItemFromList

`apps/mobile/app/(tabs)/stock.tsx:665` · Mobile ^s-87dff9403374

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call)
- **Calls / references**  No resolved dependencies

### StockRoute.removeSelectedItem

`apps/mobile/app/(tabs)/stock.tsx:737` · Mobile ^s-e9ba78cb14e6

- **Pipelines**  [[pipelines/remove-item]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-5de2c3a10f9b|StockRoute.confirmMarkUsed.onPress]] (call), [[Sackerl/CODEMAP#^s-9ac5b716dcce|StockRoute.confirmDelete.onPress]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c81226e697cb|StockRoute.authContext]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-aab85893c367|todayIsoDate]] (call), [[Sackerl/CODEMAP#^s-87dff9403374|StockRoute.removeItemFromList]] (call), [[Sackerl/CODEMAP#^s-662a6e82b7be|StockRoute.closeItemDetail]] (call)

### StockRoute.requestedZoneKey

`apps/mobile/app/(tabs)/stock.tsx:447` · Mobile ^s-14150b2f3bd7

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-9992ea926b3d|normalizeZoneParam]] (call)

### StockRoute.selectedEditZone

`apps/mobile/app/(tabs)/stock.tsx:574` · Mobile ^s-b2add9c2a829

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### StockRoute.soonTotal

`apps/mobile/app/(tabs)/stock.tsx:570` · Mobile ^s-e878ca52dd23

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-8111a0f8655c|isUseSoonItem]] (argument reference)

### StockRoute.stockedItems

`apps/mobile/app/(tabs)/stock.tsx:567` · Mobile ^s-33ca6f2d55ce

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-09d8d36c4b15|sortByExpiryAscending]] (call), [[Sackerl/CODEMAP#^s-8111a0f8655c|isUseSoonItem]] (call)

### StockRoute.updateDetailQuantity

`apps/mobile/app/(tabs)/stock.tsx:624` · Mobile ^s-117bb5ce412e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0d5fbaed7663|formatQuantityValue]] (call)

### StockRoute.useSoonItems

`apps/mobile/app/(tabs)/stock.tsx:563` · Mobile ^s-d4cab5fa9606

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-09d8d36c4b15|sortByExpiryAscending]] (call), [[Sackerl/CODEMAP#^s-8111a0f8655c|isUseSoonItem]] (argument reference)

### StockRoute.validateEditFields

`apps/mobile/app/(tabs)/stock.tsx:628` · Mobile ^s-b0224354f251

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fe3ced3a2ec3|parseQuantityValue]] (call), [[Sackerl/CODEMAP#^s-34b94d3a6e03|isValidGregorianDate]] (call)

### StockRoute.visibleCategoryChips

`apps/mobile/app/(tabs)/stock.tsx:545` · Mobile ^s-6b7a43d1556e

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### todayIsoDate

`apps/mobile/app/(tabs)/stock.tsx:321` · Mobile ^s-aab85893c367

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call)
- **Calls / references**  No resolved dependencies

### XIcon

`apps/mobile/app/(tabs)/stock.tsx:110` · Mobile ^s-ba9184c5126f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### zoneFromKey

`apps/mobile/app/(tabs)/stock.tsx:187` · Mobile ^s-551da389f531

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ca431f8ff190|resolveZoneOptions]] (argument reference), [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (argument reference), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b46946e2ff73|labelForZoneKey]] (call), [[Sackerl/CODEMAP#^s-ffc67f93240f|isKnownZoneKind]] (call), [[Sackerl/CODEMAP#^s-33269373cb09|shortForCustomZone]] (call)

### zoneFromStorageZone

`apps/mobile/app/(tabs)/stock.tsx:201` · Mobile ^s-23a812db633f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ca431f8ff190|resolveZoneOptions]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ffc67f93240f|isKnownZoneKind]] (call), [[Sackerl/CODEMAP#^s-33269373cb09|shortForCustomZone]] (call)

### ZoneGlyph

`apps/mobile/app/(tabs)/stock.tsx:153` · Mobile ^s-8d17b6199a1a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### AddItemRoute

`apps/mobile/app/add-item.tsx:198` · Mobile ^s-ae59f2c29648

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-02e2e23c7256|estimateExpiryForHousehold]] (call), [[Sackerl/CODEMAP#^s-351f49afe038|AddItemRoute.loadZones]] (call), [[Sackerl/CODEMAP#^s-67e0d808e2ed|parseQuantity]] (call), [[Sackerl/CODEMAP#^s-4c00025feba9|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-fd3ceb6e325d|FieldError]] (JSX), [[Sackerl/CODEMAP#^s-010d9c3b6e2a|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-c4c04f1594ac|CheckIcon]] (JSX), [[Sackerl/CODEMAP#^s-fc30b9baadfb|AddItemRoute.updateQuantity]] (call), [[Sackerl/CODEMAP#^s-e3bb9b000e2a|ProvenanceBadge]] (JSX), [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call)

### AddItemRoute.handleSubmit

`apps/mobile/app/add-item.tsx:329` · Mobile ^s-35db5f40795f

- **Pipelines**  [[pipelines/add-item]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-18f275cebce1|AddItemRoute.validateForm]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-3cfdd0a59f0e|buildAddExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-a827aac2e28e|SackerlItemsClient.createItem]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call)

### AddItemRoute.loadZones

`apps/mobile/app/add-item.tsx:237` · Mobile ^s-351f49afe038

- **Pipelines**  [[pipelines/add-item]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-07b15d282855|zoneOptionFromKey]] (call)

### AddItemRoute.requestedZoneKey

`apps/mobile/app/add-item.tsx:201` · Mobile ^s-31503364cfd5

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-5be0fb42c03e|normalizeZoneParam]] (call)

### AddItemRoute.selectedZone

`apps/mobile/app/add-item.tsx:275` · Mobile ^s-a38699b2cd70

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### AddItemRoute.updateQuantity

`apps/mobile/app/add-item.tsx:282` · Mobile ^s-fc30b9baadfb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-65ed618de6a0|formatQuantity]] (call)

### AddItemRoute.validateForm

`apps/mobile/app/add-item.tsx:286` · Mobile ^s-18f275cebce1

- **Pipelines**  [[pipelines/add-item]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-67e0d808e2ed|parseQuantity]] (call), [[Sackerl/CODEMAP#^s-34b94d3a6e03|isValidGregorianDate]] (call), [[Sackerl/CODEMAP#^s-02e2e23c7256|estimateExpiryForHousehold]] (call)

### CategoryTile

`apps/mobile/app/add-item.tsx:80` · Mobile ^s-010d9c3b6e2a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CheckIcon

`apps/mobile/app/add-item.tsx:72` · Mobile ^s-c4c04f1594ac

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/add-item.tsx:64` · Mobile ^s-4c00025feba9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### dedupeZoneKeys

`apps/mobile/app/add-item.tsx:141` · Mobile ^s-7c52819ba589

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call)
- **Calls / references**  No resolved dependencies

### FieldError

`apps/mobile/app/add-item.tsx:184` · Mobile ^s-fd3ceb6e325d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### formatQuantity

`apps/mobile/app/add-item.tsx:122` · Mobile ^s-65ed618de6a0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fc30b9baadfb|AddItemRoute.updateQuantity]] (call)
- **Calls / references**  No resolved dependencies

### isKnownZoneKind

`apps/mobile/app/add-item.tsx:90` · Mobile ^s-ea59107c93c7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4b615e6d7d26|labelForZoneKey]] (call)
- **Calls / references**  No resolved dependencies

### labelForZoneKey

`apps/mobile/app/add-item.tsx:94` · Mobile ^s-4b615e6d7d26

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-07b15d282855|zoneOptionFromKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ea59107c93c7|isKnownZoneKind]] (call)

### loadWritableZones

`apps/mobile/app/add-item.tsx:157` · Mobile ^s-9a0c62df28c5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-351f49afe038|AddItemRoute.loadZones]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-7c52819ba589|dedupeZoneKeys]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-b6039e327059|resolveZoneOptions]] (call)

### resolveZoneOptions

`apps/mobile/app/add-item.tsx:128` · Mobile ^s-b6039e327059

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-06b42544cb10|zoneOptionFromStorageZone]] (argument reference), [[Sackerl/CODEMAP#^s-07b15d282855|zoneOptionFromKey]] (argument reference)

### zoneOptionFromKey

`apps/mobile/app/add-item.tsx:106` · Mobile ^s-07b15d282855

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b6039e327059|resolveZoneOptions]] (argument reference), [[Sackerl/CODEMAP#^s-351f49afe038|AddItemRoute.loadZones]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-4b615e6d7d26|labelForZoneKey]] (call)

### zoneOptionFromStorageZone

`apps/mobile/app/add-item.tsx:114` · Mobile ^s-06b42544cb10

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b6039e327059|resolveZoneOptions]] (argument reference)
- **Calls / references**  No resolved dependencies

### AuthRoute

`apps/mobile/app/auth.tsx:29` · Mobile ^s-d3098fb6b218

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-2cd69a15b171|isAppleSignInAvailable]] (call), [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-317fa35e9956|AuthRoute.handleEmailSubmit]] (call), [[Sackerl/CODEMAP#^s-c94389ab7d03|AuthRoute.handleAppleSignIn]] (call)

### AuthRoute.handleAppleSignIn

`apps/mobile/app/auth.tsx:103` · Mobile ^s-c94389ab7d03

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d3098fb6b218|AuthRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-680e5c3632d2|signInWithApple]] (call)

### AuthRoute.handleEmailSubmit

`apps/mobile/app/auth.tsx:60` · Mobile ^s-317fa35e9956

- **Pipelines**  [[pipelines/authenticate]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-d3098fb6b218|AuthRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-34bec57107dc|SackerlAuthClient.sendPasswordReset]] (call), [[Sackerl/CODEMAP#^s-be505dd69fef|SackerlAuthClient.signUpWithEmail]] (call), [[Sackerl/CODEMAP#^s-9a33eb320d5c|SackerlAuthClient.signInWithEmail]] (call)

### ArrowRight

`apps/mobile/app/onboarding.tsx:16` · Mobile ^s-9bb2dbeb21bd

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d2d07d55606e|OnboardingRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### OnboardingRoute

`apps/mobile/app/onboarding.tsx:36` · Mobile ^s-d2d07d55606e

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (JSX), [[Sackerl/CODEMAP#^s-9bb2dbeb21bd|ArrowRight]] (JSX)

### clearPending

`apps/mobile/app/receipt-placement/[id].tsx:82` · Mobile ^s-e0fce34d8569

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call), [[Sackerl/CODEMAP#^s-36523bae5c7e|ReceiptPlacementRoute.checkStatus]] (call), [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  No resolved dependencies

### CommittedResult

`apps/mobile/app/receipt-placement/[id].tsx:772` · Mobile ^s-f3f249afdc1b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-070165f30da3|CommittedResult.label]] (call)

### CommittedResult.label

`apps/mobile/app/receipt-placement/[id].tsx:782` · Mobile ^s-070165f30da3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f3f249afdc1b|CommittedResult]] (call)
- **Calls / references**  No resolved dependencies

### newIdempotencyKey

`apps/mobile/app/receipt-placement/[id].tsx:72` · Mobile ^s-623748adebca

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call)
- **Calls / references**  No resolved dependencies

### paramValue

`apps/mobile/app/receipt-placement/[id].tsx:68` · Mobile ^s-818ee9bc12c5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f5d55b193ec4|ReceiptPlacementRoute.receiptId]] (call)
- **Calls / references**  No resolved dependencies

### PlacementChip

`apps/mobile/app/receipt-placement/[id].tsx:679` · Mobile ^s-ad0074c8298d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (JSX)
- **Calls / references**  No resolved dependencies

### PlacementChip.responder

`apps/mobile/app/receipt-placement/[id].tsx:687` · Mobile ^s-ff0feeb0b462

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onMoveShouldSetPanResponder

`apps/mobile/app/receipt-placement/[id].tsx:689` · Mobile ^s-d19799c27741

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onPanResponderGrant

`apps/mobile/app/receipt-placement/[id].tsx:691` · Mobile ^s-ac7e24793926

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onPanResponderMove

`apps/mobile/app/receipt-placement/[id].tsx:695` · Mobile ^s-e4c88654b1b1

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onPanResponderRelease

`apps/mobile/app/receipt-placement/[id].tsx:699` · Mobile ^s-e182192140dc

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onPanResponderTerminate

`apps/mobile/app/receipt-placement/[id].tsx:713` · Mobile ^s-1364abe67df0

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### PlacementChip.responder.onPanResponderTerminationRequest

`apps/mobile/app/receipt-placement/[id].tsx:718` · Mobile ^s-fa4e47cca514

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### ReceiptPlacementRoute

`apps/mobile/app/receipt-placement/[id].tsx:90` · Mobile ^s-82c4e79e09fb

- **Pipelines**  [[pipelines/place-receipt]] #8
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-0ca7458ee449|initialPlacementState]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-e0fce34d8569|clearPending]] (call), [[Sackerl/CODEMAP#^s-b932585e75e8|showPlacementToast]] (call), [[Sackerl/CODEMAP#^s-b0e4c835fc0b|placedCountCopy]] (call), [[Sackerl/CODEMAP#^s-fabd1575b5a4|StateCard]] (JSX), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-f3f249afdc1b|CommittedResult]] (JSX), [[Sackerl/CODEMAP#^s-a16c9a750ec2|unplacedLines]] (call), [[Sackerl/CODEMAP#^s-e1fdd80b0971|suggestZone]] (call), [[Sackerl/CODEMAP#^s-ed34183a8f74|canSubmit]] (call), [[Sackerl/CODEMAP#^s-5e6de5fba459|autoSortCount]] (call), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-cd4163e51494|ReceiptPlacementRoute.measureZones]] (JSX callback), [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (call), [[Sackerl/CODEMAP#^s-ac0407ea2e89|linesInZone]] (call), [[Sackerl/CODEMAP#^s-36523bae5c7e|ReceiptPlacementRoute.checkStatus]] (call), [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call)

**Test references**  `apps/mobile/lib/receipt-placement-screen.test.tsx:86`

### ReceiptPlacementRoute.checkStatus

`apps/mobile/app/receipt-placement/[id].tsx:269` · Mobile ^s-36523bae5c7e

- **Pipelines**  [[pipelines/recover-placement]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-e0fce34d8569|clearPending]] (call)

### ReceiptPlacementRoute.chipFor

`apps/mobile/app/receipt-placement/[id].tsx:412` · Mobile ^s-55ea5c31f5ae

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ad0074c8298d|PlacementChip]] (JSX), [[Sackerl/CODEMAP#^s-6e1bf6ae93a6|ReceiptPlacementRoute.dropAt]] (JSX callback), [[Sackerl/CODEMAP#^s-c98d60d43321|ReceiptPlacementRoute.setHover]] (call), [[Sackerl/CODEMAP#^s-dd6a986f6710|ReceiptPlacementRoute.zoneAt]] (call), [[Sackerl/CODEMAP#^s-cd4163e51494|ReceiptPlacementRoute.measureZones]] (JSX callback), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-e1fdd80b0971|suggestZone]] (call)

### ReceiptPlacementRoute.dispatch

`apps/mobile/app/receipt-placement/[id].tsx:115` · Mobile ^s-78eadf82542f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-f164f7dc5f16|ReceiptPlacementRoute.reloadZones]] (call), [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call), [[Sackerl/CODEMAP#^s-36523bae5c7e|ReceiptPlacementRoute.checkStatus]] (call), [[Sackerl/CODEMAP#^s-6e1bf6ae93a6|ReceiptPlacementRoute.dropAt]] (call), [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (call), [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)

### ReceiptPlacementRoute.dropAt

`apps/mobile/app/receipt-placement/[id].tsx:341` · Mobile ^s-6e1bf6ae93a6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c98d60d43321|ReceiptPlacementRoute.setHover]] (call), [[Sackerl/CODEMAP#^s-dd6a986f6710|ReceiptPlacementRoute.zoneAt]] (call), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call)

### ReceiptPlacementRoute.load

`apps/mobile/app/receipt-placement/[id].tsx:124` · Mobile ^s-2aeffcda7631

- **Pipelines**  [[pipelines/place-receipt]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-4504371aac47|pendingAttemptStorageKey]] (call), [[Sackerl/CODEMAP#^s-f5d55b193ec4|ReceiptPlacementRoute.receiptId]] (argument reference), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-0ca7458ee449|initialPlacementState]] (call), [[Sackerl/CODEMAP#^s-0bbba05f8054|placementLinesFromReview]] (call), [[Sackerl/CODEMAP#^s-d36406e3b6ab|placementZonesFromStorage]] (call), [[Sackerl/CODEMAP#^s-e0fce34d8569|clearPending]] (call), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-72c92eb6510b|placementReviewRef]] (call), [[Sackerl/CODEMAP#^s-eb474add7c96|parsePersistedAttempt]] (call), [[Sackerl/CODEMAP#^s-945393e8219c|attemptMatchesReview]] (call)

### ReceiptPlacementRoute.loadCommitted

`apps/mobile/app/receipt-placement/[id].tsx:193` · Mobile ^s-eb3d3ead5211

- **Pipelines**  [[pipelines/recover-placement]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call), [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-e0fce34d8569|clearPending]] (call), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call)

### ReceiptPlacementRoute.measureZones

`apps/mobile/app/receipt-placement/[id].tsx:317` · Mobile ^s-cd4163e51494

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (JSX callback), [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### ReceiptPlacementRoute.receiptId

`apps/mobile/app/receipt-placement/[id].tsx:94` · Mobile ^s-f5d55b193ec4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-818ee9bc12c5|paramValue]] (call)

### ReceiptPlacementRoute.reloadZones

`apps/mobile/app/receipt-placement/[id].tsx:211` · Mobile ^s-f164f7dc5f16

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-d36406e3b6ab|placementZonesFromStorage]] (call)

### ReceiptPlacementRoute.setHover

`apps/mobile/app/receipt-placement/[id].tsx:334` · Mobile ^s-c98d60d43321

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6e1bf6ae93a6|ReceiptPlacementRoute.dropAt]] (call), [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptPlacementRoute.submit

`apps/mobile/app/receipt-placement/[id].tsx:223` · Mobile ^s-0629a1e4e887

- **Pipelines**  [[pipelines/place-receipt]] #5, [[pipelines/recover-placement]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call), [[Sackerl/CODEMAP#^s-623748adebca|newIdempotencyKey]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-e3e2104eeb30|finalizeWithFaultInjection]] (call), [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-e0fce34d8569|clearPending]] (call), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-f164f7dc5f16|ReceiptPlacementRoute.reloadZones]] (call)

### ReceiptPlacementRoute.zoneAt

`apps/mobile/app/receipt-placement/[id].tsx:325` · Mobile ^s-dd6a986f6710

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6e1bf6ae93a6|ReceiptPlacementRoute.dropAt]] (call), [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (call)
- **Calls / references**  No resolved dependencies

### StateCard

`apps/mobile/app/receipt-placement/[id].tsx:814` · Mobile ^s-fabd1575b5a4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CategoryTile

`apps/mobile/app/receipt-review/[id].tsx:106` · Mobile ^s-7af652cc4f39

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/receipt-review/[id].tsx:102` · Mobile ^s-61ddf0fd0f2a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### contextFromSession

`apps/mobile/app/receipt-review/[id].tsx:52` · Mobile ^s-dd1fb3ccedbf

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-661824026613|ReceiptReviewRoute.context]] (call)
- **Calls / references**  No resolved dependencies

### DraftErrorText

`apps/mobile/app/receipt-review/[id].tsx:117` · Mobile ^s-a5168855fd01

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### expirySummary

`apps/mobile/app/receipt-review/[id].tsx:89` · Mobile ^s-2bec1253836c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a1f2035eecc2|normaliseReceiptExpiryDate]] (call), [[Sackerl/CODEMAP#^s-c930c5162973|formatReceiptExpiryDate]] (call)

### formatReceiptDate

`apps/mobile/app/receipt-review/[id].tsx:69` · Mobile ^s-47d07800acb0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  No resolved dependencies

### formatTotal

`apps/mobile/app/receipt-review/[id].tsx:81` · Mobile ^s-3c8fa90fcb36

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  No resolved dependencies

### paramValue

`apps/mobile/app/receipt-review/[id].tsx:65` · Mobile ^s-210fbb55ff96

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-088c71afc0dd|ReceiptReviewRoute.receiptId]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute

`apps/mobile/app/receipt-review/[id].tsx:125` · Mobile ^s-bc38db651897

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-f34b049fa882|reviewNeedsAttention]] (call), [[Sackerl/CODEMAP#^s-31d5af4a07f6|includedLineCount]] (call), [[Sackerl/CODEMAP#^s-e9422a93e17b|StateCard]] (JSX), [[Sackerl/CODEMAP#^s-61ddf0fd0f2a|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-56f245833364|ReceiptReviewRoute.reloadReview]] (JSX callback), [[Sackerl/CODEMAP#^s-47d07800acb0|formatReceiptDate]] (call), [[Sackerl/CODEMAP#^s-3c8fa90fcb36|formatTotal]] (call), [[Sackerl/CODEMAP#^s-b2e3fded5c30|ReceiptReviewRoute.handleAddManualLine]] (JSX callback), [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call), [[Sackerl/CODEMAP#^s-7af652cc4f39|CategoryTile]] (JSX), [[Sackerl/CODEMAP#^s-2bec1253836c|expirySummary]] (call), [[Sackerl/CODEMAP#^s-b948dfa9a2b5|setDraftLineIncluded]] (call), [[Sackerl/CODEMAP#^s-8ffed08a13e7|setDraftLineReviewState]] (call), [[Sackerl/CODEMAP#^s-975160331027|ReceiptReviewRoute.handleContinueToPlacement]] (JSX callback), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call), [[Sackerl/CODEMAP#^s-e912695623bb|ReceiptReviewRoute.handleDoneForNow]] (JSX callback), [[Sackerl/CODEMAP#^s-493f628a47a0|ReceiptReviewRoute.updateLine]] (call), [[Sackerl/CODEMAP#^s-2c87cae0a918|ReceiptReviewRoute.selectedLine]] (argument reference), [[Sackerl/CODEMAP#^s-69fd3b08ad11|ReceiptReviewRoute.updateLineExpiry]] (call), [[Sackerl/CODEMAP#^s-a1f2035eecc2|normaliseReceiptExpiryDate]] (call), [[Sackerl/CODEMAP#^s-c930c5162973|formatReceiptExpiryDate]] (call), [[Sackerl/CODEMAP#^s-a5168855fd01|DraftErrorText]] (JSX), [[Sackerl/CODEMAP#^s-6a9b60017f47|ReceiptReviewRoute.errorFor]] (call)

**Test references**  `apps/mobile/lib/receipt-review-screen.test.tsx:138`

### ReceiptReviewRoute.context

`apps/mobile/app/receipt-review/[id].tsx:133` · Mobile ^s-661824026613

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (argument reference), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd1fb3ccedbf|contextFromSession]] (call)

### ReceiptReviewRoute.discardForExit

`apps/mobile/app/receipt-review/[id].tsx:215` · Mobile ^s-c76c794aeb84

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.errorFor

`apps/mobile/app/receipt-review/[id].tsx:408` · Mobile ^s-6a9b60017f47

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.handleAddManualLine

`apps/mobile/app/receipt-review/[id].tsx:325` · Mobile ^s-b2e3fded5c30

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-4d2611de2206|createManualClientLineId]] (call), [[Sackerl/CODEMAP#^s-aff9153beecd|createManualReceiptReviewLine]] (call)

### ReceiptReviewRoute.handleContinueToPlacement

`apps/mobile/app/receipt-review/[id].tsx:434` · Mobile ^s-975160331027

- **Pipelines**  [[pipelines/review-receipt]] #11, [[pipelines/place-receipt]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.handleDoneForNow

`apps/mobile/app/receipt-review/[id].tsx:415` · Mobile ^s-e912695623bb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.handleSaveReview

`apps/mobile/app/receipt-review/[id].tsx:333` · Mobile ^s-1acc32fe1b86

- **Pipelines**  [[pipelines/review-receipt]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-661824026613|ReceiptReviewRoute.context]] (argument reference), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-a6172d02d24e|ReceiptReviewRoute.handleSaveReview.current]] (call), [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-af1f7abd538c|createReceiptReviewDraft]] (call)

### ReceiptReviewRoute.handleSaveReview.current

`apps/mobile/app/receipt-review/[id].tsx:360` · Mobile ^s-a6172d02d24e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.loadReview

`apps/mobile/app/receipt-review/[id].tsx:161` · Mobile ^s-6a1bc4b188f9

- **Pipelines**  [[pipelines/capture-receipt]] #6, [[pipelines/load-sample]] #11, [[pipelines/review-receipt]] #1, [[pipelines/resume-review]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-10857810faf9|ReceiptReviewRoute.reloadLatestOnExit]] (call), [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call), [[Sackerl/CODEMAP#^s-cebb30aca6a9|ReceiptReviewRoute.reloadReview.onPress]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-661824026613|ReceiptReviewRoute.context]] (argument reference), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-d8b2f61a5fdc|ReceiptReviewRoute.loadReview.current]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-af1f7abd538c|createReceiptReviewDraft]] (call)

### ReceiptReviewRoute.loadReview.current

`apps/mobile/app/receipt-review/[id].tsx:168` · Mobile ^s-d8b2f61a5fdc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.receiptId

`apps/mobile/app/receipt-review/[id].tsx:130` · Mobile ^s-088c71afc0dd

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-210fbb55ff96|paramValue]] (call)

### ReceiptReviewRoute.reloadLatestOnExit

`apps/mobile/app/receipt-review/[id].tsx:212` · Mobile ^s-10857810faf9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call)

### ReceiptReviewRoute.reloadReview

`apps/mobile/app/receipt-review/[id].tsx:276` · Mobile ^s-56f245833364

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX callback)
- **Calls / references**  No resolved dependencies

### ReceiptReviewRoute.reloadReview.onPress

`apps/mobile/app/receipt-review/[id].tsx:286` · Mobile ^s-cebb30aca6a9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call)

### ReceiptReviewRoute.selectedLine

`apps/mobile/app/receipt-review/[id].tsx:295` · Mobile ^s-2c87cae0a918

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

### ReceiptReviewRoute.updateLine

`apps/mobile/app/receipt-review/[id].tsx:303` · Mobile ^s-493f628a47a0

- **Pipelines**  [[pipelines/review-receipt]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-abba8a18a455|updateDraftLine]] (call)

### ReceiptReviewRoute.updateLineExpiry

`apps/mobile/app/receipt-review/[id].tsx:314` · Mobile ^s-69fd3b08ad11

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-78eeee73f36c|updateDraftLineExpiry]] (call)

### StateCard

`apps/mobile/app/receipt-review/[id].tsx:995` · Mobile ^s-e9422a93e17b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CheckIcon

`apps/mobile/app/recipe/[id].tsx:44` · Mobile ^s-ce4beac62bf4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/recipe/[id].tsx:36` · Mobile ^s-61266ef27110

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### firstParamValue

`apps/mobile/app/recipe/[id].tsx:52` · Mobile ^s-7eb62e5ea8e9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call)
- **Calls / references**  No resolved dependencies

### formatIngredient

`apps/mobile/app/recipe/[id].tsx:56` · Mobile ^s-259dc5d967c9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call)
- **Calls / references**  No resolved dependencies

### matchedItemIds

`apps/mobile/app/recipe/[id].tsx:64` · Mobile ^s-c57a6e876840

- **Pipelines**  [[pipelines/cook-recipe]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-96182d7c38aa|RecipeDetailRoute.stockItemIds]] (call)
- **Calls / references**  No resolved dependencies

### RecipeDetailRoute

`apps/mobile/app/recipe/[id].tsx:76` · Mobile ^s-d6f999984fe6

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-7eb62e5ea8e9|firstParamValue]] (call), [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]] (call), [[Sackerl/CODEMAP#^s-61266ef27110|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-ce4beac62bf4|CheckIcon]] (JSX), [[Sackerl/CODEMAP#^s-259dc5d967c9|formatIngredient]] (call), [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-2b1f2324068f|RecipeDetailRoute.handleCookedIt]] (call)

### RecipeDetailRoute.handleAddMissingToShoppingList

`apps/mobile/app/recipe/[id].tsx:201` · Mobile ^s-8891435c58e2

- **Pipelines**  [[pipelines/add-missing-ingredients]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-4d9240ff2091|SackerlShoppingListClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-259dc5d967c9|formatIngredient]] (call)

### RecipeDetailRoute.handleCookedIt

`apps/mobile/app/recipe/[id].tsx:149` · Mobile ^s-2b1f2324068f

- **Pipelines**  [[pipelines/cook-recipe]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call)

### RecipeDetailRoute.loadRecipeDetail

`apps/mobile/app/recipe/[id].tsx:99` · Mobile ^s-99fb8f6d393a

- **Pipelines**  [[pipelines/score-recipes]] #8, [[pipelines/cook-recipe]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call), [[Sackerl/CODEMAP#^s-ae337ad477d7|getMobileRecipesClient]] (call)

### RecipeDetailRoute.stockItemIds

`apps/mobile/app/recipe/[id].tsx:89` · Mobile ^s-96182d7c38aa

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c57a6e876840|matchedItemIds]] (call)

### buildContext

`apps/mobile/app/shopping-list.tsx:88` · Mobile ^s-438cb54543d4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call), [[Sackerl/CODEMAP#^s-89ceeaf76793|ShoppingListRoute.handleAddManual]] (call), [[Sackerl/CODEMAP#^s-e64dfd3041e4|ShoppingListRoute.handleAddSuggestion]] (call), [[Sackerl/CODEMAP#^s-58c0a1a04576|ShoppingListRoute.handleToggleItem]] (call), [[Sackerl/CODEMAP#^s-2681355ff627|ShoppingListRoute.handleDeleteItem]] (call)
- **Calls / references**  No resolved dependencies

### CheckIcon

`apps/mobile/app/shopping-list.tsx:43` · Mobile ^s-458fd7dad035

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/shopping-list.tsx:35` · Mobile ^s-d3d623a92519

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### formatCount

`apps/mobile/app/shopping-list.tsx:59` · Mobile ^s-a148db328dc9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  No resolved dependencies

### formatQuantity

`apps/mobile/app/shopping-list.tsx:63` · Mobile ^s-e47d57c99a2e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  No resolved dependencies

### getHouseholdId

`apps/mobile/app/shopping-list.tsx:104` · Mobile ^s-e81a1f527f9d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call)

### PlusIcon

`apps/mobile/app/shopping-list.tsx:51` · Mobile ^s-49891e152a68

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### ShoppingListRoute

`apps/mobile/app/shopping-list.tsx:110` · Mobile ^s-1dc4f7671fb1

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call), [[Sackerl/CODEMAP#^s-d3d623a92519|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-a148db328dc9|formatCount]] (call), [[Sackerl/CODEMAP#^s-89ceeaf76793|ShoppingListRoute.handleAddManual]] (call), [[Sackerl/CODEMAP#^s-49891e152a68|PlusIcon]] (JSX), [[Sackerl/CODEMAP#^s-e64dfd3041e4|ShoppingListRoute.handleAddSuggestion]] (call), [[Sackerl/CODEMAP#^s-58c0a1a04576|ShoppingListRoute.handleToggleItem]] (call), [[Sackerl/CODEMAP#^s-458fd7dad035|CheckIcon]] (JSX), [[Sackerl/CODEMAP#^s-d146aa2c0f22|sourceLabel]] (call), [[Sackerl/CODEMAP#^s-e47d57c99a2e|formatQuantity]] (call), [[Sackerl/CODEMAP#^s-2681355ff627|ShoppingListRoute.handleDeleteItem]] (call)

### ShoppingListRoute.handleAddManual

`apps/mobile/app/shopping-list.tsx:183` · Mobile ^s-89ceeaf76793

- **Pipelines**  [[pipelines/manage-shopping-list]] #10
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-438cb54543d4|buildContext]] (call), [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call)

### ShoppingListRoute.handleAddSuggestion

`apps/mobile/app/shopping-list.tsx:211` · Mobile ^s-e64dfd3041e4

- **Pipelines**  [[pipelines/manage-shopping-list]] #11
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-438cb54543d4|buildContext]] (call), [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call)

### ShoppingListRoute.handleDeleteItem

`apps/mobile/app/shopping-list.tsx:263` · Mobile ^s-2681355ff627

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5d6d22a82bed|ShoppingListRoute.setItemUpdating]] (call), [[Sackerl/CODEMAP#^s-438cb54543d4|buildContext]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call)

### ShoppingListRoute.handleToggleItem

`apps/mobile/app/shopping-list.tsx:235` · Mobile ^s-58c0a1a04576

- **Pipelines**  [[pipelines/manage-shopping-list]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5d6d22a82bed|ShoppingListRoute.setItemUpdating]] (call), [[Sackerl/CODEMAP#^s-438cb54543d4|buildContext]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call)

### ShoppingListRoute.loadShoppingList

`apps/mobile/app/shopping-list.tsx:133` · Mobile ^s-4a70de8e1a95

- **Pipelines**  [[pipelines/manage-shopping-list]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-438cb54543d4|buildContext]] (call), [[Sackerl/CODEMAP#^s-e81a1f527f9d|getHouseholdId]] (call), [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call)

### ShoppingListRoute.setItemUpdating

`apps/mobile/app/shopping-list.tsx:169` · Mobile ^s-5d6d22a82bed

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-58c0a1a04576|ShoppingListRoute.handleToggleItem]] (call), [[Sackerl/CODEMAP#^s-2681355ff627|ShoppingListRoute.handleDeleteItem]] (call)
- **Calls / references**  No resolved dependencies

### ShoppingListRoute.visibleSuggestionChips

`apps/mobile/app/shopping-list.tsx:125` · Mobile ^s-3255dc3310f1

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-738d328ac053|suggestionKey]] (call)

### sourceLabel

`apps/mobile/app/shopping-list.tsx:69` · Mobile ^s-d146aa2c0f22

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call)
- **Calls / references**  No resolved dependencies

### suggestionKey

`apps/mobile/app/shopping-list.tsx:81` · Mobile ^s-738d328ac053

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3255dc3310f1|ShoppingListRoute.visibleSuggestionChips]] (call)
- **Calls / references**  No resolved dependencies

### ArrowRightIcon

`apps/mobile/app/storage-zones.tsx:105` · Mobile ^s-c3492aa90006

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### CheckIcon

`apps/mobile/app/storage-zones.tsx:114` · Mobile ^s-9e73319b8b17

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a571f90bbec2|ZoneCard]] (JSX)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/storage-zones.tsx:97` · Mobile ^s-20799d1528d0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### PlusIcon

`apps/mobile/app/storage-zones.tsx:122` · Mobile ^s-9cd37b0fbdfc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### slugifyZoneName

`apps/mobile/app/storage-zones.tsx:86` · Mobile ^s-ab9fd0c136ad

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2da3ac93850e|StorageZonesRoute.handleSaveCustomZone]] (call)
- **Calls / references**  No resolved dependencies

### StorageZonesRoute

`apps/mobile/app/storage-zones.tsx:178` · Mobile ^s-367a47104308

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-20799d1528d0|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-a571f90bbec2|ZoneCard]] (JSX), [[Sackerl/CODEMAP#^s-af8f15d91e59|StorageZonesRoute.toggleZone]] (call), [[Sackerl/CODEMAP#^s-9cd37b0fbdfc|PlusIcon]] (JSX), [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (JSX), [[Sackerl/CODEMAP#^s-fefe1b252301|StorageZonesRoute.handleContinue]] (call), [[Sackerl/CODEMAP#^s-c3492aa90006|ArrowRightIcon]] (JSX), [[Sackerl/CODEMAP#^s-2da3ac93850e|StorageZonesRoute.handleSaveCustomZone]] (JSX callback)

### StorageZonesRoute.handleContinue

`apps/mobile/app/storage-zones.tsx:245` · Mobile ^s-fefe1b252301

- **Pipelines**  [[pipelines/configure-zones]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call)

### StorageZonesRoute.handleSaveCustomZone

`apps/mobile/app/storage-zones.tsx:208` · Mobile ^s-2da3ac93850e

- **Pipelines**  [[pipelines/configure-zones]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX callback)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ab9fd0c136ad|slugifyZoneName]] (call)

### StorageZonesRoute.toggleZone

`apps/mobile/app/storage-zones.tsx:193` · Mobile ^s-af8f15d91e59

- **Pipelines**  [[pipelines/configure-zones]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (call)
- **Calls / references**  No resolved dependencies

### StorageZonesRoute.zones

`apps/mobile/app/storage-zones.tsx:189` · Mobile ^s-328553274cee

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### ZoneCard

`apps/mobile/app/storage-zones.tsx:139` · Mobile ^s-a571f90bbec2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c71d2b5a72e1|ZoneGlyph]] (JSX), [[Sackerl/CODEMAP#^s-9e73319b8b17|CheckIcon]] (JSX)

### ZoneGlyph

`apps/mobile/app/storage-zones.tsx:131` · Mobile ^s-c71d2b5a72e1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a571f90bbec2|ZoneCard]] (JSX)
- **Calls / references**  No resolved dependencies

### ArrowIcon

`apps/mobile/app/suggestions.tsx:55` · Mobile ^s-1cc8ceb7198e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-703c329d6ecf|RecipeCard]] (JSX)
- **Calls / references**  No resolved dependencies

### buildContext

`apps/mobile/app/suggestions.tsx:76` · Mobile ^s-7ba36cef0894

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call)
- **Calls / references**  No resolved dependencies

### ChevronLeftIcon

`apps/mobile/app/suggestions.tsx:27` · Mobile ^s-54d31e843fec

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1154ebcea1f|SuggestionsRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### FilterIcon

`apps/mobile/app/suggestions.tsx:35` · Mobile ^s-2b991a8471fa

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1154ebcea1f|SuggestionsRoute]] (JSX)
- **Calls / references**  No resolved dependencies

### formatIngredient

`apps/mobile/app/suggestions.tsx:64` · Mobile ^s-9d9b7d3acc25

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-703c329d6ecf|RecipeCard]] (call)
- **Calls / references**  No resolved dependencies

### HeartIcon

`apps/mobile/app/suggestions.tsx:43` · Mobile ^s-61285c747ea7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-703c329d6ecf|RecipeCard]] (JSX)
- **Calls / references**  No resolved dependencies

### matchChipText

`apps/mobile/app/suggestions.tsx:72` · Mobile ^s-a304e6d99a37

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-703c329d6ecf|RecipeCard]] (call)
- **Calls / references**  No resolved dependencies

### RecipeCard

`apps/mobile/app/suggestions.tsx:92` · Mobile ^s-703c329d6ecf

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1154ebcea1f|SuggestionsRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a304e6d99a37|matchChipText]] (call), [[Sackerl/CODEMAP#^s-9d9b7d3acc25|formatIngredient]] (call), [[Sackerl/CODEMAP#^s-1cc8ceb7198e|ArrowIcon]] (JSX), [[Sackerl/CODEMAP#^s-61285c747ea7|HeartIcon]] (JSX)

### SuggestionsRoute

`apps/mobile/app/suggestions.tsx:173` · Mobile ^s-e1154ebcea1f

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call), [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call), [[Sackerl/CODEMAP#^s-54d31e843fec|ChevronLeftIcon]] (JSX), [[Sackerl/CODEMAP#^s-2b991a8471fa|FilterIcon]] (JSX), [[Sackerl/CODEMAP#^s-703c329d6ecf|RecipeCard]] (JSX)

### SuggestionsRoute.filteredSuggestions

`apps/mobile/app/suggestions.tsx:182` · Mobile ^s-d27e780b2f5d

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-32657f0a1dd5|recipeMatchesSuggestionFilter]] (call)

### SuggestionsRoute.loadSuggestions

`apps/mobile/app/suggestions.tsx:191` · Mobile ^s-317e061e76db

- **Pipelines**  [[pipelines/score-recipes]] #1
- **Used by**  [[Sackerl/CODEMAP#^s-e1154ebcea1f|SuggestionsRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7ba36cef0894|buildContext]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-ae337ad477d7|getMobileRecipesClient]] (call)

### PlacementToastHost

`apps/mobile/components/PlacementToast.tsx:8` · Mobile ^s-22b5605e9682

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-07eec9e02469|RootLayout]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-95d330d336f7|subscribePlacementToast]] (call), [[Sackerl/CODEMAP#^s-a14757acfe63|dismissPlacementToast]] (argument reference), [[Sackerl/CODEMAP#^s-a14757acfe63|dismissPlacementToast]] (JSX callback)

### ScreenScaffold

`apps/mobile/components/ScreenScaffold.tsx:19` · Mobile ^s-8e832f775763

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (JSX)

**Test references**  `apps/mobile/components/ScreenScaffold.test.tsx:53`

### buildAddExpiryDeclaration

`apps/mobile/lib/add-item-form.ts:73` · Mobile ^s-3cfdd0a59f0e

- **Pipelines**  [[pipelines/add-item]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/add-item-form.test.ts:54`

### buildEditExpiryIntent

`apps/mobile/lib/add-item-form.ts:110` · Mobile ^s-f47a2356864c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3cd74582538d|buildEditItemMutation]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/add-item-form.test.ts:96`

### buildEditItemMutation

`apps/mobile/lib/add-item-form.ts:154` · Mobile ^s-3cd74582538d

- **Pipelines**  [[pipelines/edit-stock]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f47a2356864c|buildEditExpiryIntent]] (call)

**Test references**  `apps/mobile/lib/add-item-form.test.ts:128`

### estimateExpiryForHousehold

`apps/mobile/lib/add-item-form.ts:60` · Mobile ^s-02e2e23c7256

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call), [[Sackerl/CODEMAP#^s-18f275cebce1|AddItemRoute.validateForm]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call), [[Sackerl/CODEMAP#^s-6274f2c7afa0|calendarDateInTimeZone]] (call)

**Test references**  `apps/mobile/lib/add-item-form.test.ts:44`

### firstParamValue

`apps/mobile/lib/add-item-form.ts:12` · Mobile ^s-ae2bda330cf8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5be0fb42c03e|normalizeZoneParam]] (call)
- **Calls / references**  No resolved dependencies

### isValidGregorianDate

`apps/mobile/lib/add-item-form.ts:36` · Mobile ^s-34b94d3a6e03

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b0224354f251|StockRoute.validateEditFields]] (call), [[Sackerl/CODEMAP#^s-18f275cebce1|AddItemRoute.validateForm]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/add-item-form.test.ts:34`

### normalizeZoneParam

`apps/mobile/lib/add-item-form.ts:20` · Mobile ^s-5be0fb42c03e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-31503364cfd5|AddItemRoute.requestedZoneKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ae2bda330cf8|firstParamValue]] (call)

**Test references**  `apps/mobile/lib/add-item-form.test.ts:27`

### parseQuantity

`apps/mobile/lib/add-item-form.ts:28` · Mobile ^s-67e0d808e2ed

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call), [[Sackerl/CODEMAP#^s-18f275cebce1|AddItemRoute.validateForm]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/add-item-form.test.ts:15`

### AuthRouteGate

`apps/mobile/lib/auth-session.tsx:147` · Mobile ^s-9a55b9a62946

- **Pipelines**  [[pipelines/authenticate]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-07eec9e02469|RootLayout]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-18a80b2a762d|useAuthSession]] (call)

### AuthSessionProvider

`apps/mobile/lib/auth-session.tsx:30` · Mobile ^s-531586ab574a

- **Pipelines**  [[pipelines/authenticate]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-07eec9e02469|RootLayout]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47b47b8c758c|getMobileAuthClient]] (call), [[Sackerl/CODEMAP#^s-7bcc4681cf18|SackerlAuthClient.getSession]] (call), [[Sackerl/CODEMAP#^s-4c0d69b506ab|AuthSessionProvider.current]] (call), [[Sackerl/CODEMAP#^s-f57580fc3c24|SackerlAuthClient.onAuthStateChange]] (call), [[Sackerl/CODEMAP#^s-1e8cbb6e6388|AuthSessionProvider.value]] (JSX callback)

**Test references**  `apps/mobile/lib/auth-session.test.tsx:88`

### AuthSessionProvider.current

`apps/mobile/lib/auth-session.tsx:42` · Mobile ^s-4c0d69b506ab

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (call)
- **Calls / references**  No resolved dependencies

### AuthSessionProvider.value

`apps/mobile/lib/auth-session.tsx:103` · Mobile ^s-1e8cbb6e6388

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (JSX callback)
- **Calls / references**  No resolved dependencies

### AuthSessionProvider.value.refreshSession

`apps/mobile/lib/auth-session.tsx:106` · Mobile ^s-7d9ae9fd0e37

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-7bcc4681cf18|SackerlAuthClient.getSession]] (call)

### AuthSessionProvider.value.signOut

`apps/mobile/lib/auth-session.tsx:125` · Mobile ^s-7eeffd930578

- **Pipelines**  [[pipelines/authenticate]] #10
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-f7d9c40e387b|SackerlAuthClient.signOut]] (call)

### useAuthSession

`apps/mobile/lib/auth-session.tsx:185` · Mobile ^s-18a80b2a762d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-899cf5c393e5|ExpiringRoute]] (call), [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (call), [[Sackerl/CODEMAP#^s-65e397b9af94|ScanRoute]] (call), [[Sackerl/CODEMAP#^s-eab5a67c69e3|SettingsRoute]] (call), [[Sackerl/CODEMAP#^s-1849c9c0fb4a|StockRoute]] (call), [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (call), [[Sackerl/CODEMAP#^s-d3098fb6b218|AuthRoute]] (call), [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call), [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call), [[Sackerl/CODEMAP#^s-d6f999984fe6|RecipeDetailRoute]] (call), [[Sackerl/CODEMAP#^s-1dc4f7671fb1|ShoppingListRoute]] (call), [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (call), [[Sackerl/CODEMAP#^s-e1154ebcea1f|SuggestionsRoute]] (call), [[Sackerl/CODEMAP#^s-9a55b9a62946|AuthRouteGate]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/auth-session.test.tsx:39`

### getMobileAuthClient

`apps/mobile/lib/auth.ts:18` · Mobile ^s-47b47b8c758c

- **Pipelines**  [[pipelines/authenticate]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (call), [[Sackerl/CODEMAP#^s-680e5c3632d2|signInWithApple]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-51941f3bda5d|createSackerlAuthClient]] (call)

### isAppleSignInAvailable

`apps/mobile/lib/auth.ts:27` · Mobile ^s-2cd69a15b171

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d3098fb6b218|AuthRoute]] (call), [[Sackerl/CODEMAP#^s-680e5c3632d2|signInWithApple]] (call)
- **Calls / references**  No resolved dependencies

### signInWithApple

`apps/mobile/lib/auth.ts:31` · Mobile ^s-680e5c3632d2

- **Pipelines**  [[pipelines/authenticate]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-c94389ab7d03|AuthRoute.handleAppleSignIn]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2cd69a15b171|isAppleSignInAvailable]] (call), [[Sackerl/CODEMAP#^s-06a106b730ce|SackerlAuthClient.signInWithAppleIdentityToken]] (call), [[Sackerl/CODEMAP#^s-47b47b8c758c|getMobileAuthClient]] (call)

### expiryProvenanceKind

`apps/mobile/lib/expiry-provenance.ts:11` · Mobile ^s-5ac843c803cf

- **Pipelines**  [[pipelines/label-expiry]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/expiry-provenance.test.ts:25`

### expiryProvenanceSpoken

`apps/mobile/lib/expiry-provenance.ts:38` · Mobile ^s-84a9d4830c75

- **Pipelines**  [[pipelines/label-expiry]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call), [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] (call)

**Test references**  `apps/mobile/lib/expiry-provenance.test.ts:28`

### isEstimatedExpiry

`apps/mobile/lib/expiry-provenance.ts:31` · Mobile ^s-096087e1c37a

- **Pipelines**  [[pipelines/label-expiry]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-478515aef4b6|ExpiringRow]] (call), [[Sackerl/CODEMAP#^s-753b9972e9a3|mapExpiringItem]] (call), [[Sackerl/CODEMAP#^s-52edff8c6fad|LocationRow]] (call), [[Sackerl/CODEMAP#^s-84a9d4830c75|expiryProvenanceSpoken]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5ac843c803cf|expiryProvenanceKind]] (call)

**Test references**  `apps/mobile/lib/expiry-provenance.test.ts:27`

### getMobileItemsClient

`apps/mobile/lib/items.ts:7` · Mobile ^s-fcacdce6e990

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9b980dd275f8|loadAllExpiringItems]] (call), [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call), [[Sackerl/CODEMAP#^s-7f773608f3fc|ExpiringRoute.removeItem]] (call), [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call), [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-915728456881|loadAllZoneItems]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call), [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-f164f7dc5f16|ReceiptPlacementRoute.reloadZones]] (call), [[Sackerl/CODEMAP#^s-2b1f2324068f|RecipeDetailRoute.handleCookedIt]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d4e88fb1606f|createSackerlItemsClient]] (call)

### finalizeWithFaultInjection

`apps/mobile/lib/placement-fault-injection.ts:29` · Mobile ^s-e3e2104eeb30

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-97f4228e8029|placementFaultInjectionEnabled]] (call), [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### placementFaultInjectionEnabled

`apps/mobile/lib/placement-fault-injection.ts:18` · Mobile ^s-97f4228e8029

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e3e2104eeb30|finalizeWithFaultInjection]] (call)
- **Calls / references**  No resolved dependencies

### dismissPlacementToast

`apps/mobile/lib/placement-toast.ts:12` · Mobile ^s-a14757acfe63

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-22b5605e9682|PlacementToastHost]] (argument reference), [[Sackerl/CODEMAP#^s-22b5605e9682|PlacementToastHost]] (JSX callback)
- **Calls / references**  No resolved dependencies

### showPlacementToast

`apps/mobile/lib/placement-toast.ts:7` · Mobile ^s-b932585e75e8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  No resolved dependencies

### subscribePlacementToast

`apps/mobile/lib/placement-toast.ts:17` · Mobile ^s-95d330d336f7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-22b5605e9682|PlacementToastHost]] (call)
- **Calls / references**  No resolved dependencies

### getMobileProfileClient

`apps/mobile/lib/profile.ts:7` · Mobile ^s-fb6f37989700

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call), [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call), [[Sackerl/CODEMAP#^s-9d08ef1e51a3|SettingsRoute.loadHousehold]] (call), [[Sackerl/CODEMAP#^s-0a72713bd0dd|SettingsRoute.saveCalendar]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call), [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call), [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]] (call), [[Sackerl/CODEMAP#^s-2b1f2324068f|RecipeDetailRoute.handleCookedIt]] (call), [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-e81a1f527f9d|getHouseholdId]] (call), [[Sackerl/CODEMAP#^s-fefe1b252301|StorageZonesRoute.handleContinue]] (call), [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-010f45066c7f|createSackerlProfileClient]] (call)

### attemptMatchesReview

`apps/mobile/lib/receipt-placement.ts:450` · Mobile ^s-945393e8219c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:373`

### autoSortCount

`apps/mobile/lib/receipt-placement.ts:188` · Mobile ^s-5e6de5fba459

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a16c9a750ec2|unplacedLines]] (call), [[Sackerl/CODEMAP#^s-e1fdd80b0971|suggestZone]] (call)

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:104`

### buildPlacementCommand

`apps/mobile/lib/receipt-placement.ts:219` · Mobile ^s-a4802ff50387

- **Pipelines**  [[pipelines/place-receipt]] #11
- **Used by**  [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  No resolved dependencies

### canSubmit

`apps/mobile/lib/receipt-placement.ts:183` · Mobile ^s-ed34183a8f74

- **Pipelines**  [[pipelines/place-receipt]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call), [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a16c9a750ec2|unplacedLines]] (call)

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:103`

### classifyPlacementError

`apps/mobile/lib/receipt-placement.ts:238` · Mobile ^s-2c7c1f197ea0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:283`

### edited

`apps/mobile/lib/receipt-placement.ts:215` · Mobile ^s-d1fd69893910

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  No resolved dependencies

### initialPlacementState

`apps/mobile/lib/receipt-placement.ts:154` · Mobile ^s-0ca7458ee449

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:64`

### isEditable

`apps/mobile/lib/receipt-placement.ts:171` · Mobile ^s-a24d4db9686f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  No resolved dependencies

### linesInZone

`apps/mobile/lib/receipt-placement.ts:179` · Mobile ^s-ac0407ea2e89

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  No resolved dependencies

### parsePersistedAttempt

`apps/mobile/lib/receipt-placement.ts:460` · Mobile ^s-eb474add7c96

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:371`

### pendingAttemptStorageKey

`apps/mobile/lib/receipt-placement.ts:495` · Mobile ^s-4504371aac47

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  No resolved dependencies

### placedCountCopy

`apps/mobile/lib/receipt-placement.ts:499` · Mobile ^s-b0e4c835fc0b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call)
- **Calls / references**  No resolved dependencies

### placementLinesFromReview

`apps/mobile/lib/receipt-placement.ts:128` · Mobile ^s-0bbba05f8054

- **Pipelines**  [[pipelines/place-receipt]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-2f3608692bd6|quantityLabel]] (call)

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:87`

### placementReducer

`apps/mobile/lib/receipt-placement.ts:315` · Mobile ^s-e9e86b39a1b1

- **Pipelines**  [[pipelines/place-receipt]] #10, [[pipelines/recover-placement]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-78eadf82542f|ReceiptPlacementRoute.dispatch]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a24d4db9686f|isEditable]] (call), [[Sackerl/CODEMAP#^s-d1fd69893910|edited]] (call), [[Sackerl/CODEMAP#^s-a16c9a750ec2|unplacedLines]] (call), [[Sackerl/CODEMAP#^s-e1fdd80b0971|suggestZone]] (call), [[Sackerl/CODEMAP#^s-ed34183a8f74|canSubmit]] (call), [[Sackerl/CODEMAP#^s-a4802ff50387|buildPlacementCommand]] (call), [[Sackerl/CODEMAP#^s-2c7c1f197ea0|classifyPlacementError]] (call)

### placementReviewRef

`apps/mobile/lib/receipt-placement.ts:146` · Mobile ^s-72c92eb6510b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:88`

### placementZonesFromStorage

`apps/mobile/lib/receipt-placement.ts:139` · Mobile ^s-d36406e3b6ab

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-f164f7dc5f16|ReceiptPlacementRoute.reloadZones]] (call)
- **Calls / references**  No resolved dependencies

### quantityLabel

`apps/mobile/lib/receipt-placement.ts:122` · Mobile ^s-2f3608692bd6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0bbba05f8054|placementLinesFromReview]] (call)
- **Calls / references**  No resolved dependencies

### suggestZone

`apps/mobile/lib/receipt-placement.ts:103` · Mobile ^s-e1fdd80b0971

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call), [[Sackerl/CODEMAP#^s-55ea5c31f5ae|ReceiptPlacementRoute.chipFor]] (call), [[Sackerl/CODEMAP#^s-5e6de5fba459|autoSortCount]] (call), [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b4373b096349|suggestZone.byKey]] (call)

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:69`

### suggestZone.byKey

`apps/mobile/lib/receipt-placement.ts:107` · Mobile ^s-b4373b096349

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1fdd80b0971|suggestZone]] (call)
- **Calls / references**  No resolved dependencies

### unplacedLines

`apps/mobile/lib/receipt-placement.ts:175` · Mobile ^s-a16c9a750ec2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-82c4e79e09fb|ReceiptPlacementRoute]] (call), [[Sackerl/CODEMAP#^s-ed34183a8f74|canSubmit]] (call), [[Sackerl/CODEMAP#^s-5e6de5fba459|autoSortCount]] (call), [[Sackerl/CODEMAP#^s-e9e86b39a1b1|placementReducer]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:102`

### receiptReview

`apps/mobile/lib/receipt-review.fixtures.ts:48` · Mobile ^s-4085d7948cc6

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-3af03411d393|reviewItem]] (call)

**Test references**  `apps/mobile/lib/home-pending-receipts.test.tsx:149` · `apps/mobile/lib/receipt-placement-screen.test.tsx:126` · `apps/mobile/lib/receipt-placement.test.ts:86` · `apps/mobile/lib/receipt-review-screen.test.tsx:172` · `apps/mobile/lib/receipt-review.test.ts:27`

### reviewItem

`apps/mobile/lib/receipt-review.fixtures.ts:3` · Mobile ^s-3af03411d393

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4085d7948cc6|receiptReview]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement-screen.test.tsx:127` · `apps/mobile/lib/receipt-placement.test.ts:86` · `apps/mobile/lib/receipt-review-screen.test.tsx:204` · `apps/mobile/lib/receipt-review.test.ts:60`

### buildSaveReceiptReviewInput

`apps/mobile/lib/receipt-review.ts:172` · Mobile ^s-34e9260aee64

- **Pipelines**  [[pipelines/review-receipt]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call), [[Sackerl/CODEMAP#^s-55e49e9c091b|quantityValue]] (call), [[Sackerl/CODEMAP#^s-3b5f1e0caa38|expiryForDraftLine]] (call), [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:40`

### createManualClientLineId

`apps/mobile/lib/receipt-review.ts:87` · Mobile ^s-4d2611de2206

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b2e3fded5c30|ReceiptReviewRoute.handleAddManualLine]] (call)
- **Calls / references**  No resolved dependencies

### createManualReceiptReviewLine

`apps/mobile/lib/receipt-review.ts:68` · Mobile ^s-aff9153beecd

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b2e3fded5c30|ReceiptReviewRoute.handleAddManualLine]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-review.test.ts:101`

### createReceiptReviewDraft

`apps/mobile/lib/receipt-review.ts:49` · Mobile ^s-af1f7abd538c

- **Pipelines**  [[pipelines/review-receipt]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-4d29ce2e4547|quantityText]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:27`

### expiryForDraftLine

`apps/mobile/lib/receipt-review.ts:227` · Mobile ^s-3b5f1e0caa38

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a1f2035eecc2|normaliseReceiptExpiryDate]] (call)

### formatReceiptExpiryDate

`apps/mobile/lib/receipt-review.ts:122` · Mobile ^s-c930c5162973

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2bec1253836c|expirySummary]] (call), [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a1f2035eecc2|normaliseReceiptExpiryDate]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:33`

### includedLineCount

`apps/mobile/lib/receipt-review.ts:289` · Mobile ^s-31d5af4a07f6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-review.test.ts:131`

### lineKey

`apps/mobile/lib/receipt-review.ts:41` · Mobile ^s-8b2a6e82e408

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c87cae0a918|ReceiptReviewRoute.selectedLine]] (call), [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call), [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call), [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]] (call), [[Sackerl/CODEMAP#^s-abba8a18a455|updateDraftLine]] (call), [[Sackerl/CODEMAP#^s-78eeee73f36c|updateDraftLineExpiry]] (call), [[Sackerl/CODEMAP#^s-8ffed08a13e7|setDraftLineReviewState]] (call), [[Sackerl/CODEMAP#^s-b948dfa9a2b5|setDraftLineIncluded]] (call)
- **Calls / references**  No resolved dependencies

### normaliseReceiptExpiryDate

`apps/mobile/lib/receipt-review.ts:110` · Mobile ^s-a1f2035eecc2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2bec1253836c|expirySummary]] (call), [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call), [[Sackerl/CODEMAP#^s-c930c5162973|formatReceiptExpiryDate]] (call), [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call), [[Sackerl/CODEMAP#^s-3b5f1e0caa38|expiryForDraftLine]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-review.test.ts:29`

### quantityText

`apps/mobile/lib/receipt-review.ts:45` · Mobile ^s-4d29ce2e4547

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-af1f7abd538c|createReceiptReviewDraft]] (call)
- **Calls / references**  No resolved dependencies

### quantityValue

`apps/mobile/lib/receipt-review.ts:99` · Mobile ^s-55e49e9c091b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call), [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]] (call)
- **Calls / references**  No resolved dependencies

### reviewNeedsAttention

`apps/mobile/lib/receipt-review.ts:285` · Mobile ^s-f34b049fa882

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-review.test.ts:72`

### setDraftLineIncluded

`apps/mobile/lib/receipt-review.ts:273` · Mobile ^s-b948dfa9a2b5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:118`

### setDraftLineReviewState

`apps/mobile/lib/receipt-review.ts:265` · Mobile ^s-8ffed08a13e7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-bc38db651897|ReceiptReviewRoute]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:76`

### updateDraftLine

`apps/mobile/lib/receipt-review.ts:236` · Mobile ^s-abba8a18a455

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-493f628a47a0|ReceiptReviewRoute.updateLine]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:73`

### updateDraftLineExpiry

`apps/mobile/lib/receipt-review.ts:246` · Mobile ^s-78eeee73f36c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-69fd3b08ad11|ReceiptReviewRoute.updateLineExpiry]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:38`

### validateReceiptReviewDraft

`apps/mobile/lib/receipt-review.ts:137` · Mobile ^s-eaa69f644476

- **Pipelines**  [[pipelines/review-receipt]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call), [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8b2a6e82e408|lineKey]] (call), [[Sackerl/CODEMAP#^s-55e49e9c091b|quantityValue]] (call), [[Sackerl/CODEMAP#^s-50a5db6a89c7|validUnit]] (call), [[Sackerl/CODEMAP#^s-f28c0009846c|validCategory]] (call), [[Sackerl/CODEMAP#^s-a1f2035eecc2|normaliseReceiptExpiryDate]] (call)

**Test references**  `apps/mobile/lib/receipt-review.test.ts:124`

### validCategory

`apps/mobile/lib/receipt-review.ts:91` · Mobile ^s-f28c0009846c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call)
- **Calls / references**  No resolved dependencies

### validUnit

`apps/mobile/lib/receipt-review.ts:95` · Mobile ^s-50a5db6a89c7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-eaa69f644476|validateReceiptReviewDraft]] (call)
- **Calls / references**  No resolved dependencies

### getMobileReceiptsClient

`apps/mobile/lib/receipts.ts:7` · Mobile ^s-733084a658ec

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call), [[Sackerl/CODEMAP#^s-36523bae5c7e|ReceiptPlacementRoute.checkStatus]] (call), [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8c2d03b805c4|createSackerlReceiptsClient]] (call)

### getMobileRecipesClient

`apps/mobile/lib/recipes.ts:7` · Mobile ^s-ae337ad477d7

- **Pipelines**  [[pipelines/set-calendar]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]] (call), [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0d4e02b77577|createSackerlRecipesClient]] (call)

**Test references**  `apps/mobile/lib/recipes.test.ts:43`

### createSampleReceiptAttempt

`apps/mobile/lib/sample-receipt.ts:66` · Mobile ^s-73945191d96e

- **Pipelines**  [[pipelines/load-sample]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call)
- **Calls / references**  No resolved dependencies

### loadSampleReceipt

`apps/mobile/lib/sample-receipt.ts:80` · Mobile ^s-f259248e9730

- **Pipelines**  [[pipelines/load-sample]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)

### getMobileShoppingListClient

`apps/mobile/lib/shopping-list.ts:10` · Mobile ^s-8679d3609ef1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call), [[Sackerl/CODEMAP#^s-89ceeaf76793|ShoppingListRoute.handleAddManual]] (call), [[Sackerl/CODEMAP#^s-e64dfd3041e4|ShoppingListRoute.handleAddSuggestion]] (call), [[Sackerl/CODEMAP#^s-58c0a1a04576|ShoppingListRoute.handleToggleItem]] (call), [[Sackerl/CODEMAP#^s-2681355ff627|ShoppingListRoute.handleDeleteItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d0233430e913|createSackerlShoppingListClient]] (call)

### buttonIconFor

`apps/web/app/design-components/page.tsx:45` · Web ^s-86e2a3c4cbc1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (call)
- **Calls / references**  No resolved dependencies

### categoryLabel

`apps/web/app/design-components/page.tsx:57` · Web ^s-cf027fe6e5ca

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (call)
- **Calls / references**  No resolved dependencies

### DesignComponentsPage

`apps/web/app/design-components/page.tsx:65` · Web ^s-c81da469f6c9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-f0679933fdb0|Eyebrow]] (JSX), [[Sackerl/CODEMAP#^s-43b8cccc0b90|Button]] (JSX), [[Sackerl/CODEMAP#^s-86e2a3c4cbc1|buttonIconFor]] (call), [[Sackerl/CODEMAP#^s-cb7ab7385a71|Chip]] (JSX), [[Sackerl/CODEMAP#^s-4f5ab05a669d|Card]] (JSX), [[Sackerl/CODEMAP#^s-6d2c30c2426f|CardFlat]] (JSX), [[Sackerl/CODEMAP#^s-c85f7a3b5a36|CardKraft]] (JSX), [[Sackerl/CODEMAP#^s-3092ff780733|Tile]] (JSX), [[Sackerl/CODEMAP#^s-cf027fe6e5ca|categoryLabel]] (call), [[Sackerl/CODEMAP#^s-4780cf566104|Zone]] (JSX), [[Sackerl/CODEMAP#^s-c097c2086d83|zoneLabel]] (call), [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX), [[Sackerl/CODEMAP#^s-11d8b7a51a19|Mark]] (JSX), [[Sackerl/CODEMAP#^s-e08cd9ce906b|Avatar]] (JSX), [[Sackerl/CODEMAP#^s-5990b4766b6f|RoundIconButton]] (JSX), [[Sackerl/CODEMAP#^s-9fa70bfe00bc|ListRow]] (JSX)

### zoneLabel

`apps/web/app/design-components/page.tsx:61` · Web ^s-c097c2086d83

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (call)
- **Calls / references**  No resolved dependencies

### DesignIconsPage

`apps/web/app/design-icons/page.tsx:5` · Web ^s-4754f49de49a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf78f3badb3e|Icon]] (JSX)

### DesignPaperBagPage

`apps/web/app/design-paper-bag/page.tsx:5` · Web ^s-cc531ffa9be0

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (JSX), [[Sackerl/CODEMAP#^s-cb7ab7385a71|Chip]] (JSX)

### DesignTokensPage

`apps/web/app/design-tokens/page.tsx:9` · Web ^s-b34e74a723e3

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-23fa7196814c|humanizeTokenName]] (call)

### humanizeTokenName

`apps/web/app/design-tokens/page.tsx:5` · Web ^s-23fa7196814c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b34e74a723e3|DesignTokensPage]] (call)
- **Calls / references**  No resolved dependencies

### DesignTypographyPage

`apps/web/app/design-typography/page.tsx:41` · Web ^s-b0fd58e3548a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-9540dacd5f7e|labelFor]] (call)

### labelFor

`apps/web/app/design-typography/page.tsx:37` · Web ^s-9540dacd5f7e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b0fd58e3548a|DesignTypographyPage]] (call)
- **Calls / references**  No resolved dependencies

### GET

`apps/web/app/household/route.ts:7` · Web ^s-30ed3c1c559c

- **Pipelines**  [[pipelines/ensure-household]] #1
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

**Test references**  `apps/web/app/household/route.test.ts:39`

### PATCH

`apps/web/app/household/route.ts:21` · Web ^s-a3d67191b661

- **Pipelines**  [[pipelines/ensure-household]] #4
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-c17d3deaa2c8|SackerlProfileClient.updateHousehold]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call)

**Test references**  `apps/web/app/household/route.test.ts:52`

### DELETE

`apps/web/app/items/[id]/route.ts:41` · Web ^s-3a03a45fddcd

- **Pipelines**  [[pipelines/remove-item]] #5
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

### PATCH

`apps/web/app/items/[id]/route.ts:14` · Web ^s-8a2544933a25

- **Pipelines**  [[pipelines/edit-stock]] #5
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

**Test references**  `apps/web/app/items/route.test.ts:47`

### POST

`apps/web/app/items/batch/route.ts:6` · Web ^s-a501059cd806

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-b17251fb5942|SackerlItemsClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-3f3ca35fe995|readCreateItemBatchBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

**Test references**  `apps/web/app/items/route.test.ts:46`

### GET

`apps/web/app/items/removal-stats/route.ts:4` · Web ^s-cda7fb73e255

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

### GET

`apps/web/app/items/route.ts:8` · Web ^s-55d3ec4ef7b6

- **Pipelines**  [[pipelines/track-expiry]] #7
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-dd691b26a7c7|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

### POST

`apps/web/app/items/route.ts:45` · Web ^s-27f2e1242cf4

- **Pipelines**  [[pipelines/add-item]] #9
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-a827aac2e28e|SackerlItemsClient.createItem]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call)

**Test references**  `apps/web/app/items/route.test.ts:45`

### readOptionalIntegerParam

`apps/web/app/items/route.ts:71` · Web ^s-dd691b26a7c7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### RootLayout

`apps/web/app/layout.tsx:16` · Web ^s-1ed9d81ef1ef

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### GET

`apps/web/app/me/route.ts:7` · Web ^s-c4924cb5b8f9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

**Test references**  `apps/web/app/me/route.test.ts:39`

### PATCH

`apps/web/app/me/route.ts:21` · Web ^s-cd4f8d64d05f

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call)

**Test references**  `apps/web/app/me/route.test.ts:52`

### HomePage

`apps/web/app/page.tsx:1` · Web ^s-897d6481c114

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### GET

`apps/web/app/receipts/[id]/items/route.ts:13` · Web ^s-c1f484f1c053

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/[id]/items/route.test.ts:73`

### PUT

`apps/web/app/receipts/[id]/items/route.ts:39` · Web ^s-ac5010b53f7a

- **Pipelines**  [[pipelines/review-receipt]] #10
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/[id]/items/route.test.ts:92`

### POST

`apps/web/app/receipts/[id]/parse/route.ts:14` · Web ^s-6aa73fca7faa

- **Pipelines**  [[pipelines/parse-receipt]] #1
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call), [[Sackerl/CODEMAP#^s-11216f507b8d|readReceiptParseJobBody]] (call), [[Sackerl/CODEMAP#^s-d0a2049d15a7|readOptionalJson]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call)

### readOptionalJson

`apps/web/app/receipts/[id]/parse/route.ts:42` · Web ^s-d0a2049d15a7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### GET

`apps/web/app/receipts/[id]/placement/route.ts:40` · Web ^s-6f2a2f157ce9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-fd3eb8ea10cb|readReceiptPlacementStatusQuery]] (call), [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-00fa229c01a8|receiptPlacementApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/[id]/placement/route.test.ts:178`

### POST

`apps/web/app/receipts/[id]/placement/route.ts:19` · Web ^s-7db3d1cc3650

- **Pipelines**  [[pipelines/place-receipt]] #9
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-8fb48b69ea97|readReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-c8f1988e15c8|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-00fa229c01a8|receiptPlacementApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/[id]/placement/route.test.ts:64`

### readJsonBody

`apps/web/app/receipts/[id]/placement/route.ts:61` · Web ^s-c8f1988e15c8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### GET

`apps/web/app/receipts/pending-placement/route.ts:10` · Web ^s-63e40950abd8

- **Pipelines**  [[pipelines/resume-review]] #8
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-4e71dbefab14|readReceiptPlacementPageParams]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-00fa229c01a8|receiptPlacementApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/pending-placement/route.test.ts:31`

### GET

`apps/web/app/receipts/route.ts:9` · Web ^s-4b941b39d78a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-387b2b189c6f|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call)

### POST

`apps/web/app/receipts/route.ts:40` · Web ^s-d27589dd996c

- **Pipelines**  [[pipelines/capture-receipt]] #7
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call)

**Test references**  `apps/web/app/receipts/route.test.ts:42`

### readOptionalIntegerParam

`apps/web/app/receipts/route.ts:66` · Web ^s-387b2b189c6f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### DELETE

`apps/web/app/shopping-list/[id]/route.ts:43` · Web ^s-8245f5041cf9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

### PATCH

`apps/web/app/shopping-list/[id]/route.ts:13` · Web ^s-4482806b1225

- **Pipelines**  [[pipelines/manage-shopping-list]] #8
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

**Test references**  `apps/web/app/shopping-list/route.test.ts:52`

### POST

`apps/web/app/shopping-list/batch/route.ts:7` · Web ^s-ac03104d6d50

- **Pipelines**  [[pipelines/add-missing-ingredients]] #6
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-fb18e5024500|readCreateShoppingListBatchBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-4d9240ff2091|SackerlShoppingListClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

**Test references**  `apps/web/app/shopping-list/route.test.ts:48`

### GET

`apps/web/app/shopping-list/route.ts:9` · Web ^s-0b1b9f118707

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-9c57ad32f7c7|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

### POST

`apps/web/app/shopping-list/route.ts:39` · Web ^s-5980c675aeab

- **Pipelines**  [[pipelines/manage-shopping-list]] #7
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

**Test references**  `apps/web/app/shopping-list/route.test.ts:45`

### readOptionalIntegerParam

`apps/web/app/shopping-list/route.ts:65` · Web ^s-9c57ad32f7c7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### GET

`apps/web/app/shopping-list/suggestions/route.ts:7` · Web ^s-05478431e824

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-f82ae64bf33d|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)

### readOptionalIntegerParam

`apps/web/app/shopping-list/suggestions/route.ts:33` · Web ^s-f82ae64bf33d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### GET

`apps/web/app/suggestions/route.ts:7` · Web ^s-7345b087b5ee

- **Pipelines**  [[pipelines/score-recipes]] #6
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-66b037555cb2|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-889221ab63ef|readOptionalNumberParam]] (call), [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-a1b74df1cc5a|getWebRecipesClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-624dc0c5c9e8|recipeApiErrorResponse]] (call)

**Test references**  `apps/web/app/suggestions/route.test.ts:50`

### readOptionalIntegerParam

`apps/web/app/suggestions/route.ts:36` · Web ^s-66b037555cb2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNumberParam

`apps/web/app/suggestions/route.ts:52` · Web ^s-889221ab63ef

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### getRequestAuthContext

`apps/web/lib/api-auth.ts:14` · Web ^s-c171a6391e28

- **Pipelines**  [[pipelines/ensure-household]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-30ed3c1c559c|GET]] (call), [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call), [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call), [[Sackerl/CODEMAP#^s-c4924cb5b8f9|GET]] (call), [[Sackerl/CODEMAP#^s-cd4f8d64d05f|PATCH]] (call), [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call), [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call), [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call), [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c3222f8eacb5|resolveBearerToken]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call)

### jsonResponse

`apps/web/lib/api-auth.ts:10` · Web ^s-dd6bbe65c50a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-30ed3c1c559c|GET]] (call), [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call), [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call), [[Sackerl/CODEMAP#^s-c4924cb5b8f9|GET]] (call), [[Sackerl/CODEMAP#^s-cd4f8d64d05f|PATCH]] (call), [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call), [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call), [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call), [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call), [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-996eaa5c174e|itemApiErrorResponse]] (call), [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-00fa229c01a8|receiptPlacementApiErrorResponse]] (call), [[Sackerl/CODEMAP#^s-8359e1a737a3|placementAuthResponse]] (call), [[Sackerl/CODEMAP#^s-b4cb0cc8e09b|placementHouseholdResponse]] (call), [[Sackerl/CODEMAP#^s-55b9ff45c723|receiptApiErrorResponse]] (call), [[Sackerl/CODEMAP#^s-624dc0c5c9e8|recipeApiErrorResponse]] (call), [[Sackerl/CODEMAP#^s-5da79d887ae3|shoppingListApiErrorResponse]] (call)
- **Calls / references**  No resolved dependencies

### resolveBearerToken

`apps/web/lib/api-auth.ts:50` · Web ^s-c3222f8eacb5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call)
- **Calls / references**  No resolved dependencies

### getWebAuthClient

`apps/web/lib/auth.ts:15` · Web ^s-2e112bdf27bc

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-51941f3bda5d|createSackerlAuthClient]] (call)

### readCreateItemBatchBody

`apps/web/lib/item-payload.ts:195` · Web ^s-3f3ca35fe995

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a7c6e8c9806b|requireRecord]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (argument reference)

### readCreateItemBody

`apps/web/lib/item-payload.ts:172` · Web ^s-4efcbd116c1e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call), [[Sackerl/CODEMAP#^s-3f3ca35fe995|readCreateItemBatchBody]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a7c6e8c9806b|requireRecord]] (call), [[Sackerl/CODEMAP#^s-5b3117be6bae|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-8b010367b18e|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-8527937adc80|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-f38e777762d4|readRequiredNumber]] (call)

**Test references**  `apps/web/lib/item-payload.test.ts:15`

### readExpiryDeclaration

`apps/web/lib/item-payload.ts:118` · Web ^s-b8a75e111b2e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call), [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-8527937adc80|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-9540cc50843f|isDeclarableExpiryFactSource]] (call), [[Sackerl/CODEMAP#^s-e8149b057043|readOptionalNullableNumber]] (call), [[Sackerl/CODEMAP#^s-8b010367b18e|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-5b3117be6bae|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-bb7865d2bb0a|isExpiryPrintedMarking]] (call)

### readOptionalNullableNumber

`apps/web/lib/item-payload.ts:90` · Web ^s-e8149b057043

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNullableString

`apps/web/lib/item-payload.ts:52` · Web ^s-8b010367b18e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call), [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNumber

`apps/web/lib/item-payload.ts:76` · Web ^s-c7dbfef74c91

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalString

`apps/web/lib/item-payload.ts:38` · Web ^s-5b3117be6bae

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call), [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredNumber

`apps/web/lib/item-payload.ts:66` · Web ^s-f38e777762d4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredString

`apps/web/lib/item-payload.ts:28` · Web ^s-8527937adc80

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readUpdateItemBody

`apps/web/lib/item-payload.ts:205` · Web ^s-a83d16ee5951

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a7c6e8c9806b|requireRecord]] (call), [[Sackerl/CODEMAP#^s-5b3117be6bae|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-8b010367b18e|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-c7dbfef74c91|readOptionalNumber]] (call)

**Test references**  `apps/web/lib/item-payload.test.ts:18`

### requireRecord

`apps/web/lib/item-payload.ts:20` · Web ^s-a7c6e8c9806b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4efcbd116c1e|readCreateItemBody]] (call), [[Sackerl/CODEMAP#^s-3f3ca35fe995|readCreateItemBatchBody]] (call), [[Sackerl/CODEMAP#^s-a83d16ee5951|readUpdateItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### getRequestHousehold

`apps/web/lib/items.ts:21` · Web ^s-e6354f279995

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call), [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call), [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call), [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call), [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### getWebItemsClient

`apps/web/lib/items.ts:15` · Web ^s-aa93d2c8df17

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d4e88fb1606f|createSackerlItemsClient]] (call)

### itemApiErrorResponse

`apps/web/lib/items.ts:29` · Web ^s-996eaa5c174e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### getWebProfileClient

`apps/web/lib/profile.ts:7` · Web ^s-0e1f42276ebf

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-30ed3c1c559c|GET]] (call), [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call), [[Sackerl/CODEMAP#^s-c4924cb5b8f9|GET]] (call), [[Sackerl/CODEMAP#^s-cd4f8d64d05f|PATCH]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-010f45066c7f|createSackerlProfileClient]] (call)

### assertParsedItems

`apps/web/lib/receipt-parsing.ts:178` · Web ^s-69c4f15aaa46

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### extractText

`apps/web/lib/receipt-parsing.ts:44` · Web ^s-fbd1c3ff1659

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-fa677c3cf362|normaliseOverrideText]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### markReceiptFailed

`apps/web/lib/receipt-parsing.ts:128` · Web ^s-61ffaa34136c

- **Pipelines**  [[pipelines/parse-receipt]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call)

### normaliseOverrideText

`apps/web/lib/receipt-parsing.ts:160` · Web ^s-fa677c3cf362

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fbd1c3ff1659|extractText]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readReceiptParseJobBody

`apps/web/lib/receipt-parsing.ts:62` · Web ^s-11216f507b8d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `apps/web/lib/receipt-parsing.test.ts:76`

### resolveReceiptTextProvider

`apps/web/lib/receipt-parsing.ts:146` · Web ^s-0d6f0c5e738b

- **Pipelines**  [[pipelines/parse-receipt]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### runReceiptParseJob

`apps/web/lib/receipt-parsing.ts:85` · Web ^s-74590945c56c

- **Pipelines**  [[pipelines/parse-receipt]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-0d6f0c5e738b|resolveReceiptTextProvider]] (call), [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call), [[Sackerl/CODEMAP#^s-69c4f15aaa46|assertParsedItems]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-61ffaa34136c|markReceiptFailed]] (call)

**Test references**  `apps/web/lib/receipt-parsing.test.ts:83`

### readCreateReceiptBody

`apps/web/lib/receipt-payload.ts:67` · Web ^s-e1b22b4c4102

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-797c2b90470e|requireRecord]] (call), [[Sackerl/CODEMAP#^s-f5f5ea54b65b|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-4319a3aa406b|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-e1dc084d89c5|readOptionalNullableNumber]] (call), [[Sackerl/CODEMAP#^s-036a12e562f5|readRequiredString]] (call)

### readOptionalNullableNumber

`apps/web/lib/receipt-payload.ts:53` · Web ^s-e1dc084d89c5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNullableString

`apps/web/lib/receipt-payload.ts:39` · Web ^s-4319a3aa406b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalString

`apps/web/lib/receipt-payload.ts:25` · Web ^s-f5f5ea54b65b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredString

`apps/web/lib/receipt-payload.ts:15` · Web ^s-036a12e562f5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### requireRecord

`apps/web/lib/receipt-payload.ts:7` · Web ^s-797c2b90470e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e1b22b4c4102|readCreateReceiptBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readPositiveQueryInteger

`apps/web/lib/receipt-placement-payload.ts:64` · Web ^s-1662fa1a4ef5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4e71dbefab14|readReceiptPlacementPageParams]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### readReceiptPlacementCommandBody

`apps/web/lib/receipt-placement-payload.ts:7` · Web ^s-8fb48b69ea97

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call)

**Test references**  `apps/web/lib/receipt-placement-payload.test.ts:20`

### readReceiptPlacementPageParams

`apps/web/lib/receipt-placement-payload.ts:38` · Web ^s-4e71dbefab14

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-1662fa1a4ef5|readPositiveQueryInteger]] (call)

**Test references**  `apps/web/lib/receipt-placement-payload.test.ts:62`

### readReceiptPlacementStatusKey

`apps/web/lib/receipt-placement-payload.ts:11` · Web ^s-f16e088c559e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd3eb8ea10cb|readReceiptPlacementStatusQuery]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### readReceiptPlacementStatusQuery

`apps/web/lib/receipt-placement-payload.ts:23` · Web ^s-fd3eb8ea10cb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-f16e088c559e|readReceiptPlacementStatusKey]] (call)

**Test references**  `apps/web/lib/receipt-placement-payload.test.ts:59`

### getPlacementRequestContext

`apps/web/lib/receipt-placement.ts:11` · Web ^s-44e506e4e79d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-8359e1a737a3|placementAuthResponse]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call), [[Sackerl/CODEMAP#^s-b4cb0cc8e09b|placementHouseholdResponse]] (call)

### placementAuthResponse

`apps/web/lib/receipt-placement.ts:89` · Web ^s-8359e1a737a3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-b4cb0cc8e09b|placementHouseholdResponse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### placementHouseholdResponse

`apps/web/lib/receipt-placement.ts:98` · Web ^s-b4cb0cc8e09b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c5bb5acbe677|withNoStore]] (call), [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call), [[Sackerl/CODEMAP#^s-8359e1a737a3|placementAuthResponse]] (call)

### receiptPlacementApiErrorResponse

`apps/web/lib/receipt-placement.ts:46` · Web ^s-00fa229c01a8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### withNoStore

`apps/web/lib/receipt-placement.ts:36` · Web ^s-c5bb5acbe677

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call), [[Sackerl/CODEMAP#^s-44e506e4e79d|getPlacementRequestContext]] (call), [[Sackerl/CODEMAP#^s-8359e1a737a3|placementAuthResponse]] (call), [[Sackerl/CODEMAP#^s-b4cb0cc8e09b|placementHouseholdResponse]] (call)
- **Calls / references**  No resolved dependencies

### readOptionalString

`apps/web/lib/receipt-review-payload.ts:55` · Web ^s-032c23f9e48d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredBoolean

`apps/web/lib/receipt-review-payload.ts:45` · Web ^s-dd737028f3e8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredLine

`apps/web/lib/receipt-review-payload.ts:69` · Web ^s-74050ff8e6d4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-032c23f9e48d|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-be7a49ddc56a|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-dd737028f3e8|readRequiredBoolean]] (call), [[Sackerl/CODEMAP#^s-7e5a095661e5|readRequiredNumber]] (call), [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call)

### readRequiredNumber

`apps/web/lib/receipt-review-payload.ts:35` · Web ^s-7e5a095661e5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call), [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredString

`apps/web/lib/receipt-review-payload.ts:25` · Web ^s-be7a49ddc56a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call), [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readSaveReceiptReviewBody

`apps/web/lib/receipt-review-payload.ts:112` · Web ^s-9bc8dcae91a8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-02ef708ed94f|requireRecord]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-7e5a095661e5|readRequiredNumber]] (call), [[Sackerl/CODEMAP#^s-be7a49ddc56a|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call)

**Test references**  `apps/web/lib/receipt-review-payload.test.ts:19`

### requireRecord

`apps/web/lib/receipt-review-payload.ts:17` · Web ^s-02ef708ed94f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### getWebReceiptsClient

`apps/web/lib/receipts.ts:12` · Web ^s-a9102adb1a8c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call), [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call), [[Sackerl/CODEMAP#^s-61ffaa34136c|markReceiptFailed]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8c2d03b805c4|createSackerlReceiptsClient]] (call)

### receiptApiErrorResponse

`apps/web/lib/receipts.ts:18` · Web ^s-55b9ff45c723

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### getWebRecipesClient

`apps/web/lib/recipes.ts:18` · Web ^s-a1b74df1cc5a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0d4e02b77577|createSackerlRecipesClient]] (call)

### recipeApiErrorResponse

`apps/web/lib/recipes.ts:35` · Web ^s-624dc0c5c9e8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### readJsonBody

`apps/web/lib/request-json.ts:7` · Web ^s-c9304d1e7186

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call), [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call), [[Sackerl/CODEMAP#^s-cd4f8d64d05f|PATCH]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call), [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `apps/web/lib/request-json.test.ts:12`

### readCreateShoppingListBatchBody

`apps/web/lib/shopping-list-payload.ts:108` · Web ^s-fb18e5024500

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d89b904fb5bc|requireRecord]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (argument reference)

### readCreateShoppingListItemBody

`apps/web/lib/shopping-list-payload.ts:90` · Web ^s-87f5b5d28993

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-fb18e5024500|readCreateShoppingListBatchBody]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d89b904fb5bc|requireRecord]] (call), [[Sackerl/CODEMAP#^s-958ec39691d4|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-7dcbe59b196e|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-8bf4ad3c793f|readOptionalNumber]] (call), [[Sackerl/CODEMAP#^s-754ef37555b7|readRequiredString]] (call)

### readOptionalBoolean

`apps/web/lib/shopping-list-payload.ts:76` · Web ^s-85bafad33dec

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNullableString

`apps/web/lib/shopping-list-payload.ts:48` · Web ^s-958ec39691d4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalNumber

`apps/web/lib/shopping-list-payload.ts:62` · Web ^s-8bf4ad3c793f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readOptionalString

`apps/web/lib/shopping-list-payload.ts:34` · Web ^s-7dcbe59b196e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readRequiredString

`apps/web/lib/shopping-list-payload.ts:24` · Web ^s-754ef37555b7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### readUpdateShoppingListItemBody

`apps/web/lib/shopping-list-payload.ts:118` · Web ^s-7fef5b60cc85

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d89b904fb5bc|requireRecord]] (call), [[Sackerl/CODEMAP#^s-958ec39691d4|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-85bafad33dec|readOptionalBoolean]] (call), [[Sackerl/CODEMAP#^s-7dcbe59b196e|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-8bf4ad3c793f|readOptionalNumber]] (call)

### requireRecord

`apps/web/lib/shopping-list-payload.ts:16` · Web ^s-d89b904fb5bc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-87f5b5d28993|readCreateShoppingListItemBody]] (call), [[Sackerl/CODEMAP#^s-fb18e5024500|readCreateShoppingListBatchBody]] (call), [[Sackerl/CODEMAP#^s-7fef5b60cc85|readUpdateShoppingListItemBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### getWebShoppingListClient

`apps/web/lib/shopping-list.ts:12` · Web ^s-fe65198aead7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d0233430e913|createSackerlShoppingListClient]] (call)

### shoppingListApiErrorResponse

`apps/web/lib/shopping-list.ts:18` · Web ^s-5da79d887ae3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-dd6bbe65c50a|jsonResponse]] (call)

### assertSupabaseAuthConfig

`packages/api-client/src/auth.ts:99` · Client ^s-ecbfda5c1a3c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c171a6391e28|getRequestAuthContext]] (call), [[Sackerl/CODEMAP#^s-9273159e1374|createSackerlSupabaseClient]] (call), [[Sackerl/CODEMAP#^s-33b884079e1e|SackerlItemsClient.constructor]] (call), [[Sackerl/CODEMAP#^s-9c880d7a3b86|SackerlProfileClient.constructor]] (call), [[Sackerl/CODEMAP#^s-ecb8494b4df8|SackerlReceiptsClient.constructor]] (call), [[Sackerl/CODEMAP#^s-8fbf6b0e6259|SackerlRecipesClient.constructor]] (call), [[Sackerl/CODEMAP#^s-05ed5dbb9e15|SackerlShoppingListClient.constructor]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e411245e583a|validateSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-8875443fe3b0|SupabaseConfigError.constructor]] (call)

**Test references**  `packages/api-client/src/auth.test.ts:35`

### createSackerlAuthClient

`packages/api-client/src/auth.ts:182` · Client ^s-51941f3bda5d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-47b47b8c758c|getMobileAuthClient]] (call), [[Sackerl/CODEMAP#^s-2e112bdf27bc|getWebAuthClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e4c012d58a92|SackerlAuthClient.constructor]] (call), [[Sackerl/CODEMAP#^s-9273159e1374|createSackerlSupabaseClient]] (call)

### createSackerlSupabaseClient

`packages/api-client/src/auth.ts:111` · Client ^s-9273159e1374

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-51941f3bda5d|createSackerlAuthClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call)

### resolveAuthRouteState

`packages/api-client/src/auth.ts:189` · Client ^s-5acbe4d09391

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/auth.test.ts:43`

### SackerlAuthClient.constructor

`packages/api-client/src/auth.ts:136` · Client ^s-e4c012d58a92

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-51941f3bda5d|createSackerlAuthClient]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.getSession

`packages/api-client/src/auth.ts:140` · Client ^s-7bcc4681cf18

- **Pipelines**  [[pipelines/authenticate]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (call), [[Sackerl/CODEMAP#^s-7d9ae9fd0e37|AuthSessionProvider.value.refreshSession]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.onAuthStateChange

`packages/api-client/src/auth.ts:144` · Client ^s-f57580fc3c24

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.sendPasswordReset

`packages/api-client/src/auth.ts:171` · Client ^s-34bec57107dc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-317fa35e9956|AuthRoute.handleEmailSubmit]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.signInWithAppleIdentityToken

`packages/api-client/src/auth.ts:163` · Client ^s-06a106b730ce

- **Pipelines**  [[pipelines/authenticate]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-680e5c3632d2|signInWithApple]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.signInWithEmail

`packages/api-client/src/auth.ts:156` · Client ^s-9a33eb320d5c

- **Pipelines**  [[pipelines/authenticate]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-317fa35e9956|AuthRoute.handleEmailSubmit]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.signOut

`packages/api-client/src/auth.ts:177` · Client ^s-f7d9c40e387b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7eeffd930578|AuthSessionProvider.value.signOut]] (call)
- **Calls / references**  No resolved dependencies

### SackerlAuthClient.signUpWithEmail

`packages/api-client/src/auth.ts:148` · Client ^s-be505dd69fef

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-317fa35e9956|AuthRoute.handleEmailSubmit]] (call)
- **Calls / references**  No resolved dependencies

### SupabaseConfigError.constructor

`packages/api-client/src/auth.ts:61` · Client ^s-8875443fe3b0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call)
- **Calls / references**  No resolved dependencies

### trimmed

`packages/api-client/src/auth.ts:68` · Client ^s-d44e8884a7e5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e411245e583a|validateSupabaseAuthConfig]] (call)
- **Calls / references**  No resolved dependencies

### validateSupabaseAuthConfig

`packages/api-client/src/auth.ts:72` · Client ^s-e411245e583a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d44e8884a7e5|trimmed]] (call)

**Test references**  `packages/api-client/src/auth.test.ts:12`

### addDaysIsoDate

`packages/api-client/src/items.ts:636` · Client ^s-81dde090b457

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)
- **Calls / references**  No resolved dependencies

### addDaysToIsoDate

`packages/api-client/src/items.ts:643` · Client ^s-6d1a685d68eb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call)
- **Calls / references**  No resolved dependencies

### addMonths

`packages/api-client/src/items.ts:611` · Client ^s-6eca8a805c65

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call)
- **Calls / references**  No resolved dependencies

### addRemovalToStats

`packages/api-client/src/items.ts:870` · Client ^s-b16d66f246cd

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fec8a918841c|aggregateRemovalStats]] (call)
- **Calls / references**  No resolved dependencies

### aggregateRemovalStats

`packages/api-client/src/items.ts:882` · Client ^s-fec8a918841c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7398b0beeed0|createEmptyRemovalStatsMonth]] (call), [[Sackerl/CODEMAP#^s-b16d66f246cd|addRemovalToStats]] (call), [[Sackerl/CODEMAP#^s-9e664a863b63|percentDelta]] (call)

### buildExpiryDeclarationRow

`packages/api-client/src/items.ts:756` · Client ^s-0a3e852071e6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9540cc50843f|isDeclarableExpiryFactSource]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-def8bb48fb07|isExpiryFactSource]] (call), [[Sackerl/CODEMAP#^s-bb7865d2bb0a|isExpiryPrintedMarking]] (call), [[Sackerl/CODEMAP#^s-5e9b55854d20|validateExpiryFactId]] (call)

### clampPageSize

`packages/api-client/src/items.ts:570` · Client ^s-04e4de9e9ae5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-ae11119fc8be|SackerlItemsClient.listItemExpiryHistory]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cbdbfdcd430e|parsePositiveInteger]] (call)

### createEmptyRemovalStatsMonth

`packages/api-client/src/items.ts:853` · Client ^s-7398b0beeed0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fec8a918841c|aggregateRemovalStats]] (call)
- **Calls / references**  No resolved dependencies

### createSackerlItemsClient

`packages/api-client/src/items.ts:1469` · Client ^s-d4e88fb1606f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fcacdce6e990|getMobileItemsClient]] (call), [[Sackerl/CODEMAP#^s-aa93d2c8df17|getWebItemsClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-33b884079e1e|SackerlItemsClient.constructor]] (call)

**Test references**  `packages/api-client/src/items.test.ts:260`

### encodeQuery

`packages/api-client/src/items.ts:550` · Client ^s-08550e579b9c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### estimateExpiryDate

`packages/api-client/src/items.ts:664` · Client ^s-f4e0ec0602f7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-02e2e23c7256|estimateExpiryForHousehold]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ed9ae390ba20|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-acdadc64392d|todayIsoDate]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-6d1a685d68eb|addDaysToIsoDate]] (call), [[Sackerl/CODEMAP#^s-a9133c10c535|estimateExpiryDays]] (call)

**Test references**  `packages/api-client/src/items.test.ts:194`

### estimateExpiryDays

`packages/api-client/src/items.ts:656` · Client ^s-a9133c10c535

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-9009d459e66f|normaliseZoneKey]] (call), [[Sackerl/CODEMAP#^s-4e4844411332|isExpiryEstimateZoneKey]] (call)

**Test references**  `packages/api-client/src/items.test.ts:179`

### firstRow

`packages/api-client/src/items.ts:562` · Client ^s-969cca7aeb70

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a827aac2e28e|SackerlItemsClient.createItem]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call), [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)
- **Calls / references**  No resolved dependencies

### isDeclarableExpiryFactSource

`packages/api-client/src/items.ts:465` · Client ^s-9540cc50843f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call), [[Sackerl/CODEMAP#^s-d42de2214726|SackerlItemsClient.confirmItemExpiry]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:637`

### isExpiryEstimateZoneKey

`packages/api-client/src/items.ts:652` · Client ^s-4e4844411332

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a9133c10c535|estimateExpiryDays]] (call)
- **Calls / references**  No resolved dependencies

### isExpiryFactOrigin

`packages/api-client/src/items.ts:457` · Client ^s-c04701369f82

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:641`

### isExpiryFactSource

`packages/api-client/src/items.ts:453` · Client ^s-def8bb48fb07

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:636`

### isExpiryPrintedMarking

`packages/api-client/src/items.ts:461` · Client ^s-bb7865d2bb0a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:640`

### isItemCategoryId

`packages/api-client/src/items.ts:449` · Client ^s-ca65b733c0f7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-cb31f0687d52|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-e0f945f11d39|validateCategoryId]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:121`

### isItemQuantityUnit

`packages/api-client/src/items.ts:437` · Client ^s-cf4776baf09c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2b7985ac5c20|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-f0513f863e17|normaliseQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-6792f087ce07|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-59e20f899760|validateQuantityUnit]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:115`

### isItemRemovalReason

`packages/api-client/src/items.ts:445` · Client ^s-243b8ce6defc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5efe3d9bc71b|normaliseRemovalReason]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:119`

### isItemSource

`packages/api-client/src/items.ts:441` · Client ^s-029451cf6ec6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8f07bd2bf241|validateSource]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:117`

### isUnconfirmedExpiryEstimate

`packages/api-client/src/items.ts:476` · Client ^s-b08d534ef6bd

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:705`

### mapItemExpiryFactRow

`packages/api-client/src/items.ts:507` · Client ^s-af395f420d10

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae11119fc8be|SackerlItemsClient.listItemExpiryHistory]] (argument reference), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:752`

### mapItemExpiryProvenance

`packages/api-client/src/items.ts:495` · Client ^s-266e6ed76a86

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e594d48b8b2d|mapStockItemRow]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/items.test.ts:675`

### mapStockItemRow

`packages/api-client/src/items.ts:528` · Client ^s-e594d48b8b2d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (argument reference), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-266e6ed76a86|mapItemExpiryProvenance]] (call)

**Test references**  `packages/api-client/src/items.test.ts:127`

### mapStorageZoneRow

`packages/api-client/src/items.ts:484` · Client ^s-3aa584102e80

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (argument reference), [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)
- **Calls / references**  No resolved dependencies

### normaliseBaseUrl

`packages/api-client/src/items.ts:546` · Client ^s-fc3c18809350

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-33b884079e1e|SackerlItemsClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### normaliseDate

`packages/api-client/src/items.ts:586` · Client ^s-ed9ae390ba20

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseExpiresWithinDays

`packages/api-client/src/items.ts:574` · Client ^s-e7cbe97ab404

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseMonth

`packages/api-client/src/items.ts:601` · Client ^s-09c5b50ae69f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-acdadc64392d|todayIsoDate]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseRemovalReason

`packages/api-client/src/items.ts:618` · Client ^s-5efe3d9bc71b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-243b8ce6defc|isItemRemovalReason]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseZoneKey

`packages/api-client/src/items.ts:674` · Client ^s-9009d459e66f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a9133c10c535|estimateExpiryDays]] (call), [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### parsePositiveInteger

`packages/api-client/src/items.ts:566` · Client ^s-cbdbfdcd430e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-04e4de9e9ae5|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)
- **Calls / references**  No resolved dependencies

### parseTotalFromContentRange

`packages/api-client/src/items.ts:925` · Client ^s-325167ff1b88

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### percentDelta

`packages/api-client/src/items.ts:862` · Client ^s-9e664a863b63

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fec8a918841c|aggregateRemovalStats]] (call)
- **Calls / references**  No resolved dependencies

### readErrorMessage

`packages/api-client/src/items.ts:915` · Client ^s-fd9c2c4a013d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### SackerlItemsClient.clearItemExpiry

`packages/api-client/src/items.ts:1212` · Client ^s-44e45c32a92c

- **Pipelines**  [[pipelines/edit-stock]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call)

**Test references**  `packages/api-client/src/items.test.ts:1123`

### SackerlItemsClient.confirmItemExpiry

`packages/api-client/src/items.ts:1157` · Client ^s-d42de2214726

- **Pipelines**  [[pipelines/confirm-expiry]] #1
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-5e9b55854d20|validateExpiryFactId]] (call), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-9540cc50843f|isDeclarableExpiryFactSource]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call)

**Test references**  `packages/api-client/src/items.test.ts:959`

### SackerlItemsClient.constructor

`packages/api-client/src/items.ts:936` · Client ^s-33b884079e1e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d4e88fb1606f|createSackerlItemsClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-fc3c18809350|normaliseBaseUrl]] (call)

### SackerlItemsClient.createItem

`packages/api-client/src/items.ts:1012` · Client ^s-a827aac2e28e

- **Pipelines**  [[pipelines/add-item]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call), [[Sackerl/CODEMAP#^s-27f2e1242cf4|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call), [[Sackerl/CODEMAP#^s-969cca7aeb70|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `packages/api-client/src/items.test.ts:348`

### SackerlItemsClient.createItemRows

`packages/api-client/src/items.ts:1285` · Client ^s-ee571f763422

- **Pipelines**  [[pipelines/add-item]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-a827aac2e28e|SackerlItemsClient.createItem]] (call), [[Sackerl/CODEMAP#^s-b17251fb5942|SackerlItemsClient.createItemsBatch]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-80f8635cc972|validateName]] (call), [[Sackerl/CODEMAP#^s-2b7985ac5c20|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-2dc18bb0c0f4|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-8f07bd2bf241|validateSource]] (call), [[Sackerl/CODEMAP#^s-f8e481b7f5e2|SackerlItemsClient.resolveMutationZoneId]] (call), [[Sackerl/CODEMAP#^s-ed9ae390ba20|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call), [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-e594d48b8b2d|mapStockItemRow]] (argument reference)

### SackerlItemsClient.createItemsBatch

`packages/api-client/src/items.ts:1026` · Client ^s-b17251fb5942

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a501059cd806|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)

**Test references**  `packages/api-client/src/items.test.ts:397`

### SackerlItemsClient.deleteItem

`packages/api-client/src/items.ts:1141` · Client ^s-ca99b9591151

- **Pipelines**  [[pipelines/remove-item]] #2, [[pipelines/cook-recipe]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-7f773608f3fc|ExpiringRoute.removeItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call), [[Sackerl/CODEMAP#^s-2b1f2324068f|RecipeDetailRoute.handleCookedIt]] (call), [[Sackerl/CODEMAP#^s-3a03a45fddcd|DELETE]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-acdadc64392d|todayIsoDate]] (call)

**Test references**  `packages/api-client/src/items.test.ts:514`

### SackerlItemsClient.getActiveItemExpiryFact

`packages/api-client/src/items.ts:1247` · Client ^s-e87d77aad52d

- **Pipelines**  [[pipelines/confirm-expiry]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-d42de2214726|SackerlItemsClient.confirmItemExpiry]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-cecb739ca3fb|validateItemId]] (call), [[Sackerl/CODEMAP#^s-969cca7aeb70|firstRow]] (call), [[Sackerl/CODEMAP#^s-af395f420d10|mapItemExpiryFactRow]] (call)

### SackerlItemsClient.getRemovalStats

`packages/api-client/src/items.ts:1264` · Client ^s-9449b4a61ad3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-cda7fb73e255|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-09c5b50ae69f|normaliseMonth]] (call), [[Sackerl/CODEMAP#^s-6eca8a805c65|addMonths]] (call), [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-fec8a918841c|aggregateRemovalStats]] (call)

**Test references**  `packages/api-client/src/items.test.ts:549`

### SackerlItemsClient.getZoneByKey

`packages/api-client/src/items.ts:1373` · Client ^s-e3d2d5a5e5a4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-380a68dc57e9|SackerlItemsClient.resolveFilterZoneId]] (call), [[Sackerl/CODEMAP#^s-f8e481b7f5e2|SackerlItemsClient.resolveMutationZoneId]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9009d459e66f|normaliseZoneKey]] (call), [[Sackerl/CODEMAP#^s-969cca7aeb70|firstRow]] (call), [[Sackerl/CODEMAP#^s-3aa584102e80|mapStorageZoneRow]] (call)

### SackerlItemsClient.listItemExpiryHistory

`packages/api-client/src/items.ts:1232` · Client ^s-ae11119fc8be

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-cecb739ca3fb|validateItemId]] (call), [[Sackerl/CODEMAP#^s-04e4de9e9ae5|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-af395f420d10|mapItemExpiryFactRow]] (argument reference)

**Test references**  `packages/api-client/src/items.test.ts:1189`

### SackerlItemsClient.listItems

`packages/api-client/src/items.ts:957` · Client ^s-964648c2f130

- **Pipelines**  [[pipelines/load-home]] #4, [[pipelines/track-expiry]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-9b980dd275f8|loadAllExpiringItems]] (call), [[Sackerl/CODEMAP#^s-869a91590007|loadStorageCards]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-915728456881|loadAllZoneItems]] (call), [[Sackerl/CODEMAP#^s-55d3ec4ef7b6|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-cbdbfdcd430e|parsePositiveInteger]] (call), [[Sackerl/CODEMAP#^s-04e4de9e9ae5|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-380a68dc57e9|SackerlItemsClient.resolveFilterZoneId]] (call), [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-e7cbe97ab404|normaliseExpiresWithinDays]] (call), [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call), [[Sackerl/CODEMAP#^s-81dde090b457|addDaysIsoDate]] (call), [[Sackerl/CODEMAP#^s-e594d48b8b2d|mapStockItemRow]] (argument reference)

**Test references**  `packages/api-client/src/items.test.ts:263`

### SackerlItemsClient.listZones

`packages/api-client/src/items.ts:944` · Client ^s-700c15598679

- **Pipelines**  [[pipelines/load-home]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-f164f7dc5f16|ReceiptPlacementRoute.reloadZones]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-3aa584102e80|mapStorageZoneRow]] (argument reference)

### SackerlItemsClient.request

`packages/api-client/src/items.ts:1405` · Client ^s-d79a7b4dbb59

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-08550e579b9c|encodeQuery]] (call), [[Sackerl/CODEMAP#^s-fd9c2c4a013d|readErrorMessage]] (call), [[Sackerl/CODEMAP#^s-325167ff1b88|parseTotalFromContentRange]] (call)

### SackerlItemsClient.requestRows

`packages/api-client/src/items.ts:1390` · Client ^s-ede48faf474f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ae11119fc8be|SackerlItemsClient.listItemExpiryHistory]] (call), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call), [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call), [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call)

### SackerlItemsClient.resolveFilterZoneId

`packages/api-client/src/items.ts:1333` · Client ^s-380a68dc57e9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)

### SackerlItemsClient.resolveMutationZoneId

`packages/api-client/src/items.ts:1351` · Client ^s-f8e481b7f5e2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-e3d2d5a5e5a4|SackerlItemsClient.getZoneByKey]] (call)

### SackerlItemsClient.updateItem

`packages/api-client/src/items.ts:1046` · Client ^s-fd644ae033c3

- **Pipelines**  [[pipelines/edit-stock]] #4, [[pipelines/remove-item]] #3, [[pipelines/track-expiry]] #6, [[pipelines/confirm-expiry]] #3, [[pipelines/cook-recipe]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-7714ec14e99d|ExpiringRoute.snoozeItem]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-8a2544933a25|PATCH]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-d42de2214726|SackerlItemsClient.confirmItemExpiry]] (call), [[Sackerl/CODEMAP#^s-44e45c32a92c|SackerlItemsClient.clearItemExpiry]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-cecb739ca3fb|validateItemId]] (call), [[Sackerl/CODEMAP#^s-80f8635cc972|validateName]] (call), [[Sackerl/CODEMAP#^s-2dc18bb0c0f4|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-2b7985ac5c20|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-f8e481b7f5e2|SackerlItemsClient.resolveMutationZoneId]] (call), [[Sackerl/CODEMAP#^s-ed9ae390ba20|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-5efe3d9bc71b|normaliseRemovalReason]] (call), [[Sackerl/CODEMAP#^s-8f07bd2bf241|validateSource]] (call), [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-ede48faf474f|SackerlItemsClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-969cca7aeb70|firstRow]] (call), [[Sackerl/CODEMAP#^s-e594d48b8b2d|mapStockItemRow]] (call)

**Test references**  `packages/api-client/src/items.test.ts:506`

### todayIsoDate

`packages/api-client/src/items.ts:632` · Client ^s-acdadc64392d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-09c5b50ae69f|normaliseMonth]] (call), [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call), [[Sackerl/CODEMAP#^s-ca99b9591151|SackerlItemsClient.deleteItem]] (call)
- **Calls / references**  No resolved dependencies

### validateCategoryId

`packages/api-client/src/items.ts:726` · Client ^s-3f8ff3a196f0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a9133c10c535|estimateExpiryDays]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ca65b733c0f7|isItemCategoryId]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateExpiryFactId

`packages/api-client/src/items.ts:742` · Client ^s-5e9b55854d20

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call), [[Sackerl/CODEMAP#^s-d42de2214726|SackerlItemsClient.confirmItemExpiry]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateHouseholdId

`packages/api-client/src/items.ts:684` · Client ^s-5c2e53b58c48

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-700c15598679|SackerlItemsClient.listZones]] (call), [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]] (call), [[Sackerl/CODEMAP#^s-b17251fb5942|SackerlItemsClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ae11119fc8be|SackerlItemsClient.listItemExpiryHistory]] (call), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call), [[Sackerl/CODEMAP#^s-9449b4a61ad3|SackerlItemsClient.getRemovalStats]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateItemId

`packages/api-client/src/items.ts:694` · Client ^s-cecb739ca3fb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ae11119fc8be|SackerlItemsClient.listItemExpiryHistory]] (call), [[Sackerl/CODEMAP#^s-e87d77aad52d|SackerlItemsClient.getActiveItemExpiryFact]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateName

`packages/api-client/src/items.ts:704` · Client ^s-80f8635cc972

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityUnit

`packages/api-client/src/items.ts:734` · Client ^s-2b7985ac5c20

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf4776baf09c|isItemQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityValue

`packages/api-client/src/items.ts:718` · Client ^s-2dc18bb0c0f4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateSource

`packages/api-client/src/items.ts:843` · Client ^s-8f07bd2bf241

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-ee571f763422|SackerlItemsClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-029451cf6ec6|isItemSource]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### ApiRequestError.constructor

`packages/api-client/src/profile.ts:99` · Client ^s-c2ace5fd70e5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-dd691b26a7c7|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-d0a2049d15a7|readOptionalJson]] (call), [[Sackerl/CODEMAP#^s-c8f1988e15c8|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-387b2b189c6f|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-9c57ad32f7c7|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-f82ae64bf33d|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-66b037555cb2|readOptionalIntegerParam]] (call), [[Sackerl/CODEMAP#^s-889221ab63ef|readOptionalNumberParam]] (call), [[Sackerl/CODEMAP#^s-a7c6e8c9806b|requireRecord]] (call), [[Sackerl/CODEMAP#^s-8527937adc80|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-5b3117be6bae|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-8b010367b18e|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-f38e777762d4|readRequiredNumber]] (call), [[Sackerl/CODEMAP#^s-c7dbfef74c91|readOptionalNumber]] (call), [[Sackerl/CODEMAP#^s-e8149b057043|readOptionalNullableNumber]] (call), [[Sackerl/CODEMAP#^s-b8a75e111b2e|readExpiryDeclaration]] (call), [[Sackerl/CODEMAP#^s-3f3ca35fe995|readCreateItemBatchBody]] (call), [[Sackerl/CODEMAP#^s-fbd1c3ff1659|extractText]] (call), [[Sackerl/CODEMAP#^s-11216f507b8d|readReceiptParseJobBody]] (call), [[Sackerl/CODEMAP#^s-0d6f0c5e738b|resolveReceiptTextProvider]] (call), [[Sackerl/CODEMAP#^s-fa677c3cf362|normaliseOverrideText]] (call), [[Sackerl/CODEMAP#^s-69c4f15aaa46|assertParsedItems]] (call), [[Sackerl/CODEMAP#^s-797c2b90470e|requireRecord]] (call), [[Sackerl/CODEMAP#^s-036a12e562f5|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-f5f5ea54b65b|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-4319a3aa406b|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-e1dc084d89c5|readOptionalNullableNumber]] (call), [[Sackerl/CODEMAP#^s-02ef708ed94f|requireRecord]] (call), [[Sackerl/CODEMAP#^s-be7a49ddc56a|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-7e5a095661e5|readRequiredNumber]] (call), [[Sackerl/CODEMAP#^s-dd737028f3e8|readRequiredBoolean]] (call), [[Sackerl/CODEMAP#^s-032c23f9e48d|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call), [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]] (call), [[Sackerl/CODEMAP#^s-c9304d1e7186|readJsonBody]] (call), [[Sackerl/CODEMAP#^s-d89b904fb5bc|requireRecord]] (call), [[Sackerl/CODEMAP#^s-754ef37555b7|readRequiredString]] (call), [[Sackerl/CODEMAP#^s-7dcbe59b196e|readOptionalString]] (call), [[Sackerl/CODEMAP#^s-958ec39691d4|readOptionalNullableString]] (call), [[Sackerl/CODEMAP#^s-8bf4ad3c793f|readOptionalNumber]] (call), [[Sackerl/CODEMAP#^s-85bafad33dec|readOptionalBoolean]] (call), [[Sackerl/CODEMAP#^s-fb18e5024500|readCreateShoppingListBatchBody]] (call), [[Sackerl/CODEMAP#^s-e7cbe97ab404|normaliseExpiresWithinDays]] (call), [[Sackerl/CODEMAP#^s-ed9ae390ba20|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-09c5b50ae69f|normaliseMonth]] (call), [[Sackerl/CODEMAP#^s-5efe3d9bc71b|normaliseRemovalReason]] (call), [[Sackerl/CODEMAP#^s-f4e0ec0602f7|estimateExpiryDate]] (call), [[Sackerl/CODEMAP#^s-9009d459e66f|normaliseZoneKey]] (call), [[Sackerl/CODEMAP#^s-5c2e53b58c48|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-cecb739ca3fb|validateItemId]] (call), [[Sackerl/CODEMAP#^s-80f8635cc972|validateName]] (call), [[Sackerl/CODEMAP#^s-2dc18bb0c0f4|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-3f8ff3a196f0|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-2b7985ac5c20|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-5e9b55854d20|validateExpiryFactId]] (call), [[Sackerl/CODEMAP#^s-0a3e852071e6|buildExpiryDeclarationRow]] (call), [[Sackerl/CODEMAP#^s-8f07bd2bf241|validateSource]] (call), [[Sackerl/CODEMAP#^s-a827aac2e28e|SackerlItemsClient.createItem]] (call), [[Sackerl/CODEMAP#^s-b17251fb5942|SackerlItemsClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-d42de2214726|SackerlItemsClient.confirmItemExpiry]] (call), [[Sackerl/CODEMAP#^s-f8e481b7f5e2|SackerlItemsClient.resolveMutationZoneId]] (call), [[Sackerl/CODEMAP#^s-d79a7b4dbb59|SackerlItemsClient.request]] (call), [[Sackerl/CODEMAP#^s-625ebb8059fa|normaliseCalendarTimeZone]] (call), [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-c17d3deaa2c8|SackerlProfileClient.updateHousehold]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-74d828616854|confidenceLevelForScore]] (call), [[Sackerl/CODEMAP#^s-543ee58718e3|normaliseReceiptLines]] (call), [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call), [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-fe38f405ada0|validateReceiptItemId]] (call), [[Sackerl/CODEMAP#^s-c693b4b11963|validateImageUrl]] (call), [[Sackerl/CODEMAP#^s-1985ba944452|normaliseReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-67fe21482812|normaliseCurrency]] (call), [[Sackerl/CODEMAP#^s-b88b220e641e|normaliseStoreName]] (call), [[Sackerl/CODEMAP#^s-cc11d48d4bf6|normaliseTotalCents]] (call), [[Sackerl/CODEMAP#^s-3201c0855fe8|normaliseMoneyCents]] (call), [[Sackerl/CODEMAP#^s-73b622931bf5|normaliseTimestamp]] (call), [[Sackerl/CODEMAP#^s-b4f926e8eb8f|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-d9a86560f8a9|normaliseVersion]] (call), [[Sackerl/CODEMAP#^s-fb6e541bff04|validateReceiptItemText]] (call), [[Sackerl/CODEMAP#^s-42d3488c0c1f|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-6792f087ce07|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-cb31f0687d52|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-32671304ac49|validateConfidenceLevel]] (call), [[Sackerl/CODEMAP#^s-2e77fedce0cf|validateIncluded]] (call), [[Sackerl/CODEMAP#^s-528f3155222f|validateReviewState]] (call), [[Sackerl/CODEMAP#^s-83d079e2bbb8|validateGenerationId]] (call), [[Sackerl/CODEMAP#^s-768e5ca919ad|validateClientLineId]] (call), [[Sackerl/CODEMAP#^s-9d81b2974936|validateReviewRevision]] (call), [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call), [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call), [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-d36f2b87bdf9|validateRecipeScoringDate]] (call), [[Sackerl/CODEMAP#^s-50471b3222cc|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-83b358c9dcf4|validateRecipeId]] (call), [[Sackerl/CODEMAP#^s-62475531011b|normaliseSuggestionLimit]] (call), [[Sackerl/CODEMAP#^s-471414fd83e7|normaliseMinimumScore]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call), [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-d319662485c1|validateShoppingListItemId]] (call), [[Sackerl/CODEMAP#^s-60509eccc379|validateName]] (call), [[Sackerl/CODEMAP#^s-5c672b8db29b|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-59e20f899760|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-e0f945f11d39|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-e09588660633|validateSource]] (call), [[Sackerl/CODEMAP#^s-1c0c34c00629|validateRecipeId]] (call), [[Sackerl/CODEMAP#^s-5a1b201f1265|normaliseTimestamp]] (call), [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-4d9240ff2091|SackerlShoppingListClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `apps/mobile/lib/receipt-placement.test.ts:400` · `apps/mobile/lib/receipt-review-screen.test.tsx:295` · `apps/web/app/receipts/[id]/items/route.test.ts:106` · `apps/web/app/receipts/[id]/placement/route.test.ts:142` · `apps/web/lib/receipt-parsing.test.ts:124`

### createSackerlProfileClient

`packages/api-client/src/profile.ts:508` · Client ^s-010f45066c7f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-fb6f37989700|getMobileProfileClient]] (call), [[Sackerl/CODEMAP#^s-0e1f42276ebf|getWebProfileClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9c880d7a3b86|SackerlProfileClient.constructor]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:73`

### encodeQuery

`packages/api-client/src/profile.ts:110` · Client ^s-27010f3cf55d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call)
- **Calls / references**  No resolved dependencies

### firstRow

`packages/api-client/src/profile.ts:122` · Client ^s-9c8f4af7c2db

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5a1f5b858ec0|SackerlProfileClient.getMe]] (call), [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-c17d3deaa2c8|SackerlProfileClient.updateHousehold]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call)
- **Calls / references**  No resolved dependencies

### isIanaTimeZone

`packages/api-client/src/profile.ts:158` · Client ^s-5049819e0025

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-625ebb8059fa|normaliseCalendarTimeZone]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/profile.test.ts:444`

### mapHousehold

`packages/api-client/src/profile.ts:182` · Client ^s-0bea938842a5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-03b1f74c7da6|mapHouseholdForUser]] (call), [[Sackerl/CODEMAP#^s-c17d3deaa2c8|SackerlProfileClient.updateHousehold]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call)
- **Calls / references**  No resolved dependencies

### mapHouseholdForUser

`packages/api-client/src/profile.ts:194` · Client ^s-03b1f74c7da6

- **Pipelines**  [[pipelines/ensure-household]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0bea938842a5|mapHousehold]] (call)

### mapUserProfile

`packages/api-client/src/profile.ts:149` · Client ^s-0a8c17ed1f41

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5a1f5b858ec0|SackerlProfileClient.getMe]] (call), [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call)
- **Calls / references**  No resolved dependencies

### normaliseBaseUrl

`packages/api-client/src/profile.ts:106` · Client ^s-f0ddbf9310c4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9c880d7a3b86|SackerlProfileClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### normaliseCalendarTimeZone

`packages/api-client/src/profile.ts:168` · Client ^s-625ebb8059fa

- **Pipelines**  [[pipelines/set-calendar]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-5049819e0025|isIanaTimeZone]] (call)

### normaliseHouseholdZones

`packages/api-client/src/profile.ts:198` · Client ^s-b7277a258c26

- **Pipelines**  [[pipelines/configure-zones]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call)
- **Calls / references**  No resolved dependencies

### normaliseLocale

`packages/api-client/src/profile.ts:126` · Client ^s-35a3325a0db7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-68119dbfcda7|resolveDeviceLocale]] (call)
- **Calls / references**  No resolved dependencies

### readErrorMessage

`packages/api-client/src/profile.ts:498` · Client ^s-993a9384b70a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call)
- **Calls / references**  No resolved dependencies

### resolveDeviceLocale

`packages/api-client/src/profile.ts:132` · Client ^s-68119dbfcda7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-35a3325a0db7|normaliseLocale]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:50`

### SackerlProfileClient.constructor

`packages/api-client/src/profile.ts:221` · Client ^s-9c880d7a3b86

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-010f45066c7f|createSackerlProfileClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-f0ddbf9310c4|normaliseBaseUrl]] (call)

### SackerlProfileClient.ensureHousehold

`packages/api-client/src/profile.ts:336` · Client ^s-b1449ad2a4d9

- **Pipelines**  [[pipelines/ensure-household]] #5, [[pipelines/configure-zones]] #4, [[pipelines/capture-receipt]] #3, [[pipelines/load-sample]] #2, [[pipelines/add-item]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call), [[Sackerl/CODEMAP#^s-f39b8c5839b0|ScanRoute.handleLoadSample]] (call), [[Sackerl/CODEMAP#^s-32ad3c9a6139|StockRoute.handleSaveItem]] (call), [[Sackerl/CODEMAP#^s-e9ba78cb14e6|StockRoute.removeSelectedItem]] (call), [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-35db5f40795f|AddItemRoute.handleSubmit]] (call), [[Sackerl/CODEMAP#^s-e81a1f527f9d|getHouseholdId]] (call), [[Sackerl/CODEMAP#^s-fefe1b252301|StorageZonesRoute.handleContinue]] (call), [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-f96b41faa2b5|ensure_household]] (RPC), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-03b1f74c7da6|mapHouseholdForUser]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:227`

### SackerlProfileClient.ensureMe

`packages/api-client/src/profile.ts:241` · Client ^s-08a69a1d036f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c4924cb5b8f9|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5a1f5b858ec0|SackerlProfileClient.getMe]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-68119dbfcda7|resolveDeviceLocale]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-0a8c17ed1f41|mapUserProfile]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:108`

### SackerlProfileClient.getHousehold

`packages/api-client/src/profile.ts:305` · Client ^s-47e9083eeefa

- **Pipelines**  [[pipelines/ensure-household]] #3, [[pipelines/set-calendar]] #2, [[pipelines/load-home]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-fea579a61cde|ExpiringRoute.loadExpiringItems]] (call), [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-9d08ef1e51a3|SettingsRoute.loadHousehold]] (call), [[Sackerl/CODEMAP#^s-c706ab084151|StockRoute.loadStockDetail]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call), [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]] (call), [[Sackerl/CODEMAP#^s-2b1f2324068f|RecipeDetailRoute.handleCookedIt]] (call), [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call), [[Sackerl/CODEMAP#^s-30ed3c1c559c|GET]] (call), [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call), [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-03b1f74c7da6|mapHouseholdForUser]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:128`

### SackerlProfileClient.getMe

`packages/api-client/src/profile.ts:229` · Client ^s-5a1f5b858ec0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-0a8c17ed1f41|mapUserProfile]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:75`

### SackerlProfileClient.requestRows

`packages/api-client/src/profile.ts:444` · Client ^s-031295644217

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5a1f5b858ec0|SackerlProfileClient.getMe]] (call), [[Sackerl/CODEMAP#^s-08a69a1d036f|SackerlProfileClient.ensureMe]] (call), [[Sackerl/CODEMAP#^s-fa99a921530c|SackerlProfileClient.updateMe]] (call), [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]] (call), [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (call), [[Sackerl/CODEMAP#^s-c17d3deaa2c8|SackerlProfileClient.updateHousehold]] (call), [[Sackerl/CODEMAP#^s-c6188ab936b0|SackerlProfileClient.updateHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-9a39ae2e9d36|SackerlProfileClient.updateHouseholdCalendar]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-27010f3cf55d|encodeQuery]] (call), [[Sackerl/CODEMAP#^s-993a9384b70a|readErrorMessage]] (call)

### SackerlProfileClient.updateHousehold

`packages/api-client/src/profile.ts:359` · Client ^s-c17d3deaa2c8

- **Pipelines**  [[pipelines/ensure-household]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-a3d67191b661|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-0bea938842a5|mapHousehold]] (call)

### SackerlProfileClient.updateHouseholdCalendar

`packages/api-client/src/profile.ts:419` · Client ^s-9a39ae2e9d36

- **Pipelines**  [[pipelines/set-calendar]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-0a72713bd0dd|SettingsRoute.saveCalendar]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-625ebb8059fa|normaliseCalendarTimeZone]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-0bea938842a5|mapHousehold]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:422`

### SackerlProfileClient.updateHouseholdZones

`packages/api-client/src/profile.ts:389` · Client ^s-c6188ab936b0

- **Pipelines**  [[pipelines/configure-zones]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-9a0c62df28c5|loadWritableZones]] (call), [[Sackerl/CODEMAP#^s-fefe1b252301|StorageZonesRoute.handleContinue]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b7277a258c26|normaliseHouseholdZones]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-0bea938842a5|mapHousehold]] (call)

**Test references**  `packages/api-client/src/profile.test.ts:315`

### SackerlProfileClient.updateMe

`packages/api-client/src/profile.ts:275` · Client ^s-fa99a921530c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-cd4f8d64d05f|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-68119dbfcda7|resolveDeviceLocale]] (call), [[Sackerl/CODEMAP#^s-031295644217|SackerlProfileClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-9c8f4af7c2db|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-0a8c17ed1f41|mapUserProfile]] (call)

### aliasSeedSize

`packages/api-client/src/receipt-aliases.ts:499` · Client ^s-a20eb70289b9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:287`

### applyBrand

`packages/api-client/src/receipt-aliases.ts:660` · Client ^s-3645f91fdd0f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9875649f9a18|matchReceiptAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f3c5ba439b4c|findBrand]] (call)

### applyCategoryOverrides

`packages/api-client/src/receipt-aliases.ts:595` · Client ^s-623a903dad43

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9875649f9a18|matchReceiptAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-0564edeec551|isExplicit]] (call), [[Sackerl/CODEMAP#^s-b1348a5e4084|isPreserved]] (call)

### c

`packages/api-client/src/receipt-aliases.ts:399` · Client ^s-b42301dc8014

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### candidateScore

`packages/api-client/src/receipt-aliases.ts:735` · Client ^s-dc58308797b1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-513e9e45b306|matchBaseAlias]] (call)
- **Calls / references**  No resolved dependencies

### collectCandidates

`packages/api-client/src/receipt-aliases.ts:687` · Client ^s-8f60fc0f32f3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-513e9e45b306|matchBaseAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-5c598732c2cb|collectCandidates.push]] (call), [[Sackerl/CODEMAP#^s-0df58eb94a2c|compoundHead]] (call)

### collectCandidates.isFlavourSpan

`packages/api-client/src/receipt-aliases.ts:689` · Client ^s-fe773f133b19

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5c598732c2cb|collectCandidates.push]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c4e0b22d2f5d|isFlavourToken]] (argument reference)

### collectCandidates.push

`packages/api-client/src/receipt-aliases.ts:691` · Client ^s-5c598732c2cb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8f60fc0f32f3|collectCandidates]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fe773f133b19|collectCandidates.isFlavourSpan]] (call)

### compoundHead

`packages/api-client/src/receipt-aliases.ts:543` · Client ^s-0df58eb94a2c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8f60fc0f32f3|collectCandidates]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-191c5ecee940|compoundModifier]] (call)

### compoundModifier

`packages/api-client/src/receipt-aliases.ts:557` · Client ^s-191c5ecee940

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0df58eb94a2c|compoundHead]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f47be51a0990|compoundModifier.known]] (argument reference)

### compoundModifier.known

`packages/api-client/src/receipt-aliases.ts:564` · Client ^s-f47be51a0990

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-191c5ecee940|compoundModifier]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c4e0b22d2f5d|isFlavourToken]] (call)

### findBrand

`packages/api-client/src/receipt-aliases.ts:579` · Client ^s-f3c5ba439b4c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3645f91fdd0f|applyBrand]] (call)
- **Calls / references**  No resolved dependencies

### foldGerman

`packages/api-client/src/receipt-aliases.ts:336` · Client ^s-44294f3db2d6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f4f1236ca3a7|isNonItemLine]] (call), [[Sackerl/CODEMAP#^s-135fbd4bc500|normalizeReceiptToken]] (call)
- **Calls / references**  No resolved dependencies

### isExplicit

`packages/api-client/src/receipt-aliases.ts:627` · Client ^s-0564edeec551

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-623a903dad43|applyCategoryOverrides]] (call)
- **Calls / references**  No resolved dependencies

### isFlavourToken

`packages/api-client/src/receipt-aliases.ts:184` · Client ^s-c4e0b22d2f5d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f47be51a0990|compoundModifier.known]] (call), [[Sackerl/CODEMAP#^s-fe773f133b19|collectCandidates.isFlavourSpan]] (argument reference), [[Sackerl/CODEMAP#^s-513e9e45b306|matchBaseAlias]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:279`

### isNonItemLine

`packages/api-client/src/receipt-aliases.ts:309` · Client ^s-f4f1236ca3a7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9875649f9a18|matchReceiptAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-44294f3db2d6|foldGerman]] (call)

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:146`

### isPreserved

`packages/api-client/src/receipt-aliases.ts:635` · Client ^s-b1348a5e4084

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-623a903dad43|applyCategoryOverrides]] (call)
- **Calls / references**  No resolved dependencies

### matchBaseAlias

`packages/api-client/src/receipt-aliases.ts:747` · Client ^s-513e9e45b306

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9875649f9a18|matchReceiptAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8f60fc0f32f3|collectCandidates]] (call), [[Sackerl/CODEMAP#^s-dc58308797b1|candidateScore]] (call), [[Sackerl/CODEMAP#^s-a9acd537e552|trigramSimilarity]] (call), [[Sackerl/CODEMAP#^s-c4e0b22d2f5d|isFlavourToken]] (call)

### matchReceiptAlias

`packages/api-client/src/receipt-aliases.ts:650` · Client ^s-9875649f9a18

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-135fbd4bc500|normalizeReceiptToken]] (call), [[Sackerl/CODEMAP#^s-f4f1236ca3a7|isNonItemLine]] (call), [[Sackerl/CODEMAP#^s-623a903dad43|applyCategoryOverrides]] (call), [[Sackerl/CODEMAP#^s-3645f91fdd0f|applyBrand]] (call), [[Sackerl/CODEMAP#^s-513e9e45b306|matchBaseAlias]] (call)

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:123` · `packages/api-client/src/sckrl-921-measure.test.ts:39`

### normalizeReceiptToken

`packages/api-client/src/receipt-aliases.ts:348` · Client ^s-135fbd4bc500

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9875649f9a18|matchReceiptAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-44294f3db2d6|foldGerman]] (call)

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:106`

### trigrams

`packages/api-client/src/receipt-aliases.ts:503` · Client ^s-7758018bd0fb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a9acd537e552|trigramSimilarity]] (call)
- **Calls / references**  No resolved dependencies

### trigramSimilarity

`packages/api-client/src/receipt-aliases.ts:515` · Client ^s-a9acd537e552

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-513e9e45b306|matchBaseAlias]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7758018bd0fb|trigrams]] (call)

### buildIsoDate

`packages/api-client/src/receipt-parsing.ts:191` · Client ^s-022eee1a941e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-a682bc24d5f6|parseDate]] (call)
- **Calls / references**  No resolved dependencies

### cleanName

`packages/api-client/src/receipt-parsing.ts:441` · Client ^s-76d28f61069d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ee49815770a9|inferStoreName]] (call), [[Sackerl/CODEMAP#^s-14148022813a|parseQuantity]] (call), [[Sackerl/CODEMAP#^s-2c55abe142d9|normaliseProductName]] (call)
- **Calls / references**  No resolved dependencies

### confidenceLevelForScore

`packages/api-client/src/receipt-parsing.ts:102` · Client ^s-74d828616854

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call), [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:14`

### inferCategoryId

`packages/api-client/src/receipt-parsing.ts:395` · Client ^s-1886506209e1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  No resolved dependencies

### inferCurrency

`packages/api-client/src/receipt-parsing.ts:140` · Client ^s-3a817d10cb41

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call)
- **Calls / references**  No resolved dependencies

### inferPurchasedOn

`packages/api-client/src/receipt-parsing.ts:158` · Client ^s-44e0ef0db462

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-a682bc24d5f6|parseDate]] (call)

### inferStoreName

`packages/api-client/src/receipt-parsing.ts:215` · Client ^s-ee49815770a9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-6b313848cb6f|shouldSkipMetadataLine]] (call), [[Sackerl/CODEMAP#^s-76d28f61069d|cleanName]] (call), [[Sackerl/CODEMAP#^s-40ccabc271c5|titleCase]] (call)

### inferTotalCents

`packages/api-client/src/receipt-parsing.ts:235` · Client ^s-0cc928ede309

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-64729312111a|parseTrailingMoney]] (call)

### isReceiptItemConfidenceLevel

`packages/api-client/src/receipt-parsing.ts:95` · Client ^s-17aeb083f428

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32671304ac49|validateConfidenceLevel]] (call)
- **Calls / references**  No resolved dependencies

### moneyToCents

`packages/api-client/src/receipt-parsing.ts:316` · Client ^s-7b543feb54a2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-64729312111a|parseTrailingMoney]] (call)
- **Calls / references**  No resolved dependencies

### normaliseProductName

`packages/api-client/src/receipt-parsing.ts:383` · Client ^s-2c55abe142d9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-76d28f61069d|cleanName]] (call), [[Sackerl/CODEMAP#^s-40ccabc271c5|titleCase]] (call)

### normaliseQuantityUnit

`packages/api-client/src/receipt-parsing.ts:373` · Client ^s-f0513f863e17

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-14148022813a|parseQuantity]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf4776baf09c|isItemQuantityUnit]] (call)

### normaliseReceiptLines

`packages/api-client/src/receipt-parsing.ts:126` · Client ^s-543ee58718e3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### parseDate

`packages/api-client/src/receipt-parsing.ts:170` · Client ^s-a682bc24d5f6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-44e0ef0db462|inferPurchasedOn]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-022eee1a941e|buildIsoDate]] (call)

### parseLineItem

`packages/api-client/src/receipt-parsing.ts:251` · Client ^s-2c7f161beb6f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-6b313848cb6f|shouldSkipMetadataLine]] (call), [[Sackerl/CODEMAP#^s-64729312111a|parseTrailingMoney]] (call), [[Sackerl/CODEMAP#^s-14148022813a|parseQuantity]] (call), [[Sackerl/CODEMAP#^s-2c55abe142d9|normaliseProductName]] (call), [[Sackerl/CODEMAP#^s-1886506209e1|inferCategoryId]] (call), [[Sackerl/CODEMAP#^s-7c26d9810b84|scoreLineItem]] (call), [[Sackerl/CODEMAP#^s-74d828616854|confidenceLevelForScore]] (call)

### parseQuantity

`packages/api-client/src/receipt-parsing.ts:322` · Client ^s-14148022813a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-76d28f61069d|cleanName]] (call), [[Sackerl/CODEMAP#^s-bda2a90df15a|parseQuantityNumber]] (call), [[Sackerl/CODEMAP#^s-f0513f863e17|normaliseQuantityUnit]] (call)

### parseQuantityNumber

`packages/api-client/src/receipt-parsing.ts:367` · Client ^s-bda2a90df15a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-14148022813a|parseQuantity]] (call)
- **Calls / references**  No resolved dependencies

### parseReceiptText

`packages/api-client/src/receipt-parsing.ts:114` · Client ^s-386c2f7035ca

- **Pipelines**  [[pipelines/parse-receipt]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-543ee58718e3|normaliseReceiptLines]] (call), [[Sackerl/CODEMAP#^s-3a817d10cb41|inferCurrency]] (call), [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (argument reference), [[Sackerl/CODEMAP#^s-44e0ef0db462|inferPurchasedOn]] (call), [[Sackerl/CODEMAP#^s-ee49815770a9|inferStoreName]] (call), [[Sackerl/CODEMAP#^s-0cc928ede309|inferTotalCents]] (call)

**Test references**  `packages/api-client/src/receipt-parsing.test.ts:20` · `packages/api-client/src/sckrl-921-measure.test.ts:32`

### parseTrailingMoney

`packages/api-client/src/receipt-parsing.ts:301` · Client ^s-64729312111a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0cc928ede309|inferTotalCents]] (call), [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7b543feb54a2|moneyToCents]] (call)

### scoreLineItem

`packages/api-client/src/receipt-parsing.ts:405` · Client ^s-7c26d9810b84

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  No resolved dependencies

### shouldSkipMetadataLine

`packages/api-client/src/receipt-parsing.ts:297` · Client ^s-6b313848cb6f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ee49815770a9|inferStoreName]] (call), [[Sackerl/CODEMAP#^s-2c7f161beb6f|parseLineItem]] (call)
- **Calls / references**  No resolved dependencies

### titleCase

`packages/api-client/src/receipt-parsing.ts:450` · Client ^s-40ccabc271c5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ee49815770a9|inferStoreName]] (call), [[Sackerl/CODEMAP#^s-2c55abe142d9|normaliseProductName]] (call)
- **Calls / references**  No resolved dependencies

### invalidInput

`packages/api-client/src/receipt-placement.ts:131` · Client ^s-e87274d6a5fa

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b8e5557e5ca5|requireRecord]] (call), [[Sackerl/CODEMAP#^s-1b7e7d3061af|requireExactKeys]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### isGregorianDate

`packages/api-client/src/receipt-placement.ts:119` · Client ^s-ca16d666032d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call)
- **Calls / references**  No resolved dependencies

### normalizePlacementUuid

`packages/api-client/src/receipt-placement.ts:157` · Client ^s-16019759ea3b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call), [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-6cb4900c39f6|parseReceiptPlacementStatus]] (call), [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e87274d6a5fa|invalidInput]] (call)

### parseFinalizeReceiptPlacementResult

`packages/api-client/src/receipt-placement.ts:323` · Client ^s-9660c7c82fce

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b8e5557e5ca5|requireRecord]] (call), [[Sackerl/CODEMAP#^s-1b7e7d3061af|requireExactKeys]] (call), [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call)

### parseReceiptPlacement

`packages/api-client/src/receipt-placement.ts:209` · Client ^s-39f70307fc4d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9660c7c82fce|parseFinalizeReceiptPlacementResult]] (call), [[Sackerl/CODEMAP#^s-6cb4900c39f6|parseReceiptPlacementStatus]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b8e5557e5ca5|requireRecord]] (call), [[Sackerl/CODEMAP#^s-1b7e7d3061af|requireExactKeys]] (call), [[Sackerl/CODEMAP#^s-ca16d666032d|isGregorianDate]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call)

### parseReceiptPlacementErrorCode

`packages/api-client/src/receipt-placement.ts:366` · Client ^s-35dbcdc17915

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f7c97d544611|readPlacementApiError]] (call)
- **Calls / references**  No resolved dependencies

### parseReceiptPlacementStatus

`packages/api-client/src/receipt-placement.ts:338` · Client ^s-6cb4900c39f6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b8e5557e5ca5|requireRecord]] (call), [[Sackerl/CODEMAP#^s-1b7e7d3061af|requireExactKeys]] (call), [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call)

### ReceiptPlacementApiError.constructor

`packages/api-client/src/receipt-placement.ts:105` · Client ^s-794d0ba7cca3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e3e2104eeb30|finalizeWithFaultInjection]] (call), [[Sackerl/CODEMAP#^s-f16e088c559e|readReceiptPlacementStatusKey]] (call), [[Sackerl/CODEMAP#^s-fd3eb8ea10cb|readReceiptPlacementStatusQuery]] (call), [[Sackerl/CODEMAP#^s-4e71dbefab14|readReceiptPlacementPageParams]] (call), [[Sackerl/CODEMAP#^s-1662fa1a4ef5|readPositiveQueryInteger]] (call), [[Sackerl/CODEMAP#^s-e87274d6a5fa|invalidInput]] (call), [[Sackerl/CODEMAP#^s-b0608130baa8|requirePlacementPositiveInteger]] (call), [[Sackerl/CODEMAP#^s-f7c97d544611|readPlacementApiError]] (call), [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-71a23631f219|SackerlReceiptsClient.requestPlacementRpcJson]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `apps/mobile/lib/receipt-placement-screen.test.tsx:224` · `apps/mobile/lib/receipt-placement.test.ts:65` · `apps/web/app/receipts/[id]/placement/route.test.ts:98`

### requireExactKeys

`packages/api-client/src/receipt-placement.ts:143` · Client ^s-1b7e7d3061af

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-9660c7c82fce|parseFinalizeReceiptPlacementResult]] (call), [[Sackerl/CODEMAP#^s-6cb4900c39f6|parseReceiptPlacementStatus]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e87274d6a5fa|invalidInput]] (call)

### requireRecord

`packages/api-client/src/receipt-placement.ts:135` · Client ^s-b8e5557e5ca5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-39f70307fc4d|parseReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-9660c7c82fce|parseFinalizeReceiptPlacementResult]] (call), [[Sackerl/CODEMAP#^s-6cb4900c39f6|parseReceiptPlacementStatus]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e87274d6a5fa|invalidInput]] (call)

### validateReceiptPlacementCommandBody

`packages/api-client/src/receipt-placement.ts:165` · Client ^s-4e04b7ee5f1f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8fb48b69ea97|readReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b8e5557e5ca5|requireRecord]] (call), [[Sackerl/CODEMAP#^s-1b7e7d3061af|requireExactKeys]] (call), [[Sackerl/CODEMAP#^s-e87274d6a5fa|invalidInput]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call)

### buildReceiptReview

`packages/api-client/src/receipts.ts:988` · Client ^s-eab38b691530

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call)
- **Calls / references**  No resolved dependencies

### clampPageSize

`packages/api-client/src/receipts.ts:859` · Client ^s-55cf71738f68

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a7bdfde5db4|SackerlReceiptsClient.listPendingReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-575f9b0964ef|parsePositiveInteger]] (call)

### createSackerlReceiptsClient

`packages/api-client/src/receipts.ts:1726` · Client ^s-8c2d03b805c4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-733084a658ec|getMobileReceiptsClient]] (call), [[Sackerl/CODEMAP#^s-a9102adb1a8c|getWebReceiptsClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecb8494b4df8|SackerlReceiptsClient.constructor]] (call)

**Test references**  `apps/web/app/receipts/[id]/placement/route.test.ts:248` · `packages/api-client/src/receipts.test.ts:351`

### encodeQuery

`packages/api-client/src/receipts.ts:532` · Client ^s-81e6a83b4d13

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### isGregorianExpiryDate

`packages/api-client/src/receipts.ts:401` · Client ^s-a7fe9dd3bfb5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call)
- **Calls / references**  No resolved dependencies

### isReceiptItemExpiryState

`packages/api-client/src/receipts.ts:395` · Client ^s-f29f7cb9e0e0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:161`

### isReceiptItemReviewState

`packages/api-client/src/receipts.ts:385` · Client ^s-b4211e37141d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-528f3155222f|validateReviewState]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:157`

### isReceiptItemSource

`packages/api-client/src/receipts.ts:391` · Client ^s-f269ffafecd0

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:159`

### isReceiptReviewStatus

`packages/api-client/src/receipts.ts:381` · Client ^s-10780fffad65

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:155`

### isReceiptStatus

`packages/api-client/src/receipts.ts:377` · Client ^s-fff2a920d9b1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1985ba944452|normaliseReceiptStatus]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:153`

### isRecord

`packages/api-client/src/receipts.ts:879` · Client ^s-cf05370d67c8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8c39a866b2e7|readObject]] (call), [[Sackerl/CODEMAP#^s-f7c97d544611|readPlacementApiError]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call)
- **Calls / references**  No resolved dependencies

### mapReceiptItemRow

`packages/api-client/src/receipts.ts:469` · Client ^s-2a32f71ca56a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b8b33ea11e86|nullableNumber]] (call), [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call), [[Sackerl/CODEMAP#^s-649755cd619c|unresolvedFieldsForItem]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:198`

### mapReceiptReviewSnapshot

`packages/api-client/src/receipts.ts:524` · Client ^s-e083c6e97671

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-eab38b691530|buildReceiptReview]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (call), [[Sackerl/CODEMAP#^s-2a32f71ca56a|mapReceiptItemRow]] (argument reference)

**Test references**  `packages/api-client/src/receipts.test.ts:298`

### mapReceiptRow

`packages/api-client/src/receipts.ts:447` · Client ^s-07678b3a205d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call), [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-6a7bdfde5db4|SackerlReceiptsClient.listPendingReceiptReviews]] (argument reference), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (argument reference), [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/receipts.test.ts:231`

### normaliseBaseUrl

`packages/api-client/src/receipts.ts:528` · Client ^s-ea39cb2d7938

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ecb8494b4df8|SackerlReceiptsClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### normaliseCurrency

`packages/api-client/src/receipts.ts:608` · Client ^s-67fe21482812

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseDate

`packages/api-client/src/receipts.ts:675` · Client ^s-b4f926e8eb8f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseMoneyCents

`packages/api-client/src/receipts.ts:648` · Client ^s-3201c0855fe8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseOptionalReceiptStatus

`packages/api-client/src/receipts.ts:598` · Client ^s-f16c6946592c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-1985ba944452|normaliseReceiptStatus]] (call)

### normaliseReceiptStatus

`packages/api-client/src/receipts.ts:588` · Client ^s-1985ba944452

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f16c6946592c|normaliseOptionalReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fff2a920d9b1|isReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseStoreName

`packages/api-client/src/receipts.ts:618` · Client ^s-b88b220e641e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseTimestamp

`packages/api-client/src/receipts.ts:660` · Client ^s-73b622931bf5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseTotalCents

`packages/api-client/src/receipts.ts:636` · Client ^s-cc11d48d4bf6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseVersion

`packages/api-client/src/receipts.ts:690` · Client ^s-d9a86560f8a9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### nullableNumber

`packages/api-client/src/receipts.ts:896` · Client ^s-b8b33ea11e86

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2a32f71ca56a|mapReceiptItemRow]] (call)
- **Calls / references**  No resolved dependencies

### parsePositiveInteger

`packages/api-client/src/receipts.ts:855` · Client ^s-575f9b0964ef

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-55cf71738f68|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-6a7bdfde5db4|SackerlReceiptsClient.listPendingReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call)
- **Calls / references**  No resolved dependencies

### parseTotalFromContentRange

`packages/api-client/src/receipts.ts:890` · Client ^s-5044e1847ae7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### prepareParsedReceiptItemRow

`packages/api-client/src/receipts.ts:790` · Client ^s-08c1624d4134

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-74d828616854|confidenceLevelForScore]] (call), [[Sackerl/CODEMAP#^s-32671304ac49|validateConfidenceLevel]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-cb31f0687d52|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-3201c0855fe8|normaliseMoneyCents]] (call), [[Sackerl/CODEMAP#^s-fb6e541bff04|validateReceiptItemText]] (call), [[Sackerl/CODEMAP#^s-6792f087ce07|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-42d3488c0c1f|validateQuantityValue]] (call)

### prepareReviewLineRow

`packages/api-client/src/receipts.ts:812` · Client ^s-f07f62c7381b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (argument reference)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-cb31f0687d52|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-2e77fedce0cf|validateIncluded]] (call), [[Sackerl/CODEMAP#^s-fb6e541bff04|validateReceiptItemText]] (call), [[Sackerl/CODEMAP#^s-6792f087ce07|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-42d3488c0c1f|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-528f3155222f|validateReviewState]] (call), [[Sackerl/CODEMAP#^s-fe38f405ada0|validateReceiptItemId]] (call), [[Sackerl/CODEMAP#^s-768e5ca919ad|validateClientLineId]] (call), [[Sackerl/CODEMAP#^s-46c71ed40c05|validateReceiptLineExpiry]] (call)

### readErrorMessage

`packages/api-client/src/receipts.ts:900` · Client ^s-ae1bbfaba710

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call)
- **Calls / references**  No resolved dependencies

### readObject

`packages/api-client/src/receipts.ts:883` · Client ^s-8c39a866b2e7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf05370d67c8|isRecord]] (call)

### readPlacementApiError

`packages/api-client/src/receipts.ts:910` · Client ^s-f7c97d544611

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-71a23631f219|SackerlReceiptsClient.requestPlacementRpcJson]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf05370d67c8|isRecord]] (call), [[Sackerl/CODEMAP#^s-35dbcdc17915|parseReceiptPlacementErrorCode]] (call), [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### requirePlacementPositiveInteger

`packages/api-client/src/receipts.ts:863` · Client ^s-b0608130baa8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

### SackerlReceiptsClient.constructor

`packages/api-client/src/receipts.ts:1018` · Client ^s-ecb8494b4df8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8c2d03b805c4|createSackerlReceiptsClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-ea39cb2d7938|normaliseBaseUrl]] (call)

### SackerlReceiptsClient.createReceipt

`packages/api-client/src/receipts.ts:1026` · Client ^s-74a20325b8e7

- **Pipelines**  [[pipelines/capture-receipt]] #5, [[pipelines/load-sample]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-3dcdc0f04877|ScanRoute.createUploadedReceipt]] (call), [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] (call), [[Sackerl/CODEMAP#^s-d27589dd996c|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-67fe21482812|normaliseCurrency]] (call), [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-c693b4b11963|validateImageUrl]] (call), [[Sackerl/CODEMAP#^s-1985ba944452|normaliseReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-73b622931bf5|normaliseTimestamp]] (call), [[Sackerl/CODEMAP#^s-b88b220e641e|normaliseStoreName]] (call), [[Sackerl/CODEMAP#^s-cc11d48d4bf6|normaliseTotalCents]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:354`

### SackerlReceiptsClient.finalizeReceiptPlacement

`packages/api-client/src/receipts.ts:1108` · Client ^s-72cb19cb2d2d

- **Pipelines**  [[pipelines/place-receipt]] #6, [[pipelines/recover-placement]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-0629a1e4e887|ReceiptPlacementRoute.submit]] (call), [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-4e04b7ee5f1f|validateReceiptPlacementCommandBody]] (call), [[Sackerl/CODEMAP#^s-858075f43201|finalize_receipt_placement]] (RPC), [[Sackerl/CODEMAP#^s-f7c97d544611|readPlacementApiError]] (call), [[Sackerl/CODEMAP#^s-9660c7c82fce|parseFinalizeReceiptPlacementResult]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:979`

### SackerlReceiptsClient.getReceipt

`packages/api-client/src/receipts.ts:1350` · Client ^s-760f3836446b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call), [[Sackerl/CODEMAP#^s-13656e7f2011|SackerlReceiptsClient.replaceReceiptItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (call)

### SackerlReceiptsClient.getReceiptPlacement

`packages/api-client/src/receipts.ts:1224` · Client ^s-3edc7e9b5a66

- **Pipelines**  [[pipelines/recover-placement]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-eb3d3ead5211|ReceiptPlacementRoute.loadCommitted]] (call), [[Sackerl/CODEMAP#^s-36523bae5c7e|ReceiptPlacementRoute.checkStatus]] (call), [[Sackerl/CODEMAP#^s-6f2a2f157ce9|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-71a23631f219|SackerlReceiptsClient.requestPlacementRpcJson]] (call), [[Sackerl/CODEMAP#^s-eacfdd800780|get_receipt_placement]] (RPC), [[Sackerl/CODEMAP#^s-6cb4900c39f6|parseReceiptPlacementStatus]] (call), [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:1230`

### SackerlReceiptsClient.getReceiptReview

`packages/api-client/src/receipts.ts:1435` · Client ^s-b931771335be

- **Pipelines**  [[pipelines/load-sample]] #7, [[pipelines/resume-review]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-4ac729e67fcd|HomeRoute.resumeReceiptReview]] (call), [[Sackerl/CODEMAP#^s-2aeffcda7631|ReceiptPlacementRoute.load]] (call), [[Sackerl/CODEMAP#^s-6a1bc4b188f9|ReceiptReviewRoute.loadReview]] (call), [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] (call), [[Sackerl/CODEMAP#^s-c1f484f1c053|GET]] (call), [[Sackerl/CODEMAP#^s-ca084ff7a017|SackerlReceiptsClient.listReceiptItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-e61d34f22abd|get_receipt_review]] (RPC), [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:490`

### SackerlReceiptsClient.listPendingReceiptReviews

`packages/api-client/src/receipts.ts:1075` · Client ^s-6a7bdfde5db4

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-575f9b0964ef|parsePositiveInteger]] (call), [[Sackerl/CODEMAP#^s-55cf71738f68|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (argument reference)

**Test references**  `packages/api-client/src/receipts.test.ts:395`

### SackerlReceiptsClient.listReceiptItems

`packages/api-client/src/receipts.ts:1451` · Client ^s-ca084ff7a017

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call)

### SackerlReceiptsClient.listReceipts

`packages/api-client/src/receipts.ts:1313` · Client ^s-ac28d65c34b8

- **Pipelines**  [[pipelines/load-sample]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] (call), [[Sackerl/CODEMAP#^s-4b941b39d78a|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-575f9b0964ef|parsePositiveInteger]] (call), [[Sackerl/CODEMAP#^s-55cf71738f68|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-f16c6946592c|normaliseOptionalReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (argument reference)

**Test references**  `packages/api-client/src/receipts.test.ts:461`

### SackerlReceiptsClient.listUnplacedReceiptReviews

`packages/api-client/src/receipts.ts:1257` · Client ^s-1c4109910df0

- **Pipelines**  [[pipelines/resume-review]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-3c919db8b408|HomeRoute.refreshPendingReviews]] (call), [[Sackerl/CODEMAP#^s-17bbb2432ccc|HomeRoute.loadMorePendingReviews]] (call), [[Sackerl/CODEMAP#^s-63e40950abd8|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-16019759ea3b|normalizePlacementUuid]] (call), [[Sackerl/CODEMAP#^s-b0608130baa8|requirePlacementPositiveInteger]] (call), [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-71a23631f219|SackerlReceiptsClient.requestPlacementRpcJson]] (call), [[Sackerl/CODEMAP#^s-a805178a6263|list_unplaced_receipt_reviews]] (RPC), [[Sackerl/CODEMAP#^s-8c39a866b2e7|readObject]] (call), [[Sackerl/CODEMAP#^s-cf05370d67c8|isRecord]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:1237`

### SackerlReceiptsClient.markReceiptParseFailed

`packages/api-client/src/receipts.ts:1499` · Client ^s-dc907bbcc416

- **Pipelines**  [[pipelines/parse-receipt]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-61ffaa34136c|markReceiptFailed]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-dcf82caf18c2|mark_receipt_parse_failed]] (RPC), [[Sackerl/CODEMAP#^s-83d079e2bbb8|validateGenerationId]] (call), [[Sackerl/CODEMAP#^s-9d81b2974936|validateReviewRevision]] (call), [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:580`

### SackerlReceiptsClient.promoteReceiptParse

`packages/api-client/src/receipts.ts:1458` · Client ^s-81753287320b

- **Pipelines**  [[pipelines/load-sample]] #8, [[pipelines/parse-receipt]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] (call), [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] (call), [[Sackerl/CODEMAP#^s-13656e7f2011|SackerlReceiptsClient.replaceReceiptItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-9d81b2974936|validateReviewRevision]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]] (RPC), [[Sackerl/CODEMAP#^s-67fe21482812|normaliseCurrency]] (call), [[Sackerl/CODEMAP#^s-83d079e2bbb8|validateGenerationId]] (call), [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (argument reference), [[Sackerl/CODEMAP#^s-d9a86560f8a9|normaliseVersion]] (call), [[Sackerl/CODEMAP#^s-b4f926e8eb8f|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-b88b220e641e|normaliseStoreName]] (call), [[Sackerl/CODEMAP#^s-cc11d48d4bf6|normaliseTotalCents]] (call), [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:519`

### SackerlReceiptsClient.replaceReceiptItems

`packages/api-client/src/receipts.ts:1520` · Client ^s-13656e7f2011

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:772`

### SackerlReceiptsClient.request

`packages/api-client/src/receipts.ts:1660` · Client ^s-9fb092f9e77f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-6a7bdfde5db4|SackerlReceiptsClient.listPendingReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call), [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-81e6a83b4d13|encodeQuery]] (call), [[Sackerl/CODEMAP#^s-ae1bbfaba710|readErrorMessage]] (call), [[Sackerl/CODEMAP#^s-5044e1847ae7|parseTotalFromContentRange]] (call)

### SackerlReceiptsClient.requestPlacementRpcJson

`packages/api-client/src/receipts.ts:1623` · Client ^s-71a23631f219

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (call), [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-794d0ba7cca3|ReceiptPlacementApiError.constructor]] (call), [[Sackerl/CODEMAP#^s-f7c97d544611|readPlacementApiError]] (call)

### SackerlReceiptsClient.requestRpcJson

`packages/api-client/src/receipts.ts:1594` · Client ^s-f9ea6594bd00

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-ae1bbfaba710|readErrorMessage]] (call)

### SackerlReceiptsClient.saveReceiptReview

`packages/api-client/src/receipts.ts:1547` · Client ^s-b0c76619a982

- **Pipelines**  [[pipelines/review-receipt]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-1acc32fe1b86|ReceiptReviewRoute.handleSaveReview]] (call), [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-83d079e2bbb8|validateGenerationId]] (call), [[Sackerl/CODEMAP#^s-9d81b2974936|validateReviewRevision]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-fe38f405ada0|validateReceiptItemId]] (call), [[Sackerl/CODEMAP#^s-768e5ca919ad|validateClientLineId]] (call), [[Sackerl/CODEMAP#^s-f9ea6594bd00|SackerlReceiptsClient.requestRpcJson]] (call), [[Sackerl/CODEMAP#^s-940dc229ae6b|save_receipt_review]] (RPC), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (argument reference), [[Sackerl/CODEMAP#^s-e083c6e97671|mapReceiptReviewSnapshot]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:631`

### SackerlReceiptsClient.updateReceipt

`packages/api-client/src/receipts.ts:1368` · Client ^s-1724075f6ae3

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-600360c42d86|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-9121b322f8e5|validateReceiptId]] (call), [[Sackerl/CODEMAP#^s-73b622931bf5|normaliseTimestamp]] (call), [[Sackerl/CODEMAP#^s-b4f926e8eb8f|normaliseDate]] (call), [[Sackerl/CODEMAP#^s-67fe21482812|normaliseCurrency]] (call), [[Sackerl/CODEMAP#^s-1985ba944452|normaliseReceiptStatus]] (call), [[Sackerl/CODEMAP#^s-b88b220e641e|normaliseStoreName]] (call), [[Sackerl/CODEMAP#^s-cc11d48d4bf6|normaliseTotalCents]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-9fb092f9e77f|SackerlReceiptsClient.request]] (call), [[Sackerl/CODEMAP#^s-07678b3a205d|mapReceiptRow]] (call)

### unresolvedFieldsForItem

`packages/api-client/src/receipts.ts:958` · Client ^s-649755cd619c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2a32f71ca56a|mapReceiptItemRow]] (call)
- **Calls / references**  No resolved dependencies

### validateCategoryId

`packages/api-client/src/receipts.ts:730` · Client ^s-cb31f0687d52

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ca65b733c0f7|isItemCategoryId]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateClientLineId

`packages/api-client/src/receipts.ts:772` · Client ^s-768e5ca919ad

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateConfidenceLevel

`packages/api-client/src/receipts.ts:738` · Client ^s-32671304ac49

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-17aeb083f428|isReceiptItemConfidenceLevel]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateGenerationId

`packages/api-client/src/receipts.ts:762` · Client ^s-83d079e2bbb8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateHouseholdId

`packages/api-client/src/receipts.ts:544` · Client ^s-600360c42d86

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call), [[Sackerl/CODEMAP#^s-6a7bdfde5db4|SackerlReceiptsClient.listPendingReceiptReviews]] (call), [[Sackerl/CODEMAP#^s-ac28d65c34b8|SackerlReceiptsClient.listReceipts]] (call), [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateImageUrl

`packages/api-client/src/receipts.ts:574` · Client ^s-c693b4b11963

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74a20325b8e7|SackerlReceiptsClient.createReceipt]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateIncluded

`packages/api-client/src/receipts.ts:746` · Client ^s-2e77fedce0cf

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityUnit

`packages/api-client/src/receipts.ts:722` · Client ^s-6792f087ce07

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf4776baf09c|isItemQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityValue

`packages/api-client/src/receipts.ts:714` · Client ^s-42d3488c0c1f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateReceiptId

`packages/api-client/src/receipts.ts:554` · Client ^s-9121b322f8e5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-760f3836446b|SackerlReceiptsClient.getReceipt]] (call), [[Sackerl/CODEMAP#^s-1724075f6ae3|SackerlReceiptsClient.updateReceipt]] (call), [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (call), [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateReceiptItemId

`packages/api-client/src/receipts.ts:564` · Client ^s-fe38f405ada0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateReceiptItemText

`packages/api-client/src/receipts.ts:700` · Client ^s-fb6e541bff04

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-08c1624d4134|prepareParsedReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateReceiptLineExpiry

`packages/api-client/src/receipts.ts:416` · Client ^s-46c71ed40c05

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-74050ff8e6d4|readRequiredLine]] (call), [[Sackerl/CODEMAP#^s-2a32f71ca56a|mapReceiptItemRow]] (call), [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-f29f7cb9e0e0|isReceiptItemExpiryState]] (call), [[Sackerl/CODEMAP#^s-a7fe9dd3bfb5|isGregorianExpiryDate]] (call)

**Test references**  `packages/api-client/src/receipts.test.ts:168`

### validateReviewRevision

`packages/api-client/src/receipts.ts:782` · Client ^s-9d81b2974936

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (call), [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (call), [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateReviewState

`packages/api-client/src/receipts.ts:754` · Client ^s-528f3155222f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f07f62c7381b|prepareReviewLineRow]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b4211e37141d|isReceiptItemReviewState]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### assertCalendarTimeZone

`packages/api-client/src/recipes.ts:243` · Client ^s-48e60e884d2a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8fbf6b0e6259|SackerlRecipesClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### calendarDateInTimeZone

`packages/api-client/src/recipes.ts:259` · Client ^s-6274f2c7afa0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-02e2e23c7256|estimateExpiryForHousehold]] (call), [[Sackerl/CODEMAP#^s-ab6f8df0d601|SackerlRecipesClient.today]] (call)
- **Calls / references**  No resolved dependencies

### compareRecipeSuggestions

`packages/api-client/src/recipes.ts:527` · Client ^s-8a6774a9f347

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (argument reference)
- **Calls / references**  No resolved dependencies

### createSackerlRecipesClient

`packages/api-client/src/recipes.ts:536` · Client ^s-0d4e02b77577

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ae337ad477d7|getMobileRecipesClient]] (call), [[Sackerl/CODEMAP#^s-a1b74df1cc5a|getWebRecipesClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8fbf6b0e6259|SackerlRecipesClient.constructor]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:291`

### encodeQuery

`packages/api-client/src/recipes.ts:284` · Client ^s-08157a17d82a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call)
- **Calls / references**  No resolved dependencies

### ingredientMatchesStockItem

`packages/api-client/src/recipes.ts:175` · Client ^s-19b30ee91957

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b2fd66c5e8b3|normaliseIngredientWords]] (call), [[Sackerl/CODEMAP#^s-040c0940aafe|meaningfulWords]] (call), [[Sackerl/CODEMAP#^s-c8bb2db62389|phraseContains]] (call), [[Sackerl/CODEMAP#^s-a04e70ac91d2|isWordSubset]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:86`

### isValidIsoDate

`packages/api-client/src/recipes.ts:345` · Client ^s-ac04585fd5a2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d36f2b87bdf9|validateRecipeScoringDate]] (call), [[Sackerl/CODEMAP#^s-758c6f94e6cf|recipeStockItemIsEligibleForScoring]] (call)
- **Calls / references**  No resolved dependencies

### isWordSubset

`packages/api-client/src/recipes.ts:339` · Client ^s-a04e70ac91d2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-19b30ee91957|ingredientMatchesStockItem]] (call)
- **Calls / references**  No resolved dependencies

### mapRecipeRow

`packages/api-client/src/recipes.ts:114` · Client ^s-24dddedcae81

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (argument reference), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/recipes.test.ts:41`

### mapRecipeStockItemRow

`packages/api-client/src/recipes.ts:126` · Client ^s-13ad5b9f918b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0ae8c68f8986|SackerlRecipesClient.listActiveStockItems]] (argument reference)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/recipes.test.ts:63`

### meaningfulWords

`packages/api-client/src/recipes.ts:331` · Client ^s-040c0940aafe

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-19b30ee91957|ingredientMatchesStockItem]] (call)
- **Calls / references**  No resolved dependencies

### normaliseBaseUrl

`packages/api-client/src/recipes.ts:239` · Client ^s-967d60a5a9c5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8fbf6b0e6259|SackerlRecipesClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### normaliseIngredientWords

`packages/api-client/src/recipes.ts:296` · Client ^s-b2fd66c5e8b3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-19b30ee91957|ingredientMatchesStockItem]] (call), [[Sackerl/CODEMAP#^s-9707d08f697a|recipeSearchWords]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9b1a1bccac0a|singulariseIngredientWord]] (argument reference)

### normaliseMinimumScore

`packages/api-client/src/recipes.ts:397` · Client ^s-471414fd83e7

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### normaliseSuggestionLimit

`packages/api-client/src/recipes.ts:387` · Client ^s-62475531011b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### phraseContains

`packages/api-client/src/recipes.ts:335` · Client ^s-c8bb2db62389

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-19b30ee91957|ingredientMatchesStockItem]] (call)
- **Calls / references**  No resolved dependencies

### readErrorMessage

`packages/api-client/src/recipes.ts:407` · Client ^s-3344b1a91028

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call)
- **Calls / references**  No resolved dependencies

### recipeIsDinner

`packages/api-client/src/recipes.ts:230` · Client ^s-ebd7f42ff564

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32657f0a1dd5|recipeMatchesSuggestionFilter]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9707d08f697a|recipeSearchWords]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:246`

### recipeIsVegetarian

`packages/api-client/src/recipes.ts:226` · Client ^s-ac87898751aa

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-32657f0a1dd5|recipeMatchesSuggestionFilter]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-9707d08f697a|recipeSearchWords]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:244`

### recipeMatchesSuggestionFilter

`packages/api-client/src/recipes.ts:207` · Client ^s-32657f0a1dd5

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d27e780b2f5d|SuggestionsRoute.filteredSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ac87898751aa|recipeIsVegetarian]] (call), [[Sackerl/CODEMAP#^s-ebd7f42ff564|recipeIsDinner]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:241`

### recipeSearchWords

`packages/api-client/src/recipes.ts:307` · Client ^s-9707d08f697a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-ac87898751aa|recipeIsVegetarian]] (call), [[Sackerl/CODEMAP#^s-ebd7f42ff564|recipeIsDinner]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-b2fd66c5e8b3|normaliseIngredientWords]] (call)

### recipeStockItemIsEligibleForScoring

`packages/api-client/src/recipes.ts:363` · Client ^s-758c6f94e6cf

- **Pipelines**  [[pipelines/score-recipes]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ac04585fd5a2|isValidIsoDate]] (call)

### SackerlRecipesClient.constructor

`packages/api-client/src/recipes.ts:424` · Client ^s-8fbf6b0e6259

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-0d4e02b77577|createSackerlRecipesClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-48e60e884d2a|assertCalendarTimeZone]] (call), [[Sackerl/CODEMAP#^s-967d60a5a9c5|normaliseBaseUrl]] (call)

### SackerlRecipesClient.getSuggestion

`packages/api-client/src/recipes.ts:457` · Client ^s-43164b0377fc

- **Pipelines**  [[pipelines/score-recipes]] #5, [[pipelines/cook-recipe]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-99fb8f6d393a|RecipeDetailRoute.loadRecipeDetail]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-50471b3222cc|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-83b358c9dcf4|validateRecipeId]] (call), [[Sackerl/CODEMAP#^s-ab6f8df0d601|SackerlRecipesClient.today]] (call), [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] (call), [[Sackerl/CODEMAP#^s-24dddedcae81|mapRecipeRow]] (call), [[Sackerl/CODEMAP#^s-0ae8c68f8986|SackerlRecipesClient.listActiveStockItems]] (call)

**Test references**  `apps/mobile/lib/recipes.test.ts:48` · `packages/api-client/src/recipes.test.ts:509`

### SackerlRecipesClient.listActiveStockItems

`packages/api-client/src/recipes.ts:482` · Client ^s-0ae8c68f8986

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-13ad5b9f918b|mapRecipeStockItemRow]] (argument reference)

### SackerlRecipesClient.listSuggestions

`packages/api-client/src/recipes.ts:434` · Client ^s-738c9fc1a5ed

- **Pipelines**  [[pipelines/load-home]] #6, [[pipelines/score-recipes]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-970c8a490451|HomeRoute.loadDashboardHero]] (call), [[Sackerl/CODEMAP#^s-317e061e76db|SuggestionsRoute.loadSuggestions]] (call), [[Sackerl/CODEMAP#^s-7345b087b5ee|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-50471b3222cc|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-62475531011b|normaliseSuggestionLimit]] (call), [[Sackerl/CODEMAP#^s-471414fd83e7|normaliseMinimumScore]] (call), [[Sackerl/CODEMAP#^s-ab6f8df0d601|SackerlRecipesClient.today]] (call), [[Sackerl/CODEMAP#^s-7e576e867739|SackerlRecipesClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-0ae8c68f8986|SackerlRecipesClient.listActiveStockItems]] (call), [[Sackerl/CODEMAP#^s-8a6774a9f347|compareRecipeSuggestions]] (argument reference), [[Sackerl/CODEMAP#^s-24dddedcae81|mapRecipeRow]] (argument reference), [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] (call)

**Test references**  `apps/mobile/lib/recipes.test.ts:47` · `packages/api-client/src/recipes.test.ts:298`

### SackerlRecipesClient.requestRows

`packages/api-client/src/recipes.ts:499` · Client ^s-7e576e867739

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call), [[Sackerl/CODEMAP#^s-0ae8c68f8986|SackerlRecipesClient.listActiveStockItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-08157a17d82a|encodeQuery]] (call), [[Sackerl/CODEMAP#^s-3344b1a91028|readErrorMessage]] (call)

### SackerlRecipesClient.today

`packages/api-client/src/recipes.ts:495` · Client ^s-ab6f8df0d601

- **Pipelines**  [[pipelines/set-calendar]] #8, [[pipelines/score-recipes]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-6274f2c7afa0|calendarDateInTimeZone]] (call)

### scoreRecipeAgainstStock

`packages/api-client/src/recipes.ts:134` · Client ^s-953d4d082ed3

- **Pipelines**  [[pipelines/score-recipes]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-d36f2b87bdf9|validateRecipeScoringDate]] (call), [[Sackerl/CODEMAP#^s-758c6f94e6cf|recipeStockItemIsEligibleForScoring]] (call), [[Sackerl/CODEMAP#^s-19b30ee91957|ingredientMatchesStockItem]] (call)

**Test references**  `packages/api-client/src/recipes.test.ts:93`

### singulariseIngredientWord

`packages/api-client/src/recipes.ts:311` · Client ^s-9b1a1bccac0a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b2fd66c5e8b3|normaliseIngredientWords]] (argument reference)
- **Calls / references**  No resolved dependencies

### validateHouseholdId

`packages/api-client/src/recipes.ts:367` · Client ^s-50471b3222cc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|SackerlRecipesClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateRecipeId

`packages/api-client/src/recipes.ts:377` · Client ^s-83b358c9dcf4

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-43164b0377fc|SackerlRecipesClient.getSuggestion]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateRecipeScoringDate

`packages/api-client/src/recipes.ts:355` · Client ^s-d36f2b87bdf9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ac04585fd5a2|isValidIsoDate]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### archiveCutoffIso

`packages/api-client/src/shopping-list.ts:306` · Client ^s-2ba947ec33c2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-cb13362e0eac|SackerlShoppingListClient.filterExistingRecipeRows]] (call)
- **Calls / references**  No resolved dependencies

### clampPageSize

`packages/api-client/src/shopping-list.ts:195` · Client ^s-2fef6bc6deb6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ba7f5d34ef20|parsePositiveInteger]] (call)

### createSackerlShoppingListClient

`packages/api-client/src/shopping-list.ts:758` · Client ^s-d0233430e913

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-8679d3609ef1|getMobileShoppingListClient]] (call), [[Sackerl/CODEMAP#^s-fe65198aead7|getWebShoppingListClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-05ed5dbb9e15|SackerlShoppingListClient.constructor]] (call)

**Test references**  `packages/api-client/src/shopping-list.test.ts:87`

### encodeQuery

`packages/api-client/src/shopping-list.ts:175` · Client ^s-d2279c19fedb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call)
- **Calls / references**  No resolved dependencies

### firstRow

`packages/api-client/src/shopping-list.ts:187` · Client ^s-0430d0f6c414

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call)
- **Calls / references**  No resolved dependencies

### isShoppingListSource

`packages/api-client/src/shopping-list.ts:151` · Client ^s-75b0c067a83b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e09588660633|validateSource]] (call)
- **Calls / references**  No resolved dependencies

### mapReceiptSuggestions

`packages/api-client/src/shopping-list.ts:327` · Client ^s-3d2693156e8c

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-60509eccc379|validateName]] (call), [[Sackerl/CODEMAP#^s-8add4774bee2|normaliseSuggestionKey]] (call)

### mapShoppingListItemRow

`packages/api-client/src/shopping-list.ts:155` · Client ^s-43aba53eecf3

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (argument reference), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (argument reference), [[Sackerl/CODEMAP#^s-cb13362e0eac|SackerlShoppingListClient.filterExistingRecipeRows]] (argument reference)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/api-client/src/shopping-list.test.ts:38`

### normaliseBaseUrl

`packages/api-client/src/shopping-list.ts:171` · Client ^s-a8b4a9ce8a51

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-05ed5dbb9e15|SackerlShoppingListClient.constructor]] (call)
- **Calls / references**  No resolved dependencies

### normaliseSuggestionKey

`packages/api-client/src/shopping-list.ts:310` · Client ^s-8add4774bee2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-323d0dcb8ff5|recipeDedupeKey]] (call), [[Sackerl/CODEMAP#^s-3d2693156e8c|mapReceiptSuggestions]] (call)
- **Calls / references**  No resolved dependencies

### normaliseTimestamp

`packages/api-client/src/shopping-list.ts:289` · Client ^s-5a1b201f1265

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### parsePositiveInteger

`packages/api-client/src/shopping-list.ts:191` · Client ^s-ba7f5d34ef20

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-2fef6bc6deb6|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call)
- **Calls / references**  No resolved dependencies

### parseTotalFromContentRange

`packages/api-client/src/shopping-list.ts:368` · Client ^s-c0d883271519

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call)
- **Calls / references**  No resolved dependencies

### readErrorMessage

`packages/api-client/src/shopping-list.ts:358` · Client ^s-0448f9d7bb4a

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call)
- **Calls / references**  No resolved dependencies

### recipeDedupeKey

`packages/api-client/src/shopping-list.ts:317` · Client ^s-323d0dcb8ff5

- **Pipelines**  [[pipelines/add-missing-ingredients]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-cb13362e0eac|SackerlShoppingListClient.filterExistingRecipeRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-8add4774bee2|normaliseSuggestionKey]] (call)

### SackerlShoppingListClient.constructor

`packages/api-client/src/shopping-list.ts:379` · Client ^s-05ed5dbb9e15

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d0233430e913|createSackerlShoppingListClient]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ecbfda5c1a3c|assertSupabaseAuthConfig]] (call), [[Sackerl/CODEMAP#^s-a8b4a9ce8a51|normaliseBaseUrl]] (call)

### SackerlShoppingListClient.createItem

`packages/api-client/src/shopping-list.ts:425` · Client ^s-9e26954d6362

- **Pipelines**  [[pipelines/manage-shopping-list]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-89ceeaf76793|ShoppingListRoute.handleAddManual]] (call), [[Sackerl/CODEMAP#^s-e64dfd3041e4|ShoppingListRoute.handleAddSuggestion]] (call), [[Sackerl/CODEMAP#^s-5980c675aeab|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call), [[Sackerl/CODEMAP#^s-0430d0f6c414|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

**Test references**  `packages/api-client/src/shopping-list.test.ts:290`

### SackerlShoppingListClient.createItemRows

`packages/api-client/src/shopping-list.ts:571` · Client ^s-fa59049917e5

- **Pipelines**  [[pipelines/add-missing-ingredients]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-9e26954d6362|SackerlShoppingListClient.createItem]] (call), [[Sackerl/CODEMAP#^s-4d9240ff2091|SackerlShoppingListClient.createItemsBatch]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0f945f11d39|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-60509eccc379|validateName]] (call), [[Sackerl/CODEMAP#^s-59e20f899760|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-5c672b8db29b|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-1c0c34c00629|validateRecipeId]] (call), [[Sackerl/CODEMAP#^s-e09588660633|validateSource]] (call), [[Sackerl/CODEMAP#^s-cb13362e0eac|SackerlShoppingListClient.filterExistingRecipeRows]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-43aba53eecf3|mapShoppingListItemRow]] (argument reference)

### SackerlShoppingListClient.createItemsBatch

`packages/api-client/src/shopping-list.ts:439` · Client ^s-4d9240ff2091

- **Pipelines**  [[pipelines/add-missing-ingredients]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-8891435c58e2|RecipeDetailRoute.handleAddMissingToShoppingList]] (call), [[Sackerl/CODEMAP#^s-ac03104d6d50|POST]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)

**Test references**  `packages/api-client/src/shopping-list.test.ts:135`

### SackerlShoppingListClient.deleteItem

`packages/api-client/src/shopping-list.ts:526` · Client ^s-edc61f30e256

- **Pipelines**  [[pipelines/manage-shopping-list]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-2681355ff627|ShoppingListRoute.handleDeleteItem]] (call), [[Sackerl/CODEMAP#^s-8245f5041cf9|DELETE]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-d319662485c1|validateShoppingListItemId]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-0430d0f6c414|firstRow]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-43aba53eecf3|mapShoppingListItemRow]] (call)

### SackerlShoppingListClient.filterExistingRecipeRows

`packages/api-client/src/shopping-list.ts:604` · Client ^s-cb13362e0eac

- **Pipelines**  [[pipelines/add-missing-ingredients]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-323d0dcb8ff5|recipeDedupeKey]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-2ba947ec33c2|archiveCutoffIso]] (call), [[Sackerl/CODEMAP#^s-43aba53eecf3|mapShoppingListItemRow]] (argument reference)

### SackerlShoppingListClient.listItems

`packages/api-client/src/shopping-list.ts:387` · Client ^s-758f07200a18

- **Pipelines**  [[pipelines/manage-shopping-list]] #2
- **Used by**  [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call), [[Sackerl/CODEMAP#^s-0b1b9f118707|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-ba7f5d34ef20|parsePositiveInteger]] (call), [[Sackerl/CODEMAP#^s-2fef6bc6deb6|clampPageSize]] (call), [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call), [[Sackerl/CODEMAP#^s-2ba947ec33c2|archiveCutoffIso]] (call), [[Sackerl/CODEMAP#^s-43aba53eecf3|mapShoppingListItemRow]] (argument reference)

**Test references**  `packages/api-client/src/shopping-list.test.ts:90`

### SackerlShoppingListClient.listSuggestions

`packages/api-client/src/shopping-list.ts:554` · Client ^s-b3172cdf2eee

- **Pipelines**  [[pipelines/manage-shopping-list]] #4
- **Used by**  [[Sackerl/CODEMAP#^s-4a70de8e1a95|ShoppingListRoute.loadShoppingList]] (call), [[Sackerl/CODEMAP#^s-05478431e824|GET]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-ba7f5d34ef20|parsePositiveInteger]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-3d2693156e8c|mapReceiptSuggestions]] (call)

**Test references**  `packages/api-client/src/shopping-list.test.ts:261`

### SackerlShoppingListClient.request

`packages/api-client/src/shopping-list.ts:694` · Client ^s-3cc046c5ecdf

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-d2279c19fedb|encodeQuery]] (call), [[Sackerl/CODEMAP#^s-0448f9d7bb4a|readErrorMessage]] (call), [[Sackerl/CODEMAP#^s-c0d883271519|parseTotalFromContentRange]] (call)

### SackerlShoppingListClient.requestRows

`packages/api-client/src/shopping-list.ts:679` · Client ^s-9a2850f1b5aa

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call), [[Sackerl/CODEMAP#^s-cb13362e0eac|SackerlShoppingListClient.filterExistingRecipeRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-3cc046c5ecdf|SackerlShoppingListClient.request]] (call)

### SackerlShoppingListClient.updateItem

`packages/api-client/src/shopping-list.ts:459` · Client ^s-6a96555ec3c6

- **Pipelines**  [[pipelines/manage-shopping-list]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-58c0a1a04576|ShoppingListRoute.handleToggleItem]] (call), [[Sackerl/CODEMAP#^s-4482806b1225|PATCH]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7766da51239e|validateHouseholdId]] (call), [[Sackerl/CODEMAP#^s-d319662485c1|validateShoppingListItemId]] (call), [[Sackerl/CODEMAP#^s-60509eccc379|validateName]] (call), [[Sackerl/CODEMAP#^s-5c672b8db29b|validateQuantityValue]] (call), [[Sackerl/CODEMAP#^s-59e20f899760|validateQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-e0f945f11d39|validateCategoryId]] (call), [[Sackerl/CODEMAP#^s-e09588660633|validateSource]] (call), [[Sackerl/CODEMAP#^s-1c0c34c00629|validateRecipeId]] (call), [[Sackerl/CODEMAP#^s-5a1b201f1265|normaliseTimestamp]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call), [[Sackerl/CODEMAP#^s-9a2850f1b5aa|SackerlShoppingListClient.requestRows]] (call), [[Sackerl/CODEMAP#^s-0430d0f6c414|firstRow]] (call), [[Sackerl/CODEMAP#^s-43aba53eecf3|mapShoppingListItemRow]] (call)

**Test references**  `packages/api-client/src/shopping-list.test.ts:218`

### validateCategoryId

`packages/api-client/src/shopping-list.ts:253` · Client ^s-e0f945f11d39

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ca65b733c0f7|isItemCategoryId]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateHouseholdId

`packages/api-client/src/shopping-list.ts:199` · Client ^s-7766da51239e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-758f07200a18|SackerlShoppingListClient.listItems]] (call), [[Sackerl/CODEMAP#^s-4d9240ff2091|SackerlShoppingListClient.createItemsBatch]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call), [[Sackerl/CODEMAP#^s-b3172cdf2eee|SackerlShoppingListClient.listSuggestions]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateName

`packages/api-client/src/shopping-list.ts:219` · Client ^s-60509eccc379

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-3d2693156e8c|mapReceiptSuggestions]] (call), [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityUnit

`packages/api-client/src/shopping-list.ts:243` · Client ^s-59e20f899760

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-cf4776baf09c|isItemQuantityUnit]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateQuantityValue

`packages/api-client/src/shopping-list.ts:233` · Client ^s-5c672b8db29b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateRecipeId

`packages/api-client/src/shopping-list.ts:275` · Client ^s-1c0c34c00629

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateShoppingListItemId

`packages/api-client/src/shopping-list.ts:209` · Client ^s-d319662485c1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-edc61f30e256|SackerlShoppingListClient.deleteItem]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### validateSource

`packages/api-client/src/shopping-list.ts:265` · Client ^s-e09588660633

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-6a96555ec3c6|SackerlShoppingListClient.updateItem]] (call), [[Sackerl/CODEMAP#^s-fa59049917e5|SackerlShoppingListClient.createItemRows]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-75b0c067a83b|isShoppingListSource]] (call), [[Sackerl/CODEMAP#^s-c2ace5fd70e5|ApiRequestError.constructor]] (call)

### createNativeTypography

`packages/tokens/src/index.ts:367` · UI ^s-83ced1ceb48c

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-131fc289fec2|displayFace]] (call), [[Sackerl/CODEMAP#^s-d00ea2ba6a6b|sansFace]] (call)

### displayFace

`packages/tokens/src/index.ts:349` · UI ^s-131fc289fec2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-83ced1ceb48c|createNativeTypography]] (call)
- **Calls / references**  No resolved dependencies

### sansFace

`packages/tokens/src/index.ts:357` · UI ^s-d00ea2ba6a6b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-83ced1ceb48c|createNativeTypography]] (call)
- **Calls / references**  No resolved dependencies

### Icon

`packages/ui/src/icons.tsx:189` · UI ^s-cf78f3badb3e

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-4754f49de49a|DesignIconsPage]] (JSX), [[Sackerl/CODEMAP#^s-43b8cccc0b90|Button]] (JSX), [[Sackerl/CODEMAP#^s-5990b4766b6f|RoundIconButton]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ce2f3e9422d8|resolveIconName]] (call), [[Sackerl/CODEMAP#^s-17d34faad981|renderPrimitive]] (argument reference)

### renderPrimitive

`packages/ui/src/icons.tsx:168` · UI ^s-17d34faad981

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-cf78f3badb3e|Icon]] (argument reference)
- **Calls / references**  No resolved dependencies

### resolveIconName

`packages/ui/src/icons.tsx:160` · UI ^s-ce2f3e9422d8

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-f896c43eb871|TabIcon]] (call), [[Sackerl/CODEMAP#^s-cf78f3badb3e|Icon]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/ui/src/icons.test.ts:42`

### Logo

`packages/ui/src/logo.native.tsx:63` · UI ^s-10ab6aff5795

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-a0845695fc9f|Mark]] (JSX)

### Mark

`packages/ui/src/logo.native.tsx:26` · UI ^s-a0845695fc9f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-10ab6aff5795|Logo]] (JSX)
- **Calls / references**  No resolved dependencies

### Logo

`packages/ui/src/logo.tsx:69` · UI ^s-29e96f3176b9

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-eab5a67c69e3|SettingsRoute]] (JSX), [[Sackerl/CODEMAP#^s-d3098fb6b218|AuthRoute]] (JSX), [[Sackerl/CODEMAP#^s-d2d07d55606e|OnboardingRoute]] (JSX), [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX), [[Sackerl/CODEMAP#^s-8e832f775763|ScreenScaffold]] (JSX), [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-11d8b7a51a19|Mark]] (JSX)

### Mark

`packages/ui/src/logo.tsx:33` · UI ^s-11d8b7a51a19

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-12f015ec3ac2|HomeRoute]] (JSX), [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX), [[Sackerl/CODEMAP#^s-29e96f3176b9|Logo]] (JSX)
- **Calls / references**  No resolved dependencies

### degreeFromTilt

`packages/ui/src/paper-bag-data.ts:87` · UI ^s-7b7ae33dbf87

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-63321eeaf2f2|resolvePaperBagItem]] (call)
- **Calls / references**  No resolved dependencies

### resolveNativePaperBagColor

`packages/ui/src/paper-bag-data.ts:109` · UI ^s-82ea44dfe5ca

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-229d51596417|NativePaperBagItem]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/ui/src/primitives.test.ts:63`

### resolvePaperBagItem

`packages/ui/src/paper-bag-data.ts:91` · UI ^s-63321eeaf2f2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-229d51596417|NativePaperBagItem]] (call), [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-7b7ae33dbf87|degreeFromTilt]] (call)

**Test references**  `packages/ui/src/primitives.test.ts:57`

### degrees

`packages/ui/src/paper-bag.native.tsx:30` · UI ^s-3bf5b8a76967

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-229d51596417|NativePaperBagItem]] (call)
- **Calls / references**  No resolved dependencies

### NativePaperBagItem

`packages/ui/src/paper-bag.native.tsx:36` · UI ^s-229d51596417

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-5da8601c4a9a|PaperBag]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-63321eeaf2f2|resolvePaperBagItem]] (call), [[Sackerl/CODEMAP#^s-3bf5b8a76967|degrees]] (call), [[Sackerl/CODEMAP#^s-82ea44dfe5ca|resolveNativePaperBagColor]] (call)

### PaperBag

`packages/ui/src/paper-bag.native.tsx:121` · UI ^s-5da8601c4a9a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-229d51596417|NativePaperBagItem]] (JSX)

### PaperBag

`packages/ui/src/paper-bag.tsx:18` · UI ^s-49e3a864c2b1

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-d2d07d55606e|OnboardingRoute]] (JSX), [[Sackerl/CODEMAP#^s-367a47104308|StorageZonesRoute]] (JSX), [[Sackerl/CODEMAP#^s-8e832f775763|ScreenScaffold]] (JSX), [[Sackerl/CODEMAP#^s-cc531ffa9be0|DesignPaperBagPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ce73d5dbe886|svgId]] (call), [[Sackerl/CODEMAP#^s-63321eeaf2f2|resolvePaperBagItem]] (call)

### svgId

`packages/ui/src/paper-bag.tsx:12` · UI ^s-ce73d5dbe886

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-49e3a864c2b1|PaperBag]] (call)
- **Calls / references**  No resolved dependencies

### Avatar

`packages/ui/src/primitives.tsx:226` · UI ^s-e08cd9ce906b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call), [[Sackerl/CODEMAP#^s-fab808b79dfb|initialsFor]] (call)

### Button

`packages/ui/src/primitives.tsx:165` · UI ^s-43b8cccc0b90

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call), [[Sackerl/CODEMAP#^s-cf78f3badb3e|Icon]] (JSX)

### Card

`packages/ui/src/primitives.tsx:203` · UI ^s-4f5ab05a669d

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### CardFlat

`packages/ui/src/primitives.tsx:207` · UI ^s-6d2c30c2426f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### CardKraft

`packages/ui/src/primitives.tsx:211` · UI ^s-c85f7a3b5a36

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### Chip

`packages/ui/src/primitives.tsx:194` · UI ^s-cb7ab7385a71

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX), [[Sackerl/CODEMAP#^s-cc531ffa9be0|DesignPaperBagPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### classNames

`packages/ui/src/primitives.tsx:152` · UI ^s-e0c2c95ef824

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-43b8cccc0b90|Button]] (call), [[Sackerl/CODEMAP#^s-cb7ab7385a71|Chip]] (call), [[Sackerl/CODEMAP#^s-4f5ab05a669d|Card]] (call), [[Sackerl/CODEMAP#^s-6d2c30c2426f|CardFlat]] (call), [[Sackerl/CODEMAP#^s-c85f7a3b5a36|CardKraft]] (call), [[Sackerl/CODEMAP#^s-f0679933fdb0|Eyebrow]] (call), [[Sackerl/CODEMAP#^s-e08cd9ce906b|Avatar]] (call), [[Sackerl/CODEMAP#^s-5990b4766b6f|RoundIconButton]] (call), [[Sackerl/CODEMAP#^s-3092ff780733|Tile]] (call), [[Sackerl/CODEMAP#^s-4780cf566104|Zone]] (call), [[Sackerl/CODEMAP#^s-9fa70bfe00bc|ListRow]] (call)
- **Calls / references**  No resolved dependencies

### Eyebrow

`packages/ui/src/primitives.tsx:217` · UI ^s-f0679933fdb0

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### initialsFor

`packages/ui/src/primitives.tsx:156` · UI ^s-fab808b79dfb

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e08cd9ce906b|Avatar]] (call)
- **Calls / references**  No resolved dependencies

### ListRow

`packages/ui/src/primitives.tsx:304` · UI ^s-9fa70bfe00bc

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-4780cf566104|Zone]] (JSX), [[Sackerl/CODEMAP#^s-3092ff780733|Tile]] (JSX), [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### RoundIconButton

`packages/ui/src/primitives.tsx:239` · UI ^s-5990b4766b6f

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call), [[Sackerl/CODEMAP#^s-cf78f3badb3e|Icon]] (JSX)

### Tile

`packages/ui/src/primitives.tsx:262` · UI ^s-3092ff780733

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX), [[Sackerl/CODEMAP#^s-9fa70bfe00bc|ListRow]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### Zone

`packages/ui/src/primitives.tsx:283` · UI ^s-4780cf566104

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-c81da469f6c9|DesignComponentsPage]] (JSX), [[Sackerl/CODEMAP#^s-9fa70bfe00bc|ListRow]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-e0c2c95ef824|classNames]] (call)

### resolveProvenanceLabel

`packages/ui/src/provenance-data.ts:59` · UI ^s-ba95cc9683fd

- **Pipelines**  [[pipelines/label-expiry]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-2441552225a2|ProvenanceBadge]] (call), [[Sackerl/CODEMAP#^s-e3bb9b000e2a|ProvenanceBadge]] (call)
- **Calls / references**  No resolved dependencies

**Test references**  `packages/ui/src/provenance.test.ts:28`

### ProvenanceBadge

`packages/ui/src/provenance.native.tsx:12` · UI ^s-2441552225a2

- **Pipelines**  [[pipelines/label-expiry]] #7
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-ba95cc9683fd|resolveProvenanceLabel]] (call)

### ProvenanceBadge

`packages/ui/src/provenance.tsx:11` · UI ^s-e3bb9b000e2a

- **Pipelines**  [[pipelines/label-expiry]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-ae59f2c29648|AddItemRoute]] (JSX)
- **Calls / references**  [[Sackerl/CODEMAP#^s-ba95cc9683fd|resolveProvenanceLabel]] (call)

### handle_auth_user_created

`supabase/migrations/20260524211500_sckrl_009_profile_households.sql:91` · Postgres ^s-28bcebf9eefa

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### is_household_member

`supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:166` · Postgres ^s-113273a3193b

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-e61d34f22abd|get_receipt_review]] (SQL call), [[Sackerl/CODEMAP#^s-4b4b2261782d|save_receipt_review_before_311]] (SQL call), [[Sackerl/CODEMAP#^s-6875a8b9c220|promote_receipt_parse_before_311]] (SQL call), [[Sackerl/CODEMAP#^s-3dccb76c00f6|mark_receipt_parse_failed_before_311]] (SQL call)
- **Calls / references**  No resolved dependencies

### is_household_owner

`supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:181` · Postgres ^s-7fc354f4fd12

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### sync_household_zones

`supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:72` · Postgres ^s-a7f514528857

- **Pipelines**  [[pipelines/configure-zones]] #8
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-90bfe93f2817|zone_label_from_key]] (SQL call)

### zone_label_from_key

`supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:57` · Postgres ^s-90bfe93f2817

- **Pipelines**  [[pipelines/configure-zones]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-a7f514528857|sync_household_zones]] (SQL call)
- **Calls / references**  No resolved dependencies

### touch_shopping_list_item_updated_at

`supabase/migrations/20260612100000_sckrl_511_shopping_list.sql:26` · Postgres ^s-ea1161b0d354

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### touch_receipt_updated_at

`supabase/migrations/20260621110000_sckrl_302_receipts.sql:29` · Postgres ^s-758c4380b2b3

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### touch_receipt_item_updated_at

`supabase/migrations/20260804100000_sckrl_303_receipt_parsing.sql:53` · Postgres ^s-66e47e91a766

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### get_receipt_review

`supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:430` · Postgres ^s-e61d34f22abd

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-b931771335be|SackerlReceiptsClient.getReceiptReview]] (RPC), [[Sackerl/CODEMAP#^s-4b4b2261782d|save_receipt_review_before_311]] (SQL call), [[Sackerl/CODEMAP#^s-6875a8b9c220|promote_receipt_parse_before_311]] (SQL call), [[Sackerl/CODEMAP#^s-3dccb76c00f6|mark_receipt_parse_failed_before_311]] (SQL call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-113273a3193b|is_household_member]] (SQL call)

### mark_receipt_parse_failed_before_311

`supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:476` · Postgres ^s-3dccb76c00f6

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-dcf82caf18c2|mark_receipt_parse_failed]] (SQL call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-113273a3193b|is_household_member]] (SQL call), [[Sackerl/CODEMAP#^s-e61d34f22abd|get_receipt_review]] (SQL call)

### promote_receipt_parse_before_311

`supabase/migrations/20260911110000_sckrl_310_receipt_review_data.sql:531` · Postgres ^s-6875a8b9c220

- **Pipelines**  [[pipelines/load-sample]] #10, [[pipelines/parse-receipt]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]] (SQL call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-113273a3193b|is_household_member]] (SQL call), [[Sackerl/CODEMAP#^s-e61d34f22abd|get_receipt_review]] (SQL call)

### append_item_expiry_fact

`supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:202` · Postgres ^s-d0eaef7f8f80

- **Pipelines**  [[pipelines/confirm-expiry]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]] (SQL call)
- **Calls / references**  No resolved dependencies

### guard_item_expiry_fact_history

`supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:534` · Postgres ^s-3de808c084cd

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### sync_item_expiry_fact

`supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` · Postgres ^s-437954bb1d64

- **Pipelines**  [[pipelines/place-receipt]] #12, [[pipelines/add-item]] #8, [[pipelines/track-expiry]] #8, [[pipelines/confirm-expiry]] #4
- **Used by**  No resolved caller
- **Calls / references**  [[Sackerl/CODEMAP#^s-d0eaef7f8f80|append_item_expiry_fact]] (SQL call)

### validate_household_calendar_time_zone

`supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:169` · Postgres ^s-02cf27b4394f

- **Pipelines**  [[pipelines/set-calendar]] #6
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### save_receipt_review_before_311

`supabase/migrations/20260930100000_sckrl_312_receipt_expiry.sql:43` · Postgres ^s-4b4b2261782d

- **Pipelines**  [[pipelines/review-receipt]] #9
- **Used by**  [[Sackerl/CODEMAP#^s-940dc229ae6b|save_receipt_review]] (SQL call)
- **Calls / references**  [[Sackerl/CODEMAP#^s-113273a3193b|is_household_member]] (SQL call), [[Sackerl/CODEMAP#^s-e61d34f22abd|get_receipt_review]] (SQL call)

### assert_receipt_unplaced

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:233` · Postgres ^s-f799984c9645

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-940dc229ae6b|save_receipt_review]] (SQL call), [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]] (SQL call), [[Sackerl/CODEMAP#^s-dcf82caf18c2|mark_receipt_parse_failed]] (SQL call)
- **Calls / references**  No resolved dependencies

### get_receipt_placement

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:603` · Postgres ^s-eacfdd800780

- **Pipelines**  [[pipelines/recover-placement]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-3edc7e9b5a66|SackerlReceiptsClient.getReceiptPlacement]] (RPC)
- **Calls / references**  No resolved dependencies

### guard_acquisition_event_immutable

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:294` · Postgres ^s-5a04149e6d92

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### guard_placed_receipt_generation

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:198` · Postgres ^s-909badb7d02f

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### guard_placed_receipt_header

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:159` · Postgres ^s-90f75cdd1e0a

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### guard_placed_receipt_line

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:171` · Postgres ^s-26d0da462495

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### guard_receipt_placement_immutable

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:279` · Postgres ^s-594fbb3d05c9

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### list_unplaced_receipt_reviews

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:635` · Postgres ^s-a805178a6263

- **Pipelines**  [[pipelines/resume-review]] #3
- **Used by**  [[Sackerl/CODEMAP#^s-1c4109910df0|SackerlReceiptsClient.listUnplacedReceiptReviews]] (RPC)
- **Calls / references**  No resolved dependencies

### mark_receipt_parse_failed

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:260` · Postgres ^s-dcf82caf18c2

- **Pipelines**  No explicit step
- **Used by**  [[Sackerl/CODEMAP#^s-dc907bbcc416|SackerlReceiptsClient.markReceiptParseFailed]] (RPC)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f799984c9645|assert_receipt_unplaced]] (SQL call), [[Sackerl/CODEMAP#^s-3dccb76c00f6|mark_receipt_parse_failed_before_311]] (SQL call)

### promote_receipt_parse

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:253` · Postgres ^s-1202d8e191d7

- **Pipelines**  [[pipelines/load-sample]] #9, [[pipelines/parse-receipt]] #6
- **Used by**  [[Sackerl/CODEMAP#^s-81753287320b|SackerlReceiptsClient.promoteReceiptParse]] (RPC)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f799984c9645|assert_receipt_unplaced]] (SQL call), [[Sackerl/CODEMAP#^s-6875a8b9c220|promote_receipt_parse_before_311]] (SQL call)

### save_receipt_review

`supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:246` · Postgres ^s-940dc229ae6b

- **Pipelines**  [[pipelines/review-receipt]] #8
- **Used by**  [[Sackerl/CODEMAP#^s-b0c76619a982|SackerlReceiptsClient.saveReceiptReview]] (RPC)
- **Calls / references**  [[Sackerl/CODEMAP#^s-f799984c9645|assert_receipt_unplaced]] (SQL call), [[Sackerl/CODEMAP#^s-4b4b2261782d|save_receipt_review_before_311]] (SQL call)

### finalize_receipt_placement

`supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:64` · Postgres ^s-858075f43201

- **Pipelines**  [[pipelines/place-receipt]] #7, [[pipelines/recover-placement]] #7
- **Used by**  [[Sackerl/CODEMAP#^s-72cb19cb2d2d|SackerlReceiptsClient.finalizeReceiptPlacement]] (RPC)
- **Calls / references**  No resolved dependencies

### guard_item_receipt_lineage

`supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:8` · Postgres ^s-3930071b57f4

- **Pipelines**  No explicit step
- **Used by**  No resolved caller
- **Calls / references**  No resolved dependencies

### ensure_household

`supabase/migrations/20261216100000_f3_ensure_household.sql:6` · Postgres ^s-f96b41faa2b5

- **Pipelines**  [[pipelines/ensure-household]] #6, [[pipelines/configure-zones]] #5
- **Used by**  [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]] (RPC)
- **Calls / references**  No resolved dependencies
