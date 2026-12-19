export default [
  {
    id: 'authenticate',
    title: 'Sign in and restore a session',
    topic: 'identity',
    summary:
      'On launch or sign-in, the session provider reconciles the stored session with new auth events. The route gate chooses onboarding, zone setup or Home.',
    requirement: [
      'SCKRL-008',
      'features.md:256-265',
      'Support email, Apple and reset flows and route users according to session state.',
    ],
    steps: [
      [
        'apps/mobile/app/_layout.tsx:RootLayout',
        'Mount the provider and route gate around the Expo stack.',
      ],
      [
        'AuthSessionProvider',
        'Start a session read and subscribe to later auth events. Discard out-of-date reads.',
      ],
      [
        'getMobileAuthClient',
        'Reuse a client with AsyncStorage persistence and URL detection disabled.',
      ],
      ['SackerlAuthClient.getSession', 'Read the current Supabase session.'],
      [
        'AuthRoute.handleEmailSubmit',
        'Email entry branches to password reset, sign-up or sign-in.',
      ],
      ['SackerlAuthClient.signInWithEmail', 'Submit credentials for the email sign-in branch.'],
      [
        'signInWithApple',
        'On supported iOS devices, request the Apple identity token for the alternative sign-in path.',
      ],
      [
        'SackerlAuthClient.signInWithAppleIdentityToken',
        'Exchange the Apple token through Supabase.',
      ],
      [
        'AuthRouteGate',
        'Wait for the session read, then redirect protected routes or resume zone setup.',
      ],
      ['AuthSessionProvider.value.signOut', 'End a session and ignore superseded results.'],
    ],
    failure: [
      2,
      'If a newer sign-out event arrives during the initial read, the generation guard discards the old session.',
    ],
    test: [
      '2–4',
      'apps/mobile/lib/auth-session.test.tsx:169-183',
      'The pending read cannot replace a newer sign-in, sign-out or refresh event.',
    ],
    risk: 'The provider test supplies simulated SDK events. Apple identity exchange still needs a supported device.',
    question:
      'Does a cancelled Apple sheet preserve the current route and allow an immediate retry?',
  },
  {
    id: 'ensure-household',
    title: 'Find or repair a household',
    topic: 'identity',
    summary:
      'A web request can read or rename the current household. The shared ensure operation creates or repairs membership for callers such as Scan and storage setup.',
    requirement: [
      'SCKRL-009',
      'features.md:271-283',
      'Resolve the current household and expose read and update routes.',
    ],
    steps: [
      [
        'apps/web/app/household/route.ts:GET',
        'Read the authenticated household and return 404 if the lookup has no result.',
      ],
      ['getRequestAuthContext', 'Check the bearer token against the Auth user endpoint.'],
      [
        'SackerlProfileClient.getHousehold',
        'Select the first membership by household ID and then fetch the household.',
      ],
      [
        'apps/web/app/household/route.ts:PATCH',
        'For a name change, update an existing household or invoke ensure if the read returned null.',
      ],
      [
        'SackerlProfileClient.ensureHousehold',
        'POST a normalized name to the household RPC. Mobile clients may start here.',
      ],
      [
        'ensure_household',
        'Serialize by caller. Prefer existing membership, otherwise create or reuse an owned household and ensure the owner link.',
      ],
      ['mapHouseholdForUser', 'Derive the role from the owner ID.'],
      [
        'SackerlProfileClient.updateHousehold',
        'Apply the requested name after repair when the caller owns the household and the name differs.',
      ],
    ],
    failure: [2, 'An absent or invalid bearer token returns 401 before a household query.'],
    test: [
      '4–8',
      'apps/web/app/household/route.test.ts:60-85',
      'The web route renames a repaired owner household and skips a joined member household.',
    ],
    risk: 'An owner row without a membership is insufficient for the read path. Confirm the F3 function exists before relying on repair in an environment.',
    question: 'Which deployed environments have verified isolated reads under two real accounts?',
  },
  {
    id: 'configure-zones',
    title: 'Set up storage zones',
    topic: 'identity',
    summary:
      'A household selects storage locations. After authentication, saving updates the household zone keys and synchronizes the storage records.',
    requirement: [
      'SCKRL-102',
      'features.md:329-338',
      'Persist one or more selected storage zones.',
    ],
    steps: [
      ['StorageZonesRoute.toggleZone', 'Toggle a tile in the selected set.'],
      [
        'StorageZonesRoute.handleSaveCustomZone',
        'For a custom location, choose an unused key and select it.',
      ],
      [
        'StorageZonesRoute.handleContinue',
        'Require a selection. If signed out, open auth with a return path to storage setup.',
      ],
      [
        'SackerlProfileClient.ensureHousehold',
        'Resolve or create the household before writing zones.',
      ],
      ['ensure_household', 'Ensure membership and return the household.'],
      [
        'SackerlProfileClient.updateHouseholdZones',
        'Require a normalized selection and PATCH by owner ID.',
      ],
      ['normaliseHouseholdZones', 'Lowercase, validate and deduplicate keys.'],
      [
        'sync_household_zones',
        'On household insert or zone update, upsert zone labels and order and delete keys outside the selection.',
      ],
      ['zone_label_from_key', 'Resolve display labels for synchronized keys.'],
    ],
    failure: [6, 'An empty normalized set raises a 400 client error before the PATCH.'],
    test: [
      '6–7',
      'packages/api-client/src/profile.test.ts:300-341',
      'The client sends normalized keys and rejects an empty selection.',
    ],
    risk: 'The trigger deletes omitted keys. Inspect stock and receipt references before changing how occupied zones are handled.',
    question: 'What should the user see when an occupied zone cannot be removed?',
  },
  {
    id: 'set-calendar',
    title: 'Set the household calendar',
    topic: 'identity',
    summary:
      'An owner saves a calendar zone in Settings. Recipe clients use that zone on the next household read.',
    requirement: [
      'SCKRL-406',
      'features.md:759-773',
      'Use a household calendar zone for date-sensitive behavior.',
    ],
    steps: [
      [
        'SettingsRoute.loadHousehold',
        'Load the household and populate the zone field while Settings has focus.',
      ],
      [
        'SackerlProfileClient.getHousehold',
        'Read the current membership and household, including calendar settings.',
      ],
      [
        'SettingsRoute.saveCalendar',
        'Only allow an owner to save a ready form once. Ignore a superseded response.',
      ],
      [
        'SackerlProfileClient.updateHouseholdCalendar',
        'Validate the input and PATCH calendar_time_zone by owner ID.',
      ],
      ['normaliseCalendarTimeZone', 'Reject a zone outside the supported IANA identifiers.'],
      [
        'validate_household_calendar_time_zone',
        'Validate writes against the database time zone catalog.',
      ],
      [
        'getMobileRecipesClient',
        'On reload, reuse the recipe client for that calendar or create a new one.',
      ],
      [
        'SackerlRecipesClient.today',
        'Translate the current clock reading to the configured calendar day.',
      ],
    ],
    failure: [
      3,
      'When the save rejects, Settings displays the error and retains the draft for correction.',
    ],
    test: [
      '1–4',
      'apps/mobile/lib/settings-screen.test.tsx:80-122',
      'The owner sees the saved value, a member has a read-only field and a rejected draft stays editable.',
    ],
    risk: 'The JavaScript runtime and PostgreSQL use separate time zone catalogs.',
    question: 'Which zone names differ between supported devices and the target database?',
  },
  {
    id: 'load-home',
    title: 'Load Home and storage summaries',
    topic: 'stock',
    summary:
      'On focus, Home reads the household and loads stock counts, a seven-day expiry preview, zone summaries and a recipe suggestion.',
    requirement: [
      'SCKRL-204',
      'features.md:413-422',
      'Preview up to three items expiring within seven days.',
    ],
    steps: [
      [
        'HomeRoute.loadDashboardHero',
        'Start a focus-scoped request and check freshness again after each read.',
      ],
      ['SackerlProfileClient.getHousehold', 'Resolve membership before requesting household data.'],
      [
        'HomeRoute.refreshPendingReviews',
        'Start saved-review discovery independently of the dashboard requests.',
      ],
      [
        'SackerlItemsClient.listItems',
        'Read the total and separately request up to three rows within seven days.',
      ],
      ['SackerlItemsClient.listZones', 'Fetch zone labels in parallel with the stock requests.'],
      [
        'SackerlRecipesClient.listSuggestions',
        'Request one suggestion with a minimum score of 0.7.',
      ],
      ['loadStorageCards', 'Build the per-zone counts for the storage grid.'],
      ['mapExpiringItem', 'Format the visible item and flag estimated dates.'],
    ],
    failure: [
      1,
      'With no household, Home clears counts and pending rows and renders default storage cards.',
    ],
    test: [
      '2–3',
      'apps/mobile/lib/home-pending-receipts.test.tsx:261-268',
      'The mounted screen offers a saved-review retry when the initial household lookup fails.',
    ],
    risk: 'A pending-review test does not check the accuracy of counts or the layout of the seven-day preview.',
    question:
      'Does a failed recipe request leave enough information to inspect the rest of the dashboard?',
  },
  {
    id: 'label-expiry',
    title: 'Display and announce expiry evidence',
    topic: 'presentation',
    summary:
      'Mobile dates derive a label from the active fact. Separate native and web badge renderers share a resolver for visible and spoken text.',
    requirement: [
      'SCKRL-937',
      'docs/product/delivery.md:175-183',
      'Distinguish confirmed and estimated information through symbols and spoken labels.',
    ],
    steps: [
      ['mapExpiringItem', 'Home records whether a displayed date is estimated.'],
      ['LocationRow', 'Stock adds the estimate cue to the row and its spoken description.'],
      [
        'ExpiringRow',
        'Expiring includes the date and the estimate suffix in its accessible label.',
      ],
      ['expiryProvenanceSpoken', 'Append a request to check a date only when it is an estimate.'],
      ['isEstimatedExpiry', 'Check the classification for the estimate kind.'],
      ['expiryProvenanceKind', 'Map the fact to estimate, confirmed or no label.'],
      [
        'packages/ui/src/provenance.native.tsx:ProvenanceBadge',
        'The shared native badge supplies a spoken fallback through accessibilityLabel.',
      ],
      [
        'packages/ui/src/provenance.tsx:ProvenanceBadge',
        'The shared web badge supplies the spoken fallback through aria-label.',
      ],
      [
        'resolveProvenanceLabel',
        'Compose separate symbolic and spoken versions for both badge variants.',
      ],
    ],
    failure: [
      6,
      'A missing date returns no label. A legacy date without a recognized source or confirmation also remains unlabeled.',
    ],
    test: [
      '4–6',
      'apps/mobile/lib/expiry-provenance.test.ts:24-46',
      'The helper distinguishes unconfirmed estimates, confirmed dates and missing or unknown evidence.',
    ],
    risk: 'Shared badge behavior and the individual screen helpers are distinct paths. A helper test cannot establish device accessibility.',
    question:
      'Do the visible and spoken cues agree on Home, Stock and Expiring with a screen reader enabled?',
  },
];
