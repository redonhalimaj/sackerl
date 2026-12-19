# Session and household
Repo: sackerl

- [F] The root mounts the session provider and route gate around the Expo stack. After loading, the gate sends signed-out visitors on protected routes to onboarding. A signed-in return from auth can resume zone setup. `sackerl/apps/mobile/app/_layout.tsx:17-35` `sackerl/apps/mobile/lib/auth-session.tsx:147-171`
- [F] An auth event advances the session generation so a late initial read cannot replace newer state. The provider test resolves the old read after sign-in, sign-out or refresh and checks the newer snapshot. `sackerl/apps/mobile/lib/auth-session.tsx:38-80` `sackerl/apps/mobile/lib/auth-session.test.tsx:169-183`
- [F] Web handlers can verify a bearer token against the Auth user endpoint, then resolve the household separately. `sackerl/apps/web/lib/api-auth.ts:14-48` `sackerl/apps/web/lib/items.ts:21-32`
- [F] The shared reader selects the first membership in ascending household ID order. An owner with no membership gets null. `sackerl/packages/api-client/src/profile.ts:305-330` `sackerl/packages/api-client/src/profile.test.ts:124-134`
- [F] The ensure operation posts to one RPC. Its SQL serializes calls per user, returns an existing membership's household first, or creates or repairs the caller's household and owner membership. `sackerl/packages/api-client/src/profile.ts:336-357` `sackerl/supabase/migrations/20261216100000_f3_ensure_household.sql:17-35` `sackerl/supabase/migrations/20261216100000_f3_ensure_household.sql:55-74`
- [F] The profile test checks the request count, RPC path, selected fields, verb and trimmed name using a mock fetch. `sackerl/packages/api-client/src/profile.test.ts:215-245`
- [?] Which environments have the ensure RPC and verified isolation under real Auth? Owner: Sackerl owner and SCKRL-935 QA.

[[Method Correlations#Session and household|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
