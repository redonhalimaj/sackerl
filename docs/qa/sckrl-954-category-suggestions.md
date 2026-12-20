# SCKRL-954 Receipt category suggestions — R1

2026-12-20 Europe/Vienna · Claude Opus 5.5 (`claude-opus-5-5`) · branch
`fix/SCKRL-954-category-suggestions` from `dev` @ `e4ef50d`. Follows the
[SCKRL-921 spike](sckrl-921-spike-report.md) and its real-receipt NO-GO.

**No verdict yet.** The verdict needs a new holdout of the owner's receipts. These receipts must
include LIDL and must not have been used for tuning. All real-receipt numbers below come from the
**tuning set**, so they overstate the result.

## What changed (`packages/api-client/src/receipt-aliases.ts`)

The matcher still categorizes only. It is not wired into `parseReceiptText`, and there is no
migration. The user confirms every category.

| Rule | Why | Example (synthetic) |
| --- | --- | --- |
| Compound heads: a known alias at the end of an unknown word decides (`compound`, 0.70). The prefix must have ≥ 3 letters. | German compounds put the head last | "Dinkelbrötchen" → bakery |
| Flavour and seasoning words only decide when nothing else matches, and then score 0.55 (review). This also applies to a fuzzy near-match on a flavour word | Receipts print the product before its variety | "Joghurt Erdbeer" → dairy |
| Two adjacent words are also tried joined | Compounds printed as two words | "Muesli Riegel" → snacks |
| German elision (`X-/Y`, `X- und Y`) keeps the last word | The shared head decides | "Obst- und Gemuesesaft" → drinks |
| Processed produce (`passiert`, `gehackt`, `geschaelt`) is canned | Same pattern as the `tk` override | "Gehackte Paradeiser" → canned |
| Leading chain line codes (`IC`, `SRD`, `WQ`, `ESL`) are dropped before house-brand detection | They carry no product meaning | "IC Clever Vollm." → dairy, chain BILLA |
| A hand-curated list of 18 widely sold brands (`brand`): strong brands decide (0.70), weak brands only fill gaps (0.60) | Brand-only lines had no product word | "Teekanne …" → drinks |
| More abbreviations (`schlago.`, `frischk.`, `teek.`, `voesl.`, `maisw.` and others), the `lt` unit, and about 25 generic vocabulary words | Common till-roll forms | — |

`AliasMatchMethod` gains `compound` and `brand`, so a suggestion can say why it was made. The type
has no consumers outside the matcher and its tests.

## Measurements (`sckrl-921-measure.test.ts`, top-1 precision, excluding exact matches)

| Corpus | Before (`dev`) | After R1 |
| --- | --- | --- |
| Real receipts, **tuning set** (69 lines: 46 BILLA, 23 HOFER) | 74.2% precision, 51.7% coverage | 95.7% precision, 90.2% coverage |
| Synthetic 921 corpus (115 lines, includes LIDL) | 90.3% precision, 89.9% coverage | 93.8% precision, 95.6% coverage |

- **Synthetic corpus:** it was not used for tuning, and it improved without regressions. This
  suggests the rules are general. The same author who wrote the seed also wrote this corpus, so it
  is not a verdict.
- **Tuning-set caveat:** new vocabulary turned 9 more real lines into exact matches (9 → 18), so the
  "excluding exact" denominator shrank from 60 to 51. HOFER has only 10 non-exact lines (7 covered,
  6 correct).
- **Remaining real misses (5 of 69):**
  - two lines labelled `household`, which is not one of the 10 food categories (see below);
  - a regional snack brand;
  - a nut product;
  - a brand-only lozenge line.
- **Remaining real wrong guesses (2 of 69):**
  - a fruit-flavoured drink falls back to its flavour, at score 0.55, so it is routed to review;
  - a snack box is read as bakery.
- The raw output stays local in `.local/sckrl-954-tuning.txt`, which is gitignored and holds
  private receipt text.

## Open

- **Holdout verdict:** needs 10–15 new owner receipts, including ≥ 3 LIDL, in
  `.local/receipt-corpus/`. A second labeller checks a 20% sample, as in 921. Then rerun with
  `SCKRL_921_CORPUS` pointing at the holdout file only.
- **Open Food Facts brand list:** not done. ODbL licence use needs a Council decision first. The
  18-brand list is hand-written and contains no catalogue data.
- **`household` lines:** non-food items (kitchen roll, toilet paper) can never be correct with the
  current categories. That belongs to the non-food scope (SCKRL-227, Stage 7) or needs an owner
  decision to mark them as non-product in labels.

## Checks (Node 24.24.0)

- `pnpm format:check`, `lint` and `typecheck` passed.
- `pnpm test` passed: api-client 227 + 1 skipped (+18 new SCKRL-954 tests), web 108, mobile 166,
  UI 12, tokens 5.
- `pnpm code:map`, `code:map:check`, `brain:map` and `brain:check` are regenerated and clean.

## Edge cases for QA

1. Compound false positives: words that end in a seed alias but mean something else. "Preis" is
   guarded by the 3-letter prefix rule. Try other everyday words.
2. Flavour demotion when the product word is unknown: "XYZ Erdbeer" should land in review (0.55),
   never at mid or high confidence.
3. A strong brand overriding a real product word: confirm that each strong brand sells
   single-category products in Austria.
4. Elision regex on lines with a hyphen but no separator ("Kaiser-Semmel") should keep both words.
5. Exact matches are unchanged at 0.90. Auto-accept at 0.85 still applies only to exact matches.
