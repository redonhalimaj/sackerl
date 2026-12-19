# Engineering questions

Open a topic for pinned evidence. Use the [workflow list](SACKERL_BRAIN.md) for step-by-step traces or the [reverse index](Sackerl/CODEMAP.md) to start with a method.

## [Session and household](components/identity/KNOWLEDGE.md)

- Why can an owner have no usable household, and which request repairs it?
- Which session wins if sign-out arrives before the initial session read finishes?

## [Date labels and shared UI](components/presentation/KNOWLEDGE.md)

- What makes an expiry date appear estimated, confirmed or unlabeled?
- Where do native and web badges get their spoken text?

## [Checks and delivery](components/delivery/KNOWLEDGE.md)

- Which pushes can apply migrations to dev after checks?
- How do I distinguish a SQL suite plan from an executed run?

## [Scan and parsing](components/intake/KNOWLEDGE.md)

- Which Scan actions save a synthetic URL and which one promotes sample lines?
- How does the app recover a lost sample creation response without inserting twice?
- Where does the separate web parse job hand off to the shared client?

## [Receipt review](components/review/KNOWLEDGE.md)

- Which callers save corrections, and what prevents overwriting a placed receipt?
- What must be true before Continue to placement opens?

## [Placement and recovery](components/placement/KNOWLEDGE.md)

- What happens if the placement response is lost after stock was written?
- Which SQL function handles replay and where is the pending list read?

## [Shopping list](components/shopping/KNOWLEDGE.md)

- Why can adding a missing ingredient skip an insert even after the row was checked?
- Which stock source supplies shopping suggestions?

## [Recipes and consumption](components/recipes/KNOWLEDGE.md)

- Why can a recipe detail show zero matches while the list omits the recipe?
- Which stock lots does Cooked it mark used?

## [Stock and expiry](components/stock/KNOWLEDGE.md)

- What happens to blank dates on Add and untouched dates on Edit?
- Which write checks the previous fact ID, and what does Snooze change?
