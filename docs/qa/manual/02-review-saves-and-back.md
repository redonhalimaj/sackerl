# Handle review conflicts, offline saves, and Back

- **ID** ST1-M02
- **Tickets** SCKRL-304, SCKRL-312
- **Priority** P1
- **Device** Either (two independent sessions for 1a)
- **Estimated minutes** 15
- **Automation coverage** `receipt-review-screen.test.tsx` covers conflict, uncertain save, reload, and explicit discard. Maestro 50/51 cover ordinary save and reopen. No Maestro scenario reproduces these three failures or exit paths.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Use prepared dev account A, with VoiceOver off. Use only synthetic samples. Do not use production data, real receipts, or real card details.
- Make one saved sample with a distinct Milk name such as **Milk QA02 baseline**. Reopen that same review from **Home** for each scenario. For 1a use two sessions on different devices, such as your iPhone and a simulator. Sign into A on both, open the saved review on both before either edits, and confirm the names match.
- Start online. For 1b take just the testing device offline after the review is open, using [the offline steps](README.md#take-the-app-offline). Restore connectivity before 2. Use the latest confirmed saved name as the baseline for 1b and 2.
- For each name edit, tap the line, change **Name**, then tap **Mark reviewed** inside the editor. The Back control is the top-left chevron, labeled **Back from receipt review** for accessibility.

## Scenarios

```gherkin
Feature: Protect receipt corrections

  Background:
    Given account A has a saved sample review that I can reopen from Home

  Scenario: ST1-M02a reject a stale save (checklist 1a)
    Given the same saved review is open in session 1 and session 2
    When I rename the Milk line to "Milk QA02 first edit" in session 1 and tap "Save review"
    Then session 1 says "Review saved. Items are not in stock yet."
    When without reopening or refreshing session 2 I rename its Milk line to "Milk QA02 second edit" and tap "Save review"
    Then session 2 shows "This receipt changed elsewhere. Your edits are still here; reload to see the latest review."
    And I still see "Milk QA02 second edit" in session 2
    When I tap Back
    Then I see "Keep editing", "Reload latest", and "Discard changes"
    When I choose "Keep editing"
    Then session 2 still has my second edit
    When I record the second edit for reference and tap "Reload latest review"
    Then "Reload review?" warns "This replaces your unsaved edits with the latest saved review."
    When I tap "Keep editing"
    Then the second edit remains
    When I tap "Reload latest review" again and confirm "Reload"
    Then I see "Milk QA02 first edit" from session 1

  Scenario: ST1-M02b keep the draft after an offline save (checklist 1b)
    Given the saved review is open and I have recorded the saved name
    When I take the device offline, rename the Milk line to "Milk QA02 offline edit", and tap "Save review"
    Then I stay in the review and still see "Milk QA02 offline edit"
    And I see a save failure ending with "Your edits are still here. Reload latest to reconcile before leaving."
    And I do not see "Review saved. Items are not in stock yet." for this save
    When I reconnect, tap Back, and choose "Reload latest"
    Then the review shows the original saved name

  Scenario: ST1-M02c confirm before leaving a dirty review (checklist 2)
    Given I have saved a baseline review and left it unplaced
    And I reopened it from "Continue a saved review" on Home and recorded its saved Milk name
    When I rename the Milk line to "Milk QA02 discard me" and tap Back without tapping "Save review"
    Then "Leave this review?" shows "Your latest receipt review changes are not confirmed saved."
    And I can choose "Keep editing", "Reload latest", or "Discard changes"
    When I choose "Keep editing"
    Then the draft still shows "Milk QA02 discard me"
    When I tap Back and choose "Discard changes"
    Then I leave the review
    When I reopen the same receipt from "Continue a saved review" on Home
    Then the saved name is unchanged
```

For 02c, prepare the baseline by marking all included items reviewed, tapping **Save review**, and waiting for **Review saved. Items are not in stock yet.** Tap **Done for now** and reopen the same receipt from Home. Leave the new **Milk QA02 discard me** edit unsaved.

## Expected result / pass criteria

Record 1a, 1b, and 2 separately. A stale save shows a conflict and preserves session 2's draft until you explicitly reconcile or discard. An offline save keeps the draft on-screen. Back confirms before discarding and the saved review survives.

**Verify checklist wording for 2 with the reviewer.** The checklist says Back offers a save choice. The `94df2bb` prompt offers **Keep editing**, **Reload latest**, and **Discard changes**. To save from there, choose **Keep editing**, then tap **Save review** on the screen. Record the actual result and flag the difference when handing back box 2.

## If it fails

Capture both sessions for a conflict, the failure text and retained line for offline save, or the prompt and reopened name for Back. Record time, build, device(s), receipt ID if available, the names used, and the order of the taps. Report under ST1-M02a, b, or c and link the SCKRL follow-up. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

### Owner run follow-up

**Status** Pass, owner-reported for Scenario 02. This covers 02a (stale save), 02b (offline save), and 02c (Back and discard). The detailed retest below is for 02c.

**ST1-M02c (checklist 2) — Pass, owner-reported retest.** The owner saved the Bread and Bananas changes, then discarded an unsaved Milk edit. The saved Bread and Bananas changes persisted and Milk retained its previously saved value. This resolves the earlier Verify result for 02c.
