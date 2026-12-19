---
tags:
  - code-map
  - mobile
  - authentication
  - household
---

# Authentication and Household

Authentication has two layers. The mobile adapter creates one Supabase auth client with AsyncStorage persistence; the session provider loads the session once, subscribes to auth changes, and exposes `session`, `client`, `signOut`, and `refreshSession`. Source: [apps/mobile/lib/auth.ts](../../apps/mobile/lib/auth.ts), and [apps/mobile/lib/auth-session.tsx](../../apps/mobile/lib/auth-session.tsx).

```mermaid
flowchart TD
  AuthScreen[AuthRoute] -->|email| AuthClient[SackerlAuthClient]
  AuthScreen -->|Apple token| Apple[signInWithApple]
  AuthClient --> Supabase[Supabase Auth]
  Apple --> AuthClient
  Supabase --> Provider[AuthSessionProvider]
  Provider --> Gate[AuthRouteGate]
  Zones[StorageZonesRoute] --> Profile[getMobileProfileClient]
  Profile --> Rest[Supabase REST: membership and household]
  Profile --> Ensure[ensure_household RPC]
  Provider --> Settings[SettingsRoute]
  Settings -->|read / updateHouseholdCalendar| Profile
  Settings -->|signOut| Supabase
```

`AuthRoute` switches among `signIn`, `signUp`, and `reset`. `handleEmailSubmit` delegates to `sendPasswordReset`, `signUpWithEmail`, or `signInWithEmail`; `handleAppleSignIn` delegates to `signInWithApple`. Source: [apps/mobile/app/auth.tsx](../../apps/mobile/app/auth.tsx). The shared client validates URL and anon key, creates a persistent `GoTrueClient`, and wraps email, Apple identity-token, reset, session, auth-state, and sign-out methods. Source: [packages/api-client/src/auth.ts](../../packages/api-client/src/auth.ts).

The storage-zone screen starts with four selected defaults, toggles built-in zones, slugifies custom names, and requires at least one selection. `handleContinue` sends signed-in users through `ensureHousehold` and `updateHouseholdZones`; signed-out users are pushed to auth with `returnTo: '/storage-zones'`. Source: [apps/mobile/app/storage-zones.tsx](../../apps/mobile/app/storage-zones.tsx).

| Method or component                         | Source                                                                             | Called by / calls                                                                                                                       |
| ------------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `getMobileAuthClient`                       | [apps/mobile/lib/auth.ts](../../apps/mobile/lib/auth.ts)                           | `AuthSessionProvider` calls it; calls `createSackerlAuthClient` with AsyncStorage.                                                      |
| `signInWithApple`                           | [apps/mobile/lib/auth.ts](../../apps/mobile/lib/auth.ts)                           | `AuthRoute.handleAppleSignIn` calls it; calls Apple Authentication and `signInWithAppleIdentityToken`.                                  |
| `AuthSessionProvider`                       | [apps/mobile/lib/auth-session.tsx](../../apps/mobile/lib/auth-session.tsx)         | `RootLayout` calls it; calls `getSession`, `onAuthStateChange`, `signOut`.                                                              |
| `SackerlProfileClient.getHousehold`         | [packages/api-client/src/profile.ts](../../packages/api-client/src/profile.ts)     | Home, Stock, Expiring, Suggestions, Recipe, Review and Placement read membership and then the household.                                 |
| `SackerlProfileClient.ensureHousehold`      | [packages/api-client/src/profile.ts](../../packages/api-client/src/profile.ts)     | Storage Zones, Add Item, Stock edits, Scan and Shopping List use the `ensure_household` RPC.                             |
| `SackerlProfileClient.updateHouseholdZones` | [packages/api-client/src/profile.ts](../../packages/api-client/src/profile.ts)     | `StorageZonesRoute.handleContinue` calls it; patches household `zones`.                                                                 |
| `SettingsRoute`                             | [apps/mobile/app/(tabs)/settings.tsx](<../../apps/mobile/app/(tabs)/settings.tsx>) | Tab router calls it; loads the household, lets owners save the calendar, shows members a read-only field, and calls provider `signOut`. |

The [session and household evidence](../brain/components/identity/KNOWLEDGE.md) traces the
membership-first lookup and the [ensure RPC](../../supabase/migrations/20261216100000_f3_ensure_household.sql).
`mapHouseholdForUser` derives role from owner ID. Settings calls `updateHouseholdCalendar` and
recipe consumers use the saved calendar on reload.

The household is the lookup boundary passed to stock, recipe, shopping-list, and receipt clients. There is no true authenticated web product shell in this mobile-oriented implementation; the web app currently supplies API routes and design pages rather than the equivalent signed-in product navigation. Follow [[Mobile Navigation]], [[Receipt Pipeline]], [[API and Database]], [[Sackerl Code Map]], [[Method Index]], and [[Maintenance]].
