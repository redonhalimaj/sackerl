# Sign in and restore a session
Repo: sackerl

[[pipelines/authenticate|Steps and methods]] · [[canvas/pipelines/authenticate.canvas|Canvas]]

- [F] SCKRL-008 scope — Support email, Apple and reset flows and route users according to session state. `sackerl/features.md:256-265`
- [F] The pending read cannot replace a newer sign-in, sign-out or refresh event. `sackerl/apps/mobile/lib/auth-session.test.tsx:169-183`
- [?] Does a cancelled Apple sheet preserve the current route and allow an immediate retry? Owner: Sackerl product and QA.
