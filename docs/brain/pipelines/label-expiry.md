# Display and announce expiry evidence

[[canvas/pipelines/label-expiry.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/presentation/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

Mobile dates derive a label from the active fact. Separate native and web badge renderers share a resolver for visible and spoken text.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Home records whether a displayed date is estimated. | Mobile | [[Sackerl/CODEMAP#^s-753b9972e9a3\|mapExpiringItem]] | Uses 5 | `apps/mobile/app/(tabs)/index.tsx:177` |
| 2 | Stock adds the estimate cue to the row and its spoken description. | Mobile | [[Sackerl/CODEMAP#^s-52edff8c6fad\|LocationRow]] | Uses 4, 5 | `apps/mobile/app/(tabs)/stock.tsx:366` |
| 3 | Expiring includes the date and the estimate suffix in its accessible label. | Mobile | [[Sackerl/CODEMAP#^s-478515aef4b6\|ExpiringRow]] | Uses 4, 5 | `apps/mobile/app/(tabs)/expiring.tsx:261` |
| 4 | Append a request to check a date only when it is an estimate. | Mobile | [[Sackerl/CODEMAP#^s-84a9d4830c75\|expiryProvenanceSpoken]] | Used by 2, 3 · Uses 5 | `apps/mobile/lib/expiry-provenance.ts:38` |
| 5 | Check the classification for the estimate kind. | Mobile | [[Sackerl/CODEMAP#^s-096087e1c37a\|isEstimatedExpiry]] | Used by 1, 2, 3, 4 · Uses 6 | `apps/mobile/lib/expiry-provenance.ts:31` |
| 6 | Map the fact to estimate, confirmed or no label. | Mobile | [[Sackerl/CODEMAP#^s-5ac843c803cf\|expiryProvenanceKind]] | Used by 5 | `apps/mobile/lib/expiry-provenance.ts:11` |
| 7 | The shared native badge supplies a spoken fallback through accessibilityLabel. | UI | [[Sackerl/CODEMAP#^s-2441552225a2\|ProvenanceBadge]] | Uses 9 | `packages/ui/src/provenance.native.tsx:12` |
| 8 | The shared web badge supplies the spoken fallback through aria-label. | UI | [[Sackerl/CODEMAP#^s-e3bb9b000e2a\|ProvenanceBadge]] | Uses 9 | `packages/ui/src/provenance.tsx:11` |
| 9 | Compose separate symbolic and spoken versions for both badge variants. | UI | [[Sackerl/CODEMAP#^s-ba95cc9683fd\|resolveProvenanceLabel]] | Used by 7, 8 | `packages/ui/src/provenance-data.ts:59` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. mapExpiringItem"]
  S2["2. LocationRow"]
  S3["3. ExpiringRow"]
  S4["4. expiryProvenanceSpoken"]
  S5["5. isEstimatedExpiry"]
  S6["6. expiryProvenanceKind"]
  S7["7. ProvenanceBadge"]
  S8["8. ProvenanceBadge"]
  S9["9. resolveProvenanceLabel"]
  S1 -->|call| S5
  S2 -->|call| S4
  S2 -->|call| S5
  S3 -->|call| S4
  S3 -->|call| S5
  S4 -->|call| S5
  S5 -->|call| S6
  S7 -->|call| S9
  S8 -->|call| S9
```

## 4. Requirements trace

**SCKRL-937** · Distinguish confirmed and estimated information through symbols and spoken labels. `docs/product/delivery.md:175-183`

## 5. Failure modes

**Step 6** · A missing date returns no label. A legacy date without a recognized source or confirmation also remains unlabeled.

## 6. Test coverage

**Steps 4–6** · The helper distinguishes unconfirmed estimates, confirmed dates and missing or unknown evidence. `apps/mobile/lib/expiry-provenance.test.ts:24-46`

## 7. Docs vs code disagreements and risks

Shared badge behavior and the individual screen helpers are distinct paths. A helper test cannot establish device accessibility.

## 8. Open questions

Do the visible and spoken cues agree on Home, Stock and Expiring with a screen reader enabled?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

- [[pipelines/load-home]] · steps 1 · same method — [[Sackerl/CODEMAP#^s-753b9972e9a3|mapExpiringItem]]
- [[pipelines/remove-item]] · steps 2, 3 · same file only — `apps/mobile/app/(tabs)/stock.tsx`, `apps/mobile/app/(tabs)/expiring.tsx`
- [[pipelines/resume-review]] · steps 1 · same file only — `apps/mobile/app/(tabs)/index.tsx`
- [[pipelines/edit-stock]] · steps 2 · same file only — `apps/mobile/app/(tabs)/stock.tsx`
- [[pipelines/track-expiry]] · steps 3 · same file only — `apps/mobile/app/(tabs)/expiring.tsx`
