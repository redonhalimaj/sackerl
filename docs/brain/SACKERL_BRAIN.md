# Sackerl engineering brain

[[canvas/01-pipelines.canvas|Pipeline gallery]] · [[canvas/00-whole-graph.canvas|Whole graph]] · [[canvas/02-mr-impact.canvas|Change impact]]

[[REQUIREMENTS|Requirements]] · [[Sackerl/CODEMAP|Method and file index]] · [[Method Correlations|Direct paths]] · [[QUESTION_BANK|Questions]] · [[README|Refresh guide]]

Pick an action. Open its canvas for the step sequence or its note for requirements, failures, tests and shared code. Follow a method to see every resolved caller and every workflow that names it.

| Workflow | Canvas | Scope | Steps |
|---|---|---|---|
| [Sign in and restore a session](pipelines/authenticate.md) | [Open](canvas/pipelines/authenticate.canvas) | SCKRL-008 | 10 |
| [Find or repair a household](pipelines/ensure-household.md) | [Open](canvas/pipelines/ensure-household.canvas) | SCKRL-009 | 8 |
| [Set up storage zones](pipelines/configure-zones.md) | [Open](canvas/pipelines/configure-zones.canvas) | SCKRL-102 | 9 |
| [Set the household calendar](pipelines/set-calendar.md) | [Open](canvas/pipelines/set-calendar.canvas) | SCKRL-406 | 8 |
| [Load Home and storage summaries](pipelines/load-home.md) | [Open](canvas/pipelines/load-home.canvas) | SCKRL-204 | 8 |
| [Display and announce expiry evidence](pipelines/label-expiry.md) | [Open](canvas/pipelines/label-expiry.canvas) | SCKRL-937 | 9 |
| [Capture a receipt](pipelines/capture-receipt.md) | [Open](canvas/pipelines/capture-receipt.canvas) | SCKRL-302 | 8 |
| [Load the development sample receipt](pipelines/load-sample.md) | [Open](canvas/pipelines/load-sample.canvas) | SCKRL-304 | 11 |
| [Parse a receipt](pipelines/parse-receipt.md) | [Open](canvas/pipelines/parse-receipt.canvas) | SCKRL-303 | 9 |
| [Review and save a receipt](pipelines/review-receipt.md) | [Open](canvas/pipelines/review-receipt.canvas) | SCKRL-304 | 11 |
| [Resume a saved review from Home](pipelines/resume-review.md) | [Open](canvas/pipelines/resume-review.canvas) | SCKRL-312 | 8 |
| [Place reviewed items into storage](pipelines/place-receipt.md) | [Open](canvas/pipelines/place-receipt.canvas) | SCKRL-305 | 12 |
| [Recover an uncertain placement](pipelines/recover-placement.md) | [Open](canvas/pipelines/recover-placement.canvas) | SCKRL-311 | 8 |
| [Add an item to stock](pipelines/add-item.md) | [Open](canvas/pipelines/add-item.canvas) | SCKRL-212 | 9 |
| [Edit a stock item](pipelines/edit-stock.md) | [Open](canvas/pipelines/edit-stock.canvas) | SCKRL-213 | 5 |
| [Remove an item from stock](pipelines/remove-item.md) | [Open](canvas/pipelines/remove-item.canvas) | SCKRL-213 | 5 |
| [Track and snooze expiring items](pipelines/track-expiry.md) | [Open](canvas/pipelines/track-expiry.canvas) | SCKRL-408 | 8 |
| [Confirm an expiry date](pipelines/confirm-expiry.md) | [Open](canvas/pipelines/confirm-expiry.canvas) | SCKRL-406 | 5 |
| [Score recipes against household stock](pipelines/score-recipes.md) | [Open](canvas/pipelines/score-recipes.canvas) | SCKRL-506 | 8 |
| [Cook a suggested recipe](pipelines/cook-recipe.md) | [Open](canvas/pipelines/cook-recipe.canvas) | SCKRL-510 | 6 |
| [Manage the shopping list](pipelines/manage-shopping-list.md) | [Open](canvas/pipelines/manage-shopping-list.canvas) | SCKRL-511 | 11 |
| [Add missing ingredients](pipelines/add-missing-ingredients.md) | [Open](canvas/pipelines/add-missing-ingredients.canvas) | SCKRL-511 | 6 |

## Coverage

22 workflows · 53 source files in explicit steps · 147 distinct step methods · 791 indexed callables. See [[COVERAGE]] for boundaries. Shared method counts exclude file-only matches.
