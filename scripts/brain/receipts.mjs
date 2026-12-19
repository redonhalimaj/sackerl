export default [
  {
    id: 'capture-receipt',
    title: 'Capture a receipt',
    topic: 'intake',
    summary:
      'When the signed-in user chooses Capture, Gallery, or PDF on Scan, the simulated path creates an uploaded receipt and opens its review screen.',
    requirement: [
      'SCKRL-302',
      'features.md:506-516',
      'Upload the image, persist its receipt and return the new ID. The current flow covers only the receipt row.',
    ],
    steps: [
      [
        'ScanRoute.handleCapture',
        'Capture selects the camera source and starts the guarded create path.',
      ],
      [
        'ScanRoute.createUploadedReceipt',
        'Reject concurrent or disabled capture. Ensure the current household.',
      ],
      [
        'SackerlProfileClient.ensureHousehold',
        'Create or retrieve the signed-in user household before receipt persistence.',
      ],
      ['receiptMockUrl', 'Build the synthetic source URI. This path does not upload image bytes.'],
      ['SackerlReceiptsClient.createReceipt', 'Persist an uploaded receipt under the household.'],
      [
        'ReceiptReviewRoute.loadReview',
        'Open the returned receipt ID and load its current review snapshot.',
      ],
      [
        'apps/web/app/receipts/route.ts:POST',
        'Web alternative creates a receipt through the authenticated route.',
      ],
      ['ScanRoute.handleImport', 'Gallery and PDF also delegate to the guarded create path.'],
    ],
    failure: [
      2,
      'Household or receipt creation errors stay on Scan with a status message and allow retry.',
    ],
    test: [
      '1–2, 5',
      'apps/mobile/lib/scan-review-entry.test.tsx:268-328',
      'Scan opens the persisted ID, prevents duplicate captures and permits a retry after failure.',
    ],
    risk: 'Camera, gallery, PDF media bytes and private object storage are not implemented by this simulated capture path.',
    question:
      'Which supported media types and size limits must the real upload accept before OCR starts?',
  },
  {
    id: 'load-sample',
    title: 'Load the development sample receipt',
    topic: 'intake',
    summary:
      'When a developer selects Load sample in the gated Scan screen, a synthetic receipt with fixture lines opens in the real review editor without adding stock.',
    requirement: [
      'SCKRL-304',
      'features.md:534-543',
      'Development QA entry provides a clearly synthetic receipt and unresolved Milk, Bananas, and Bread rows.',
    ],
    steps: [
      [
        'ScanRoute.handleLoadSample',
        'Require development mode and dev environment. Resolve authenticated household.',
      ],
      [
        'SackerlProfileClient.ensureHousehold',
        'Create or retrieve the signed-in user household before sample persistence.',
      ],
      [
        'createSampleReceiptAttempt',
        'Bind a stable sample URI and recovery state to the user and household.',
      ],
      [
        'loadSampleReceipt',
        'Create once. After uncertain response page through receipts to find that same URI.',
      ],
      [
        'SackerlReceiptsClient.createReceipt',
        'Insert the sample header with the attempt URI on the initial request.',
      ],
      [
        'SackerlReceiptsClient.listReceipts',
        'Recovery branch searches pages for the same URI after an uncertain insert.',
      ],
      [
        'SackerlReceiptsClient.getReceiptReview',
        'Read the current generation and review revision before promotion.',
      ],
      [
        'SackerlReceiptsClient.promoteReceiptParse',
        'Promote the fixture only when no active generation exists.',
      ],
      [
        'promote_receipt_parse',
        'Reject placed receipts, then delegate to the renamed parser-promotion implementation.',
      ],
      [
        'promote_receipt_parse_before_311',
        'Persist parser generation and lines with expected-generation and revision guards.',
      ],
      [
        'ReceiptReviewRoute.loadReview',
        'Navigate to the recovered receipt ID and render the editor.',
      ],
    ],
    failure: [
      4,
      'If creation is uncertain, reconcile by stable URI and retain the same attempt instead of inserting another sample.',
    ],
    test: [
      '3–8',
      'apps/mobile/lib/scan-review-entry.test.tsx:178-267',
      'Asserts one create after paged recovery, promotion recovery, and no navigation after session change or unmount.',
    ],
    risk: 'Attempt recovery is in memory and is lost on app restart. This QA fixture is not real acquisition or OCR.',
    question:
      'Should sample recovery survive a full app restart before the development QA gate is considered complete?',
  },
  {
    id: 'parse-receipt',
    title: 'Parse a receipt',
    topic: 'intake',
    summary:
      'When an authenticated web client requests parsing for a receipt, provider text is parsed and a guarded generation is promoted, or parse failure is recorded.',
    requirement: [
      'SCKRL-303',
      'features.md:518-532',
      'Parse receipt metadata and line items with confidence scores and signal completion.',
    ],
    steps: [
      [
        'apps/web/app/receipts/[id]/parse/route.ts:POST',
        'Authenticate caller and resolve the household before starting the job.',
      ],
      [
        'runReceiptParseJob',
        'Load the receipt, resolve a text provider, extract text, parse, and validate nonempty items.',
      ],
      [
        'resolveReceiptTextProvider',
        'Choose the configured or deterministic provider. Unavailable providers fail explicitly.',
      ],
      [
        'parseReceiptText',
        'Convert extracted receipt text into metadata and confidence-scored line items.',
      ],
      [
        'SackerlReceiptsClient.promoteReceiptParse',
        'Submit parsed output with the expected active generation and review revision.',
      ],
      [
        'promote_receipt_parse',
        'Reject placed receipts, then delegate to the renamed parser-promotion implementation.',
      ],
      [
        'promote_receipt_parse_before_311',
        'Commit a new generation only when the expected receipt snapshot still matches.',
      ],
      [
        'markReceiptFailed',
        'On job error mark only an unpromoted receipt failed while preserving the original error.',
      ],
      [
        'SackerlReceiptsClient.markReceiptParseFailed',
        'Request conditional failure marking against the original generation and revision.',
      ],
    ],
    failure: [
      2,
      'Provider, extraction, empty-result, or validation errors are returned through the route error mapper and conditionally marked failed.',
    ],
    test: [
      '2, 5, 8',
      'apps/web/lib/receipt-parsing.test.ts:81-140',
      'Promotion carries the current generation and revision. Failure marking uses the same snapshot instead of an unconditional update.',
    ],
    risk: 'The current text provider boundary does not establish a deployed OCR provider or completion notification.',
    question:
      'Which OCR provider and completion signal will satisfy the production parsing contract?',
  },
  {
    id: 'review-receipt',
    title: 'Review and save a receipt',
    topic: 'review',
    summary:
      'When a receipt with a parse generation is opened or corrected in review, a complete validated draft is saved against its generation and revision.',
    requirement: [
      'SCKRL-304',
      'features.md:534-564',
      'Let users correct and explicitly review receipt lines before placement becomes available.',
    ],
    steps: [
      [
        'ReceiptReviewRoute.loadReview',
        'Load the authenticated receipt snapshot and initialize the editable draft.',
      ],
      [
        'createReceiptReviewDraft',
        'Use effective line values while preserving parser evidence and stable line IDs.',
      ],
      [
        'ReceiptReviewRoute.updateLine',
        'Apply a correction and return that row to unresolved review.',
      ],
      [
        'validateReceiptReviewDraft',
        'Validate all rows, including excluded rows, before building the full save.',
      ],
      [
        'buildSaveReceiptReviewInput',
        'Include the active generation and expected review revision with every line.',
      ],
      [
        'ReceiptReviewRoute.handleSaveReview',
        'Save through the shared client and adopt its returned snapshot only for the current scope.',
      ],
      [
        'SackerlReceiptsClient.saveReceiptReview',
        'Validate line identities and submit the full set of lines to the review RPC.',
      ],
      [
        'save_receipt_review',
        'Reject placed receipts, then delegate to the renamed review-save implementation.',
      ],
      [
        'save_receipt_review_before_311',
        'Atomically persist corrections and reject stale generation or revision.',
      ],
      [
        'apps/web/app/receipts/[id]/items/route.ts:PUT',
        'Web alternative derives household and receipt identity from authenticated context and route.',
      ],
      [
        'ReceiptReviewRoute.handleContinueToPlacement',
        'Open placement only from a clean saved review with included items and no unresolved rows.',
      ],
    ],
    failure: [
      6,
      'On conflict or uncertain save, preserve the draft and require explicit reconciliation before replacing it.',
    ],
    test: [
      '2–6',
      'apps/mobile/lib/receipt-review-screen.test.tsx:447-520',
      'Checks conflict draft preservation, all-excluded saves, validation, and duplicate-save guards.',
    ],
    risk: 'The mounted tests mock the client. Verify stale writes against the database separately.',
    question:
      'Should a saved review offer reprocessing before an explicit reset and merge contract exists?',
  },
  {
    id: 'resume-review',
    title: 'Resume a saved review from Home',
    topic: 'review',
    summary:
      'A user selects a saved review on Home. Home checks the household and reloads the review before navigating.',
    requirement: [
      'SCKRL-312',
      'features.md:696-723',
      'Save receipt-line expiry choices and allow clean saved reviews to resume on Home.',
    ],
    steps: [
      [
        'HomeRoute.refreshPendingReviews',
        'Resolve current household and request a paginated list of unplaced reviews.',
      ],
      [
        'SackerlReceiptsClient.listUnplacedReceiptReviews',
        'Read authoritative pending reviews for that household.',
      ],
      [
        'list_unplaced_receipt_reviews',
        'Exclude receipts with a committed placement from the pending set.',
      ],
      [
        'HomeRoute.resumeReceiptReview',
        'Before navigation recheck current account, household, and receipt snapshot.',
      ],
      [
        'SackerlReceiptsClient.getReceiptReview',
        'Confirm the same receipt still has an active generation and reviewed snapshot.',
      ],
      [
        'ReceiptReviewRoute.loadReview',
        'Open the canonical review ID after the pending-state checks succeed.',
      ],
      [
        'HomeRoute.loadMorePendingReviews',
        'For later pages, enforce the current auth scope and deduplicate receipt IDs.',
      ],
      [
        'apps/web/app/receipts/pending-placement/route.ts:GET',
        'The authenticated web alternative reads the same unplaced list.',
      ],
    ],
    failure: [
      4,
      'If auth, household, or canonical review state changed, keep the user on Home and remove or retain the row according to whether the read failed.',
    ],
    test: [
      '1–5',
      'apps/mobile/lib/home-pending-receipts.test.tsx:167-283',
      'Checks authenticated listing, canonical revalidation, retry after failures, and exclusion of placed receipts.',
    ],
    risk: 'This is a bounded pending-review entry, not searchable receipt history or offline resume.',
    question:
      'Should pending reviews remain visible when the canonical read fails repeatedly, or be hidden until a successful refresh?',
  },
  {
    id: 'place-receipt',
    title: 'Place reviewed items into storage',
    topic: 'placement',
    summary:
      'When the user assigns every included reviewed line to a household zone and submits, one atomic command creates stock and durable placement history.',
    requirement: [
      'SCKRL-305',
      'features.md:566-580',
      'Place reviewed receipt lines through the idempotent SCKRL-311 command with explicit user zone assignments.',
    ],
    steps: [
      [
        'ReceiptReviewRoute.handleContinueToPlacement',
        'Open placement only from a clean saved review with included items and no unresolved rows.',
      ],
      [
        'ReceiptPlacementRoute.load',
        'Load canonical review and household zones before enabling assignments.',
      ],
      [
        'placementLinesFromReview',
        'Map included lines to item IDs, labels, quantities and categories. Expiry values stay on the server.',
      ],
      ['canSubmit', 'Require a nonempty line set with every line assigned while editing.'],
      ['ReceiptPlacementRoute.submit', 'Freeze and persist the command attempt before sending it.'],
      [
        'SackerlReceiptsClient.finalizeReceiptPlacement',
        'Send idempotency key, generation, revision, and exact zone assignments.',
      ],
      [
        'finalize_receipt_placement',
        'Lock and validate state, then commit stock, expiry facts, events, and immutable result atomically.',
      ],
      [
        'ReceiptPlacementRoute',
        'On a successful placement, clear the stored attempt, show the count and return to Home.',
      ],
      [
        'apps/web/app/receipts/[id]/placement/route.ts:POST',
        'Web alternative calls the same shared finalize client after auth and household checks.',
      ],
      [
        'placementReducer',
        'Build a new attempt only in an eligible state. Preserve recoverable failures for correction.',
      ],
      ['buildPlacementCommand', 'Bind the zone assignments to a generation, revision and key.'],
      [
        'sync_item_expiry_fact',
        'The item trigger projects applicable expiry evidence during the database write.',
      ],
    ],
    failure: [
      5,
      'If a new attempt cannot be saved locally, stop before sending it. Keep assignments available for retry.',
    ],
    test: [
      '2–6, 8',
      'apps/mobile/lib/receipt-placement-screen.test.tsx:187-221',
      'Checks tap-only placement and navigation only after successful finalization.',
    ],
    risk: 'Migration and local tests describe source contracts only and do not establish which schema is deployed.',
    question:
      'Which environment has the required placement migrations applied and independently verified?',
  },
  {
    id: 'recover-placement',
    title: 'Recover an uncertain placement',
    topic: 'placement',
    summary:
      'When finalize returns an unknown outcome or the app restarts with a pending attempt, status reconciliation or exact same-key retry resolves the result without duplicate stock.',
    requirement: [
      'SCKRL-311',
      'features.md:681-690',
      'Unknown outcomes retain and safely retry the same placement command and idempotency key.',
    ],
    steps: [
      [
        'ReceiptPlacementRoute.submit',
        'Persist the immutable command and key before sending the first request.',
      ],
      [
        'SackerlReceiptsClient.finalizeReceiptPlacement',
        'Classify transport, server, timeout, and malformed-success results as uncertain.',
      ],
      [
        'ReceiptPlacementRoute.checkStatus',
        'Query canonical placement status with the pending attempt key.',
      ],
      [
        'SackerlReceiptsClient.getReceiptPlacement',
        'Validate placement state and whether the returned result matches the key.',
      ],
      ['get_receipt_placement', 'Read the durable placement and key-match status for the receipt.'],
      [
        'placementReducer',
        'On retry from an unknown outcome, keep the same attempt and frozen command.',
      ],
      [
        'finalize_receipt_placement',
        'Replay matching committed key and normalized command. Reject reuse with different input.',
      ],
      [
        'ReceiptPlacementRoute.loadCommitted',
        'For an already-placed receipt, load its canonical result and show the committed card.',
      ],
    ],
    failure: [
      3,
      'If status is unavailable, keep the outcome unknown and offer retry without claiming success or failure.',
    ],
    test: [
      '1–4, 6',
      'apps/mobile/lib/receipt-placement-screen.test.tsx:222-266',
      'Mounted checks compare the complete retried input and treat a matching placed status as success.',
    ],
    risk: 'An unplaced status read cannot rule out a request still in flight. Changing the key on retry loses the original command identity.',
    question:
      'What operator-facing recovery is needed if the device loses its saved attempt and the server status endpoint is unavailable?',
  },
];
