# Save & Savour roadmap

**[Open the board](status.md) · [Read a task](docs/product/delivery.md) · [Start Claude or Codex](docs/agents/codex-claude-handoff.md#start-prompts)**

The goal is to know what is at home, use it before it goes to waste, coordinate shopping with
the people you live with and share collections of recipes with friends. The merged visual foundation
is the starting point. Each milestone below ends in something you can demonstrate.

## Delivery order

| Milestone | What you should be able to do | Evidence to advance |
| --- | --- | --- |
| [1A · Existing build](docs/product/delivery.md#sckrl-931) | Sign in, scan first, add five items manually and use the list. | Expo 58 flows 15/55, household decision, accessible shell, provenance and protection against accidental whole-lot consumption. |
| [1B · Storage](docs/product/delivery.md#sckrl-214) | Move groceries by tap or drag, correct dates and recover a lost placement response. | Matching lot counts, no duplicate posts, intact printed dates and denied access after removal. |
| [1C · Internal alpha](docs/product/delivery.md#sckrl-946) | Photograph or import a receipt, correct it and trace the groceries after photo deletion. | Real private upload and OCR, failure recovery, read-only history and lineage through purge. |
| [1D · Beta and pilot](docs/product/delivery.md#sckrl-416) | Control a quiet daily reminder and open it on a real phone. Recover or delete an account. | Both mobile platforms, approved beta controls and the [pilot gate](docs/product/delivery.md#pilot-gate) at 951. |
| [2A · One shared home](docs/product/delivery.md#sckrl-216) | Invite another adult, shop from one list, use half a pack, undo waste and approve helper changes. | Two phones converge after missed updates and conflicting edits. Removed members lose access. |
| [2B · Household controls](docs/product/delivery.md#sckrl-223) | Understand waste, correct a learned preference, forget it and export permitted data. | Corrections survive replay. Verify T07 helper limits, deletion and household isolation at 018. |
| [3 · Buying](docs/product/delivery.md#sckrl-530) | Track monthly spending and decide whether to buy, wait or skip. | Reconciled totals, sufficient pilot history and better results than the simple baseline. Advice never buys anything. |
| [4A · Cooking](docs/product/delivery.md#sckrl-533) | Save personal recipes, plan meals and confirm exactly what came out of stock. | Four eggs required, three available, one missing across screens. No unsafe match or duplicate deduction. |
| [4B · Friends](docs/product/delivery.md#sckrl-508) | Arrange recipes like a playlist, preview a share, invite a friend, save an album and revoke access. | [Three-account test](docs/product/delivery.md#friend-album-acceptance-journey), licensed content and no household disclosure. |
| [5 · Storage suggestions](docs/product/delivery.md#sckrl-226) | See why a place is suggested and change it before saving. | Compare with manual sorting. No unapproved moves. |
| [6](docs/product/delivery.md#sckrl-930) and [7](docs/product/delivery.md#sckrl-227) · Optional studies | Review wellness and an isolated bathroom pilot separately. | Independent opt-in decisions, safety reviews and cleanup. Both disabled by default. |

## Scheduling rules

Work down the [board](status.md#delivery-queue) one task at a time. Milestones 1A through 5 build
on each other. Every required task and the applicable [program exit criteria](PROGRAM.md#delivery-program)
must pass before advancing. Stages 6 and 7 are independent studies subject to their own prerequisites.
Use demonstrated outcomes to forecast the next milestone after each review. No delivery dates are assumed.

The first conversation is about what actually landed. The next is about the missing simulator
evidence. Before real uploads settle media controls, processing region and provider. Before reminders
settle recipients. Before inviting others settle roles and removal. Before sharing recipes settle
rights, selected diners and whether a link alone may grant access. A board mockup cannot settle those choices.

## Existing epic map and deferred work

[features.md](features.md) retains the original tickets. EPIC-0 and EPIC-1 established the baseline.
EPIC-2 and EPIC-3 cover onboarding and stock. EPIC-4 is intake, EPIC-5 expiry, EPIC-6 recipes and
shopping. EPIC-10 covers quality across milestones. New work links back to these contracts in the briefs.

- Keep EPIC-8 web (701/705/715) separate after mobile pilot acceptance. Re-scope 711 to proven intake,
  review and placement before web upload. EPIC-7 premium (601/605/610) needs a separate value decision.
- For EPIC-9, sequence 801, 103 and 805 before the German rollout. Evaluate 810 on localized receipts.
  Scope 901/905/915/920 separately before public release. A staging build is insufficient.
- Optional explainer 104, package evidence 409, swipe 902 and offline drafts need individual decisions.
  The 921 matcher stays unwired after the real-data NO-GO. Keep eBon and household-category branches
  separate pending contract and migration review. No public social feed, voting, cross-home learning,
  multiple-home switching or automated buying is approved by this roadmap.
