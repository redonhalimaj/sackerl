"""Validate a Second Brain, show which claims a working revision affects, or create an empty brain."""
import argparse
import datetime
import json
import re
import subprocess
import sys
from pathlib import Path

CLAIM = re.compile(r"^- \[(F|I|J|\?)\] (.+)$")
TICKS = re.compile(r"`([^`\n]+)`")
CITATION = re.compile(r"([\w.-]+)/(.+?):(\d+)(?:-(\d+))?")
UNPREFIXED = re.compile(r"[\w./-]*\.\w+:\d+(?:-\S*)?")
SOURCE_ATTEMPT = re.compile(r"\[source:[^\]]*\]")
SOURCE = re.compile(r"\[source: ([^|\]]*?) \| (\d{4}-\d{2}-\d{2})\]")
QUESTION = re.compile(r"^- .+\?\s*$", re.M)
SHA = re.compile(r"[a-f0-9]{40}|[a-f0-9]{64}")
NAME = re.compile(r"[\w.-]+")

QUESTION_BANK = """# Questions this brain must answer

<!-- One real question per line, as a bullet ending in a question mark. Collect at least five
     from the people who will use the brain before choosing components. Example format:
- Which entry points enforce the purchase limit?
-->
"""


class Setup(Exception):
    """A problem that makes further checking meaningless."""


def git(repo, *args):
    result = subprocess.run(["git", "-C", str(repo), *args], capture_output=True)
    if result.returncode:
        raise ValueError(result.stderr.decode(errors="replace").strip() or "Git lookup failed")
    return result.stdout


def init(root):
    targets = [root / "repos.json", root / "QUESTION_BANK.md", root / "components"]
    taken = [str(t) for t in targets if t.exists()]
    if taken:
        raise Setup("refusing to overwrite: " + ", ".join(taken))
    root.mkdir(parents=True, exist_ok=True)
    (root / "components").mkdir()
    (root / "repos.json").write_text("{}\n", encoding="utf-8")
    (root / "QUESTION_BANK.md").write_text(QUESTION_BANK, encoding="utf-8")
    print(f"Created {root}/repos.json, QUESTION_BANK.md and components/.")
    print("Next: 1) add each repo with its full commit ID (git rev-parse HEAD) to repos.json;")
    print("      2) write at least five real questions; 3) add components/<name>/KNOWLEDGE.md;")
    print("      4) run this checker with --ready and one --repo NAME=CHECKOUT per repo.")


def load(root, args):
    try:
        manifest = json.loads((root / "repos.json").read_text(encoding="utf-8"))
    except FileNotFoundError:
        raise Setup(f"{root}/repos.json not found; create a brain with --init")
    except (OSError, ValueError) as exc:
        raise Setup(f"{root}/repos.json is unreadable: {exc}")
    if not isinstance(manifest, dict):
        raise Setup("repos.json must map repo names to full commit IDs")
    for name, sha in manifest.items():
        if not NAME.fullmatch(name) or not isinstance(sha, str) or not SHA.fullmatch(sha):
            raise Setup(f"repos.json: invalid repo name or baseline for {name!r}; use the full commit ID")
    checkouts = {}
    for value in args.repo:
        name, sep, path = value.partition("=")
        if not sep or not path or name in checkouts or name not in manifest:
            raise Setup(f"invalid or duplicate --repo {value!r}; names must match repos.json")
        checkouts[name] = Path(path)
    for name, sha in manifest.items():
        if name not in checkouts:
            if args.ready or args.working:
                raise Setup(f"missing --repo {name}=CHECKOUT (required by --ready and --working)")
            continue
        try:
            kind = git(checkouts[name], "cat-file", "-t", sha).strip()
        except ValueError as exc:
            raise Setup(f"{name}: baseline {sha[:12]} not found in {checkouts[name]}: {exc}")
        if kind != b"commit":
            raise Setup(f"{name}: baseline must be a commit")
    try:
        questions = (root / "QUESTION_BANK.md").read_text(encoding="utf-8")
    except OSError as exc:
        raise Setup(f"QUESTION_BANK.md is unreadable: {exc}")
    return manifest, checkouts, questions


def check_claims(root, manifest, checkouts, ready):
    errors, cited, lengths = [], {}, {}
    components = sorted((root / "components").glob("*/KNOWLEDGE.md"))
    for doc in components:
        rel = doc.relative_to(root)
        lines = doc.read_text(encoding="utf-8").splitlines()
        owners = [line[6:].strip() for line in lines if line.startswith("Repo: ")]
        if len(owners) != 1 or owners[0] not in manifest:
            errors.append(f"{rel}: expected exactly one 'Repo: <name>' line naming a repo in repos.json")
        facts = 0
        for number, line in enumerate(lines, 1):
            claim = CLAIM.match(line)
            if not claim:
                continue
            label, text = claim.groups()
            where = f"{rel}:{number}"
            evidence, before = 0, len(errors)
            for token in TICKS.findall(text):
                head = token.split("/", 1)[0]
                if head in manifest and ":" in token:
                    match = CITATION.fullmatch(token)
                    if not match:
                        errors.append(f"{where}: malformed citation `{token}`; use `repo/path:N` or `repo/path:N-M`")
                        continue
                    name, path, start, end = match.groups()
                    first, last = int(start), int(end or start)
                    if first < 1 or last < first:
                        errors.append(f"{where}: invalid line range in `{token}`")
                        continue
                    evidence += 1
                    hits = cited.setdefault((name, path), [])
                    if (where, label, text) not in hits:
                        hits.append((where, label, text))
                    if name not in checkouts:
                        continue
                    key = (name, path)
                    if key not in lengths:
                        try:
                            obj = manifest[name] + ":" + path
                            if git(checkouts[name], "cat-file", "-t", obj).strip() != b"blob":
                                raise ValueError("not a file")
                            lengths[key] = len(git(checkouts[name], "cat-file", "blob", obj).splitlines())
                        except ValueError:
                            lengths[key] = None
                    if lengths[key] is None:
                        errors.append(f"{where}: `{token}` names no file at the {name} baseline")
                    elif last > lengths[key]:
                        errors.append(f"{where}: `{token}` is outside the file ({lengths[key]} lines at the baseline)")
                elif "://" not in token and UNPREFIXED.fullmatch(token):
                    errors.append(f"{where}: `{token}` looks like a citation without a repo prefix; use `repo/path:N`")
            for attempt in SOURCE_ATTEMPT.findall(text):
                source = SOURCE.fullmatch(attempt)
                if not source:
                    errors.append(f"{where}: malformed source {attempt}; use [source: <identifier> | YYYY-MM-DD]")
                    continue
                ident, date = source.groups()
                try:
                    datetime.date.fromisoformat(date)
                except ValueError:
                    errors.append(f"{where}: invalid date in {attempt}")
                    continue
                if not ident.strip() or re.fullmatch(r"[\d\s-]+", ident):
                    errors.append(f"{where}: source needs an identifier, not only a date or number")
                    continue
                evidence += 1
            if label == "F":
                facts += 1
                if not evidence and len(errors) == before:
                    errors.append(f"{where}: fact has no valid evidence: {text}")
        if ready and not facts:
            errors.append(f"{rel}: readiness requires at least one [F] fact")
    return components, errors, cited


def parse_status(data, porcelain):
    """Yield (status, path, old_path) from NUL-delimited git output."""
    parts = data.decode(errors="replace").split("\0")
    i = 0
    while i < len(parts):
        entry = parts[i]
        i += 1
        if not entry:
            continue
        if porcelain:
            status, path = entry[:2], entry[3:]
            old = None
            if "R" in status or "C" in status:
                old, i = parts[i], i + 1
            yield status.strip() or status, path, old
        else:
            status = entry
            if status[0] in "RC":
                old, path, i = parts[i], parts[i + 1], i + 2
            else:
                old, path, i = None, parts[i], i + 1
            yield status[0], path, old


def working(manifest, checkouts, cited):
    flagged = 0
    for name, sha in manifest.items():
        repo = checkouts[name]
        head = git(repo, "rev-parse", "HEAD").decode().strip()
        print(f"{name} {sha} -> {head}")
        changes = {}
        committed = git(repo, "diff", "--name-status", "-z", "-M", sha, head)
        local = git(repo, "status", "--porcelain=v1", "-z", "--untracked-files=all")
        for status, path, old in list(parse_status(committed, False)) + list(parse_status(local, True)):
            for p in filter(None, (path, old)):
                changes.setdefault(p, set()).add(status)
            print(f"  {status:<2} {old + ' -> ' if old else ''}{path}")
        for path in sorted(changes):
            for where, label, text in cited.get((name, path), []):
                flagged += 1
                print(f"  WARN {where} [{label}] cites {name}/{path} ({'/'.join(sorted(changes[path]))}): {text}")
    if flagged:
        print(f"{flagged} claim(s) cite changed files; re-read them before relying on them.")
    return flagged


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("brain", type=Path)
    parser.add_argument("--repo", action="append", default=[], metavar="NAME=CHECKOUT")
    parser.add_argument("--ready", action="store_true", help="require a usable brain with checkable evidence")
    parser.add_argument("--working", action="store_true", help="list changes since each baseline and the claims they affect")
    parser.add_argument("--init", action="store_true", help="create an empty brain; refuses to overwrite")
    args = parser.parse_args(argv)
    root = args.brain
    try:
        if args.init:
            if args.ready or args.working or args.repo:
                raise Setup("--init takes no other options")
            init(root)
            return 0
        manifest, checkouts, questions = load(root, args)
        components, errors, cited = check_claims(root, manifest, checkouts, args.ready)
        if args.ready:
            if not manifest:
                errors.append("readiness requires at least one repo in repos.json")
            if not QUESTION.search(questions):
                errors.append("readiness requires at least one question in QUESTION_BANK.md")
            if not components:
                errors.append("readiness requires at least one components/<name>/KNOWLEDGE.md")
        if args.working:
            working(manifest, checkouts, cited)
    except (Setup, ValueError, OSError) as exc:
        print(f"setup error: {exc}", file=sys.stderr)
        return 2
    if errors:
        sys.stdout.flush()
        for error in errors:
            print(error, file=sys.stderr)
        print(f"{len(errors)} problem(s) found.", file=sys.stderr)
        return 1
    print(f"Checked {len(components)} components and {len(manifest)} repo baselines.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
