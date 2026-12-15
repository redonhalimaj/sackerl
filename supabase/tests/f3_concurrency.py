"""Two-session ensure_household races for a disposable F3 replay. Never use a non-disposable DB."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
import uuid


def base(args: argparse.Namespace) -> list[str]:
    return [args.psql_bin, "-X", "-w", "-v", "ON_ERROR_STOP=1", "--host", args.host, "--port", str(args.port),
            "--username", args.user, "--dbname", args.database, "--no-align", "--tuples-only"]


def env(app: str) -> dict[str, str]:
    environment = os.environ.copy()
    environment["PGAPPNAME"] = app
    return environment


def psql(args: argparse.Namespace, sql: str, app: str = "f3-check") -> str:
    return subprocess.run(base(args) + ["--command", sql], text=True, capture_output=True, check=True,
                          timeout=30, env=env(app)).stdout.strip()


def ensure_sql(uid: str, hold: float = 0) -> str:
    sleep = f"select pg_sleep({hold});" if hold else ""
    return (f"\\set QUIET on\nbegin;\nset local role authenticated;\n"
            f"select set_config('request.jwt.claim.sub','{uid}',true) \\g /dev/null\n"
            f"select 'HOUSEHOLD:' || id from public.ensure_household();\n{sleep}\ncommit;\n")


def spawn(args: argparse.Namespace, uid: str, app: str, hold: float = 0) -> subprocess.Popen[str]:
    process = subprocess.Popen(base(args) + ["--file", "-"], text=True, stdin=subprocess.PIPE,
                               stdout=subprocess.PIPE, stderr=subprocess.PIPE, env=env(app))
    assert process.stdin is not None
    process.stdin.write(ensure_sql(uid, hold))
    process.stdin.close()
    return process


def finish(process: subprocess.Popen[str]) -> str:
    out = process.stdout.read() if process.stdout else ""
    err = process.stderr.read() if process.stderr else ""
    process.wait(timeout=60)
    if process.returncode:
        raise RuntimeError(f"ensure_household session failed: {err}")
    ids = [line.split(":", 1)[1] for line in out.splitlines() if line.startswith("HOUSEHOLD:")]
    if len(ids) != 1:
        raise RuntimeError(f"Unexpected ensure_household output: {out!r}")
    return ids[0]


def wait_for(args: argparse.Namespace, condition: str, timeout: float = 15) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if psql(args, f"select ({condition})::text") == "true":
            return
        time.sleep(0.05)
    raise RuntimeError(f"Timed out waiting for: {condition}")


def member_now(args: argparse.Namespace, uid: str, household: str) -> bool:
    return psql(args, f"select count(*) from public.household_members where user_id='{uid}' "
                      f"and household_id='{household}'") == "1"


def assert_single(args: argparse.Namespace, uid: str) -> None:
    counts = psql(args, f"select (select count(*) from public.households where owner_id='{uid}')||','||"
                        f"(select count(*) from public.household_members where user_id='{uid}')")
    if counts != "1,1":
        raise RuntimeError(f"Expected exactly one household and membership for {uid}, got {counts}")


def new_user(args: argparse.Namespace, orphan: bool = False) -> str:
    uid = str(uuid.uuid4())
    psql(args, f"insert into auth.users (id,email) values ('{uid}','{uid}@f3.test')")
    if orphan:
        psql(args, f"insert into public.households (owner_id,name) values ('{uid}','orphan')")
    return uid


def lockstep(args: argparse.Namespace, orphan: bool) -> None:
    """A holds the per-user lock inside its transaction; B is observed blocked, then both return."""
    uid = new_user(args, orphan)
    tag = uuid.uuid4().hex[:8]
    a = spawn(args, uid, f"f3-a-{tag}", hold=1.5)
    wait_for(args, f"exists (select 1 from pg_stat_activity where application_name='f3-a-{tag}' "
                   f"and query like '%pg_sleep%')")
    b = spawn(args, uid, f"f3-b-{tag}")
    wait_for(args, f"exists (select 1 from pg_stat_activity where application_name='f3-b-{tag}' "
                   f"and wait_event_type='Lock')")
    ha = finish(a)
    if not member_now(args, uid, ha):
        raise RuntimeError("A returned before membership was visible")
    hb = finish(b)
    if ha != hb or not member_now(args, uid, hb):
        raise RuntimeError(f"Lockstep mismatch: {ha} vs {hb}")
    assert_single(args, uid)


def burst(args: argparse.Namespace, iterations: int, orphan: bool) -> None:
    for index in range(iterations):
        uid = new_user(args, orphan)
        a = spawn(args, uid, f"f3-burst-a-{index}")
        b = spawn(args, uid, f"f3-burst-b-{index}")
        ha = finish(a)
        member_a = member_now(args, uid, ha)
        hb = finish(b)
        if ha != hb or not member_a or not member_now(args, uid, hb):
            raise RuntimeError(f"Burst {index} mismatch or missing membership: {ha} vs {hb}")
        assert_single(args, uid)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--psql-bin", required=True)
    parser.add_argument("--host", required=True)
    parser.add_argument("--port", type=int, required=True)
    parser.add_argument("--user", required=True)
    parser.add_argument("--database", required=True)
    parser.add_argument("--iterations", type=int, default=50)
    args = parser.parse_args()
    try:
        lockstep(args, orphan=False)
        print("lockstep fresh user: ok", flush=True)
        lockstep(args, orphan=True)
        print("lockstep orphan repair: ok", flush=True)
        burst(args, args.iterations, orphan=False)
        print(f"burst fresh user x{args.iterations}: ok", flush=True)
        burst(args, args.iterations, orphan=True)
        print(f"burst orphan repair x{args.iterations}: ok", flush=True)
    except (RuntimeError, subprocess.SubprocessError) as error:
        print(f"F3 concurrency failed: {error}", file=sys.stderr)
        return 1
    print("F3 concurrency passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
