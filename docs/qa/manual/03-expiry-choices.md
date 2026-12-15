# Save and reopen all three expiry choices

- **ID** ST1-M03
- **Tickets** SCKRL-312, SCKRL-304
- **Priority** P1
- **Device** Either
- **Estimated minutes** 8
- **Automation coverage** `receipt-review.test.ts` covers expiry choices and date validation. `receipt-review-screen.test.tsx` covers editing a date and saving. No Maestro flow compares all three expiry choices after reopening.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Use prepared dev account A, online, with VoiceOver off. Use the synthetic sample. Do not use production data, real receipts, or real card details.
- Save a sample with a distinct Milk name such as **Milk QA03**. Keep the receipt unplaced. Reopen it from **Home** and use the same line for all three examples.
- To make **Unknown** a real change, first open that line, select **Has a date**, type `2027-01-15` in **YYYY-MM-DD**, and tap **Mark reviewed** and **Save review**. Wait for save confirmation, tap **Done for now**, and reopen the review. Run the examples in table order.

## Scenarios

```gherkin
Feature: Keep deliberate expiry choices on a saved receipt

  Background:
    Given I have reopened the saved sample review and can see "Milk QA03"

  Scenario Outline: ST1-M03 save and reopen one expiry choice (checklist 4)
    When I tap the Milk line to open "Edit item"
    And I select "<choice>" and enter "<date entry>" only when a date is required
    And I tap "Mark reviewed" in the editor and tap "Save review"
    Then I see "Review saved. Items are not in stock yet."
    When I tap "Done for now" and reopen the same receipt under "Continue a saved review"
    Then the Milk row shows "<row summary>"
    When I open "Edit item" on that line again
    Then "<choice>" is selected and I see "<date field>"
    When I tap "Close" without any changes
    Then I am ready for the next choice on the same line

    Examples:
      | choice         | date entry | row summary                    | date field                    |
      | Unknown        | none       | expiry unknown                 | no date field                 |
      | Has a date     | 2027-01-16 | the calendar date Jan 16, 2027 | the entered date (2027-01-16) |
      | No expiry date | none       | no expiry date                 | no date field                 |
```

## Expected result / pass criteria

All three choices persist after separate server saves and reopening from Home. Check both the row summary and the selection inside the editor. The date may be formatted in your device's locale. **Verify** it represents the same calendar day. **Unknown** and **No expiry date** remain distinct and the prior date does not reappear after saving either.

## If it fails

Capture the selected choice before saving, the save result, and the reopened row or editor. Record the time, receipt ID if available, the date entered, the device language and region, and which example failed. Report ST1-M03 and checklist box 4. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

**Status** Pass, owner-reported.
