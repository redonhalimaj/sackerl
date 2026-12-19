# Set the household calendar

[[canvas/pipelines/set-calendar.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/identity/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

An owner saves a calendar zone in Settings. Recipe clients use that zone on the next household read.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Load the household and populate the zone field while Settings has focus. | Mobile | [[Sackerl/CODEMAP#^s-9d08ef1e51a3\|SettingsRoute.loadHousehold]] | Uses 2 | `apps/mobile/app/(tabs)/settings.tsx:47` |
| 2 | Read the current membership and household, including calendar settings. | Client | [[Sackerl/CODEMAP#^s-47e9083eeefa\|SackerlProfileClient.getHousehold]] | Used by 1 | `packages/api-client/src/profile.ts:305` |
| 3 | Only allow an owner to save a ready form once. Ignore a superseded response. | Mobile | [[Sackerl/CODEMAP#^s-0a72713bd0dd\|SettingsRoute.saveCalendar]] | Uses 4 | `apps/mobile/app/(tabs)/settings.tsx:79` |
| 4 | Validate the input and PATCH calendar_time_zone by owner ID. | Client | [[Sackerl/CODEMAP#^s-9a39ae2e9d36\|SackerlProfileClient.updateHouseholdCalendar]] | Used by 3 · Uses 5 | `packages/api-client/src/profile.ts:419` |
| 5 | Reject a zone outside the supported IANA identifiers. | Client | [[Sackerl/CODEMAP#^s-625ebb8059fa\|normaliseCalendarTimeZone]] | Used by 4 | `packages/api-client/src/profile.ts:168` |
| 6 | Validate writes against the database time zone catalog. | Postgres | [[Sackerl/CODEMAP#^s-02cf27b4394f\|validate_household_calendar_time_zone]] | — | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:169` |
| 7 | On reload, reuse the recipe client for that calendar or create a new one. | Mobile | [[Sackerl/CODEMAP#^s-ae337ad477d7\|getMobileRecipesClient]] | — | `apps/mobile/lib/recipes.ts:7` |
| 8 | Translate the current clock reading to the configured calendar day. | Client | [[Sackerl/CODEMAP#^s-ab6f8df0d601\|SackerlRecipesClient.today]] | — | `packages/api-client/src/recipes.ts:495` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. SettingsRoute.loadHousehold"]
  S2["2. SackerlProfileClient.getHousehold"]
  S3["3. SettingsRoute.saveCalendar"]
  S4["4. SackerlProfileClient.updateHouseholdCalendar"]
  S5["5. normaliseCalendarTimeZone"]
  S6["6. validate_household_calendar_time_zone"]
  S7["7. getMobileRecipesClient"]
  S8["8. SackerlRecipesClient.today"]
  S1 -->|call| S2
  S3 -->|call| S4
  S4 -->|call| S5
```

## 4. Requirements trace

**SCKRL-406** · Use a household calendar zone for date-sensitive behavior. `features.md:759-773`

## 5. Failure modes

**Step 3** · When the save rejects, Settings displays the error and retains the draft for correction.

## 6. Test coverage

**Steps 1–4** · The owner sees the saved value, a member has a read-only field and a rejected draft stays editable. `apps/mobile/lib/settings-screen.test.tsx:80-122`

## 7. Docs vs code disagreements and risks

The JavaScript runtime and PostgreSQL use separate time zone catalogs.

## 8. Open questions

Which zone names differ between supported devices and the target database?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-home]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/ensure-household]] · steps 2 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/score-recipes]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-ab6f8df0d601|SackerlRecipesClient.today]]
- [[pipelines/add-item]] · steps 2, 4, 5, 6 · same file only — `packages/api-client/src/profile.ts`, `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/configure-zones]] · steps 2, 4, 5 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/capture-receipt]] · steps 2, 4, 5 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/load-sample]] · steps 2, 4, 5 · same file only — `packages/api-client/src/profile.ts`
- [[pipelines/place-receipt]] · steps 6 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/track-expiry]] · steps 6 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/confirm-expiry]] · steps 6 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/cook-recipe]] · steps 8 · same file only — `packages/api-client/src/recipes.ts`
