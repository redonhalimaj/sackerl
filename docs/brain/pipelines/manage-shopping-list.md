# Manage the shopping list

[[canvas/pipelines/manage-shopping-list.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/shopping/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a household member plans purchases, add manual or suggested items, check them off, remove them, and review receipt suggestions.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Request current rows and receipt suggestions for this household in parallel. | Mobile | [[Sackerl/CODEMAP#^s-4a70de8e1a95\|ShoppingListRoute.loadShoppingList]] | Uses 2, 4 | `apps/mobile/app/shopping-list.tsx:133` |
| 2 | Load visible list rows, including recently checked entries. | Client | [[Sackerl/CODEMAP#^s-758f07200a18\|SackerlShoppingListClient.listItems]] | Used by 1 | `packages/api-client/src/shopping-list.ts:387` |
| 3 | Create a manual or suggested item with validated name, source, and optional quantity | Client | [[Sackerl/CODEMAP#^s-9e26954d6362\|SackerlShoppingListClient.createItem]] | Used by 7, 10, 11 | `packages/api-client/src/shopping-list.ts:425` |
| 4 | Read prior receipt-sourced stock for suggestion chips. | Client | [[Sackerl/CODEMAP#^s-b3172cdf2eee\|SackerlShoppingListClient.listSuggestions]] | Used by 1 | `packages/api-client/src/shopping-list.ts:554` |
| 5 | Toggle checked state and preserve validated row fields | Client | [[Sackerl/CODEMAP#^s-6a96555ec3c6\|SackerlShoppingListClient.updateItem]] | Used by 8, 9 | `packages/api-client/src/shopping-list.ts:459` |
| 6 | Remove a shopping list row | Client | [[Sackerl/CODEMAP#^s-edc61f30e256\|SackerlShoppingListClient.deleteItem]] | — | `packages/api-client/src/shopping-list.ts:526` |
| 7 | Web alternative creates validated list items through the shopping client | Web | [[Sackerl/CODEMAP#^s-5980c675aeab\|POST]] | Uses 3 | `apps/web/app/shopping-list/route.ts:39` |
| 8 | Web alternative updates a list row through the shopping client | Web | [[Sackerl/CODEMAP#^s-4482806b1225\|PATCH]] | Uses 5 | `apps/web/app/shopping-list/[id]/route.ts:13` |
| 9 | Toggle a checked timestamp and reflect the returned row. | Mobile | [[Sackerl/CODEMAP#^s-58c0a1a04576\|ShoppingListRoute.handleToggleItem]] | Uses 5 | `apps/mobile/app/shopping-list.tsx:235` |
| 10 | Create a manual row using the entered name. | Mobile | [[Sackerl/CODEMAP#^s-89ceeaf76793\|ShoppingListRoute.handleAddManual]] | Uses 3 | `apps/mobile/app/shopping-list.tsx:183` |
| 11 | Submit the selected suggestion with suggested source. | Mobile | [[Sackerl/CODEMAP#^s-e64dfd3041e4\|ShoppingListRoute.handleAddSuggestion]] | Uses 3 | `apps/mobile/app/shopping-list.tsx:211` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ShoppingListRoute.loadShoppingList"]
  S2["2. SackerlShoppingListClient.listItems"]
  S3["3. SackerlShoppingListClient.createItem"]
  S4["4. SackerlShoppingListClient.listSuggestions"]
  S5["5. SackerlShoppingListClient.updateItem"]
  S6["6. SackerlShoppingListClient.deleteItem"]
  S7["7. POST"]
  S8["8. PATCH"]
  S9["9. ShoppingListRoute.handleToggleItem"]
  S10["10. ShoppingListRoute.handleAddManual"]
  S11["11. ShoppingListRoute.handleAddSuggestion"]
  S1 -->|call| S2
  S1 -->|call| S4
  S7 -->|call| S3
  S8 -->|call| S5
  S9 -->|call| S5
  S10 -->|call| S3
  S11 -->|call| S3
```

## 4. Requirements trace

**SCKRL-511** · Add shopping list items manually or from recipes and check items off `features.md:974-982`

## 5. Failure modes

**Step 3** · The client rejects an invalid item before sending the write.

## 6. Test coverage

**Steps 4–5** · The client sends a checked timestamp and deduplicates receipt-derived suggestions. `packages/api-client/src/shopping-list.test.ts:197-284`

## 7. Docs vs code disagreements and risks

A shopping row does not reserve stock and checking it does not automatically add the purchased item to stock.

## 8. Open questions

Should a checked shopping item later link to receipt intake or remain independent?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/add-missing-ingredients]] · steps 2, 3, 4, 5, 6 · same file only — `packages/api-client/src/shopping-list.ts`
