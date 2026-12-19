# Coverage and evidence

[Pipeline guide](SACKERL_BRAIN.md) · [Requirements](REQUIREMENTS.md) · [Question bank](QUESTION_BANK.md)

## Two revisions to check

The [manifest](repos.json) pins one Sackerl monorepo. The nine topic notes and per-pipeline scope and regression citations use this baseline. In a component, `[F]` marks a fact, `[I]` an inference, `[J]` a judgment and `[?]` an open question. The checker verifies paths and ranges at that commit. It cannot verify the meaning of a claim.

Method locations, static links and workflow diagrams come from the checkout when the maps were generated. Use the [refresh guide](README.md) to compare them with the current tree. Source paths and citations start at the repository root. Read code and tests in your editor. The Obsidian vault contains all pipeline navigation.

## What the views cover

- **Steps** identify selected methods in Expo, Next route handlers, shared clients, platform UI and Postgres. Read the arrows down a canvas as a guide to the numbered steps. Some steps describe alternatives, error paths or later callbacks.
- **Related steps** and Mermaid arrows use TypeScript call, constructor, JSX and argument references, literal RPC targets and qualified SQL references. The index records incoming and outgoing links. A JSX or callback reference cannot establish invocation time.
- **Shared code** compares exact source path and qualified method first. A file-only link means the selected methods differ. Other callers may exist outside the curated workflows.
- **Change impact** checks file paths in apps, packages and Supabase, including the primary test named for each pipeline. It cannot prove a particular method changed. Review lockfiles, environment, CI and configuration separately. See [delivery evidence](components/delivery/KNOWLEDGE.md).
- **Tests** identify assertions and coverage gaps. A test reference cannot establish a passing run. The separate [requirements view](REQUIREMENTS.md) names the intended behavior, including work that remains open.

## Limits

Navigation, HTTP dispatch, database trigger firing, dynamic callbacks and Metro's platform selection require reading the source. The SQL scan follows simple, unquoted public functions with double-dollar bodies and the project's rename pattern. Overloads, drops and arbitrary dynamic SQL can require manual resolution. An empty caller list cannot establish dead code.

The map does not verify installed migrations, live authentication, device behavior, real receipt media or OCR, or delivery of reminders. Keep secrets, receipts and private payloads out of notes and examples.
