# Shopping list
Repo: sackerl

- [F] Recipe detail formats each missing ingredient into a batch row with recipe ID and recipe source, then opens the list after the call succeeds. `sackerl/apps/mobile/app/recipe/[id].tsx:201-245`
- [F] The client builds recipe keys from household, recipe ID and normalized name. It checks open and recently checked rows and deduplicates the submitted batch. `sackerl/packages/api-client/src/shopping-list.ts:317-325` `sackerl/packages/api-client/src/shopping-list.ts:611-676`
- [F] The database unique index covers only unchecked recipe rows with a recipe ID and keys on household, recipe ID and lowercased name. `sackerl/supabase/migrations/20260621100000_sckrl_511_shopping_list_idempotency.sql:22-26`
- [F] A client regression test expects just a GET when a matching visible row already exists. The suggestion test expects the items endpoint to filter for receipt-sourced stock. `sackerl/packages/api-client/src/shopping-list.test.ts:160-195` `sackerl/packages/api-client/src/shopping-list.test.ts:260-284`
- [I] Because the client checks recently checked rows while the database index excludes them, reproduce a skipped addition with a recently checked match before investigating the index.

[[Method Correlations#Shopping list|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
