export default [
  {
    id: 'add-item',
    title: 'Add an item to stock',
    topic: 'stock',
    summary:
      'When a household member records a grocery item, validate its details, assign a storage zone, and save its expiry declaration.',
    requirement: [
      'SCKRL-212',
      'features.md:463-475',
      'Create manual household stock items with quantity, zone, and optional estimated expiry',
    ],
    steps: [
      [
        'AddItemRoute.loadZones',
        'Load writable household zones and select the requested or first valid zone',
      ],
      [
        'AddItemRoute.validateForm',
        'Require a non-empty name, positive quantity, valid zone, and optional YYYY-MM-DD date',
      ],
      [
        'AddItemRoute.handleSubmit',
        'Ensure household context and choose confirmed typed date or declared estimate for blank date',
      ],
      ['SackerlProfileClient.ensureHousehold', 'Ensure membership before creating the item.'],
      [
        'buildAddExpiryDeclaration',
        'Mark an untouched estimate unconfirmed and a typed date user-confirmed.',
      ],
      [
        'SackerlItemsClient.createItem',
        'Validate payload and insert item with expiry_declaration provenance',
      ],
      [
        'SackerlItemsClient.createItemRows',
        'Map the declaration to the database command field and insert the row.',
      ],
      [
        'supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:sync_item_expiry_fact',
        'Record the declared expiry evidence and update active projections',
      ],
      [
        'apps/web/app/items/route.ts:POST',
        'Web alternative validates request and creates an item through the shared item client',
      ],
    ],
    failure: [
      2,
      'Invalid fields keep the draft visible with validation feedback and block the save.',
    ],
    test: [
      '6–7',
      'packages/api-client/src/items.test.ts:772-802',
      'Checks item creation payload and expiry declaration handling',
    ],
    risk: 'Blank-date estimates are declared but unconfirmed and must not be presented as safety advice.',
    question: 'Should a household be allowed to create stock when no writable storage zone exists?',
  },
  {
    id: 'edit-stock',
    title: 'Edit a stock item',
    topic: 'stock',
    summary:
      'When a household member corrects stock details, preserve untouched expiry state and atomically apply explicit date changes or clearing.',
    requirement: [
      'SCKRL-213',
      'features.md:476-490',
      'Edit item details including name, quantity, unit, zone, and expiry',
    ],
    steps: [
      ['StockRoute.handleSaveItem', 'Build and save the selected item edit mutation'],
      ['buildEditItemMutation', 'Patch changed fields and preserve expiry when expiry is omitted'],
      [
        'SackerlItemsClient.clearItemExpiry',
        'For an explicit date clear, combine other changes with the rendered expiry fact expectation',
      ],
      [
        'SackerlItemsClient.updateItem',
        'Apply the household-scoped changes. A declaration can accompany the date or be omitted.',
      ],
      [
        'apps/web/app/items/[id]/route.ts:PATCH',
        'Web alternative validates the item patch before invoking shared update behavior',
      ],
    ],
    failure: [
      3,
      'A stale expiry fact expectation returns a conflict and leaves the user draft available for review.',
    ],
    test: [
      '2',
      'apps/mobile/lib/add-item-form.test.ts:126-201',
      'The mutation preserves unrelated metadata on clear and omits expiry when untouched.',
    ],
    risk: 'Changing a date to the same visible value can change its provenance. Preserve the distinction between touched and untouched input.',
    question:
      'Does the web item editor send the rendered fact expectation for every explicit expiry edit?',
  },
  {
    id: 'remove-item',
    title: 'Remove an item from stock',
    topic: 'stock',
    summary:
      'When an item is used, composted, or removed, retain the row as a soft removal with an optional reason.',
    requirement: [
      'SCKRL-213',
      'features.md:476-490',
      'Mark an item used or delete it from active stock with confirmation',
    ],
    steps: [
      [
        'StockRoute.removeSelectedItem',
        'In Stock, use the selected lot and the requested removal action.',
      ],
      [
        'SackerlItemsClient.deleteItem',
        'Validate item ID and removal reason, then delegate to the soft update',
      ],
      [
        'SackerlItemsClient.updateItem',
        'Set removed_on and removal_reason while leaving expiry provenance untouched',
      ],
      [
        'ExpiringRoute.removeItem',
        'Choose used or composted reason and refresh the active expiring list',
      ],
      [
        'apps/web/app/items/[id]/route.ts:DELETE',
        'Web alternative processes removal through the item client',
      ],
    ],
    failure: [2, 'Invalid removal metadata is rejected and the active item remains unchanged.'],
    test: [
      '2–3',
      'packages/api-client/src/items.test.ts:465-535',
      'The client sends a household-scoped PATCH with removal metadata.',
    ],
    risk: 'The operation removes the whole item row from active stock and does not decrement a partial quantity.',
    question: 'Should the UI require a removal reason or continue treating it as optional?',
  },
  {
    id: 'track-expiry',
    title: 'Track and snooze expiring items',
    topic: 'stock',
    summary:
      'When a household member reviews upcoming expiry, group the next fourteen days and allow a two-day snooze action.',
    requirement: [
      'SCKRL-408',
      'features.md:794-807',
      'Keep original expiry date and provenance unchanged while snoozing reminder eligibility',
    ],
    steps: [
      [
        'ExpiringRoute.loadExpiringItems',
        'Load all active items expiring within fourteen days across pages',
      ],
      ['loadAllExpiringItems', 'Load successive pages for the current household.'],
      ['SackerlItemsClient.listItems', 'Apply the expiry window to active items.'],
      [
        'ExpiringRoute.groupedItems',
        'Group rows into today, tomorrow, this week, and next week with zone labels',
      ],
      [
        'ExpiringRoute.snoozeItem',
        'Move the current expiry two days later using SackerlItemsClient.updateItem',
      ],
      [
        'SackerlItemsClient.updateItem',
        'Persist the new expires_on date. The expiry trigger records the change.',
      ],
      [
        'apps/web/app/items/route.ts:GET',
        'Web alternative supports expiry filtering through the item list query',
      ],
      [
        'sync_item_expiry_fact',
        'The item trigger reads the updated date and records an inferred fact when no declaration accompanies a changed date.',
      ],
    ],
    failure: [
      1,
      'A failed page load reports the error and does not imply the remaining pages were loaded.',
    ],
    test: [
      '6',
      'packages/api-client/src/items.test.ts:465-535',
      'The client test covers update mechanics. The snooze action itself needs a separate regression test.',
    ],
    risk: 'Snooze currently changes the stored expiry date and does not preserve the original date as a separate snooze event.',
    question:
      'Which calendar-day boundaries need device regression tests once snooze is separated from expiry?',
  },
  {
    id: 'confirm-expiry',
    title: 'Confirm an expiry date',
    topic: 'stock',
    summary:
      'A caller of the shared confirmation API can confirm an active dated fact without changing the displayed date.',
    requirement: [
      'SCKRL-406',
      'features.md:759-773',
      'Record user confirmation against the active expiry fact without changing its date',
    ],
    steps: [
      [
        'SackerlItemsClient.confirmItemExpiry',
        'Require the expected active fact and write a user confirmation declaration',
      ],
      [
        'SackerlItemsClient.getActiveItemExpiryFact',
        'Read the active fact and its identity before confirmation',
      ],
      [
        'SackerlItemsClient.updateItem',
        'Submit the confirmation declaration with its expected fact ID without moving the date.',
      ],
      [
        'supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:sync_item_expiry_fact',
        'Append confirmation evidence and refresh the active fact projection',
      ],
      ['append_item_expiry_fact', 'Append the new fact with its source and confirmation metadata.'],
    ],
    failure: [
      1,
      'If the active fact changed since rendering, return conflict and require the user to review the latest date.',
    ],
    test: [
      '1–3',
      'packages/api-client/src/items.test.ts:942-1030',
      'Checks active fact guarding and confirmation provenance mapping',
    ],
    risk: 'The Stock screen does not expose this standalone client operation. Verifying the API alone leaves the user journey untested.',
    question: 'Where should the user see a conflict when the displayed fact has changed?',
  },
  {
    id: 'score-recipes',
    title: 'Score recipes against household stock',
    topic: 'recipes',
    summary:
      'When recipes are requested, match eligible household stock to ingredients and return ranked suggestions with missing ingredients.',
    requirement: [
      'SCKRL-506',
      'features.md:916-943',
      'Exclude overdue, missing, null, and invalid dated stock from recipe matches',
    ],
    steps: [
      [
        'SuggestionsRoute.loadSuggestions',
        'Read the household and use its configured calendar for the suggestion list.',
      ],
      [
        'SackerlRecipesClient.listSuggestions',
        'Load recipes and active stock using the household calendar time zone',
      ],
      [
        'SackerlRecipesClient.today',
        'Capture one calendar date per request using the configured zone and injectable clock',
      ],
      [
        'scoreRecipeAgainstStock',
        'Exclude ineligible stock dates, match ingredient words, calculate coverage, and identify missing ingredients',
      ],
      [
        'SackerlRecipesClient.getSuggestion',
        'Score one recipe with the same eligibility and date rules for detail view',
      ],
      [
        'apps/web/app/suggestions/route.ts:GET',
        'Web alternative passes household calendar time zone into shared recipe scoring',
      ],
      ['recipeStockItemIsEligibleForScoring', 'Require a real calendar date on or after today.'],
      [
        'RecipeDetailRoute.loadRecipeDetail',
        'Fetch one suggestion by ID in the household calendar.',
      ],
    ],
    failure: [3, 'Invalid calendar zones or scoring dates stop the request.'],
    test: [
      '2–5',
      'packages/api-client/src/recipes.test.ts:609-627',
      'The score, matches and missing ingredients agree between the list and the detail request.',
    ],
    risk: 'Existing expiry dates drive eligibility without distinguishing printed dates from estimates or asserting food safety.',
    question:
      'Should recipe matching continue to use normalized ingredient words only when synonyms are ambiguous?',
  },
  {
    id: 'cook-recipe',
    title: 'Cook a suggested recipe',
    topic: 'recipes',
    summary:
      'When a user marks a suggested recipe as cooked, remove the matched household stock items and refresh the recipe detail state.',
    requirement: [
      'SCKRL-510',
      'docs/product/delivery.md:233-239',
      'Stop Cooked it from deleting whole lots until quantity-aware consumption is implemented',
    ],
    steps: [
      [
        'RecipeDetailRoute.loadRecipeDetail',
        'Fetch one suggestion by ID in the household calendar.',
      ],
      ['SackerlRecipesClient.getSuggestion', 'Return matched stock IDs per ingredient.'],
      ['matchedItemIds', 'Collect distinct matching stock IDs.'],
      [
        'RecipeDetailRoute.handleCookedIt',
        'Use the current suggestion matched item IDs as the set consumed by cooking',
      ],
      [
        'SackerlItemsClient.deleteItem',
        'Soft-remove each matched stock item with used removal metadata',
      ],
      ['SackerlItemsClient.updateItem', 'Write removal metadata separately for each item.'],
    ],
    failure: [
      4,
      'If any removal fails, surface the failure and avoid claiming the recipe was fully recorded as cooked.',
    ],
    test: [
      '5–6',
      'packages/api-client/src/items.test.ts:465-535',
      'The test checks soft removal. It does not exercise the Cooked it button or partial failures.',
    ],
    risk: 'The current handler removes entire matched lots. The delivery brief calls for disabling the action until quantity-aware consumption exists.',
    question: 'What state should detail display after some item updates succeed and another fails?',
  },
  {
    id: 'manage-shopping-list',
    title: 'Manage the shopping list',
    topic: 'shopping',
    summary:
      'When a household member plans purchases, add manual or suggested items, check them off, remove them, and review receipt suggestions.',
    requirement: [
      'SCKRL-511',
      'features.md:974-982',
      'Add shopping list items manually or from recipes and check items off',
    ],
    steps: [
      [
        'ShoppingListRoute.loadShoppingList',
        'Request current rows and receipt suggestions for this household in parallel.',
      ],
      [
        'SackerlShoppingListClient.listItems',
        'Load visible list rows, including recently checked entries.',
      ],
      [
        'SackerlShoppingListClient.createItem',
        'Create a manual or suggested item with validated name, source, and optional quantity',
      ],
      [
        'SackerlShoppingListClient.listSuggestions',
        'Read prior receipt-sourced stock for suggestion chips.',
      ],
      [
        'SackerlShoppingListClient.updateItem',
        'Toggle checked state and preserve validated row fields',
      ],
      ['SackerlShoppingListClient.deleteItem', 'Remove a shopping list row'],
      [
        'apps/web/app/shopping-list/route.ts:POST',
        'Web alternative creates validated list items through the shopping client',
      ],
      [
        'apps/web/app/shopping-list/[id]/route.ts:PATCH',
        'Web alternative updates a list row through the shopping client',
      ],
      [
        'ShoppingListRoute.handleToggleItem',
        'Toggle a checked timestamp and reflect the returned row.',
      ],
      ['ShoppingListRoute.handleAddManual', 'Create a manual row using the entered name.'],
      [
        'ShoppingListRoute.handleAddSuggestion',
        'Submit the selected suggestion with suggested source.',
      ],
    ],
    failure: [3, 'The client rejects an invalid item before sending the write.'],
    test: [
      '4–5',
      'packages/api-client/src/shopping-list.test.ts:197-284',
      'The client sends a checked timestamp and deduplicates receipt-derived suggestions.',
    ],
    risk: 'A shopping row does not reserve stock and checking it does not automatically add the purchased item to stock.',
    question: 'Should a checked shopping item later link to receipt intake or remain independent?',
  },
  {
    id: 'add-missing-ingredients',
    title: 'Add missing ingredients',
    topic: 'shopping',
    summary:
      'Recipe detail sends missing ingredients to the household list. The client returns existing visible matches and inserts only new recipe rows.',
    requirement: ['SCKRL-511', 'features.md:974-985', 'Add shopping list rows from a recipe.'],
    steps: [
      [
        'RecipeDetailRoute.handleAddMissingToShoppingList',
        'Format missing ingredients with their recipe ID and navigate to the list after success.',
      ],
      [
        'SackerlShoppingListClient.createItemsBatch',
        'Require a valid household and a nonempty batch.',
      ],
      [
        'SackerlShoppingListClient.createItemRows',
        'Prepare rows and insert the remaining items after filtering.',
      ],
      [
        'SackerlShoppingListClient.filterExistingRecipeRows',
        'Match visible recipe rows and skip duplicates within the batch.',
      ],
      ['recipeDedupeKey', 'Combine the household, recipe ID and normalized name.'],
      [
        'apps/web/app/shopping-list/batch/route.ts:POST',
        'The web entry sends a validated batch using the same client.',
      ],
    ],
    failure: [
      1,
      'With no missing ingredients the handler displays feedback and skips the request.',
    ],
    test: [
      '2–5',
      'packages/api-client/src/shopping-list.test.ts:111-195',
      'A batch submits missing rows. A matching visible recipe row needs just the lookup.',
    ],
    risk: 'The client considers recently checked rows. The database uniqueness index applies only to unchecked recipe rows.',
    question:
      'Should a recently checked match prevent a new purchase for a different cooking session?',
  },
];
