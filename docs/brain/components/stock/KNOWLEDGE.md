# Stock and expiry
Repo: sackerl

- [F] Add sends a manual item with the selected zone and household. An untouched date or blank field with a fallback yields an unconfirmed estimate. A typed, nonempty date is user-confirmed. `sackerl/apps/mobile/app/add-item.tsx:351-371` `sackerl/apps/mobile/lib/add-item-form.ts:73-103` `sackerl/apps/mobile/lib/add-item-form.test.ts:53-93`
- [F] Edit carries the loaded fact ID into expiry changes and distinguishes a clear from an unchanged date. `sackerl/apps/mobile/lib/add-item-form.ts:166-189` `sackerl/apps/mobile/lib/add-item-form.test.ts:94-125`
- [F] Confirmation rejects a stale expected fact ID with 409 and sends an expiry declaration without changing the displayed date. `sackerl/packages/api-client/src/items.ts:1157-1208` `sackerl/packages/api-client/src/items.test.ts:1071-1087`
- [F] The before-write trigger checks an explicit expected fact, appends expiry evidence when required and projects it back onto the item. `sackerl/supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:472-528` `sackerl/supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:665-667`
- [F] Snooze advances the expiry date by two days through an item update. `sackerl/apps/mobile/app/(tabs)/expiring.tsx:507-526`
- [F] Stock deletion passes a removal date and reason through an update scoped to household and item. `sackerl/packages/api-client/src/items.ts:1117-1151` `sackerl/packages/api-client/src/items.test.ts:465-535`
- [I] Because snooze changes the date and the trigger records date changes, inspect expiry history when testing snooze. The label alone cannot distinguish this action from other date edits.

[[Method Correlations#Stock and expiry|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
