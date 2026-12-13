# Architecture v1.2 → v1.3: alignment changes

v1.3 is an alignment revision, not a redesign. The stack, module ownership and transaction rules of
v1.2 stay as they are. Every change below brings the document in line with the 2026-12-13
decisions, the updated design canvas (`../canvas`) and `../backlog/Implementation-Backlog-v1.3.csv`.

Page numbers refer to the v1.2 body pages (`NN / 23`).

## Layout

| Where                  | Change                                                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Whole document         | Order: title page and reading guide first, then diagrams D01–D08, then sections 02–23. Use one page number per page.         |
| p1 cover               | Edition 1.3, with its date. Reading guide: replace "Diagrams D01–D08 precede these numbered sections" with "Diagrams D01–D08 follow this page". |
| D07 header             | Add "Stage 2" to the subtitle.                                                                                               |

## Content

| Page / section               | v1.2 text                                                                       | v1.3 change                                                                                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| p2 "How to use the screens"  | ManualAdd, StockBoard: "parent approval"                                       | ManualAdd and StockBoard are Stage 1 for manual entry and moves. Their helper toggle and helper view are Stage 2 (SS-16).                                         |
| p2 "Resolve these differences" | Lists four design conflicts                                                    | Rename to "Resolved in design v1.3": Insights says "deleted after 30 days, earlier on request"; Learning makes no recognition promise; Consume separates frozen state from place; RecipeDetail and Planner share one serving calculation. |
| p3 "Add the missing capabilities" | —                                                                          | Add one row: provenance badges (Confirmed / Estimate / Learned) in `@sackerl/ui` (SS-04B).                                                                         |
| p8 "Opening and freezing"    | Describes freezing without a stage                                              | Mark as Stage 2 (SS-22A). Stage 1 reminders treat the freezer as a place only. Never extend a printed date.                                                       |
| p10 Authority model          | Helper row, no stage                                                            | Mark the Helper row and the "Parent approval flow" as **Stage 2**, after invitations and roles (SS-23).                                                          |
| p10 Mobile design contract   | —                                                                               | Add: "Confirmed, estimated and learned values use distinct labels; meaning never relies on colour alone."                                                         |
| p11 Scheduling algorithm     | 08:00 default                                                                   | No change. The Reminders design now shows 08:00 to match.                                                                                                          |
| p13 Learning and insights    | Household rules implied                                                         | State it outright: learning is household-specific, nothing enters a shared training set, and shared learning needs its own consent decision. Each learned fact shows its evidence count. |
| p15 Ingredient allocation    | "The RecipeDetail example lists four eggs while Planner proposes deducting three…" | Replace with: "Required 4 eggs, available 3, missing 1, offered as a list addition; deductions only after explicit confirmation" (now shown in the design). |
| p17 Data lifecycle: photos   | "ADR default pending review: 30 days…"                                         | "**Decided 2026-12-13:** 30 days after placement, or 30 days after capture for abandoned or failed receipts. Earlier deletion on request. Privacy review before production." |
| p18 Capacity                 | "…2 MB/page and 7 days retained, about 12 GB"                                  | "…6,000 pages/week × 2 MB ≈ 12 GB per week. With 30-day retention, about **51 GB** before derivatives and backups."                                              |
| p20 Implementation sequence  | Row D: "…and parent review"; roles such as Tech lead, Intake lead               | Drop parent review from row D (it moves to Stage 2). Use TEAM.md roles (table below).                                                                              |
| p21 Stage 1 acceptance suite | T01–T10                                                                         | Stage 1 requires T01–T06 and T08–T10. **T07 Helper moves to the Stage 2 gate.**                                                                                    |
| p22 Stage 2 build order      | "Finish partial actions and undo. Add shared membership…"                       | Add "helper sessions with parent approval (SS-16)" and "frozen state (SS-22A)". Add to the condition: "T07 passes".                                               |
| p23 Fixed product decisions  | Monthly budgets, English before German, …                                       | Add: 30-day default media retention, helper mode in Stage 2, household-only learning, provenance labels.                                                         |
| p23 Privacy and product row  | "Prefer short media retention…"                                                 | "30-day default decided. Confirm region, subprocessors, children's access and deletion obligations before real uploads."                                         |

## Role mapping (p20 and backlog)

| v1.2 role     | TEAM.md role                                                    |
| ------------- | --------------------------------------------------------------- |
| Tech lead     | Orchestrator (Chair)                                            |
| Mobile        | Frontend                                                        |
| Backend, Database, Intake lead | Backend                                        |
| Platform      | Infrastructure (DevOps for CI items)                            |
| QA            | QA                                                              |
| Data lead     | Backend, reviewed by Business Process Analyst                   |
| Privacy lead  | Business Process Analyst; escalate to Orchestrator (privacy)    |
| Product       | Business Process Analyst; owner decision                        |
| Safety lead   | Business Process Analyst + Backend; escalate (health safety)    |

## Backlog changes made in v1.3 CSV

- SS-01 is Stage 1: the entry re-verification, because Stage 0 is Done.
- SS-09 and SS-20 now carry the 30-day retention decision.
- SS-13's work type notes that it contains proposed extension SS-13A.
- SS-16 moves to Stage 2 and depends on SS-23. SS-21 no longer depends on SS-16 and runs T01–T06 and T08–T10.
- SS-25 gains household-only learning, evidence counts and "location never establishes identity".
- New row **SS-04B** (Stage 1): provenance badge primitives.
- New row **SS-22A** (Stage 2): frozen state separate from place.
- Every `Unmapped` row is marked "NEW: create ticket before work". Existing SCKRL IDs are kept.
