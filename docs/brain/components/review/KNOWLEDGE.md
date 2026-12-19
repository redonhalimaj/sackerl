# Receipt review
Repo: sackerl

- [F] The draft starts from effective item values and retains both database and client line IDs. New manual lines start unresolved. `sackerl/apps/mobile/lib/receipt-review.ts:49-85`
- [F] Mobile builds the save from the current household, rendered generation and revision, then replaces its draft from the returned snapshot if the request, scope and token still match. `sackerl/apps/mobile/app/receipt-review/[id].tsx:359-385`
- [F] The web PUT handler supplies the household from the authenticated lookup and the receipt ID from the route. Both entry points call the same client, which checks duplicate IDs and submits the lines to the save RPC. `sackerl/apps/web/app/receipts/[id]/items/route.ts:39-62` `sackerl/packages/api-client/src/receipts.ts:1571-1591` `sackerl/apps/mobile/app/receipt-review/[id].tsx:368-380`
- [F] The public save wrapper checks that the receipt is unplaced before calling the renamed implementation. A placed receipt raises a conflict. `sackerl/supabase/migrations/20261015100000_sckrl_311_atomic_receipt_placement.sql:226-251`
- [F] Continue to placement requires a saved, clean review with no unresolved lines and at least one included item. The handler opens a separate screen. `sackerl/apps/mobile/app/receipt-review/[id].tsx:420-437`
- [F] Route tests expect 409 on a mocked stale save and reject invalid dates or forged attribution before calling the client. `sackerl/apps/web/app/receipts/[id]/items/route.test.ts:105-137`

[[Method Correlations#Receipt review|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
