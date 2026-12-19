# Date labels and shared UI
Repo: sackerl

- [F] The mobile helper labels unconfirmed estimated or model dates as estimates. Printed, user-entered or confirmed dates are confirmed. An absent date gets no label. `sackerl/apps/mobile/lib/expiry-provenance.ts:11-29` `sackerl/apps/mobile/lib/expiry-provenance.test.ts:24-46`
- [F] The mobile spoken suffix asks the listener to check an estimated date. `sackerl/apps/mobile/lib/expiry-provenance.ts:31-42`
- [F] The badge resolver supplies separate visible and spoken text. Native binds the spoken fallback to accessibilityLabel and web uses aria-label. `sackerl/packages/ui/src/provenance-data.ts:59-69` `sackerl/packages/ui/src/provenance.native.tsx:12-27` `sackerl/packages/ui/src/provenance.tsx:11-26`
- [F] The UI tests check distinct symbols and labels for all three kinds and verify the spoken estimate includes custom text. `sackerl/packages/ui/src/provenance.test.ts:5-16` `sackerl/packages/ui/src/provenance.test.ts:27-40`
- [J] Inspect both platform renderers when changing a badge. A shared text assertion cannot verify native screen-reader output.

[[Method Correlations#Date labels and shared UI|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
