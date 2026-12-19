# Track and snooze expiring items
Repo: sackerl

[[pipelines/track-expiry|Steps and methods]] · [[canvas/pipelines/track-expiry.canvas|Canvas]]

- [F] SCKRL-408 scope — Keep original expiry date and provenance unchanged while snoozing reminder eligibility `sackerl/features.md:794-807`
- [F] The client test covers update mechanics. The snooze action itself needs a separate regression test. `sackerl/packages/api-client/src/items.test.ts:465-535`
- [?] Which calendar-day boundaries need device regression tests once snooze is separated from expiry? Owner: Sackerl product and QA.
