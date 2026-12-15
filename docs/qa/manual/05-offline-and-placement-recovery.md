# Recover saved reviews and placement after losing the network

- **ID** ST1-M05
- **Tickets** SCKRL-312, SCKRL-305 (F1, F2)
- **Priority** P1
- **Device** iPhone (simulator can supplement fix evidence if dev network loss is verified)
- **Estimated minutes** 18
- **Automation coverage** `home-pending-receipts.test.tsx` covers Home error and retry. `receipt-placement-screen.test.tsx` and `receipt-placement.test.ts` cover F1 storage failures, restart, exact retry, and F2 stale status. Maestro `56-receipt-placement-unknown-retry` drops a response after a real commit. It does not exercise an offline unplaced read, a second failed check, or phone storage rejection.

## Preconditions

- Use the Expo SDK 58 build from `qa/stage1-gherkin` per [owner setup](README.md#one-time-owner-setup). Use prepared dev account A with **Fridge** and **Pantry**. Keep VoiceOver off and leave the dropped-response fault flag unset. Do not use production data, real receipts, or real card details.
- Follow the [offline steps](README.md#take-the-app-offline). Begin online. Turn off Wi-Fi as well as enabling Airplane Mode. Keep the app open during each outage. Switch the network on and off only where the scenario calls for it.
- Save one complete unplaced sample with unique names such as **Milk QA05**, **Bananas QA05**, and **Bread QA05**. Verify those names are absent from **Stock**. Use the same receipt throughout. On **Home**, open the saved review and check the names before placement. Note which storage place you assign to each item so you can check what survives the restart.

## Scenarios

```gherkin
Feature: Preserve the receipt and show what the app can confirm

  Background:
    Given I am signed into dev account A with a complete unplaced QA05 review

  Scenario: ST1-M05a show a pending-review error and recover (checklist 5a)
    Given I can see the QA05 review on Home under "Continue a saved review"
    When I go to "Settings", take the phone offline, and tap "Home" again
    Then "Continue a saved review" shows "Saved reviews are temporarily unavailable. You can retry or open an existing review."
    And "Retry saved reviews" is available after loading settles
    When I reconnect and tap "Retry saved reviews"
    Then the error clears and I can reopen the same QA05 review

  Scenario: ST1-M05b check, recheck, and retry one frozen placement (checklist 5b, F2, F1 restart)
    Given the saved QA05 review is open online
    When I tap "Continue to placement" and assign all three items by tapping each item then its storage place
    And I see "3 / 3 done", take the phone fully offline, and tap "Add to stock"
    Then I stay in placement and see "We couldn't confirm whether these items were added. Nothing is lost. Check the status or try again."
    And I see "Check status" and "Try again" without a success toast or a definite failure
    When I reconnect and tap "Check status" without tapping "Try again"
    Then I see "At the last check, these items were not in your stock yet. Your earlier request may still finish. Try again safely resends the same request."
    When I take the phone offline again and tap "Check status"
    Then the earlier "At the last check" copy disappears when checking starts and stays gone after the request fails
    And the "We couldn't confirm whether these items were added." message is shown, with the original assignments still visible
    When I reconnect without tapping "Try again", fully close Expo Go from the app switcher, and reopen the same project
    And I open the QA05 review from Home and tap "Continue to placement"
    Then I see the original assignments and "Check status" and "Try again"
    And I cannot make a new assignment or use "Add to stock" to start over
    When I tap "Try again"
    Then "Home" opens with "3 items added to your stock"
    When I open "Stock" and check the assigned places with the All category selected
    Then each QA05 item appears exactly once, in its original place
```

## Expected result / pass criteria

For 5a, an offline read shows a recovery action. Cached rows may remain on-screen. For 5b, the offline submit is neutral until the result is known and recovery adds one row per item. For F2, the unplaced text describes the previous check and goes away on the next failed check. For F1 restart, Expo Go must have been fully closed and the same receipt must reopen with the outstanding attempt and its original assignments. Returning from the iOS app switcher without closing it cannot establish restart recovery.

If the first online status check confirms a placement, record what happened and inspect **Stock** for one copy of each item. For the F2 and F1 restart sequence, **verify** the outage really prevented the first request from reaching dev, then repeat with a newly tagged sample. If restart cannot open the project or the receipt, record which step was blocked and keep the result separate from the completed checks.

### F1 storage-error verification

The stock app has no owner control to force a read or write failure in phone storage. Airplane Mode supplies the network failure for the restart scenario. **Verify** the storage-error branches with the existing screen tests. If you have the local dependencies, run this from the same checkout root, or ask independent QA for the output for your commit.

```sh
pnpm --filter @sackerl/mobile test lib/receipt-placement-screen.test.tsx -t 'QA F1|QA F2'
```

- A new attempt whose local save fails keeps the assignments, sends no stock request, and shows **Couldn't save on this phone, so nothing was added. Please try again.** The next successful local save allows submission.
- A local read failure shows **Placement unavailable** and **Couldn't read saved progress on this phone. Please try again.** with **Try again** and **Back**. **Add to stock** is unavailable. The screen test checks the read-error copy and that no submission is offered.
- The mock retry check confirms the same command and key are sent if re-saving an already stored attempt fails. The manual check confirms the visible recovery and stock counts. Record the automated result separately.

## If it fails

Capture Home before and after the retry, each placement message, the recovery screen after reopening, or any duplicate rows. Write the time and network state for every **Add to stock**, **Check status**, and **Try again** tap. Include receipt ID if available, the tagged item names, and whether you closed Expo Go. Report ST1-M05a or b and the affected box or finding. Restore your original network settings. [Reporting](README.md#record-results-and-report-failures)

**Result** — Date ____ / Tester ____ / Device ____ / Build commit ____ / Pass|Fail ____ / Notes ____

**Status** Pass, owner-reported.
