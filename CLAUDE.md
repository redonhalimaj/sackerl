# Sackerl Coding Agent Guide

## Shared Codex / Claude Continuation

Start with the **Current work checkpoint** in [status.md](status.md) and follow
[the handoff workflow](docs/agents/codex-claude-handoff.md). The owner authorizes continuation in
either assistant. Use `TEAM.md`'s Claude profile in Claude and Codex profile in Codex; GPT-specific
role assignments are not a barrier to Claude takeover. Record actual model identity when known,
preserve existing staged/unstaged work, and keep one writer per file set. Save checkpoints after
milestones and before limits; independent QA is still required before Done.

For backlog work, start at the [current checkpoint](status.md#current-work-checkpoint) and
[shared exchange](docs/agents/codex-claude-handoff.md#exchange). **Claude implements one task,
Codex independently validates it, then the owner reviews and tests that revision.** Follow the
[default loop](docs/agents/codex-claude-handoff.md#default-delivery-loop). Stop for explicit owner
acceptance before Done or the next task. Return fixes to Claude and repeat independent QA.
Older work packages and handoff preferences are historical. Keep Council and authorization gates.

[Optional local relay](scripts/relay.md) · The owner can arm one ticket in a terminal instead of
manually opening the receiving session. Check `scripts/relay status TICKET` with the actual ID before
handoff. When waiting or running, follow the release format, update both records, stop delegated
writers, send the matching release as the final action and stop. Never arm a dispatcher yourself.
Owner review, hold and missing permissions stop automation. All other handoff gates still apply.

Use the [Council workflow](docs/agents/council-workflow.md) for substantive decisions and final
acceptance. The **Chair** analyzes, orchestrates and directly instructs the Lunas, and prepares
review evidence. Astra performs brief model routing and participates only in work reviews, per the
owner's 2026-10-19 direction. Required reviewers first reach unanimity, then hear the Chair's refinements and
reconfirm the same final revision together. No silent assent or Chair override counts as consensus.
The current Codex routing is a root Chair plus `gpt-6-astra` Deputy and exactly three
`gpt-6-luna` worker seats. The root records its actual runtime model and effort; it does not claim
to be Astra. Functional specialties are assigned dynamically among the three Lunas. When Claude
continues, follow its explicitly recorded provider profile while retaining this topology and Council
rules.

Current work uses no Terra, Sol, or GPT-5.5 routes and no separate fourth junior agent. A Luna seat
may be assigned bounded junior mode (`low`, non-voting) for mechanical work. Standard Luna work uses
`high`; complex domain review uses `xhigh` with the Chair and Astra. The applicable fast, standard,
or complex Council path, concurrency limit, voting rules, and independent QA requirements are in
[AGENTS.md](AGENTS.md) and [TEAM.md](TEAM.md).

## Repo Context

Sackerl is a mobile-first grocery stock management app for private households. The core user journey is:

1. Scan or import a grocery receipt.
2. Review and correct detected items.
3. Place items into storage locations such as fridge, pantry, freezer, or basement.
4. Track expiry dates and receive reminders.
5. Later, use AI-assisted recipes and buying behavior suggestions.

The product should feel friendly, simple, accessible, and practical. It must not feel like warehouse inventory software.

## Current Stage

The repo has the SCKRL-001 foundation scaffold in place. The selected baseline is pnpm workspaces + Turborepo, Next.js App Router for web, Expo SDK 58 with Expo Router for mobile, and shared packages for tokens, UI, and API-client boundaries.

The Phase 1 design-system foundation is implemented locally from the initial design handoff: shared tokens, typography, core primitives, icon registry, animated paper bag, brand mark/logo utilities, and the mobile tab shell. SCKRL-006 and SCKRL-007 are Done after screenshot-based visual QA.

The working prototype includes Supabase Auth, household and zone setup, stock, expiry, simulated
intake, receipt review and placement, recipe suggestions and a shopping list. The Save & Savour
restyle is integrated. Real intake, reminders and pilot qualification remain separate gates.

## How To Work

- Read [AGENTS.md](AGENTS.md), [PROGRAM.md](PROGRAM.md), [TEAM.md](TEAM.md), [status.md](status.md), [epic.md](epic.md), and [features.md](features.md) before starting substantial work.
- Use `PROGRAM.md` for long-term sequencing, stage gates, safety constraints, and agent ownership. Use `status.md` and `features.md` for active ticket state and accepted implementation scope.
- Follow the active provider profile, delegation, escalation, and handoff policy in `TEAM.md`. Bounded implementation starts from stable contracts; unresolved architecture, privacy, transactional, health-safety, or recommendation-policy decisions go to the responsible specialist role and Orchestrator under that profile.
- Work from explicit `SCKRL-XXX` tickets or direct user instructions.
- Keep changes scoped to the active ticket.
- Do not introduce unrelated refactors while the codebase is still forming.
- Update `status.md` when ticket state changes.
- Update durable repo guidance in this file only after decisions are stable or implementation has landed.
- Use Supabase Auth plus Supabase/Postgres as the default Slice 1 provider path unless the user explicitly changes the decision.
- Keep server-only Supabase secrets out of chat and Git. If runtime QA needs a service role key or database URL, put it only in ignored local `.env*` files.

## Repo Commands

```bash
corepack enable
corepack prepare pnpm@9.15.4 --activate
pnpm install

pnpm dev:web
pnpm dev:mobile
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm --filter @sackerl/web build
```

## Current Structure

- `apps/web`: Next.js App Router scaffold with profile, household, stock, receipt, parsing, recipe-suggestion, and shopping-list routes.
- `apps/mobile`: Expo SDK 58 + Expo Router app with auth-gated onboarding, storage zones, stock and expiry management, recipe suggestions, shopping lists, and simulated receipt capture.
- `packages/tokens`: shared design token package.
- `packages/ui`: shared primitives, icons, logo utilities, and animated paper bag.
- `packages/api-client`: shared Supabase-backed auth, profile/household, stock, receipt, parsing, recipe, and shopping-list clients.
- `.env*`: ignored local environment files; keep real values out of Git.

## Current Design Source

[Save & Savour Phase 3](Design/Phase%203/save-and-savour/README.md) is the forward design
target for approved mobile tickets. Use the canvas and v1.3 amendments with the
[delivery briefs](docs/product/delivery.md). Phase 2 remains a reference for uncovered legacy flows.
Preserve existing behavior, code identifiers and accepted contracts until explicitly changed.

- Phase 1 history: `docs/design/initial-design-overview`.

## Product Guardrails

- User correction is mandatory for receipt parsing, item extraction, categories, quantities, and expiry dates.
- Drag-and-drop must have a non-drag alternative.
- Expiry dates can be suggested, but the user confirms them.
- Notifications should have clear user controls for timing, frequency, category, product, and disable/snooze behavior.
- AI suggestions should explain why they are shown and allow dismissal or correction.

## Frontend Expectations

- Build mobile-first.
- Use clear touch targets and readable typography.
- Keep dashboards focused; avoid overwhelming users with inventory complexity.
- Preserve the app identity around visual storage locations and quick post-shopping workflows.
- Support older and younger users through contrast, labels, simple navigation, and few hidden gestures.

## Backend Expectations

- Model groceries, quantities, categories, storage locations, expiry data, reminders, and household ownership explicitly.
- Treat receipt parsing as uncertain data that flows through review and correction.
- Keep AI and OCR boundaries replaceable; early versions may use simple services while later versions can improve intelligence.
- Store user corrections in a way that can support future learning and normalization.

## QA Expectations

- Validate core flows against acceptance criteria, not only happy paths.
- Include mobile viewport checks for user-facing UI.
- Check accessibility for drag alternatives, labels, contrast, and readable text.
- Treat receipt parsing failures, manual entry, and user correction as first-class flows.

## Documentation Rule

When a ticket is completed and merged into `main`, update:

- [status.md](status.md) with final ticket state.
- The relevant feature doc under `docs/features` if behavior changed.
- [AGENTS.md](AGENTS.md) if agent workflow or ownership changed.
- [CLAUDE.md](CLAUDE.md) if architecture, commands, conventions, or repo setup changed.
