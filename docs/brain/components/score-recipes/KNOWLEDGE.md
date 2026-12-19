# Score recipes against household stock
Repo: sackerl

[[pipelines/score-recipes|Steps and methods]] · [[canvas/pipelines/score-recipes.canvas|Canvas]]

- [F] SCKRL-506 scope — Exclude overdue, missing, null, and invalid dated stock from recipe matches `sackerl/features.md:916-943`
- [F] The score, matches and missing ingredients agree between the list and the detail request. `sackerl/packages/api-client/src/recipes.test.ts:609-627`
- [?] Should recipe matching continue to use normalized ingredient words only when synonyms are ambiguous? Owner: Sackerl product and QA.
