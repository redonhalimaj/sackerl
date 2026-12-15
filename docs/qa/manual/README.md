# Stage 1 manual receipt-loop QA

Use this pack to check the Stage 1 sample receipt loop on your iPhone or simulator against dev. Each file tells you what to do, what to look for, and what to record. The original checklist has **10 checks**. The happy path and fix checks add evidence for the Stage 1 review.

## One-time owner setup

1. **Pick the app build.** Run **01–06** on `qa/stage1-gherkin` in the `sackerl-qa-gherkin` worktree. Use its local Expo SDK 58 upgrade and run `nvm use` before starting Metro. Run **07** separately on `fix/SCKRL-924-household-on-scan` at `0ed75ba` in `sackerl-w2`. That build uses SDK 57, so use the iPhone simulator with Expo Go 57. Stop Metro before switching worktrees, start it from the new root, and reopen the project in Expo Go. Record `git rev-parse --short HEAD` and whether you used the local SDK 58 upgrade.
2. **Set up dev.** From each checkout root, install the locked dependencies with `pnpm install --frozen-lockfile`. Use the owner's ignored local env files for the approved **dev Supabase** project. In `apps/mobile/.env.local`, check `EXPO_PUBLIC_APP_ENV=dev` and the matching `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`. Keep any root `.env` and server-only credentials local and ignored. Keep `EXPO_PUBLIC_E2E_PLACEMENT_FAULT` unset for all manual scenarios. Use only synthetic receipts and isolated dev accounts. Do not use production or staging data, real receipts, or real card details. Keep passwords, tokens, and env values out of screenshots and reports. [Environment setup](../../environment.md)
3. **Start on iPhone.** Run `pnpm dev:mobile` from the checkout root and leave Metro running on **8081**. Connect the Mac and iPhone to the same Wi-Fi and scan Metro's QR code with the iPhone camera to open the project in compatible Expo Go. If asked to use another port, stop the other Metro process you started and retry on 8081. In Sackerl, **Load sample receipt** is available on **Scan** only in the dev bundle.
4. **Start on simulator.** On the QA Mac, use the **Sackerl iPhone 17** simulator. On another Mac, list available devices with `xcrun simctl list devices available` and install a simulator runtime in Xcode if needed. With `pnpm dev:mobile` running, press `i` in the Metro terminal. If Expo Go cannot connect, stop Metro and try `pnpm --filter @sackerl/mobile ios:simulator`, which uses localhost on 8081. **Verify** the app renders before starting. [Simulator setup](../ios-simulator.md)
5. **Create isolated accounts.** On the welcome screen choose **I already have an account**, then **Create an account** if you need one. Use a new address or alias you control for this dev run, with a unique test password. Tap **Create account** and confirm the email if dev Supabase sends one. Alternatively, ask the dev project owner for a newly created, confirmed test user. For 01–06 use test account A with its own household and at least **Fridge** and **Pantry**. For 06 use a separate account B that has never joined A's household. Reserve a third, unused account for 07.
6. **Prepare the household for 01–06.** A prepared dev test account with storage places is fine. If setting up a new one, start signed out, tap **Get started**, leave **Fridge** and **Pantry** selected, then tap **Continue** and sign in. If the storage setup returns, tap **Continue** while signed in. **Verify** in **Settings** that you no longer see **No household is available yet.**, and in **Stock** that the needed places are available. If setup sends you straight to Home before a household exists, use a prepared dev account or ask the dev project owner to provision one. Keep the 07 account out of this setup.

### Make and recognize a test receipt

- Start from **Home > Scan > Load sample receipt** while online. The sample contains Milk, Bananas and Bread. To give a run its own identity, tap each item's name, edit **Name** (for example, `Milk QA01 1206`), then tap **Mark reviewed** in the editor. If a scenario only needs one unique line, mark the other lines **Mark reviewed** on the list. Use distinct tags for receipts you will place.
- To make a saved receipt for another scenario, keep the lines included, reach **0 needs review**, tap **Save review**, and wait for **Review saved. Items are not in stock yet.** Tap **Done for now** to return to **Home**. Reopen it under **Continue a saved review**. The cards use the same sample store name, so start with the newest and confirm the unique item name inside. If you need a different receipt, return to **Home**, fully close and reopen Expo Go online before starting a new sample. **Verify** the new review has the original sample item names before tagging it.
- Read a toast as soon as you submit. **3 items added to your stock** stays visible for about four seconds. In **Stock**, pick each storage place and the **All · …** category to check for duplicates across places.

### Take the app offline

- **iPhone:** With the required Sackerl screen already open, turn on Airplane Mode in iOS Settings or Control Center and make sure Wi-Fi is off too. Return to the app without reloading Expo Go. To reconnect, turn Airplane Mode off and restore the original Wi-Fi. Wait for the connection before tapping a recovery action.
- **Simulator:** Use the Mac's Network Link Conditioner with a 100% loss profile if available, or disconnect the Mac's active internet connections while Metro stays accessible on localhost. **Verify** the simulator loses dev access while the loaded app stays open. A slow profile may still let writes through. Use the iPhone if you cannot reliably isolate the simulator. Restore network access before switching builds, reopening Expo Go unless specified, or starting the next check.

## Run order and time

The owner reported **01–06 passed** on `qa/stage1-gherkin`. The [Stage 1 checklist](../stage1-manual-checklist.md) records ten owner-reported passes. The owner also reported **07 Fresh-user Scan passed** on the separate SCKRL-924 build. The F4 household and membership row counts still need verification.

Times are estimates for the scenarios, excluding dependency downloads, account provisioning, and simulator installation. P1 covers acceptance and fix verification.

| Order | File | Priority | Device | Minutes | Checklist coverage |
| --- | --- | --- | --- | ---: | --- |
| 1 | [01-receipt-to-stock.md](01-receipt-to-stock.md) | P1 | Either | 12 | Happy path and F5 |
| 2 | [02-review-saves-and-back.md](02-review-saves-and-back.md) | P1 | Either, with two sessions for 1a | 15 | 1a conflict, 1b offline save, 2 Back |
| 3 | [03-expiry-choices.md](03-expiry-choices.md) | P1 | Either | 8 | 4 expiry |
| 4 | [04-voiceover.md](04-voiceover.md) | P1 | iPhone | 12 | 3a review, 3b placement, 3c result |
| 5 | [05-offline-and-placement-recovery.md](05-offline-and-placement-recovery.md) | P1 | iPhone | 18 | 5a Home, 5b placement, F1 and F2 |
| 6 | [06-account-isolation.md](06-account-isolation.md) | P1 | Either | 8 | 6 isolation |
| 7 | [07-fresh-user-scan.md](07-fresh-user-scan.md) | P1 | Either | 8 | SCKRL-924 and F4 |

## Record results and report failures

- Fill in the result line for each file and repeat it for a retest. Write Pass or Fail next to each scenario in Notes when a file covers several. For a test you could not run, leave Pass/Fail blank and write **verify** with the missing prerequisite. Record time with time zone, device and iOS, exact build commit, test account alias, and receipt ID if already available from approved dev logs. A unique item name and the sample's timestamp can identify the run if the ID is unavailable.
- For a failure, capture the screen or recording, the last steps, expected and actual behavior, and network or VoiceOver state. Open a SCKRL follow-up with the scenario ID and checklist box. Share the ticket and evidence with the Stage 1 Chair or independent QA reviewer. Redact private data and credentials. Under decision A, a failed checklist item gets a ticket and does not reopen SCKRL-305.
- Copy confirmed results into the [Stage 1 manual checklist](../stage1-manual-checklist.md). Use the table above to map each scenario to its box. Fill in device/build, date, the total out of **10**, and follow-up tickets. Keep 01, F1/F2 extras, and 07 as separate evidence in the QA handoff. Note the Back-prompt discrepancy from 02 beside the checklist result so the reviewer can decide whether the wording needs a follow-up.
- Send the completed results to independent QA for the Stage 1 Council review. Include both build commits, scenario results, failures, open **verify** items, and relevant automated run IDs. The reviewer issues an explicit **AGREE** or **OBJECT** with reasons for the reviewed revision. Council applies its unanimous vote process separately. Owner device results are evidence for the receipt slice. The broader Stage 1 exit criteria are in [PROGRAM.md](../../../PROGRAM.md#stage-1-complete-the-reliable-food-loop). [Stage 1 QA handoff](../../agents/codex-qa-handover-2026-11-04.md) · [Council workflow](../../agents/council-workflow.md)
