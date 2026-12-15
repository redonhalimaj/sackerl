# Review and place a receipt with VoiceOver

- **ID** ST1-M04
- **Tickets** SCKRL-304, SCKRL-305
- **Priority** P1
- **Device** iPhone
- **Estimated minutes** 12
- **Automation coverage** `receipt-review-screen.test.tsx` exercises review controls. `receipt-placement-screen.test.tsx` and Maestro 55 cover tap placement and the success path. No automated test confirms spoken announcements on an iPhone.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Use prepared dev account A with **Fridge** and **Pantry**, and keep it online. Use the synthetic sample. Do not use production data, real receipts, or real card details.
- Open a new sample. Give its three names a unique suffix if you have run other placement tests. If the editor marks a line reviewed while tagging it, use **Reviewed** on the row to return it to a needs-review state. Start with the review open and all three items included.
- In iOS **Settings > Accessibility > VoiceOver**, turn VoiceOver on and turn up spoken volume. Return to Expo Go. Swipe right or left to move focus, double-tap to activate, and use three fingers to scroll. **Verify** speech on a known button before beginning.

## Scenarios

```gherkin
Feature: Use the receipt loop with spoken feedback and no item dragging

  Background:
    Given I am using VoiceOver on the iPhone with a sample review open

  Scenario: ST1-M04a hear the line and review state (checklist 3a)
    When I move focus through the Milk row and its controls with VoiceOver
    Then I hear the item name, quantity, and state across the row and its controls
    And the edit and review controls identify the item, for example "Edit Milk" and "Mark Milk reviewed"
    When I activate "Mark Milk reviewed"
    Then I can identify the new reviewed state, for example "Mark Milk needs review"
    When I review the other included lines using VoiceOver and activate "Save review"
    Then "Continue to placement" is available after the save

  Scenario: ST1-M04b place every item with VoiceOver (checklist 3b)
    Given my complete review is saved
    When I activate "Continue to placement"
    Then "Where does it go?" opens
    When I focus Milk and double-tap to select it
    And I focus the "Fridge" zone button and double-tap to place it
    And I select Bananas and place it in "Pantry" using the same focus and activation steps
    And I select Bread and place it in "Pantry" using the same focus and activation steps
    Then the screen reaches "3 / 3 done" and "Everything has a place."
    And I completed all assignments without dragging an item

  Scenario: ST1-M04c hear the placement result (checklist 3c)
    Given all three items have a place
    When I focus and activate "Add to stock"
    Then "Home" opens
    And VoiceOver announces the result "3 items added to your stock" as the toast appears without me having to find it first
```

## Expected result / pass criteria

Mark 3a, 3b, and 3c separately. Listen for quantity and state as you move through the row, and note the words and focus order you actually heard. **Verify** exact iOS speech on the device. Source provides names for the edit and review controls, visible quantity and state, **Move to Fridge**-style accessibility actions on item chips, and an alert role on the toast. If available, you can also try the move actions by focusing a chip and swiping up/down to select an action, then double-tapping. A visible toast alone does not pass 3c.

## If it fails

Write what VoiceOver said, the focused control, the gesture, and what was visible. Capture a screen recording if available, and add notes if the recording misses speech. Record time, VoiceOver and iOS settings, receipt ID if available, and which of ST1-M04a, b, or c failed. Restore your original VoiceOver setting after the run. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

**Status** Pass, owner-reported.
