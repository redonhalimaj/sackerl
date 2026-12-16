# Save & Savour — Phase 3 design, plan and backlog

**Status:** proposed source for the next migration, prepared on 2026-12-13. It is not the active
design source yet. `Design/Phase 2/sackerl phase 2` stays active, as `CLAUDE.md` says, until the
owner closes the current work in progress (SCKRL-311) and switches over.

This folder holds everything needed for that switch:

- the product design;
- the architecture plan and the changes it needs for v1.3;
- the implementation backlog, aligned with the decisions below.

## What is in this folder

| Path                                                 | What it is                                                                                                      |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `canvas/`                                            | Source of the Save & Savour design canvas: `canvas.json` index plus one `.dc.html` file per artboard (27 boards). |
| `architecture/Save-and-Savour-Architecture-v1.2.pdf` | Architecture and delivery plan, edition 1.2 (baseline).                                                         |
| `architecture/Architecture-v1.3-changes.md`          | Page-by-page amendments that turn v1.2 into v1.3.                                                               |
| `backlog/Implementation-Backlog-v1.2.csv`            | Backlog as delivered with v1.2 (baseline).                                                                      |
| `backlog/Implementation-Backlog-v1.3.csv`            | Backlog aligned with the 2026-12-13 decisions. Adds four columns: TEAM.md role, Design screens, Ticket status and v1.3 change. |

## Viewing the design

The live canvas is a private Claude artifact owned by the repo owner:
<https://claude.ai/artifact/Y2GJAPLynkohKJ7iXJfjvN>.

- It has three pages:
  - **Brand & core screens:** the brand board, plus Home, Stock, Scan, Recipes and List.
  - **Product outlook:** the roadmap, "What's new", and all stage screens.
  - **Page 3:** the owner's empty handmade board, which adds no requirement.
- **Play mode** makes the interactive boards clickable.
- **Share › Export** gives PNG or PDF copies.

The `.dc.html` files need the canvas runtime (`support.js`). They are kept as reviewable source and
do not open as standalone pages. Treat the live canvas, or an export of it, as the visual reference.

The product name in the design is **Save & Savour**. Code identifiers stay unchanged:
`sackerl://`, `app.sackerl.mobile` and `@sackerl/*` (architecture section 3).

## Decisions fixed on 2026-12-13 (owner, after Astra review)

| Topic                | Decision                                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Receipt retention    | Receipt media are deleted after **30 days** by default. Earlier deletion is always available. Privacy review happens before production. |
| Helper mode          | Moved to **Stage 2**, together with household roles and permissions. Test T07 moves with it.                              |
| Learning             | **Household-specific** only. Household mappings never enter a shared training set. Shared learning is a separate, later decision. |
| Role mapping         | Delivery roles follow `TEAM.md`: Orchestrator, Business Process Analyst, Frontend, Backend, Infrastructure, DevOps and QA. |
| Backlog              | Keep existing SCKRL IDs. Create the missing tickets before implementation.                                                |
| Document layout      | Architecture v1.3 puts the title page first, then the diagrams, then the specification.                                   |
| Provenance           | Confirmed information, estimates and learned suggestions are visibly different on every screen.                          |
| Fixed earlier        | Monthly budget; English first, then German; optional "exact dates only"; a tap path for every drag; full manual operation. |

## Display rules the design encodes

These rules are part of the design. They are not decoration.

1. **Provenance labels.**
   - **✓ Confirmed:** solid green chip.
   - **≈ Estimate:** dashed gold outline with the ≈ sign.
   - **✦ Learned:** sprout-green outline.
   - Meaning never relies on colour alone.
   - The legend is on the "What's new" board. Backlog row SS-04B adds these labels as `@sackerl/ui` primitives.
2. **Expiry.**
   - Estimates always carry a warning.
   - With "Exact dates only" on, nothing is saved until every item has a date (Expiry board).
3. **Freezer** (SS-22A, Stage 2).
   - Moving an item to the freezer asks whether it is being frozen.
   - The printed date stays visible and is never extended.
   - The freezer reminder date is optional and set by the user.
   - Thawing asks for a new reminder.
   - Until SS-22A ships, Stage 1 reminders treat the freezer as a place only.
   - The Reminders board already shows the Stage 2 "Frozen items" wording. In Stage 1 that chip is simply the "Freezer" place.
4. **Recipes.**
   - RecipeDetail, Recipes, RecipeAlbum, Planner, Home and List all use one serving calculation: 4 eggs required, 3 available, 1 missing.
   - The missing egg can be added to the list.
   - Stock deductions always need explicit confirmation.
5. **Learning.**
   - The Learning screen has an on/off switch, Correct and Forget for each preference, evidence counts, and "Erase all".
   - A storage location alone never establishes what a product is.
   - An OCR alias needs an explicitly confirmed product name.
6. **Data controls.** The Insights data panel shows the 30-day photo deletion setting, plus Export and Delete.

## Screen → stage → backlog

| Board                                   | Stage                         | Backlog rows           |
| --------------------------------------- | ----------------------------- | ---------------------- |
| Main (brand)                            | Foundation                    | SS-04, SS-04B          |
| Home, Stock, List                       | 1                             | SS-04, SS-07, SS-08    |
| Capture, Scan                           | 1                             | SS-10, SS-11, SS-12    |
| SortGame                                | 1                             | SS-13                  |
| Expiry                                  | 1                             | SS-06, SS-13A          |
| Reminders                               | 1                             | SS-17 to SS-19         |
| ManualAdd, StockBoard (adult)           | 1                             | SS-07, SS-15           |
| ManualAdd / StockBoard helper parts     | **2**                         | SS-16                  |
| Consume                                 | 2 (Moved tab: SS-22A)         | SS-15, SS-22, SS-22A   |
| Insights                                | 2                             | SS-20, SS-26           |
| HouseholdShare, LivePush                | 2                             | SS-16, SS-23, SS-24    |
| Learning                                | 2 to 5                        | SS-25                  |
| Buying                                  | 3                             | SS-28 to SS-30         |
| Recipes, RecipeDetail, Planner, RecipeAlbum, ShareCard | 4              | SS-31 to SS-35         |
| Assistant                               | 5                             | SS-36                  |
| Nutrition                               | 6 (gated)                     | SS-37                  |
| Household (bathroom pilot)              | 7 (gated)                     | SS-38                  |
| Outlook, Additions                      | Roadmap and decision record   | —                      |

## Migration checklist (after SCKRL-311 closes)

1. Ask the architecture author to publish **v1.3**, applying `architecture/Architecture-v1.3-changes.md`.
2. Create SCKRL tickets for every backlog row whose Ticket status is `NEW`:
   SS-04B, SS-16, SS-24A, SS-24, SS-25, SS-27, SS-28, SS-36 and SS-38. Then confirm SS-22A's scope.
3. Update `CLAUDE.md` under "Current Design Source" to point at this folder. Update `status.md` and
   `features.md` with the Stage 1 scope freeze and the moved helper work.
4. Freeze the Stage 1 scope: real receipt → traceable stock, plus reminders verified on physical
   devices (backlog SS-01 to SS-21; T01–T06 and T08–T10).
5. Follow the backlog order and prerequisites. Each item still needs independent QA under the Council workflow.

## Still open (not decided here)

- Privacy review of retention, region, subprocessors, children's access and allergy data (SS-09, SS-27).
- OCR provider (SS-11C), worker hosting (SS-11A, SCKRL-309) and push transport (SCKRL-411/412).
- Whether daily reminders go to each member or to the household (section 11, step 4).
- Shared, cross-household learning: deliberately out of scope until a separate consent decision.

## Implementation started on `dev_design` (2026-12-15)

The design foundation and a Stage 1 visual restyle are applied on this branch. Behaviour, routes,
test IDs and data flows are unchanged; only presentation changed.

| Area | What changed |
| ---- | ------------ |
| `@sackerl/tokens` | Save & Savour palette (warm white, grass green, gold). OKLCH values recomputed. New `amberLine` and `sprout` tokens. `amberDeep` is now the readable gold ink `#6B4E00`. A test checks WCAG AA text contrast. |
| Fonts | Bricolage Grotesque (headings) and DM Sans (body), bundled through `@expo-google-fonts` and loaded in `apps/mobile/app/_layout.tsx`. `fontFace` in tokens names one face per weight; every mobile text style uses the face that matches its weight. |
| `@sackerl/ui` | House-cart mark and "Save & Savour" wordmark (`Logo`, `Mark`). New `ProvenanceBadge` (Confirmed / Estimate / Learned) for SS-04B. Warmer zone colours. |
| Mobile screens | Tab bar: white bar, green active tab, gold Scan button with warm-white ring. Home hero card is green with the brand mark. Estimated expiry dates show a dashed gold "≈" chip and are announced as estimates on Home, Stock and Use soon. Add item shows "≈ Estimate" or "✓ Your date". |

Still open (owner decisions):

- **Tab layout.** The design shows Home / Stock / Scan / Recipes / List. The app keeps
  Home / Stock / Scan / Expiring / Settings until the owner decides, because architecture p10 says
  Recipes is revealed only when ready.
- **App name.** In-app branding says Save & Savour. The store name in `app.json` (`Sackerl`) and
  all code identifiers are unchanged.
- **Paper bag.** The onboarding and placeholder screens keep the paper-bag illustration, now labelled
  "SAVOUR". Replace it with design illustrations when those screens are redesigned.
- **Tickets.** SS-04B (provenance labels) still needs its SCKRL ticket, and this work still needs
  independent QA under the Council workflow before it counts as Done.
