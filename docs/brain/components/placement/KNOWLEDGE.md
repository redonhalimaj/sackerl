# Placement and recovery
Repo: sackerl

- [F] Home reads unplaced reviews through the shared client, including on pagination. `sackerl/apps/mobile/app/(tabs)/index.tsx:385-401` `sackerl/apps/mobile/app/(tabs)/index.tsx:620-636` `sackerl/packages/api-client/src/receipts.ts:1257-1282`
- [F] A fresh submission needs an editable, nonempty assignment for every line. The route saves the attempt before sending and stops if a fresh save fails. `sackerl/apps/mobile/lib/receipt-placement.ts:171-185` `sackerl/apps/mobile/app/receipt-placement/[id].tsx:223-247`
- [F] The SDK treats transport failure, HTTP 408, server errors and malformed success as unknown outcomes. Retry reuses the same command and key. `sackerl/packages/api-client/src/receipts.ts:1156-1222` `sackerl/apps/mobile/lib/receipt-placement.ts:346-352`
- [F] Status reconciliation sends the pending key. A matching placed result becomes success, another placement becomes committed, and an unplaced result leaves the attempt available. `sackerl/apps/mobile/app/receipt-placement/[id].tsx:269-284` `sackerl/apps/mobile/lib/receipt-placement.ts:405-420`
- [F] The latest finalize function returns the original result on matching replay and rejects a reused key with different input. Its write block inserts items, acquisition events and the placement result. `sackerl/supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:140-165` `sackerl/supabase/migrations/20261102225020_sckrl_912_placement_error_codes.sql:265-329`
- [F] The mounted screen test compares both serialized calls after an unknown outcome and checks that pending storage clears after replay. Another test covers failure to persist a fresh attempt. `sackerl/apps/mobile/lib/receipt-placement-screen.test.tsx:222-242` `sackerl/apps/mobile/lib/receipt-placement-screen.test.tsx:338-360`

[[Method Correlations#Placement and recovery|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
