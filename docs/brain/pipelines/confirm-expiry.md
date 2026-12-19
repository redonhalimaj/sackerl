# Confirm an expiry date

[[canvas/pipelines/confirm-expiry.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/stock/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

A caller of the shared confirmation API can confirm an active dated fact without changing the displayed date.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Require the expected active fact and write a user confirmation declaration | Client | [[Sackerl/CODEMAP#^s-d42de2214726\|SackerlItemsClient.confirmItemExpiry]] | Uses 2, 3 | `packages/api-client/src/items.ts:1157` |
| 2 | Read the active fact and its identity before confirmation | Client | [[Sackerl/CODEMAP#^s-e87d77aad52d\|SackerlItemsClient.getActiveItemExpiryFact]] | Used by 1 | `packages/api-client/src/items.ts:1247` |
| 3 | Submit the confirmation declaration with its expected fact ID without moving the date. | Client | [[Sackerl/CODEMAP#^s-fd644ae033c3\|SackerlItemsClient.updateItem]] | Used by 1 | `packages/api-client/src/items.ts:1046` |
| 4 | Append confirmation evidence and refresh the active fact projection | Postgres | [[Sackerl/CODEMAP#^s-437954bb1d64\|sync_item_expiry_fact]] | Uses 5 | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:309` |
| 5 | Append the new fact with its source and confirmation metadata. | Postgres | [[Sackerl/CODEMAP#^s-d0eaef7f8f80\|append_item_expiry_fact]] | Used by 4 | `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql:202` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. SackerlItemsClient.confirmItemExpiry"]
  S2["2. SackerlItemsClient.getActiveItemExpiryFact"]
  S3["3. SackerlItemsClient.updateItem"]
  S4["4. sync_item_expiry_fact"]
  S5["5. append_item_expiry_fact"]
  S1 -->|call| S2
  S1 -->|call| S3
  S4 -->|SQL call| S5
```

## 4. Requirements trace

**SCKRL-406** · Record user confirmation against the active expiry fact without changing its date `features.md:759-773`

## 5. Failure modes

**Step 1** · If the active fact changed since rendering, return conflict and require the user to review the latest date.

## 6. Test coverage

**Steps 1–3** · Checks active fact guarding and confirmation provenance mapping `packages/api-client/src/items.test.ts:942-1030`

## 7. Docs vs code disagreements and risks

The Stock screen does not expose this standalone client operation. Verifying the API alone leaves the user journey untested.

## 8. Open questions

Where should the user see a conflict when the displayed fact has changed?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/track-expiry]] · steps 3, 4 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]], [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/add-item]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/place-receipt]] · steps 4 · same method — [[Sackerl/CODEMAP#^s-437954bb1d64|sync_item_expiry_fact]]
- [[pipelines/edit-stock]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/remove-item]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/cook-recipe]] · steps 3 · same method — [[Sackerl/CODEMAP#^s-fd644ae033c3|SackerlItemsClient.updateItem]]
- [[pipelines/set-calendar]] · steps 4, 5 · same file only — `supabase/migrations/20260916100000_sckrl_406_expiry_provenance.sql`
- [[pipelines/load-home]] · steps 1, 2, 3 · same file only — `packages/api-client/src/items.ts`
