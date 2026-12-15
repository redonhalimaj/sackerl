# Sign in, review a sample, and place it by tapping

- **ID** ST1-M01
- **Tickets** SCKRL-304, SCKRL-312, SCKRL-305, SCKRL-908 (F5)
- **Priority** P1
- **Device** Either
- **Estimated minutes** 12
- **Automation coverage** Maestro `10-auth-onboarding`, `50-receipt-review`, `51-resume-after-restart`, and `55-receipt-placement-tap`. Flow 55 checks the toast and bounds the starting pending count. `receipt-placement-screen.test.tsx` covers tap placement and success navigation. The manual check also checks the corrected name, quantity, and stock rows.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Use prepared dev account A, signed out at the welcome screen, with **Fridge** and **Pantry**.
- Stay online with VoiceOver off. Use the synthetic sample. Do not use production data, real receipts, or real card details.
- Use an account with **zero, one, or two** pending reviews. Take a picture of the starting count. If **Show more saved reviews** is visible or you count three rows before starting, use another prepared test account. The first page shows up to three rows, which can hide an extra pending receipt.
- For each item use a unique name, such as **Milk QA01 1206**, **Bananas QA01 1206**, **Bread QA01 1206**, with your own run suffix. Verify these names are absent from **Stock** before you start.

## Scenarios

```gherkin
Feature: Turn a corrected sample receipt into stock

  Background:
    Given I have prepared dev account A and am on the welcome screen

  Scenario: ST1-M01 happy path and pending-list check (F5)
    When I tap "I already have an account", enter "Email" and "Password", and tap "Sign in"
    Then "Home" opens
    And I record the starting count under "Continue a saved review" as zero if the card is absent
    When I tap "Scan" and "Load sample receipt"
    Then "Review 3 items" opens with Milk, Bananas and Bread
    And "Continue to placement" is disabled
    When I tap Milk, change its "Name" to my test name, change "Quantity" from 1 to 2 with "l" selected, and tap "Mark reviewed"
    And I rename Bananas and Bread with the same run suffix and use "Mark reviewed" for each
    And I reach "0 needs review" and tap "Save review"
    Then I see "Review saved. Items are not in stock yet."
    When I tap "Done for now"
    Then "Continue a saved review" has one more row than before
    When I open the new row and confirm my corrected Milk name and quantity
    And I tap "Continue to placement"
    Then "Where does it go?" shows "0 / 3 done" and "Add to stock" is disabled
    When I tap my Milk item and tap "Fridge"
    And I tap my Bananas item and tap "Pantry"
    And I tap my Bread item and tap "Pantry"
    Then "3 / 3 done" and "Everything has a place." are shown
    When I tap "Add to stock"
    Then "Home" opens with "3 items added to your stock"
    And I do not see a "Still confirming" alert
    And the pending count returns to its starting value after Home finishes loading
    When I visit "Stock" and check each place with the All category selected
    Then each new name appears exactly once, in its assigned place
    And the corrected Milk quantity is 2 l
```

## Expected result / pass criteria

All three corrections survive reopening and each line creates one stock row. The Home toast appears once and the pending count returns to baseline, with the original pending entries still there. If there are other sample rows and you are unsure which remain, open the remaining rows and check their item names. Record the starting, saved, and placed counts for F5.

## If it fails

Capture the review status, placement progress, Home before and after, or relevant Stock list. Record time, app commit, the three names, receipt ID if available, and exact steps. Report as ST1-M01 to the Stage 1 QA reviewer and link the SCKRL follow-up. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

### Owner screenshot review

**Status** Pass, owner-reported. The screenshot records the review step of the physical iPhone run on the local Expo SDK 58 QA build. [Review screenshot](../evidence/st1-m01-review-in-progress.png)

- The built-in receipt opened with three items. Milk was renamed to `Milk qa Test` and shows `2 l`. Bananas was renamed to `Bananas qa Test`. Both are marked reviewed.
- Bread is still pending. The screen shows `1 needs review` and `Continue to placement` is disabled.
- The owner reported the scenario passed. Reopen, F5 pending counts, placement, the Home toast, and final stock rows were outside the screenshot.
