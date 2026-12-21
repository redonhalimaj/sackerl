# SCKRL-954 Receipt category suggestions — R1 to R3

2026-12-20 Europe/Vienna · Claude Opus 5.5 (`claude-opus-5-5`) · branch
`fix/SCKRL-954-category-suggestions` from `dev` @ `e4ef50d`. Follows the
[SCKRL-921 spike](sckrl-921-spike-report.md) and its real-receipt NO-GO.

**No verdict yet.** The verdict needs a new holdout of the owner's receipts. These receipts must
include LIDL and must not have been used for tuning. All real-receipt numbers below come from the
**tuning set**, so they overstate the result.

## What changed (`packages/api-client/src/receipt-aliases.ts`)

The matcher still categorizes only. It is not wired into `parseReceiptText`, and there is no
migration. The user confirms every category.

| Rule                                                                                                                                                                               | Why                                           | Example (synthetic)                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | --------------------------------------- |
| Compound heads: a known alias at the end of an unknown word decides (`compound`, 0.70). The prefix must have ≥ 3 letters.                                                          | German compounds put the head last            | "Dinkelbrötchen" → bakery               |
| Flavour and seasoning words only decide when nothing else matches, and then score 0.55 (review). This also applies to a fuzzy near-match on a flavour word                         | Receipts print the product before its variety | "Joghurt Erdbeer" → dairy               |
| Two adjacent words are also tried joined                                                                                                                                           | Compounds printed as two words                | "Muesli Riegel" → snacks                |
| German elision (`X-/Y`, `X- und Y`) keeps the last word                                                                                                                            | The shared head decides                       | "Obst- und Gemuesesaft" → drinks        |
| Processed produce is canned: `passiert` always, `gehackt`/`geschaelt` only for tomatoes, never with `frisch` (R2)                                                                  | Same pattern as the `tk` override             | "Gehackte Paradeiser" → canned          |
| Leading chain line codes (`IC`, `SRD`, `WQ`, `ESL`) are dropped before house-brand detection                                                                                       | They carry no product meaning                 | "IC Clever Vollm." → dairy, chain BILLA |
| A hand-curated list of 18 widely sold brands (`brand`). An explicit product word always wins (R2). Strong brands beat only weak evidence (0.70), weak brands only fill gaps (0.60) | Brand-only lines had no product word          | "Teekanne …" → drinks                   |
| More abbreviations (`schlago.`, `frischk.`, `teek.`, `voesl.`, `maisw.` and others), the `lt` unit, and about 25 generic vocabulary words                                          | Common till-roll forms                        | —                                       |

`AliasMatchMethod` gains `compound` and `brand`, so a suggestion can say why it was made. The type
has no consumers outside the matcher and its tests.

## Measurements (`sckrl-921-measure.test.ts`, top-1 precision, excluding exact matches)

| Corpus                                                       | Before (`dev`)                  | After R1                        |
| ------------------------------------------------------------ | ------------------------------- | ------------------------------- |
| Real receipts, **tuning set** (69 lines: 46 BILLA, 23 HOFER) | 74.2% precision, 51.7% coverage | 95.7% precision, 90.2% coverage |
| Synthetic 921 corpus (115 lines, includes LIDL)              | 90.3% precision, 89.9% coverage | 93.8% precision, 95.6% coverage |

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

## R2: fixes for Codex R1 findings

Codex asked for changes in [R1](../agents/codex-claude-handoff.md#sckrl-954-r1-codex-to-claude)
(Q1–Q4). Each fix is a generic rule, with a synthetic regression test.

| Finding                                                                                     | Fix                                                                                                                                                                                                                                                                                                                                             | Result now                                                                      |
| ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Q1: a strong brand replaced an explicit product word ("Ricola Instant Tee" → snacks)        | A brand never beats an exact match or a direct non-flavour product word. Strong brands beat only flavour-only, compound or fuzzy evidence. Ricola is demoted to weak, because it also sells tea. Iglo is now a frozen marker, like `tk`, so "Iglo Fischstäbchen" stays frozen                                                                   | drinks, token, 0.75                                                             |
| Q2: `gehackt` made fresh produce canned ("Gehackte Petersilie frisch")                      | `passiert` always means preserved. `gehackt` and `geschaelt` mean preserved only for tomatoes. `frisch` vetoes the rule                                                                                                                                                                                                                         | produce, token, 0.75                                                            |
| Q3: unvalidated compound modifiers ("Schokobananen", "Marzipankartoffel" → produce at 0.70) | A compound head scores 0.70 only when its modifier is a known word: a seed alias, an abbreviation, a flavour word or a general German food modifier such as _dinkel_, _bauern_, _rispen_ or _brat_. A confection modifier (_schoko_, _marzipan_, _nougat_ and others) makes the line a snack at 0.60. Any other modifier goes to review at 0.60 | snacks, compound, 0.60                                                          |
| Q4: plural flavour words escaped the flavour rule ("XYZ Erdbeeren" → 0.75)                  | `isFlavourToken` also strips the inflection endings `-en`, `-n`, `-e` and `-s`, and lists `aepfel` and `nuesse` explicitly. Herbs and roots used as tea or seasoning varieties (_rosmarin_, _ingwer_, _salbei_ and others) count as flavour words, so the Teekanne herb case still resolves by brand                                            | produce, token, 0.55; "Erdbeeren Joghurt" → dairy; exact "Erdbeeren" stays 0.90 |

Codex's other probes:

- "Sonnenmilch" and "Gesichtswasser" now go to review (0.60) instead of mid confidence.
- "Teekanne Teefilter" is still drinks at 0.70. It is a non-food item, and the non-food taxonomy is
  out of scope, so this risk is recorded here and not fixed.
- Alpro's plant drinks stay `dairy`, the same as the seed's `haferdrink` and `sojadrink`.

### R2 measurements (exact counts)

R2 changes the **category of no line** in either corpus compared with R1. Only scores move. So
precision, coverage and the common-population counts Codex reported for R1 are unchanged:

| Corpus                | Exact (all correct) | Excluding exact                              | Mid tier (≥ 0.65), all rows | Mid tier, excluding exact | High tier (≥ 0.85)                            |
| --------------------- | ------------------- | -------------------------------------------- | --------------------------- | ------------------------- | --------------------------------------------- |
| Synthetic, 115 lines  | 47/47               | 61/65 correct (93.8%), 65/68 covered (95.6%) | R1 106/109 → R2 104/106     | R1 59/62 → R2 57/59       | 47/47 all rows; **n/a (n=0)** excluding exact |
| Real tuning, 69 lines | 18/18               | 44/46 correct (95.7%), 46/51 covered (90.2%) | R1 57/58 → R2 54/55         | R1 39/40 → R2 36/37       | 18/18 all rows; **n/a (n=0)** excluding exact |

- **Per chain, excluding exact:**
  - Synthetic: BILLA 22/24 correct, 24/25 covered; HOFER 24/25, 25/27; LIDL 15/16, 16/16.
  - Tuning: BILLA 38/39, 39/41; HOFER 6/7, 7/10; no LIDL.
- **Score-only changes:**
  - three lines (two synthetic, one tuning) moved from 0.75 to 0.55, because a plural flavour word is now recognised;
  - three compounds with an unrecognised modifier moved from 0.70 to 0.60;
  - one synthetic Iglo line changed from brand to token while staying frozen.
  - The one line that moved to 0.55 and was previously wrong is now routed to review.
- **High-tier gate:** ≥ 0.85 is still assigned only to exact matches, so the excluding-exact high
  tier has n = 0. That is not a pass. It needs the Council clarification Codex raised, and must be
  measured on the independent holdout.

## R3: fixes for Codex R2 findings

Codex asked for changes in [R2](../agents/codex-claude-handoff.md#sckrl-954-r2-codex-to-claude)
(Q2a, Q3a, Q4a). Each fix is a generic rule, with a synthetic regression test.

| Finding                                                                                                         | Fix                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Result now                                                 |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Q2a: the fresh veto never ran when a canned seed phrase won ("Gehackte Tomaten frisch" → canned)                | The fresh veto now runs on every canned match, not only on inferred ones. If the line has a produce word, that word is suggested at 0.75. Otherwise the line stays canned but goes to review (0.60). Without `frisch`, "Gehackte Tomaten" is still canned at 0.90                                                                                                                                                                                                         | produce, token, 0.75                                       |
| Q3a: a confection modifier turned every head into snacks ("Schokojoghurt", "Schokocroissant", "Karamellkaffee") | A confection modifier means a sweet only in front of a fruit or vegetable head ("Schokobananen", "Marzipankartoffel"). In front of any other head it is a known flavour modifier (0.70, head category). The chocolate override no longer replaces an explicit product: it still wins over milk words ("Milch Schoko" is milk chocolate) and over weak evidence. "Schokolade" and "Kakao" lose a tie to another product word on the same line, so "Schoko Pudding" → dairy | dairy, bakery or drinks, compound, 0.70                    |
| Q4a: fruits missing from the hand list ("Birnen Joghurt" → produce)                                             | The fruit part of the produce seed (`fruitSeed`) is now part of the flavour vocabulary, so every seed fruit behaves the same. `isFlavourToken` also accepts a singular or stem of a listed plural ("Birne", "Erdbeer"). Avocado stays produce only                                                                                                                                                                                                                        | dairy, token, 0.75; "XYZ Birnen" 0.55; exact "Birnen" 0.90 |
| Known limitation: "Ricola Kraeutertee" → produce, fuzzy                                                         | Three-letter heads (`tee`, `eis`, `oel`, `rum`) count as compound heads, but only after a known modifier                                                                                                                                                                                                                                                                                                                                                                  | drinks, compound, 0.70                                     |

**Behaviour change:** "Schoko Pudding" (two words) moves from snacks (R1/R2) to dairy, consistent
with "Schokopudding". "Mais frisch" stays canned but now goes to review (0.60).

### R3 measurements

Compared line by line with R2, **no line changes category, method or score** in either corpus.
All R2 counts therefore still hold:

- precision, coverage, per-chain and common-population counts;
- mid tier: 104/106 and 54/55 on all rows;
- high tier: 47/47 and 18/18 on all rows; **n/a (n=0)** excluding exact.

The new rules are covered only by the synthetic regression probes. The holdout is the real test.

## Open

- **Holdout verdict:** needs 10–15 new owner receipts, including ≥ 3 LIDL, in
  `.local/receipt-corpus/`. A second labeller checks a 20% sample, as in 921. Then rerun with
  `SCKRL_921_CORPUS` pointing at the holdout file only.
- **Open Food Facts brand list:** not done. ODbL licence use needs a Council decision first. The
  18-brand list is hand-written and contains no catalogue data.
- **`household` lines:** non-food items (kitchen roll, toilet paper) can never be correct with the
  current categories. That belongs to the non-food scope (SCKRL-227, Stage 7) or needs an owner
  decision to mark them as non-product in labels.

- **High-tier denominator:** the delivery card's auto-accept gate needs a Council clarification
  before any GO verdict (see R2 measurements).

## Checks (Node 24.24.0)

- R1: api-client 227 + 1 skipped (+18 new SCKRL-954 tests).
- R3, forced with no cache: same commands passed, 8 of 8 test tasks with none cached. api-client
  269 + 1 skipped (+20 R3 tests), web 108, mobile 166, UI 12, tokens 5. `code:map:check` and
  `brain:check` are clean.
- R2, forced with no cache:
  - `pnpm format:check`, `lint --force` and `typecheck --force` passed.
  - `pnpm run test --force` passed 8 of 8 tasks: api-client 249 + 1 skipped (+22 new R2 tests), web 108, mobile 166, UI 12, tokens 5.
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
6. R2 compound modifiers: a modifier missing from the general list drops a correct compound to
   review (0.60). That is safe, but it costs mid-tier coverage. Umlaut-less receipt spellings of
   flavour words ("krauter") are not normalised.
7. R2 inflection stripping requires a stem of at least four letters, so short words such as
   "salat" never become flavour words. Try other plural nouns that end in a flavour stem.
8. R3 fresh veto: a canned line with `frisch` and no produce word is canned at review (0.60).
   Check other preserved seed phrases with a fresh marker.
9. R3 three-letter heads after known modifiers: "Nusseis" → frozen, "Kraeutertee" → drinks. Try
   other words that end in `tee`, `eis`, `oel` or `rum`.
10. R3 chocolate: "Milch Schoko" stays snacks (milk chocolate), but a chocolate milk printed as
    "Schoko Milch" is also snacks. That is an open ambiguity.
