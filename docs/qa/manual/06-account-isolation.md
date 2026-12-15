# Keep saved receipt reviews separate by account

- **ID** ST1-M06
- **Tickets** SCKRL-312
- **Priority** P1
- **Device** Either
- **Estimated minutes** 8
- **Automation coverage** `home-pending-receipts.test.tsx` covers clearing old-account rows and ignoring late responses. `receipt-review-screen.test.tsx` covers account changes during review. Maestro `90-sign-out` covers the signed-out landing. No Maestro scenario signs in as a second user to check the pending list.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Stay online with VoiceOver off.
- Use accounts A and B on the **same device and Expo Go installation**. Use only your own isolated dev accounts, in separate households, with no membership in the other account's household. Do not use production data, real receipts, or real card details.
- Establish B's baseline on **Home** first. Ideally B has no saved reviews and you see no **Continue a saved review** card after loading. If B has test reviews, note which they are and their count before starting. Sign out of B and sign in as A. Have a synthetic sample open with a distinct name such as **Milk QA06 account A**.

## Scenarios

```gherkin
Feature: Show saved reviews only to the signed-in household

  Background:
    Given I have checked B's baseline on this device and signed in as A

  Scenario: ST1-M06 switch accounts without seeing another household's pending review (checklist 6)
    When I finish reviewing A's sample, tap "Save review", and see "Review saved. Items are not in stock yet."
    And I tap "Done for now"
    Then A's review appears under "Continue a saved review" on Home
    When I open the row and confirm "Milk QA06 account A", then return with "Done for now"
    And I tap "Settings" and "Sign out"
    Then I see the signed-out welcome screen
    When I tap "I already have an account" and sign in as B using "Email", "Password", and "Sign in"
    Then Home shows no pending review from A while loading or after loading finishes
    And B's pending reviews match B's baseline
    When I confirm B's account in "Settings", sign out, and sign in again as A
    Then A's saved review is available from Home and still contains "Milk QA06 account A"
```

## Expected result / pass criteria

A's saved review appears before and after the account switch and never appears for B. Wait for B's Home to finish loading. If there's an error for B, tap **Retry saved reviews** once the connection is healthy and verify the loaded list before passing. If B has a sample with the same store name, check the line names to identify it.

## If it fails

Capture Home before switching and any unexpected row after switching, including a brief flash if possible. Record time, app commit, the test account aliases, receipt ID if available, and whether the row appeared during loading or afterward. Report ST1-M06 and checklist box 6 to independent QA. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

**Status** Pass, owner-reported.
