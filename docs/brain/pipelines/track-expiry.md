# Track and snooze expiring items

[[canvas/pipelines/track-expiry.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

When a household member reviews upcoming expiry, group the next fourteen days and allow a two-day snooze action.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Load all active items expiring within fourteen days across pages | Mobile | [[Sackerl/CODEMAP#^s-fea579a61cde\|ExpiringRoute.loadExpiringItems]] | Uses 2 | `apps/mobile/app/(tabs)/expiring.tsx:416` |
| 2 | Load successive pages for the current household. | Mobile | [[Sackerl/CODEMAP#^s-9b980dd275f8\|loadAllExpiringItems]] | Used by 1 · Uses 3 | `apps/mobile/app/(tabs)/expiring.tsx:213` |
| 3 | Apply the expiry window to active items. | Client | [[Sackerl/CODEMAP#^s-964648c2f130\|SackerlItemsClient.listItems]] | Used by 2, 7 | `packages/api-client/src/items.ts:957` |
| 4 | Group rows into today, tomorrow, this week, and next week with zone labels | Mobile | [[Sackerl/CODEMAP#^s-6a66ab8d8730\|ExpiringRoute.groupedItems]] | — | `apps/mobile/app/(tabs)/expiring.tsx:392` |
| 5 | Move the current expiry two days later using SackerlItemsClient.updateItem | Mobile | [[Sackerl/CODEMAP#^s-7714ec14e99d\|ExpiringRoute.snoozeItem]] | Uses 6 | `apps/mobile/app/(tabs)/expiring.tsx:507` |
| 6 | Persist the new expires_on date. The expiry trigger records the change. | Client | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | Used by 5 | `packages/api-client/src/items.ts:1046` |
| 7 | Web alternative supports expiry filtering through the item list query | Web | [[Sackerl/CODEMAP#^s-55d3ec4ef7b6\|GET]] | Uses 3 | `apps/web/app/items/route.ts:8` |
| 8 | The item trigger reads the updated date and records an inferred fact when no declaration accompanies a changed date. | Postgres | [[Sackerl/CODEMAP#^s-437954bb1d64\|sync_item_expiry_fact]] | — | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. ExpiringRoute.loadExpiringItems"]
  S2["2. loadAllExpiringItems"]
  S3["3. SackerlItemsClient.listItems"]
  S4["4. ExpiringRoute.groupedItems"]
  S5["5. ExpiringRoute.snoozeItem"]
  S6["6. SackerlItemsClient.updateItem"]
  S7["7. GET"]
  S8["8. sync_item_expiry_fact"]
  S1 -->|call| S2
  S2 -->|call| S3
  S5 -->|call| S6
  S7 -->|call| S3
```

## 4. Requirements trace

**SCKRL-408** · Keep original expiry date and provenance unchanged while snoozing reminder eligibility `features.md:794-807`

## 5. Failure modes

**Step 1** · A failed page load reports the error and does not imply the remaining pages were loaded.

## 6. Test coverage

**Steps 6** · The client test covers update mechanics. The snooze action itself needs a separate regression test. `packages/api-client/src/items.test.ts:465-535`

## 7. Docs vs code disagreements and risks

Snooze currently changes the stored expiry date and does not preserve the original date as a separate snooze event.

## 8. Open questions

Which calendar-day boundaries need device regression tests once snooze is separated from expiry?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/confirm-expiry]] · steps 6, 8 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]], [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/add-item]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/remove-item]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/load-home]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-964648c2f130|SackerlItemsClient.listItems]]
- [[pipelines/place-receipt]] · steps 8 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/edit-stock]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/cook-recipe]] · steps 6 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/set-calendar]] · steps 8 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/label-expiry]] · steps 1, 2, 4, 5 · same file only — `apps/mobile/app/(tabs)/expiring.tsx`
