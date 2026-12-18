"""End-to-end tests, using disposable Git repos and fake CLIs only."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import time
import unittest

SCRIPT = Path(__file__).with_name('relay').resolve()
TASK = 'SCKRL-931'

FAKE = r'''#!/usr/bin/env python3
from pathlib import Path
import json, os, re, subprocess, sys, time
mode = os.environ.get('MODE', 'cycle')
agent = Path(sys.argv[0]).name
rev = re.search(r'Handle only SCKRL-931 R(\d+)\.', sys.argv[-1])[1]
n = int(rev)
local = Path('.local')
with (local / 'calls').open('a') as log:
    print(json.dumps(sys.argv), file=log)
if mode == 'sleep':
    time.sleep(20)
if mode == 'no-reply':
    sys.exit(0)
if agent == 'claude':
    Path('product').write_text('fix ' + rev)
    n += 1
    route, sender, target = 'review', 'Claude', 'Codex'
elif n == 1 or mode == 'limit':
    route, sender, target = 'fix', 'Codex', 'Claude'
else:
    route, sender, target = 'owner', 'Codex', 'Owner'
if mode == 'tamper':
    Path('product').write_text('reviewer edited product')
candidate = Path('HANDOFF.md').read_text().splitlines()[1]
with Path('HANDOFF.md').open('a') as log:
    print(f'\n### SCKRL-931 R{n} {sender} to {target}\n{candidate}\nResults\nWriter released by {sender}.',file=log)
subprocess.run(['scripts/relay', 'send', 'SCKRL-931', f'R{n}', route], check=True)
if mode == 'late':
    Path('product').write_text('after release')
if mode == 'failed':
    sys.exit(9)
'''


class Relay(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix='relay test ')
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        (self.root / 'scripts').mkdir()
        (self.root / '.local').mkdir()
        shutil.copy2(SCRIPT, self.root / 'scripts/relay')
        for name in ('claude', 'codex'):
            exe = self.root / '.local' / name
            exe.write_text(FAKE)
            exe.chmod(0o700)
        self.env = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}
        self.env['PATH'] = str(self.root / '.local') + os.pathsep + os.environ['PATH']
        self.env['GIT_CONFIG_GLOBAL'] = os.devnull
        self.env['GIT_CONFIG_NOSYSTEM'] = '1'
        self.git('init', '-q', '-b', 'test')
        (self.root / '.gitignore').write_text('.local/\n')
        (self.root / 'product').write_text('original')
        self.notes = self.root / 'HANDOFF.md'
        self.notes.write_text('### SCKRL-931 R1 Claude to Codex\nInitial\nWriter released by Claude.\n')
        self.git('add', '.')
        self.git('commit', '-qm', 'fixture')
        self.head = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=self.root,
                                            env=self.env, text=True).strip()
        self.candidate = f'- **Candidate:** branch `test`, base `{self.head}`.'
        self.notes.write_text(self.notes.read_text().replace('Initial', self.candidate))
        self.calls = self.root / '.local/calls'

    def git(self, *args):
        subprocess.run(['git', '-c', 'user.name=Fixture', '-c', 'user.email=test@example.invalid',
                        *args], cwd=self.root, env=self.env, check=True)

    def cli(self, action, *args, ok=True, mode='cycle', task=TASK):
        result = subprocess.run(['scripts/relay', action, task, *args], cwd=self.root,
                                env=dict(self.env, MODE=mode), capture_output=True,
                                text=True, timeout=30)
        self.assertEqual(result.returncode == 0, ok, result.stdout + result.stderr)
        return result.stdout + result.stderr

    def start(self, action, *args):
        proc = subprocess.Popen(['scripts/relay', action, TASK, *args], cwd=self.root,
                                env=dict(self.env, MODE='sleep'), stdout=subprocess.PIPE,
                                stderr=subprocess.STDOUT, text=True)
        def stop():
            if proc.poll() is None:
                proc.terminate()
            proc.communicate(timeout=6)
        self.addCleanup(stop)
        return proc

    def test_round_trip_owner_and_no_replay(self):
        self.cli('send', 'R1', 'review')
        self.cli('send', 'R1', 'review', ok=False)
        self.assertIn('owner', self.cli('run', '--interval', '1'))
        self.cli('send', 'R2', 'fix', ok=False)
        self.cli('run')
        self.assertEqual((self.root / 'product').read_text(), 'fix 1')
        calls = [json.loads(c) for c in self.calls.read_text().splitlines()]
        self.assertEqual([Path(c[0]).name for c in calls], ['codex', 'claude', 'codex'])
        self.assertEqual(calls[0][1:-1], ['exec', '--sandbox', 'workspace-write'])
        self.assertEqual(calls[1][1:-1], ['--permission-mode', 'manual', '--print',
                                          '--permission-prompts', 'none'])

    def test_limit(self):
        self.assertIn('limit', self.cli('run', '--take', 'R1', '--interval', '1',
                                        mode='limit', ok=False))
        self.assertEqual(len(self.calls.read_text().splitlines()), 5)

    def test_watch_never_launches(self):
        proc = self.start('watch', '--interval', '1')
        time.sleep(1.5)
        proc.terminate()
        self.assertIn('unarmed', proc.communicate(timeout=6)[0])
        self.assertFalse(self.calls.exists())

    def test_wait_release_exclusion_and_interruption(self):
        proc = self.start('run', '--interval', '1')
        time.sleep(.5)
        self.assertIn('waiting', self.cli('status'))
        self.assertFalse(self.calls.exists())
        self.cli('send', 'R1', 'review')
        for _ in range(100):
            if self.calls.exists():
                break
            time.sleep(.05)
        self.assertTrue(self.calls.exists())
        self.assertIn('Another dispatcher', self.cli('run', ok=False))
        proc.terminate()
        proc.wait(timeout=6)
        self.cli('run', ok=False)
        self.assertEqual(len(self.calls.read_text().splitlines()), 1)

    def test_hold_during_run(self):
        proc = self.start('run', '--take', 'R1')
        for _ in range(100):
            if self.calls.exists():
                break
            time.sleep(.05)
        self.assertTrue(self.calls.exists())
        self.cli('hold')
        self.cli('send', 'R1', 'fix', ok=False)
        proc.terminate()
        proc.wait(timeout=6)
        self.assertIn('hold', self.cli('run'))
        self.assertEqual(len(self.calls.read_text().splitlines()), 1)

    def test_expired_release(self):
        self.cli('send', 'R1', 'review')
        p = self.root / '.local/relay/SCKRL-931.json'
        data = json.loads(p.read_text())
        data['created'] = time.time() - 9 * 3600
        p.write_text(json.dumps(data))
        self.assertIn('expired', self.cli('run', ok=False))
        self.assertFalse(self.calls.exists())

    def test_reject_owner_and_archived_release(self):
        self.notes.write_text(self.notes.read_text() + '### SCKRL-931 R1 Codex to Owner\nTest here.\n')
        self.cli('run', '--take', 'R1', ok=False)
        self.assertFalse(self.calls.exists())

    def test_hold_preempts_queue(self):
        self.cli('send', 'R1', 'review')
        self.cli('hold')
        self.cli('run')
        self.cli('send', 'R1', 'review', ok=False)
        self.assertFalse(self.calls.exists())

    def test_reject_bad_messages(self):
        self.cli('send', 'R1', 'review', task='X-1', ok=False)
        self.cli('send', 'R3', 'review', ok=False)
        self.cli('send', 'R1', 'fix', ok=False)
        self.cli('send', 'R1', 'review', task='X-1; touch bad', ok=False)
        self.assertFalse((self.root / 'bad').exists())
        self.notes.write_text(self.notes.read_text() * 2)
        self.cli('send', 'R1', 'review', ok=False)
        self.assertFalse(self.calls.exists())

    def test_sackerl_archive_and_gate(self):
        path = self.root / 'docs/agents/codex-claude-handoff.md'
        path.parent.mkdir(parents=True)
        path.write_text('## Exchange\n' + self.notes.read_text() +
                        '## Historical Stage 1 merge review\n### SCKRL-900 R1 Codex to Claude\nold')
        board = self.root / 'status.md'
        anchor = '#sckrl-931-r1-claude-to-codex'
        text = (f'**Next up for Codex** · [SCKRL-931 — test](a)\n· Review · Claude released writer\n'
                f'Last {anchor}\n## Delivery queue\n| [SCKRL-931](a) | Test | Review | {anchor} |\n')
        board.write_text(text)
        self.assertIn('R1 review → Codex', self.cli('status'))
        self.cli('send', 'R1', 'review')
        board.write_text(text.replace('· Review', '· Owner review'))
        self.cli('run', ok=False)
        self.assertFalse(self.calls.exists())

    def test_untracked_change(self):
        f = self.root / 'report'
        f.write_text('draft')
        self.cli('send', 'R1', 'review')
        f.write_text('other')
        self.cli('run', ok=False)
        self.assertFalse(self.calls.exists())

    def test_staged_change(self):
        (self.root / 'product').write_text('draft')
        self.cli('send', 'R1', 'review')
        self.git('add', 'product')
        self.cli('run', ok=False)
        self.assertFalse(self.calls.exists())

    def test_unstaged_change(self):
        self.cli('send', 'R1', 'review')
        (self.root / 'product').write_text('other')
        self.cli('run', ok=False)
        self.assertFalse(self.calls.exists())

    def test_stale_base_before_takeover(self):
        self.git('commit', '--allow-empty', '-qm', 'intervening commit')
        self.assertIn('stale candidate', self.cli('run', '--take', 'R1', ok=False))
        self.assertFalse(self.calls.exists())

    def test_wrong_branch_before_send(self):
        self.git('switch', '-qc', 'other')
        self.assertIn('stale candidate', self.cli('send', 'R1', 'review', ok=False))
        self.assertFalse(self.calls.exists())

    def test_sackerl_stale_record(self):
        path = self.root / 'docs/agents/codex-claude-handoff.md'
        path.parent.mkdir(parents=True)
        path.write_text('## Exchange\n' + self.notes.read_text().replace(self.head, 'a' * 40)
                        + '## Historical Stage 1 merge review\n')
        self.assertIn('stale candidate', self.cli('run', '--take', 'R1', ok=False))
        self.assertFalse(self.calls.exists())

    def test_branch_change(self):
        self.cli('send', 'R1', 'review')
        self.git('switch', '-qc', 'other')
        self.cli('run', ok=False)
        self.assertFalse(self.calls.exists())

    def test_local_state_must_be_ignored(self):
        (self.root / '.gitignore').write_text('')
        self.cli('send', 'R1', 'review', ok=False)
        self.assertFalse((self.root / '.local/relay').exists())

    def stopped(self, mode):
        self.assertIn('stopped', self.cli('run', '--take', 'R1', ok=False, mode=mode))
        self.cli('run', ok=False)
        self.assertEqual(len(self.calls.read_text().splitlines()), 1)

    def test_failure_after_release(self):
        self.stopped('failed')

    def test_missing_reply(self):
        self.stopped('no-reply')

    def test_late_write(self):
        self.stopped('late')

    def test_reviewer_tamper(self):
        self.stopped('tamper')


if __name__ == '__main__':
    unittest.main()
