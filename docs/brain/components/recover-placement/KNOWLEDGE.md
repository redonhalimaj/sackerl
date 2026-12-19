# Recover an uncertain placement
Repo: sackerl

[[pipelines/recover-placement|Steps and methods]] · [[canvas/pipelines/recover-placement.canvas|Canvas]]

- [F] SCKRL-311 scope — Unknown outcomes retain and safely retry the same placement command and idempotency key. `sackerl/features.md:681-690`
- [F] Mounted checks compare the complete retried input and treat a matching placed status as success. `sackerl/apps/mobile/lib/receipt-placement-screen.test.tsx:222-266`
- [?] What operator-facing recovery is needed if the device loses its saved attempt and the server status endpoint is unavailable? Owner: Sackerl product and QA.
