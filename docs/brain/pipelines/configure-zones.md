# Set up storage zones

[[canvas/pipelines/configure-zones.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/identity/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

A household selects storage locations. After authentication, saving updates the household zone keys and synchronizes the storage records.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Toggle a tile in the selected set. | Mobile | [[Sackerl/CODEMAP#^s-af8f15d91e59\|StorageZonesRoute.toggleZone]] | — | `apps/mobile/app/storage-zones.tsx:193` |
| 2 | For a custom location, choose an unused key and select it. | Mobile | [[Sackerl/CODEMAP#^s-2da3ac93850e\|StorageZonesRoute.handleSaveCustomZone]] | — | `apps/mobile/app/storage-zones.tsx:208` |
| 3 | Require a selection. If signed out, open auth with a return path to storage setup. | Mobile | [[Sackerl/CODEMAP#^s-fefe1b252301\|StorageZonesRoute.handleContinue]] | Uses 4, 6 | `apps/mobile/app/storage-zones.tsx:245` |
| 4 | Resolve or create the household before writing zones. | Client | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | Used by 3 · Uses 5 | `packages/api-client/src/profile.ts:336` |
| 5 | Ensure membership and return the household. | Postgres | [[Sackerl/CODEMAP#^s-f96b41faa2b5\|ensure_household]] | Used by 4 | `supabase/migrations/20261216100000_f3_ensure_household.sql:6` |
| 6 | Require a normalized selection and PATCH by owner ID. | Client | [[Sackerl/CODEMAP#^s-c6188ab936b0\|SackerlProfileClient.updateHouseholdZones]] | Used by 3 · Uses 7 | `packages/api-client/src/profile.ts:389` |
| 7 | Lowercase, validate and deduplicate keys. | Client | [[Sackerl/CODEMAP#^s-b7277a258c26\|normaliseHouseholdZones]] | Used by 6 | `packages/api-client/src/profile.ts:198` |
| 8 | On household insert or zone update, upsert zone labels and order and delete keys outside the selection. | Postgres | [[Sackerl/CODEMAP#^s-a7f514528857\|sync_household_zones]] | Uses 9 | `supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:72` |
| 9 | Resolve display labels for synchronized keys. | Postgres | [[Sackerl/CODEMAP#^s-90bfe93f2817\|zone_label_from_key]] | Used by 8 | `supabase/migrations/20260531203000_sckrl_201_item_data_model.sql:57` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. StorageZonesRoute.toggleZone"]
  S2["2. StorageZonesRoute.handleSaveCustomZone"]
  S3["3. StorageZonesRoute.handleContinue"]
  S4["4. SackerlProfileClient.ensureHousehold"]
  S5["5. ensure_household"]
  S6["6. SackerlProfileClient.updateHouseholdZones"]
  S7["7. normaliseHouseholdZones"]
  S8["8. sync_household_zones"]
  S9["9. zone_label_from_key"]
  S3 -->|call| S4
  S3 -->|call| S6
  S4 -->|RPC| S5
  S6 -->|call| S7
  S8 -->|SQL call| S9
```

## 4. Requirements trace

**SCKRL-102** · Persist one or more selected storage zones. `features.md:329-338`

## 5. Failure modes

**Step 6** · An empty normalized set raises a 400 client error before the PATCH.

## 6. Test coverage

**Steps 6–7** · The client sends normalized keys and rejects an empty selection. `packages/api-client/src/profile.test.ts:300-341`

## 7. Docs vs code disagreements and risks

The trigger deletes omitted keys. Inspect stock and receipt references before changing how occupied zones are handled.

## 8. Open questions

What should the user see when an occupied zone cannot be removed?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/ensure-household]] · steps 4, 5 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]], [[Sackerl/CODEMAP#^s-f96b41faa2b5|ensure_household]]
- [[pipelines/capture-receipt]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/load-sample]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/add-item]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/set-calendar]] · steps 4, 6, 7 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/load-home]] · steps 4, 6, 7 · same file only — `packages/api-client/src/profile.ts`
