# Add an item to stock

[[canvas/pipelines/add-item.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a household member records a grocery item, validate its details, assign a storage zone, and save its expiry declaration.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Load writable household zones and select the requested or first valid zone | Mobile | [[Sackerl/CODEMAP#^s-351f49afe038\|AddItemRoute.loadZones]] | — | `apps/mobile/app/add-item.tsx:237` |
| 2 | Require a non-empty name, positive quantity, valid zone, and optional YYYY-MM-DD date | Mobile | [[Sackerl/CODEMAP#^s-18f275cebce1\|AddItemRoute.validateForm]] | Used by 3 | `apps/mobile/app/add-item.tsx:286` |
| 3 | Ensure household context and choose confirmed typed date or declared estimate for blank date | Mobile | [[Sackerl/CODEMAP#^s-35db5f40795f\|AddItemRoute.handleSubmit]] | Uses 2, 4, 5, 6 | `apps/mobile/app/add-item.tsx:329` |
| 4 | Ensure membership before creating the item. | Client | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | Used by 3 | `packages/api-client/src/profile.ts:336` |
| 5 | Mark an untouched estimate unconfirmed and a typed date user-confirmed. | Mobile | [[Sackerl/CODEMAP#^s-3cfdd0a59f0e\|buildAddExpiryDeclaration]] | Used by 3 | `apps/mobile/lib/add-item-form.ts:73` |
| 6 | Validate payload and insert item with expiry_declaration provenance | Client | [[Sackerl/CODEMAP#^s-a827aac2e28e\|SackerlItemsClient.createItem]] | Used by 3, 9 · Uses 7 | `packages/api-client/src/items.ts:1012` |
| 7 | Map the declaration to the database command field and insert the row. | Client | [[Sackerl/CODEMAP#^s-ee571f763422\|SackerlItemsClient.createItemRows]] | Used by 6 | `packages/api-client/src/items.ts:1285` |
| 8 | Record the declared expiry evidence and update active projections | Postgres | [[Sackerl/CODEMAP#^s-437954bb1d64\|sync_item_expiry_fact]] | — | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` |
| 9 | Web alternative validates request and creates an item through the shared item client | Web | [[Sackerl/CODEMAP#^s-27f2e1242cf4\|POST]] | Uses 6 | `apps/web/app/items/route.ts:45` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. AddItemRoute.loadZones"]
  S2["2. AddItemRoute.validateForm"]
  S3["3. AddItemRoute.handleSubmit"]
  S4["4. SackerlProfileClient.ensureHousehold"]
  S5["5. buildAddExpiryDeclaration"]
  S6["6. SackerlItemsClient.createItem"]
  S7["7. SackerlItemsClient.createItemRows"]
  S8["8. sync_item_expiry_fact"]
  S9["9. POST"]
  S3 -->|call| S2
  S3 -->|call| S4
  S3 -->|call| S5
  S3 -->|call| S6
  S6 -->|call| S7
  S9 -->|call| S6
```

## 4. Requirements trace

**SCKRL-212** · Create manual household stock items with quantity, zone, and optional estimated expiry `features.md:463-475`

## 5. Failure modes

**Step 2** · Invalid fields keep the draft visible with validation feedback and block the save.

## 6. Test coverage

**Steps 6–7** · Checks item creation payload and expiry declaration handling `packages/api-client/src/items.test.ts:772-802`

## 7. Docs vs code disagreements and risks

Blank-date estimates are declared but unconfirmed and must not be presented as safety advice.

## 8. Open questions

Should a household be allowed to create stock when no writable storage zone exists?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/track-expiry]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/confirm-expiry]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/ensure-household]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/configure-zones]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/capture-receipt]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/load-sample]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/place-receipt]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/set-calendar]] · steps 4, 8 · same file only — `packages/api-client/src/profile.ts`, `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/load-home]] · steps 4, 6, 7 · same file only — `packages/api-client/src/profile.ts`, `packages/api-client/src/items.ts`
- [[pipelines/edit-stock]] · steps 5, 6, 7 · same file only — `apps/mobile/lib/add-item-form.ts`, `packages/api-client/src/items.ts`
- [[pipelines/remove-item]] · steps 6, 7 · same file only — `packages/api-client/src/items.ts`
- [[pipelines/cook-recipe]] · steps 6, 7 · same file only — `packages/api-client/src/items.ts`
