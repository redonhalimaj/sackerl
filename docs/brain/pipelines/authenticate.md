# Sign in and restore a session

[[canvas/pipelines/authenticate.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/identity/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]

## 1. Summary

On launch or sign-in, the session provider reconciles the stored session with new auth events. The route gate chooses onboarding, zone setup or Home.

## 2. Steps

Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.

| # | Step | Component | Method | Related steps | Source |
|---|---|---|---|---|---|
| 1 | Mount the provider and route gate around the Expo stack. | Mobile | [[Sackerl/CODEMAP#^s-07eec9e02469\|RootLayout]] | Uses 2, 9 | `apps/mobile/app/_layout.tsx:8` |
| 2 | Start a session read and subscribe to later auth events. Discard out-of-date reads. | Mobile | [[Sackerl/CODEMAP#^s-531586ab574a\|AuthSessionProvider]] | Used by 1 · Uses 3, 4 | `apps/mobile/lib/auth-session.tsx:30` |
| 3 | Reuse a client with AsyncStorage persistence and URL detection disabled. | Mobile | [[Sackerl/CODEMAP#^s-47b47b8c758c\|getMobileAuthClient]] | Used by 2, 7 | `apps/mobile/lib/auth.ts:18` |
| 4 | Read the current Supabase session. | Client | [[Sackerl/CODEMAP#^s-7bcc4681cf18\|SackerlAuthClient.getSession]] | Used by 2 | `packages/api-client/src/auth.ts:140` |
| 5 | Email entry branches to password reset, sign-up or sign-in. | Mobile | [[Sackerl/CODEMAP#^s-317fa35e9956\|AuthRoute.handleEmailSubmit]] | Uses 6 | `apps/mobile/app/auth.tsx:60` |
| 6 | Submit credentials for the email sign-in branch. | Client | [[Sackerl/CODEMAP#^s-9a33eb320d5c\|SackerlAuthClient.signInWithEmail]] | Used by 5 | `packages/api-client/src/auth.ts:156` |
| 7 | On supported iOS devices, request the Apple identity token for the alternative sign-in path. | Mobile | [[Sackerl/CODEMAP#^s-680e5c3632d2\|signInWithApple]] | Uses 3, 8 | `apps/mobile/lib/auth.ts:31` |
| 8 | Exchange the Apple token through Supabase. | Client | [[Sackerl/CODEMAP#^s-06a106b730ce\|SackerlAuthClient.signInWithAppleIdentityToken]] | Used by 7 | `packages/api-client/src/auth.ts:163` |
| 9 | Wait for the session read, then redirect protected routes or resume zone setup. | Mobile | [[Sackerl/CODEMAP#^s-9a55b9a62946\|AuthRouteGate]] | Used by 1 | `apps/mobile/lib/auth-session.tsx:147` |
| 10 | End a session and ignore superseded results. | Mobile | [[Sackerl/CODEMAP#^s-7eeffd930578\|AuthSessionProvider.value.signOut]] | — | `apps/mobile/lib/auth-session.tsx:125` |

## 3. Flowchart

Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.

```mermaid
flowchart TD
  S1["1. RootLayout"]
  S2["2. AuthSessionProvider"]
  S3["3. getMobileAuthClient"]
  S4["4. SackerlAuthClient.getSession"]
  S5["5. AuthRoute.handleEmailSubmit"]
  S6["6. SackerlAuthClient.signInWithEmail"]
  S7["7. signInWithApple"]
  S8["8. SackerlAuthClient.signInWithAppleIdentityToken"]
  S9["9. AuthRouteGate"]
  S10["10. AuthSessionProvider.value.signOut"]
  S1 -->|JSX| S2
  S1 -->|JSX| S9
  S2 -->|call| S3
  S2 -->|call| S4
  S5 -->|call| S6
  S7 -->|call| S3
  S7 -->|call| S8
```

## 4. Requirements trace

**SCKRL-008** · Support email, Apple and reset flows and route users according to session state. `features.md:256-265`

## 5. Failure modes

**Step 2** · If a newer sign-out event arrives during the initial read, the generation guard discards the old session.

## 6. Test coverage

**Steps 2–4** · The pending read cannot replace a newer sign-in, sign-out or refresh event. `apps/mobile/lib/auth-session.test.tsx:169-183`

## 7. Docs vs code disagreements and risks

The provider test supplies simulated SDK events. Apple identity exchange still needs a supported device.

## 8. Open questions

Does a cancelled Apple sheet preserve the current route and allow an immediate retry?  Owner: Sackerl product and QA.

## 9. Shared code used

Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.

No overlap in the selected steps.
