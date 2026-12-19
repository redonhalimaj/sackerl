# Requirements by workflow

Targets come from the pinned product documents. Read the corresponding pipeline for current behavior, failure cases and gaps.

| Ticket | Requirement | Source | Pipeline | Regression evidence |
|---|---|---|---|---|
| SCKRL-008 | Support email, Apple and reset flows and route users according to session state. | `features.md:256-265` | [[pipelines/authenticate]] | `apps/mobile/lib/auth-session.test.tsx:169-183` |
| SCKRL-009 | Resolve the current household and expose read and update routes. | `features.md:271-283` | [[pipelines/ensure-household]] | `apps/web/app/household/route.test.ts:60-85` |
| SCKRL-102 | Persist one or more selected storage zones. | `features.md:329-338` | [[pipelines/configure-zones]] | `packages/api-client/src/profile.test.ts:300-341` |
| SCKRL-406 | Use a household calendar zone for date-sensitive behavior. | `features.md:759-773` | [[pipelines/set-calendar]] | `apps/mobile/lib/settings-screen.test.tsx:80-122` |
| SCKRL-204 | Preview up to three items expiring within seven days. | `features.md:413-422` | [[pipelines/load-home]] | `apps/mobile/lib/home-pending-receipts.test.tsx:261-268` |
| SCKRL-937 | Distinguish confirmed and estimated information through symbols and spoken labels. | `docs/product/delivery.md:175-183` | [[pipelines/label-expiry]] | `apps/mobile/lib/expiry-provenance.test.ts:24-46` |
| SCKRL-302 | Upload the image, persist its receipt and return the new ID. The current flow covers only the receipt row. | `features.md:506-516` | [[pipelines/capture-receipt]] | `apps/mobile/lib/scan-review-entry.test.tsx:268-328` |
| SCKRL-304 | Development QA entry provides a clearly synthetic receipt and unresolved Milk, Bananas, and Bread rows. | `features.md:534-543` | [[pipelines/load-sample]] | `apps/mobile/lib/scan-review-entry.test.tsx:178-267` |
| SCKRL-303 | Parse receipt metadata and line items with confidence scores and signal completion. | `features.md:518-532` | [[pipelines/parse-receipt]] | `apps/web/lib/receipt-parsing.test.ts:81-140` |
| SCKRL-304 | Let users correct and explicitly review receipt lines before placement becomes available. | `features.md:534-564` | [[pipelines/review-receipt]] | `apps/mobile/lib/receipt-review-screen.test.tsx:447-520` |
| SCKRL-312 | Save receipt-line expiry choices and allow clean saved reviews to resume on Home. | `features.md:696-723` | [[pipelines/resume-review]] | `apps/mobile/lib/home-pending-receipts.test.tsx:167-283` |
| SCKRL-305 | Place reviewed receipt lines through the idempotent SCKRL-311 command with explicit user zone assignments. | `features.md:566-580` | [[pipelines/place-receipt]] | `apps/mobile/lib/receipt-placement-screen.test.tsx:187-221` |
| SCKRL-311 | Unknown outcomes retain and safely retry the same placement command and idempotency key. | `features.md:681-690` | [[pipelines/recover-placement]] | `apps/mobile/lib/receipt-placement-screen.test.tsx:222-266` |
| SCKRL-212 | Create manual household stock items with quantity, zone, and optional estimated expiry | `features.md:463-475` | [[pipelines/add-item]] | `packages/api-client/src/items.test.ts:772-802` |
| SCKRL-213 | Edit item details including name, quantity, unit, zone, and expiry | `features.md:476-490` | [[pipelines/edit-stock]] | `apps/mobile/lib/add-item-form.test.ts:126-201` |
| SCKRL-213 | Mark an item used or delete it from active stock with confirmation | `features.md:476-490` | [[pipelines/remove-item]] | `packages/api-client/src/items.test.ts:465-535` |
| SCKRL-408 | Keep original expiry date and provenance unchanged while snoozing reminder eligibility | `features.md:794-807` | [[pipelines/track-expiry]] | `packages/api-client/src/items.test.ts:465-535` |
| SCKRL-406 | Record user confirmation against the active expiry fact without changing its date | `features.md:759-773` | [[pipelines/confirm-expiry]] | `packages/api-client/src/items.test.ts:942-1030` |
| SCKRL-506 | Exclude overdue, missing, null, and invalid dated stock from recipe matches | `features.md:916-943` | [[pipelines/score-recipes]] | `packages/api-client/src/recipes.test.ts:609-627` |
| SCKRL-510 | Stop Cooked it from deleting whole lots until quantity-aware consumption is implemented | `docs/product/delivery.md:233-239` | [[pipelines/cook-recipe]] | `packages/api-client/src/items.test.ts:465-535` |
| SCKRL-511 | Add shopping list items manually or from recipes and check items off | `features.md:974-982` | [[pipelines/manage-shopping-list]] | `packages/api-client/src/shopping-list.test.ts:197-284` |
| SCKRL-511 | Add shopping list rows from a recipe. | `features.md:974-985` | [[pipelines/add-missing-ingredients]] | `packages/api-client/src/shopping-list.test.ts:111-195` |
