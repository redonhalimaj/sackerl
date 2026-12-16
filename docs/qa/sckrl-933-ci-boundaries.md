# SCKRL-933 — CI and database deployment boundaries (R3)

- **Date:** 2026-12-16 (Europe/Vienna) · **Author:** Claude (Opus 5.5, `claude-opus-5-5`), DevOps lane
- **Candidate:** branch `qa/SCKRL-933-ci-boundaries`, base `012f46bc388de83ea9bbf6c01311ab431d397af1` (local `dev` after the 931/932 integration). R1 observations were made on `bc4be7e`. `git diff --exit-code bc4be7e 012f46b -- .github/workflows` is empty, so the workflow source is identical at both revisions.
- **Hosted read-only evidence:** `gh` queries at **2026-12-16T22:04Z** (R2 refresh). Earlier R1 reads were taken around 2026-12-16T21:30Z and matched.
- **Method:** I read `.github/workflows/ci.yml` and `sql.yml` at HEAD, plus **read-only** `gh` queries of runs, runners and the `dev` environment's secret names and protection. Nothing was pushed, dispatched, deployed or migrated, and I read no hosted database.

## 1. Trigger matrix

| Event | `ci.yml` `checks` | `ci.yml` `migrations-dev` (hosted dev write) | `sql.yml` (disposable PG14, no secrets) |
| --- | --- | --- | --- |
| Push to `feature/**` | not triggered | **no** | runs if `supabase/**` or `sql.yml` changed |
| Push to other branches (`qa/**`, `fix/**`, `spike/**`) | not triggered | **no** | not triggered |
| PR from a same-repo branch | runs | **no** (`event_name` is not `push`) | runs if paths match |
| PR from a fork | skipped (`head.repo` guard) | no | skipped |
| Push to `dev` | runs | **yes**: after `checks`, `supabase db push --yes` with `DEV_DATABASE_URL` | runs if paths match |
| Push to `main` | runs | no (no prod deploy job exists) | runs if paths match |
| `workflow_dispatch` (any ref) | runs (`ci.yml:8`) | **no** (`event_name` is not `push`) | runs (`sql.yml:13`, optional `pg_bin` input; disposable PG14 only, no secrets) |
| Local commit or merge, no push | not triggered | **no** | not triggered |

**Conclusion:** a feature-branch push, a manual dispatch and any local-only merge cannot change hosted data. The only hosted write path is a **push to the remote `dev` branch**, gated by `if: github.event_name == 'push' && github.ref == 'refs/heads/dev'` and `needs: checks`.

## 2. Findings

| # | Severity | Finding | Evidence | Suggested owner action |
| --- | --- | --- | --- | --- |
| B1 | **High (operational)** | **Observed 2026-12-16T22:04Z:** the runner `sackerl-macbook` is `offline`. CI run `49821215425` (event `push`, branch `dev`, `bc4be7e`) is `queued` with only its `checks` job listed, also `queued`. SQL suite run `49677751676` (`e9a7de3`) is `queued`. **Conditions for a hosted write:** if a runner with labels `self-hosted, sackerl` picks the CI run up, `migrations-dev` runs only after `checks` succeeds (`needs: checks`). It then runs `supabase db push --dry-run`, then `--yes`, with `DEV_DATABASE_URL`, and applies whatever the hosted history shows as pending (see B3). If `checks` fails, no migration runs. **Cancellation:** `concurrency: ci-${{ github.ref }}` with `cancel-in-progress: true` (`ci.yml:15-17`) lets a newer run on the same ref cancel this one at any point: during `checks`, the dry run or the apply. A cancel *before* the apply step starts prevents that attempt's apply. A cancel *after* `supabase db push --yes` has started leaves the database outcome **unknown** until it is verified (for example by a later `--dry-run` or a history read). No `dev` CI run since 2026-12-15 has reached `migrations-dev` | `gh run view 49821215425`, `gh api …/actions/runners` | Decide before the runner returns: let the run proceed, or cancel `49821215425`. I did not cancel it |
| B2 | Medium | The `dev` environment has **no protection rules and no branch policy**. Deployment is automatic on every `dev` push, with no reviewer gate | `gh api …/environments/dev` → `protection_rules: []`, `deployment_branch_policy: null` | Optional: add a required reviewer or a `dev`-only branch policy (owner-only GitHub setting) |
| B3 | Medium (unknown) | It is unknown whether hosted dev's migration history records F3 `20261216100000`. It was "applied to hosted dev" on 2026-12-16, and the method is not recorded in `e9a7de3`. If it is unrecorded, the next `db push` re-runs it. The migration is **re-run-safe**: `create or replace function`, revoke/grant, and the backfill uses `where not exists … on conflict do nothing`. History was "up to date" after the 912 `db push` on 2026-11-03 | `supabase/migrations/20261216100000_f3_ensure_household.sql:6,82-86`; decision log 2026-11-03 | Run `supabase db push --dry-run` against dev (read-only) before B1 resolves, to see the pending list |
| B4 | Medium | **Stale or unpinned runtime pins:** the Supabase CLI is whatever is on the runner's `PATH` (no version pin). Actions are pinned by major tag (`checkout@v4`, `setup-node@v4`, `upload-artifact@v4`), not SHA. PG14 comes from the runner's Homebrew | `ci.yml:77,80`; `sql.yml:45-61` | Pin the Supabase CLI version in CI (e.g. `supabase/setup-cli` with a version); SHA-pinning actions is optional |
| B5 | Low | Consistent pins: `.nvmrc` 24.24.0 matches `engines.node ^24.3.0`. pnpm 9.15.4 is in both `packageManager` and `corepack prepare`. `--frozen-lockfile` is used | `ci.yml:33-41`, `package.json:5-8` | none |
| B6 | Low (coverage) | CI does not run web Playwright (`e2e:api`) or mobile Maestro. Those need hosted fixtures and remain manual or QA-run (932). `qa/**` branch pushes get no CI at all, only PRs | `ci.yml` steps | Consider adding `qa/**` to push triggers for `checks` only |
| B7 | Info → 934 | Dependabot Updates runs on `main` have failed since at least 2026-12-13 | `gh run list` | Triage under SCKRL-934 |

`DEV_DATABASE_URL` exists as a `dev` environment secret (set 2026-11-03), so the deploy job would not fail closed on a missing secret.

## 3. Edge cases for independent QA

The implementer recorded these scenarios for Codex to confirm or rule out:

1. **Merge commits on `dev`:** a *local* merge into `dev` (like `012f46b`) triggers nothing. Only *pushing* it to the remote `dev` starts CI, and `migrations-dev` follows if `checks` passes.
2. **Concurrency cancellation:** a newer push to the same ref can cancel an in-progress run at any step, not only after `checks`. Before apply, the apply is prevented. During `supabase db push --yes`, what reached the database is unknown until it is verified. QA should confirm whether the Supabase CLI applies each migration in its own transaction, because that limits how partial a cancelled apply can be. That is not established here.
3. **Tag or branch name tricks:** a branch named `dev` on a fork, or a tag `dev` (`refs/tags/dev`), must not match `refs/heads/dev`.
4. **Re-run of an old `dev` run:** "Re-run jobs" on an old run deploys *that* commit's migrations. Check whether a rollback through a re-run is possible or dangerous.
5. **`workflow_dispatch` on `dev`:** confirm that `event_name` is `workflow_dispatch`, so no deploy happens.
6. **Path filters:** a `dev` push touching only docs still deploys (no `paths` filter on `ci.yml`). It is harmless if nothing is pending, but it still opens a DB connection.
7. **Runner reuse:** the deploy job and PR checks share one self-hosted laptop. Check that a same-repo PR cannot read `DEV_DATABASE_URL` (environment-scoped, so it should be unavailable outside the `dev` environment).
8. **Dependabot PRs:** they come from the same repo (`dependabot/**`), so they pass the `head.repo` guard and run on the self-hosted runner, without secrets.

## 4. Limits

- No pipeline was executed, so there is no fresh pipeline log. The queued run is the next real log.
- Hosted runner and run states are point-in-time reads (timestamps above). They change as soon as the runner comes online.
- I did not read hosted `supabase_migrations.schema_migrations`. B3 stays unknown.
- Codex's half of the card (frozen CI, Vitest, SQL suite, Playwright coverage, dev-only deploy) is an independent recheck of this matrix.
