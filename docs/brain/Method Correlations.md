---
tags: [second-brain, code-map]
---

# Method Correlations

[[canvas/01-pipelines.canvas|Pipeline canvases]] · [[SACKERL_BRAIN|All workflows]] · [[Sackerl/CODEMAP|Reverse index]]

Choose a path below. Arrows trace calls or references within a path. Separate paths may share a client, depend on a trigger, or meet through navigation. Open any method in Obsidian to see its callers, dependencies, source line and direct test references. From a terminal use `pnpm brain:trace <method>`. The [question bank](QUESTION_BANK.md) links to the evidence behind each path.

## Session and household

[Evidence](components/identity/KNOWLEDGE.md) · `packages/api-client/src/profile.test.ts`

- **App launch**  [[Sackerl/CODEMAP#^s-07eec9e02469|RootLayout]] → [[Sackerl/CODEMAP#^s-531586ab574a|AuthSessionProvider]]
- **Route gate**  [[Sackerl/CODEMAP#^s-07eec9e02469|RootLayout]] → [[Sackerl/CODEMAP#^s-9a55b9a62946|AuthRouteGate]]
- **Zone setup**  [[Sackerl/CODEMAP#^s-fefe1b252301|handleContinue]] → [[Sackerl/CODEMAP#^s-b1449ad2a4d9|ensureHousehold]] → [[Sackerl/CODEMAP#^s-f96b41faa2b5|ensure_household]]
- **Web lookup**  [[Sackerl/CODEMAP#^s-e6354f279995|getRequestHousehold]] → [[Sackerl/CODEMAP#^s-47e9083eeefa|getHousehold]]

## Date labels and shared UI

[Evidence](components/presentation/KNOWLEDGE.md) · `packages/ui/src/provenance.test.ts`

- **Mobile date**  [[Sackerl/CODEMAP#^s-84a9d4830c75|expiryProvenanceSpoken]] → [[Sackerl/CODEMAP#^s-096087e1c37a|isEstimatedExpiry]] → [[Sackerl/CODEMAP#^s-5ac843c803cf|expiryProvenanceKind]]
- **Native badge**  [[Sackerl/CODEMAP#^s-2441552225a2|ProvenanceBadge]] → [[Sackerl/CODEMAP#^s-ba95cc9683fd|resolveProvenanceLabel]]
- **Web badge**  [[Sackerl/CODEMAP#^s-e3bb9b000e2a|ProvenanceBadge]] → [[Sackerl/CODEMAP#^s-ba95cc9683fd|resolveProvenanceLabel]]

## Checks and delivery

[Evidence](components/delivery/KNOWLEDGE.md) · `.github/workflows/sql.yml`

- **Checks and dev migration**  `.github/workflows/ci.yml`
- **Isolated replay**  `supabase/tests/run_sql_suite.py` · `supabase/tests/README.md`

## Scan and parsing

[Evidence](components/intake/KNOWLEDGE.md) · `apps/mobile/lib/scan-review-entry.test.tsx`

- **Capture**  [[Sackerl/CODEMAP#^s-f0b9a2a50b26|handleCapture]] → [[Sackerl/CODEMAP#^s-3dcdc0f04877|createUploadedReceipt]] → [[Sackerl/CODEMAP#^s-74a20325b8e7|createReceipt]]
- **Dev sample**  [[Sackerl/CODEMAP#^s-f39b8c5839b0|handleLoadSample]] → [[Sackerl/CODEMAP#^s-f259248e9730|loadSampleReceipt]] → [[Sackerl/CODEMAP#^s-81753287320b|promoteReceiptParse]] → [[Sackerl/CODEMAP#^s-1202d8e191d7|promote_receipt_parse]]
- **Web parse**  [[Sackerl/CODEMAP#^s-6aa73fca7faa|POST]] → [[Sackerl/CODEMAP#^s-74590945c56c|runReceiptParseJob]] → [[Sackerl/CODEMAP#^s-386c2f7035ca|parseReceiptText]]

## Receipt review

[Evidence](components/review/KNOWLEDGE.md) · `apps/web/app/receipts/[id]/items/route.test.ts`

- **Mobile save**  [[Sackerl/CODEMAP#^s-1acc32fe1b86|handleSaveReview]] → [[Sackerl/CODEMAP#^s-34e9260aee64|buildSaveReceiptReviewInput]]
- **Alternate web entry**  [[Sackerl/CODEMAP#^s-ac5010b53f7a|PUT]] → [[Sackerl/CODEMAP#^s-9bc8dcae91a8|readSaveReceiptReviewBody]]
- **Shared write**  [[Sackerl/CODEMAP#^s-b0c76619a982|saveReceiptReview]] → [[Sackerl/CODEMAP#^s-940dc229ae6b|save_receipt_review]] → [[Sackerl/CODEMAP#^s-4b4b2261782d|save_receipt_review_before_311]]
- **Placement gate**  [[Sackerl/CODEMAP#^s-975160331027|handleContinueToPlacement]]

## Placement and recovery

[Evidence](components/placement/KNOWLEDGE.md) · `apps/mobile/lib/receipt-placement-screen.test.tsx`

- **Mobile submit**  [[Sackerl/CODEMAP#^s-0629a1e4e887|submit]] → [[Sackerl/CODEMAP#^s-72cb19cb2d2d|finalizeReceiptPlacement]] → [[Sackerl/CODEMAP#^s-858075f43201|finalize_receipt_placement]]
- **Web submit**  [[Sackerl/CODEMAP#^s-7db3d1cc3650|POST]] → [[Sackerl/CODEMAP#^s-72cb19cb2d2d|finalizeReceiptPlacement]]
- **Reconcile**  [[Sackerl/CODEMAP#^s-36523bae5c7e|checkStatus]] → [[Sackerl/CODEMAP#^s-3edc7e9b5a66|getReceiptPlacement]] → [[Sackerl/CODEMAP#^s-eacfdd800780|get_receipt_placement]]
- **Home**  [[Sackerl/CODEMAP#^s-3c919db8b408|refreshPendingReviews]] → [[Sackerl/CODEMAP#^s-1c4109910df0|listUnplacedReceiptReviews]] → [[Sackerl/CODEMAP#^s-a805178a6263|list_unplaced_receipt_reviews]]

## Shopping list

[Evidence](components/shopping/KNOWLEDGE.md) · `packages/api-client/src/shopping-list.test.ts`

- **Missing ingredients**  [[Sackerl/CODEMAP#^s-8891435c58e2|handleAddMissingToShoppingList]] → [[Sackerl/CODEMAP#^s-4d9240ff2091|createItemsBatch]] → [[Sackerl/CODEMAP#^s-fa59049917e5|createItemRows]] → [[Sackerl/CODEMAP#^s-cb13362e0eac|filterExistingRecipeRows]] → [[Sackerl/CODEMAP#^s-323d0dcb8ff5|recipeDedupeKey]]
- **Suggestions**  [[Sackerl/CODEMAP#^s-4a70de8e1a95|loadShoppingList]] → [[Sackerl/CODEMAP#^s-b3172cdf2eee|listSuggestions]] → [[Sackerl/CODEMAP#^s-3d2693156e8c|mapReceiptSuggestions]]

## Recipes and consumption

[Evidence](components/recipes/KNOWLEDGE.md) · `packages/api-client/src/recipes.test.ts`

- **List**  [[Sackerl/CODEMAP#^s-738c9fc1a5ed|listSuggestions]] → [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]] → [[Sackerl/CODEMAP#^s-758c6f94e6cf|recipeStockItemIsEligibleForScoring]]
- **Detail**  [[Sackerl/CODEMAP#^s-43164b0377fc|getSuggestion]] → [[Sackerl/CODEMAP#^s-953d4d082ed3|scoreRecipeAgainstStock]]
- **Cooked it**  [[Sackerl/CODEMAP#^s-2b1f2324068f|handleCookedIt]] → [[Sackerl/CODEMAP#^s-ca99b9591151|deleteItem]] → [[Sackerl/CODEMAP#^s-fd644ae033c3|updateItem]]

## Stock and expiry

[Evidence](components/stock/KNOWLEDGE.md) · `apps/mobile/lib/add-item-form.test.ts`

- **Manual add**  [[Sackerl/CODEMAP#^s-35db5f40795f|handleSubmit]] → [[Sackerl/CODEMAP#^s-3cfdd0a59f0e|buildAddExpiryDeclaration]]
- **Edit**  [[Sackerl/CODEMAP#^s-32ad3c9a6139|handleSaveItem]] → [[Sackerl/CODEMAP#^s-3cd74582538d|buildEditItemMutation]]
- **Confirmation**  [[Sackerl/CODEMAP#^s-d42de2214726|confirmItemExpiry]] → [[Sackerl/CODEMAP#^s-fd644ae033c3|updateItem]]
- **Database trigger**  [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]] → [[Sackerl/CODEMAP#^s-d0eaef7f8f80|append_item_expiry_fact]]
- **Snooze**  [[Sackerl/CODEMAP#^s-7714ec14e99d|snoozeItem]] → [[Sackerl/CODEMAP#^s-fd644ae033c3|updateItem]]
