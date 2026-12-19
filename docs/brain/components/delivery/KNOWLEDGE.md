# Checks and delivery
Repo: sackerl

- [F] The main checks job excludes fork pull requests and runs frozen install, formatting, lint, typecheck and tests on a self-hosted runner. `sackerl/.github/workflows/ci.yml:3-22` `sackerl/.github/workflows/ci.yml:40-54`
- [F] A push to dev can run the migration job after checks. It requires a database secret and runs a dry run followed by an apply. `sackerl/.github/workflows/ci.yml:56-80`
- [F] A separate SQL workflow filters push and pull request paths, checks the PostgreSQL 14 tools and invokes the disposable suite with execution enabled. `sackerl/.github/workflows/sql.yml:3-23` `sackerl/.github/workflows/sql.yml:55-74`
- [F] The local suite requires a PostgreSQL binary directory and prints a plan unless the execute flag is set. `sackerl/supabase/tests/run_sql_suite.py:264-278`
- [J] Keep the tested revision, environment and result together. A workflow definition or a green local check cannot establish which migrations reached a hosted database.

[[Method Correlations#Checks and delivery|Trace this topic]] · [[SACKERL_BRAIN|All workflows]] · [Questions](../../QUESTION_BANK.md)
