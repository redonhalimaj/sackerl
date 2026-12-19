# Sackerl second brain

**Open `docs/brain` as the Obsidian vault.** The canvases use paths relative to this folder. Open [SACKERL_BRAIN.md](SACKERL_BRAIN.md) for the workflow list or [01-pipelines.canvas](canvas/01-pipelines.canvas) for the gallery. No plugin is required.

## Try a placement timeout

1. Open [Place reviewed items into storage](canvas/pipelines/place-receipt.canvas). Read down the numbered steps. The red links on the right point to other workflows that use the same methods or files.
2. Select `SackerlReceiptsClient.finalizeReceiptPlacement` to see the mobile submit handler, web POST, SQL function, test location and every mapped pipeline that uses it.
3. Follow [Recover an uncertain placement](pipelines/recover-placement.md) for the same-key retry, status checks, failure handling and regression evidence. Open its canvas to see which code it shares with the original submission.

## Choose a view

| Question | View |
| --- | --- |
| Which steps, tests and failure cases belong to a workflow? | [Pipeline guide](SACKERL_BRAIN.md) and [gallery](canvas/01-pipelines.canvas) |
| What shares a method or just a file? | [Reverse code map](Sackerl/CODEMAP.md) and [whole graph](canvas/00-whole-graph.canvas) |
| What calls what? | [Method correlations](Method%20Correlations.md) and each pipeline's flowchart |
| What should I retest? | [Change impact](canvas/02-mr-impact.canvas) and [requirements](REQUIREMENTS.md) |
| What did the pinned code do? | [Questions](QUESTION_BANK.md), [topic overview](Sackerl.canvas) and [coverage](COVERAGE.md) |

## Trace the checkout

From the repository root with the usual Node, pnpm and workspace dependencies installed, run

```sh
pnpm brain:trace finalizeReceiptPlacement
pnpm brain:trace 'apps/web/app/receipts/[id]/placement/route.ts:POST'
pnpm brain:check
```

The trace prints mapped workflow steps, incoming (←) and outgoing (→) relationships and direct test locations. For common names like `POST`, choose a qualified key from the ambiguity report. Follow another method for the next hop.

`pnpm brain:impact` writes a local `canvas/comparison.canvas` for the pin versus the working tree. Supply one starting commit to change the base or two commits for an explicit Git diff, for example `pnpm brain:impact dev HEAD`. This comparison uses the current pipeline definitions. Check unmapped files and indirect dependencies manually. The versioned [change impact canvas](canvas/02-mr-impact.canvas) is refreshed with the other maps.

## Refresh after a change

1. Run `pnpm brain:check`. The working report lists committed, staged, unstaged and untracked paths. Review warnings even if the command passes. Inspect callers, tests and configuration for indirect effects too.
2. Edit the workflow records in `scripts/brain/household.mjs`, `receipts.mjs` or `stock.mjs`. Each step names a qualified method or a unique `path:name`. Keep alternatives explicit. Update the hand-maintained topic notes when behavior changes.
3. Run `pnpm brain:map` to rebuild the legacy code map, the vault index, pipeline notes, generated components, requirements and canvases under `canvas/`. Edit those views through their sources. Keep personal canvas layouts under a separate name outside the generated directories. The hand-authored [overview](Sackerl.canvas) and [direct paths](Method%20Correlations.md) stay intact.
4. Before moving a pin, freeze the reviewed commit and compare it with the old one using `git diff --name-status OLD NEW`. Read each affected blob with `git show NEW:path`. Review shared contracts twice. Update claims, citations and the manifest together only after merge or explicit baseline confirmation. Keep provisional findings in `handoffs/<task>/`.
5. Run `pnpm brain:check` again. Use the linked regression suites for behavior changes. Record the revision, environment, outcomes and gaps separately.

For the evidence check alone, Git and Python 3.8+ suffice.

```sh
python3 scripts/brain/check.py docs/brain --ready --repo sackerl=. --working
```
