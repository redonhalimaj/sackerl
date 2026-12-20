# SCKRL-934 Dependency alert triage

2026-12-19 Europe/Vienna · Claude Opus 5.5 (`claude-opus-5-5`) · branch `fix/SCKRL-934-dependency-alerts`
from `dev` @ `f61a819`. This report supersedes the dated [SCKRL-911 audit](sckrl-911-dependabot.md).

## Result

| Source | Before | After this branch |
| --- | --- | --- |
| GitHub Dependabot, open on `main` (152 alerts) | 7 critical, 82 high, 55 medium, 8 low | 3 medium (`css-what`, accepted) |
| Local `pnpm audit` on `dev` (all scopes) | 2 critical, 4 high, 15 moderate, 2 low | 3 moderate (`css-what`, accepted) |

**Why GitHub shows 152:** Dependabot scans the default branch `main`, which predates SCKRL-911 (`next`
^15.1.6, `vitest` ^2.1.8). 911 had already fixed most of them on `dev`. The GitHub count only falls
when `dev` merges into `main`, which the owner set for Stage 1 completion (2026-12-19). The mapping
was computed by matching every open alert's vulnerable range against the versions in this branch's
`pnpm-lock.yaml`.

## Changes

| Package | Before → after | Path | Advisories | Reach |
| --- | --- | --- | --- | --- |
| `vite` (devDep + override) | 6.4.5 → 6.4.6 | root, used by vitest | GHSA-p4f5-76q4-ffq7 **critical**, dev server RCE when network-exposed | dev only |
| `cross-spawn@^7` override | 7.0.6 → 7.1.2 | eslint, Expo/React Native CLI | GHSA-ghv9-86vm-4v8m **critical**, GHSA-m6qr-m48x-3xhh, GHSA-w3gc-668g-rf8f high (Windows) | dev only |
| `ws@^7` / `ws@^8` overrides | 7.5.13 → 7.5.16 / 8.22.1 → 8.23.4 | `@expo/cli`, react-native dev tools | GHSA-37g9-w4hg-h9qr high, pong DoS | dev server / Metro |
| `next` (apps/web) | 15.5.28 → 15.5.31 | web app | GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385 moderate | **shipped web runtime** |
| `node-forge` override | 1.4.2 → 1.4.5 | `@expo/cli` | 4 moderate, 2 low | dev tooling |
| `semver@^6` override | 6.3.1 → 6.3.2 | Expo / Babel | GHSA-rfgr-cjwv-66j6 moderate | build tooling |
| `terser` override | 5.47.1 → 5.51.4 | vite | GHSA-6jpm-p5cq-9q44 moderate | dev only |
| `minimatch@^10` override | 10.2.6 → 11.0.19 (major) | typescript-eslint, `@expo/fingerprint` | GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 moderate | lint and build tooling |

**CI (933 B4):** `migrations-dev` now installs Supabase CLI **3.0.0** with `supabase/setup-cli@v1`
and prints the version before the dry run. Before, it used whatever was on the runner's PATH
(currently the same version, 3.0.0 from Homebrew). Release `v3.0.0` has a `darwin_arm64` asset, which
matches the `sackerl-macbook` runner.

## Accepted

- **`css-what` 6.2.2 (3 moderate: GHSA-2xp8-p559-r942, GHSA-4x64-245j-54h4, GHSA-9j36-46c5-8qff).**
  It is reached through `react-native-svg` > `css-select` 5.2.2, which requires `css-what` ^6. The fix
  is 8.1.0, two majors up. The app never parses SVG or CSS from strings or the network (no
  `SvgXml`/`SvgCss`/`SvgUri` use in `apps` or `packages`). Only bundled icon components render, so no
  untrusted selector reaches the parser. Re-check when `react-native-svg` moves to `css-select` 6+.

## Dependabot update runs failing

The red "Dependabot Updates" runs on `main` (since at least 2026-10-17) are GitHub's automatic
security-update jobs. The repo has no `.github/dependabot.yml`. Each job targets one transitive
package and ends with `security_update_not_possible`, because the parent caps it below the fix. For
example, `css-what` resolves to 6.2.2 with a fix at 8.1.0. This is not a CI or workflow fault. The
jobs should stop failing for everything except `css-what` once `dev` merges into `main`. Optional
later: add a `dependabot.yml` or turn off automatic security updates if the noise matters.

## Checks (Node 24.24.0, pnpm 9.15.4)

| Check | Result |
| --- | --- |
| `pnpm install` | lockfile updated, no peer errors |
| `pnpm format:check`, `lint`, `typecheck` | pass (lint 5/5, typecheck 5/5 tasks) |
| `pnpm test` | pass: api-client 209 + 1 skipped, web 108, mobile 166, ui 12, tokens 5 |
| `pnpm --filter @sackerl/web build` | pass on Next.js 15.5.31 |
| `pnpm audit` | 3 moderate (`css-what`) |

## Edge cases for QA

1. The `minimatch` 10 → 11 override is a major. Lint passed with it. Confirm `eslint` and
   `typescript-eslint` globbing still lint every workspace: there should be no silently skipped files.
   Compare `pnpm lint` file counts against `dev` if possible.
2. The `ws` and `node-forge` overrides touch Metro and the Expo dev server. Start `pnpm dev:mobile` and
   load the app in a simulator to confirm the dev server and fast refresh still connect.
3. The CI pin cannot be exercised without a `dev` push, which deploys. Review the step statically, or
   check that `supabase/setup-cli@v1` with `version: 3.0.0` resolves the arm64 asset.
4. Pre-existing and out of scope: `expo install --check` flags `expo` ~58.1.4, `expo-router` ~58.1.1
   and `react-native-worklets` 0.13.3 as available patch updates. These are direct mobile dependencies
   and this branch does not touch them.

## Not done

- No push, no `dev` deploy and no Dependabot alert dismissals. The GitHub alert state changes only
  when `main` receives these fixes.
- No mobile device or simulator run (edge case 2).

## QA corrections (Codex R1 pass, 2026-12-19)

- `cross-spawn` also reaches Expo/React Native CLI tooling, not only ESLint.
- `minimatch` 11 is also used by `@expo/fingerprint`. Codex compared ESLint file coverage (73 web,
  52 mobile, 19 api-client, 16 UI, 3 tokens) and the Expo fingerprint hash with the old and new
  resolutions and found them identical.
- Of GitHub's 152 alerts, 135 were already out of range on `dev` before this branch, and this branch
  fixes 14 more. 3 remain (`css-what`). See the
  [Codex QA entry](../agents/codex-claude-handoff.md#sckrl-934-r1-codex-to-claude).
- CI pin verified live on 2026-12-20: run `50613862717` (`b6cea65`) installed Supabase CLI 3.0.0 through `supabase/setup-cli@v1` and reported the remote database up to date.
