# SCKRL-952 · Engineering knowledge base

2026-12-18 · QA · Owner review · Direct engineering request on `ai/second_brain`. The product queue remains unchanged.

## Revision and roles

R1 uses the single local Sackerl monorepo at `eb7d51146a32765129c44a9ba361743c656c77cb` plus the uncommitted candidate. Its SHA-256 is `0d69da4da8d86b051586e3f9ceceff966dae6bfb3a60d83df96c6cacfe61f4e2` over 133 files. Include tracked and non-ignored untracked paths in the following scope. Exclude handoffs and editor state. The administrative records in status and the shared exchange are outside the candidate.

```python
from pathlib import Path
import hashlib, subprocess

scope = ['README.md', 'package.json', 'scripts/update-code-map.mjs', 'scripts/brain', 'docs/brain', 'docs/code-map']
files = subprocess.check_output(['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', *scope])
digest = hashlib.sha256()
for name in sorted(set(files.decode().split('\0')) - {''}):
    if not name.startswith(('docs/brain/handoffs/', 'docs/code-map/.obsidian/')):
        digest.update(name.encode() + b'\0' + hashlib.sha256(Path(name).read_bytes()).digest())
print(digest.hexdigest())
```

Fast lane for reversible engineering documentation and local tooling. No product, policy, schema, permission, deployment or CI behavior changes. The two declared voters reviewed the same R1.

- [Luna A](owner.md) · `gpt-6-luna` high · documentation owner, receipt evidence and integrated review · **Support**.
- [Luna B](qa.md) · `gpt-6-luna` high · independent QA, fresh reader and source comparison · **Support**.
- Chair · Codex GPT-6, more specific runtime and effort unavailable · tooling, canvases, other topics, cross-check and integration · **Support**.

## Local verification

Node 24.24.0, pnpm 9.15.4, Python 3.12.0. The portable checker is a copy of the second-brain skill's scripts/check.py. The installed skill and local copy checked the same pin.

- The initial map check found 51 stale files. The refreshed map has 791 callables and 1,444 relationships across 102 module notes. Repeating `pnpm code:map` changed zero files.
- `pnpm brain:check` passed for nine topics. Navigation checks verified 22 cards, 157 wiki links and 52 method steps. A separate rectangle check found no overlapping cards. Obsidian rendering was not tested.
- Disposable copies rejected dangling canvas edges, mislabeled methods, a wrong RPC edge kind, a missing block, a reversed path and an out-of-range citation. The trace rejected a missing name and ambiguous POST, then resolved the qualified placement POST.
- `pnpm format:check`, ESLint on the two JavaScript tools and `git diff --check` passed.
- Focused Vitest runs passed 304 tests in 14 files. The API client covered receipts, profile, items, recipes and shopping list (170). Mobile covered Scan entry, review and placement screens, auth session, expiry provenance and add-item form (103). Web covered receipt items and placement routes (27). Shared UI covered provenance (4).
- Full app builds, the remaining suites, device flows, live Auth, SQL execution and hosted state were outside this documentation check.

For owner review, open [Sackerl.canvas](../../Sackerl.canvas), follow Placement and recovery to the shared method, then compare `pnpm brain:trace finalizeReceiptPlacement` with the [receipt canvas](../../../code-map/Receipt%20methods.canvas). Both should point to the 912 finalize body. `pnpm brain:trace POST` should ask for a qualified key. No cleanup is needed.
