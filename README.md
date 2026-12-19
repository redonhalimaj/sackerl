# Sackerl

**Sackerl** is a mobile-first grocery stock management app for households. It helps users scan or import receipts, review grocery items, place items into real storage locations, track expiry dates, and later use AI-assisted recipe and buying suggestions.

> **Where to go next**
>
> - [CLAUDE.md](CLAUDE.md) - project context, agent guidance, conventions
> - [PROGRAM.md](PROGRAM.md) - long-term product direction, delivery stages, and agent ownership
> - [TEAM.md](TEAM.md) - canonical agent roster, model routing, delegation, and handoffs
> - [Local handoff watcher](scripts/relay.md) - optional Claude and Codex session switching for one ticket
> - [status.md](status.md) - tactical delivery status and decisions
> - [epic.md](epic.md) - product epic map
> - [features.md](features.md) - canonical SCKRL ticket backlog
> - [docs/monorepo.md](docs/monorepo.md) - workspace layout and commands
> - [docs/environment.md](docs/environment.md) - environment variable setup
> - [docs/design](docs/design) - active design handoff pointers
> - [docs/agents](docs/agents) - detailed agent role briefs
> - [Second brain](docs/brain/README.md) - [pipeline gallery](docs/brain/canvas/01-pipelines.canvas), [workflows](docs/brain/SACKERL_BRAIN.md) and [reverse code map](docs/brain/Sackerl/CODEMAP.md)
> - [Code map](docs/code-map/Sackerl%20Code%20Map.md) - Obsidian-friendly flows, methods, callers, and database relationships

## Quick Start

### Requirements

- Node.js 24.3+ - `.nvmrc` provided
- pnpm 9 via Corepack

### Bootstrap

```bash
corepack enable
corepack prepare pnpm@9.15.4 --activate
pnpm install
pnpm dev:web
```

For mobile:

```bash
pnpm dev:mobile
pnpm --filter @sackerl/mobile ios:simulator
```

The Phase 1 design-system foundation is present locally through tokens, shared UI primitives, icon assets, the animated paper bag, brand logo utilities, and the mobile tab shell. Slice 1 now also includes Supabase Auth, profile/household persistence, storage-zone onboarding, the normalized item data model, and item CRUD API routes.

The [Save & Savour roadmap](epic.md) tracks the mobile product after the Phase 3 foundation and initial restyle merged into dev. Start with the [current ticket](status.md#current-work-checkpoint). Claude implements one ticket, Codex validates it independently and the owner tests the result before the next task begins. See the [handoff prompts](docs/agents/codex-claude-handoff.md#start-prompts).

## Monorepo Layout

```text
sackerl/
├── apps/
│   ├── web/                 @sackerl/web - Next.js App Router
│   └── mobile/              @sackerl/mobile - Expo Router
├── packages/
│   ├── api-client/          @sackerl/api-client - shared Supabase-backed clients
│   ├── tokens/              @sackerl/tokens - shared design tokens
│   └── ui/                  @sackerl/ui - shared primitives, icons, logo, and paper bag
├── docs/                    agent docs, environment, monorepo notes
└── .github/workflows/       PR checks
```

## Commands

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm format:check
pnpm code:map
pnpm code:map:check
pnpm brain:map
pnpm brain:check
pnpm brain:trace finalizeReceiptPlacement

pnpm typecheck:web
pnpm typecheck:mobile
pnpm --filter @sackerl/web build
pnpm --filter @sackerl/mobile build
```

## Architecture Quick Reference

- **Monorepo**: pnpm workspaces + Turborepo
- **Web**: Next.js App Router + React + TypeScript
- **Mobile**: Expo SDK 58 + Expo Router + React Native + TypeScript
- **Shared packages**: tokens, UI, and Supabase-backed API client boundaries
- **Default Slice 1 providers**: Supabase Auth + Supabase Postgres, unless explicitly changed
- **Quality gates**: ESLint, Prettier, TypeScript strict mode, Vitest
- **Environments**: `dev`, `staging`, `prod` via ignored local `.env*` files

## CI

GitHub Actions runs install, format check, lint, typecheck, and tests on pull requests and pushes to `main` or `dev`.

## License

License is not set yet.
