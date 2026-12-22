# Receipt recognition review for Claude

2026-12-22 · SCKRL-954 · Advisory feedback from Codex. The owner requested documentation only.
The [existing delivery card](../product/delivery.md#sckrl-954) governs the verdict. Keep R3
frozen at `19e2a10` through the independent holdout. All examples below are invented.

## Highest priorities

1. **Protect private data.** The three local result files had mode 0600, but the tuning labels,
   a backup, a text file and a PNG had mode 0644. The corpus directory had mode 0755.
   Git ignores the corpus. Propose owner-only directories (0700) and files (0600), including
   existing outputs, redaction of payment and loyalty details, scratch cleanup and a check for
   accidentally staged private data. In `packages/api-client/src/sckrl-921-measure.test.ts`,
   raw misses go to stdout even with `SCKRL_921_OUT`. Default to totals and make detailed
   local output opt-in with private permissions. Until then keep logs out of shared systems.
2. **Prevent phantom stock.** Pass the following synthetic receipt to `parseReceiptText` in
   `packages/api-client/src/receipt-parsing.ts`. On local dev it returned four high-confidence
   items (milk, milk, water, milk). The offline R3 matcher is separate from this parser.

   ```text
   Milch 1,29
   Storno Milch 1,29
   Pfand Wasser 0,25
   Rabatt Milch 0,20
   ```

   Deposits and discounts should never add stock. Reconcile a clear cancellation with its
   purchase and flag ambiguous reversals for review. Cover repeated items, partial quantities,
   negative amounts and unmatched returns in full-receipt tests.

## Matcher regression cases for a future revision

| Synthetic input | R3 suggestion | Desired behaviour |
| --- | --- | --- |
| Erdbeereis, Himbeereis, Wassereis | Pantry via `reis` | Recognise `eis` with a valid modifier. Preserve Naturreis and Vollkornreis. |
| Butter-Kekse | Dairy | Prefer the biscuit product over the butter ingredient. Test joined, spaced and hyphenated forms. |
| Storno Milch, Pfandrückgabe Bier | Dairy, drinks | Identify transaction lines before categorisation. |
| Katzenfutter Huhn, Duschgel Milch | Meat, dairy | Flag for review without adding new categories. |

## Evaluation and rollout

The tuning set yielded 62 correct suggestions out of 64 across 69 products. Only 18 reached
the high tier, all exact matches. Synthetic results were 108 correct out of 112 suggestions
across 115 products. These measurements do not establish production accuracy.

- The scorer filters out non-products before scoring. Separately count falsely suggested
  non-products, missed products and incorrect net quantities. Report counts, denominators,
  confidence intervals and breakdowns by retailer and match method.
- Keep development, validation and final holdout receipts separate. Preserve the current
  one-time holdout process. Expand later evaluations across retailers, seasons and formats.
- Proposed longer-term targets for discussion only include product precision ≥99%, category
  precision ≥97%, coverage ≥95%, high-tier precision ≥99%, non-product false positives <1%,
  manual corrections <5% and repeat-product accuracy ≥99%. Define denominators and sample
  requirements before adoption. Council clarification of the high tier remains open.
- After an approved verdict, test parser integration end to end. Calibrate confidence on
  unseen data before interpreting scores as probabilities. Preselect reliable suggestions,
  offer alternatives for ambiguity and leave unknowns unassigned. Preserve user confirmation.

## Later product ideas requiring separate approval

- Let households remember confirmed names, categories, units, pack sizes and preferred
  locations. Allow edits and deletion. Review isolation, retention and storage design first.
  Keep expiry dates user-confirmed and preserve tap and drag placement.
- Add retailer-specific abbreviations, private labels and receipt conventions with a shared
  fallback. Start with BILLA, HOFER and LIDL, then evaluate SPAR and PENNY.
- Evaluate barcode catalogues after licensing review. Consider on-device learning only if
  measured errors justify it. No external AI provider is required for the proposed rule fixes.
