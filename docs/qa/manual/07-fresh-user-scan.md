# Scan a sample with a fresh account

- **ID** ST1-M07
- **Tickets** SCKRL-924, SCKRL-908 (F4)
- **Priority** P1
- **Device** Either
- **Estimated minutes** 8
- **Automation coverage** On the SCKRL-924 branch, Maestro `15-fresh-user-scan` checks the fresh-user route and exact before/after counts via the dev runner. `scan-review-entry.test.tsx` covers rapid taps and household setup. `packages/api-client/src/profile.test.ts` covers recovery from concurrent household creation. The phone check exercises the user-facing result.

## Preconditions

- Use the separate `sackerl-w2` worktree on `fix/SCKRL-924-household-on-scan` at `0ed75ba`. Stop the previous Metro process, start `pnpm dev:mobile` from this checkout on 8081, and press `i` to open it in the iPhone simulator. This build requires Expo Go 57. See [owner setup](README.md#one-time-owner-setup) for dev env files and simulator startup.
- Start at the welcome screen with network on and VoiceOver off. Use the reserved fresh confirmed dev user with **zero** households owned and **zero** membership rows. Use the synthetic receipt. Do not use production data, real receipts, real card details, or the account from 01–06.
- Sign in directly via **I already have an account**. Before Scan, do not tap **Get started**, complete storage setup, add a stock item, or open the shopping list. Those paths can create the household first.
- For F4, **verify** the precondition and postcondition with the dev project owner. With authorized read access, find only this synthetic user's ID in the dev project and count `households` rows where `owner_id` is that ID and `household_members` rows where `user_id` is that ID. Do the first count before tapping **Load sample receipt**. Both must be zero. After the review first opens, repeat the counts. Both must be one, and that membership must have role `owner` and point to the same household. Share only the counts and whether they match. Without dashboard access, use independent QA's Flow 15 evidence for this build or record the manual row counts as **verify**.

## Scenarios

```gherkin
Feature: Make Scan usable before setting up a household

  Background:
    Given I am on the welcome screen in the SCKRL-924 fix build with my unused dev account

  Scenario: ST1-M07 open and save a sample on the first Scan
    When I tap "I already have an account", enter "Email" and "Password", and tap "Sign in"
    Then "Home" opens
    When I go straight to "Scan"
    Then I see "Scan receipt" and "Load sample receipt"
    When I quickly tap "Load sample receipt" twice before the screen changes
    Then one review opens with "Review 3 items" and Milk, Bananas, and Bread
    And I do not see "Household not found."
    When I mark every line reviewed and tap "Save review"
    Then I see "Review saved. Items are not in stock yet."
    When I tap "Done for now"
    Then Home shows one saved review under "Continue a saved review"
    When I reopen it
    Then the reviewed items are still there
```

## Expected result / pass criteria

The new user goes straight from sign-in to Scan and opens, saves, and reopens the sample. Record a separate F4 result for the dev row counts. Flow 15 checks the counts and the membership's link to the owned household. If relying on Flow 15, record its run ID and leave the manual dashboard read as **verify**. If the pre-Scan counts are nonzero or storage setup appeared and was completed, repeat with another unused dev account.

## If it fails

Capture the first Scan message, what opened after the rapid taps, and any save or reopen error. Record time, receipt ID if available, build commit, test account alias, how you provisioned it, and any verified before/after counts. Report ST1-M07 and SCKRL-924, identifying the F4 step if the counts were wrong. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

### Owner run result

**Status** Pass, owner-reported for the fresh-user Scan scenario on the SCKRL-924 SDK 57 candidate at `0ed75ba`.

**F4** Verify. The owner reported the scenario pass. The before/after household and membership counts and a Flow 15 run ID were not supplied.
