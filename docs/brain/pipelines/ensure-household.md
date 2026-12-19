# Find or repair a household

[[canvas/pipelines/ensure-household.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/identity/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

A web request can read or rename the current household. The shared ensure operation creates or repairs membership for callers such as Scan and storage setup.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Read the authenticated household and return 404 if the lookup has no result. | Web | [[Sackerl/CODEMAP#^s-30ed3c1c559c\|GET]] | Uses 2, 3 | `apps/web/app/household/route.ts:7` |
| 2 | Check the bearer token against the Auth user endpoint. | Web | [[Sackerl/CODEMAP#^s-c171a6391e28\|getRequestAuthContext]] | Used by 1, 4 | `apps/web/lib/api-auth.ts:14` |
| 3 | Select the first membership by household ID and then fetch the household. | Client | [[Sackerl/CODEMAP#^s-47e9083eeefa\|SackerlProfileClient.getHousehold]] | Used by 1, 4 · Uses 7 | `packages/api-client/src/profile.ts:305` |
| 4 | For a name change, update an existing household or invoke ensure if the read returned null. | Web | [[Sackerl/CODEMAP#^s-a3d67191b661\|PATCH]] | Uses 2, 3, 5, 8 | `apps/web/app/household/route.ts:21` |
| 5 | POST a normalized name to the household RPC. Mobile clients may start here. | Client | [[Sackerl/CODEMAP#^s-b1449ad2a4d9\|SackerlProfileClient.ensureHousehold]] | Used by 4 · Uses 6, 7 | `packages/api-client/src/profile.ts:336` |
| 6 | Serialize by caller. Prefer existing membership, otherwise create or reuse an owned household and ensure the owner link. | Postgres | [[Sackerl/CODEMAP#^s-f96b41faa2b5\|ensure_household]] | Used by 5 | `supabase/migrations/20261216100000_f3_ensure_household.sql:6` |
| 7 | Derive the role from the owner ID. | Client | [[Sackerl/CODEMAP#^s-03b1f74c7da6\|mapHouseholdForUser]] | Used by 3, 5 | `packages/api-client/src/profile.ts:194` |
| 8 | Apply the requested name after repair when the caller owns the household and the name differs. | Client | [[Sackerl/CODEMAP#^s-c17d3deaa2c8\|SackerlProfileClient.updateHousehold]] | Used by 4 | `packages/api-client/src/profile.ts:359` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. GET"]
  S2["2. getRequestAuthContext"]
  S3["3. SackerlProfileClient.getHousehold"]
  S4["4. PATCH"]
  S5["5. SackerlProfileClient.ensureHousehold"]
  S6["6. ensure_household"]
  S7["7. mapHouseholdForUser"]
  S8["8. SackerlProfileClient.updateHousehold"]
  S1 -->|call| S2
  S1 -->|call| S3
  S3 -->|call| S7
  S4 -->|call| S2
  S4 -->|call| S3
  S4 -->|call| S5
  S4 -->|call| S8
  S5 -->|RPC| S6
  S5 -->|call| S7
```

## 4. Requirements trace

**SCKRL-009** · Resolve the current household and expose read and update routes. `features.md:271-283`

## 5. Failure modes

**Step 2** · An absent or invalid bearer token returns 401 before a household query.

## 6. Test coverage

**Steps 4–8** · The web route renames a repaired owner household and skips a joined member household. `apps/web/app/household/route.test.ts:60-85`

## 7. Docs vs code disagreements and risks

An owner row without a membership is insufficient for the read path. Confirm the F3 function exists before relying on repair in an environment.

## 8. Open questions

Which deployed environments have verified isolated reads under two real accounts?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/configure-zones]] · steps 5, 6 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]], [[Sackerl/CODEMAP#^s-f96b41faa2b5|ensure_household]]
- [[pipelines/set-calendar]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/load-home]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-47e9083eeefa|SackerlProfileClient.getHousehold]]
- [[pipelines/capture-receipt]] · steps 5 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/load-sample]] · steps 5 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
- [[pipelines/add-item]] · steps 5 · same method — [[Sackerl/CODEMAP#^s-b1449ad2a4d9|SackerlProfileClient.ensureHousehold]]
