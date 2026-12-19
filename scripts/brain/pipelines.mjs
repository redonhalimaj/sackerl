// Join the hand-reviewed workflow steps to the same identities as the TypeScript/SQL map.
import assert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import console from 'node:console';
import household from './household.mjs';
import receipts from './receipts.mjs';
import stock from './stock.mjs';
import { detail, gallery, whole, impact } from './canvas.mjs';

const definitions = [...household, ...receipts, ...stock];
const code = (text) => '`' + text + '`';
const unique = (items) => [...new Set(items)];
const pipeLink = (id) => '[[pipelines/' + id + ']]';
const methodLink = (m) => '[[Sackerl/CODEMAP#^' + m.id + '|' + m.name + ']]';
const layer = (file) =>
  file.startsWith('apps/mobile/')
    ? 'Mobile'
    : file.startsWith('apps/web/')
      ? 'Web'
      : file.startsWith('supabase/')
        ? 'Postgres'
        : file.startsWith('packages/api-client/')
          ? 'Client'
          : 'UI';

export function workflowUses(method) {
  return definitions.flatMap((p) =>
    p.steps.flatMap(([ref], i) =>
      ref === method.key || ref === method.name ? [p.id + ' · step ' + (i + 1)] : [],
    ),
  );
}

function index(ordered, graph) {
  const files = new Map();
  const byMethod = new Map();
  const pipes = definitions.map((p) => {
    const steps = p.steps.map(([ref, action], i) => {
      const matches = ordered.filter((m) => m.key === ref || m.name === ref);
      assert.equal(matches.length, 1, p.id + ' needs one exact file:name for ' + ref);
      const [m] = matches;
      const method = { ...m, layer: layer(m.file) };
      const step = { pipeline: p.id, n: i + 1, method, action };
      if (!files.has(m.file)) files.set(m.file, []);
      files.get(m.file).push(step);
      if (!byMethod.has(m.key)) byMethod.set(m.key, []);
      byMethod.get(m.key).push(step);
      return step;
    });
    assert(steps[p.failure[0] - 1], p.id + ' has an invalid failure step');
    for (const n of p.test[0].match(/\d+/g))
      assert(steps[Number(n) - 1], p.id + ' has an invalid test step ' + n);
    for (const step of steps) {
      const connected = (a, b) => graph.has(a.method.key + '|' + b.method.key);
      const incoming = steps.filter((s) => connected(s, step)).map((s) => s.n);
      const outgoing = steps.filter((s) => connected(step, s)).map((s) => s.n);
      step.relations = [
        incoming.length && 'Used by ' + incoming.join(', '),
        outgoing.length && 'Uses ' + outgoing.join(', '),
      ]
        .filter(Boolean)
        .join(' · ');
    }
    return { ...p, steps };
  });
  assert.equal(new Set(pipes.map((p) => p.id)).size, pipes.length);
  for (const p of pipes) {
    p.peers = [];
    for (const peer of pipes) {
      if (peer === p) continue;
      const shared = p.steps.filter((s) =>
        peer.steps.some((other) => other.method.file === s.method.file),
      );
      if (!shared.length) continue;
      const same = shared.filter((s) =>
        peer.steps.some((other) => other.method.key === s.method.key),
      );
      p.peers.push({
        peer,
        steps: (same.length ? same : shared).map((s) => s.n),
        exact: same.map((s) => s.method),
        files: unique(shared.map((s) => s.method.file)),
      });
    }
    p.peers.sort((a, b) => b.exact.length - a.exact.length || b.files.length - a.files.length);
  }
  return { pipes, files, byMethod };
}

function pipelineNote(p, edges) {
  const lines = [
    '# ' + p.title,
    '',
    '[[canvas/pipelines/' +
      p.id +
      '.canvas|Open canvas]] · [[Sackerl/CODEMAP|Reverse index]] · [[components/' +
      p.topic +
      '/KNOWLEDGE|Topic evidence]] · [[SACKERL_BRAIN|All pipelines]]',
    '',
    '## 1. Summary',
    '',
    p.summary,
    '',
    '## 2. Steps',
    '',
    'Read in numbered order. Alternative entry points and callbacks can run separately. Open a method to see its callers, dependencies, tests and other pipelines.',
    '',
    '| # | Step | Component | Method | Related steps | Source |',
    '|---|---|---|---|---|---|',
  ];
  for (const { n, method: m, action, relations } of p.steps) {
    lines.push(
      `| ${n} | ${action} | ${m.layer} | ${methodLink(m).replace('|', '\\|')} | ${relations || '—'} | ${code(m.file + ':' + m.line)} |`,
    );
  }
  lines.push(
    '',
    '## 3. Flowchart',
    '',
    'Lines show statically resolved relationships among these steps. Separate nodes can be connected by routing, state changes or database triggers.',
    '',
    '```mermaid',
    'flowchart TD',
  );
  for (const { n, method } of p.steps) lines.push(`  S${n}["${n}. ${method.name}"]`);
  for (const a of p.steps)
    for (const b of p.steps) {
      const kind = edges.get(a.method.key + '|' + b.method.key);
      if (kind) lines.push(`  S${a.n} -->|${kind}| S${b.n}`);
    }
  const [ticket, cite, scope] = p.requirement;
  const [steps, test, assertion] = p.test;
  lines.push(
    '```',
    '',
    '## 4. Requirements trace',
    '',
    `**${ticket}** · ${scope} ${code(cite)}`,
    '',
    '## 5. Failure modes',
    '',
    `**Step ${p.failure[0]}** · ${p.failure[1]}`,
    '',
    '## 6. Test coverage',
    '',
    `**Steps ${steps}** · ${assertion} ${code(test)}`,
    '',
    '## 7. Docs vs code disagreements and risks',
    '',
    p.risk,
    '',
    '## 8. Open questions',
    '',
    p.question + '  Owner: Sackerl product and QA.',
    '',
    '## 9. Shared code used',
    '',
    'Exact matches use the same file and qualified method. File-only matches identify neighboring code to inspect.',
    '',
  );
  for (const { peer, steps, exact, files } of p.peers) {
    lines.push(
      '- ' +
        pipeLink(peer.id) +
        ' · steps ' +
        steps.join(', ') +
        ' · ' +
        (exact.length
          ? 'same method — ' + exact.map(methodLink).join(', ')
          : 'same file only — ' + files.map(code).join(', ')),
    );
  }
  if (!p.peers.length) lines.push('No overlap in the selected steps.');
  return lines.join('\n') + '\n';
}

function reverseIndex({ files, byMethod }, ordered, edges, testRefs, root) {
  const lines = [
    '# Sackerl code map',
    '',
    '[[SACKERL_BRAIN|Pipeline guide]] · [[canvas/00-whole-graph.canvas|Whole graph]] · [[Method Correlations|Direct paths]]',
    '',
    'Find a source path or qualified method. Pipeline counts cover explicit steps. Callers and dependencies come from static resolution. An empty row can be a route, trigger, dynamic callback or uncharted use.',
    '',
    '## 1. Shared code',
    '',
    '| File | Pipelines | Exact methods shared by multiple pipelines |',
    '|---|---|---|',
  ];
  const rows = [...files]
    .map(([file, uses]) => ({ file, uses, owners: unique(uses.map((s) => s.pipeline)) }))
    .sort((a, b) => b.owners.length - a.owners.length);
  for (const { file, uses, owners } of rows.filter((r) => r.owners.length > 1)) {
    const shared = unique(
      uses
        .filter((s) => new Set(byMethod.get(s.method.key).map((u) => u.pipeline)).size > 1)
        .map((s) => s.method.name),
    );
    lines.push(
      '| ' +
        code(file) +
        ' | ' +
        owners.map(pipeLink).join(', ') +
        ' | ' +
        (shared.map(code).join(', ') || 'Different methods') +
        ' |',
    );
  }
  lines.push(
    '',
    '## 2. Reverse index by file',
    '',
    '| Source | Method | Pipeline and step |',
    '|---|---|---|',
  );
  for (const m of ordered) {
    const uses = byMethod.get(m.key);
    if (!uses) continue;
    lines.push(
      '| ' +
        code(m.file + ':' + m.line) +
        ' | ' +
        methodLink(m).replace('|', '\\|') +
        ' | ' +
        uses.map((s) => pipeLink(s.pipeline) + ' #' + s.n).join(', ') +
        ' |',
    );
  }
  lines.push(
    '',
    '## 3. Callers and dependencies',
    '',
    'Each block links to its direct neighbors. Test references show the first resolved use per test file. They do not establish coverage or execution.',
    '',
  );
  for (const m of ordered) {
    const uses = byMethod.get(m.key) ?? [];
    const neighbors = (from, to) =>
      edges
        .filter((e) => e[from] === m)
        .map((e) => methodLink(e[to]) + ' (' + e.kind + ')')
        .join(', ');
    const tests = [...(testRefs.get(m) ?? [])].map(([file, line]) =>
      code(path.relative(root, file).split(path.sep).join('/') + ':' + line),
    );
    lines.push(
      '### ' + m.name,
      '',
      code(m.file + ':' + m.line) + ' · ' + layer(m.file) + ' ^' + m.id,
      '',
      '- **Pipelines**  ' +
        (uses.map((s) => pipeLink(s.pipeline) + ' #' + s.n).join(', ') || 'No explicit step'),
      '- **Used by**  ' + (neighbors('to', 'from') || 'No resolved caller'),
      '- **Calls / references**  ' + (neighbors('from', 'to') || 'No resolved dependencies'),
    );
    if (tests.length) lines.push('', '**Test references**  ' + tests.join(' · '));
    lines.push('');
  }
  return lines.join('\n');
}

function impactCanvas(root, pin, pipes, files, refs) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
  assert(refs.length <= 2, 'Expected [base [head]]');
  const resolve = (ref) => git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}');
  const base = resolve(refs[0] ?? pin);
  const head = refs[1] ? resolve(refs[1]) : null;
  const names = git(
    'diff',
    '--name-only',
    '--no-renames',
    '-z',
    base,
    ...(head ? [head] : []),
    '--',
  ).split('\0');
  if (!head) names.push(...git('ls-files', '--others', '--exclude-standard', '-z').split('\0'));
  const changed = unique(
    names.filter((f) =>
      /^(apps|packages|supabase)\/.+\.(ts|tsx|sql|py|yaml|yml|json|css)$/.test(f),
    ),
  ).sort();
  const refsByFile = new Map(files);
  for (const p of pipes) {
    const test = p.test[1].split(':')[0];
    refsByFile.set(test, [...(refsByFile.get(test) ?? []), { pipeline: p.id }]);
  }
  return impact(
    base.slice(0, 10) + ' → ' + (head ? head.slice(0, 10) : 'working tree'),
    changed,
    refsByFile,
  );
}

export function buildBrain({ root, ordered, edges, testRefs, check, refs }) {
  const vault = path.join(root, 'docs/brain');
  const { sackerl: pin } = JSON.parse(fs.readFileSync(path.join(vault, 'repos.json'), 'utf8'));
  const graph = new Map(edges.map(({ from, to, kind }) => [from.key + '|' + to.key, kind]));
  const data = index(ordered, graph);
  const { pipes, files } = data;
  const output = new Map();
  const changes = impactCanvas(root, pin, pipes, files, refs ?? []);
  if (refs) {
    fs.writeFileSync(path.join(vault, 'canvas/comparison.canvas'), changes);
    console.log('Wrote docs/brain/canvas/comparison.canvas');
    return;
  }
  output.set('canvas/00-whole-graph.canvas', whole(pipes, files));
  output.set('canvas/01-pipelines.canvas', gallery(pipes));
  output.set('canvas/02-mr-impact.canvas', changes);
  output.set('Sackerl/CODEMAP.md', reverseIndex(data, ordered, edges, testRefs, root));
  const hub = [
    '# Sackerl engineering brain',
    '',
    '[[canvas/01-pipelines.canvas|Pipeline gallery]] · [[canvas/00-whole-graph.canvas|Whole graph]] · [[canvas/02-mr-impact.canvas|Change impact]]',
    '',
    '[[REQUIREMENTS|Requirements]] · [[Sackerl/CODEMAP|Method and file index]] · [[Method Correlations|Direct paths]] · [[QUESTION_BANK|Questions]] · [[README|Refresh guide]]',
    '',
    'Pick an action. Open its canvas for the step sequence or its note for requirements, failures, tests and shared code. Follow a method to see every resolved caller and every workflow that names it.',
    '',
    '| Workflow | Canvas | Scope | Steps |',
    '|---|---|---|---|',
  ];
  for (const p of pipes) {
    output.set('pipelines/' + p.id + '.md', pipelineNote(p, graph));
    output.set('canvas/pipelines/' + p.id + '.canvas', detail(p));
    hub.push(
      `| [${p.title}](pipelines/${p.id}.md) | [Open](canvas/pipelines/${p.id}.canvas) | ${p.requirement[0]} | ${p.steps.length} |`,
    );
    const [ticket, citation, scope] = p.requirement;
    output.set(
      'components/' + p.id + '/KNOWLEDGE.md',
      [
        '# ' + p.title,
        'Repo: sackerl',
        '',
        '[[pipelines/' +
          p.id +
          '|Steps and methods]] · [[canvas/pipelines/' +
          p.id +
          '.canvas|Canvas]]',
        '',
        '- [F] ' + ticket + ' scope — ' + scope + ' ' + code('sackerl/' + citation),
        '- [F] ' + p.test[2] + ' ' + code('sackerl/' + p.test[1]),
        '- [?] ' + p.question + ' Owner: Sackerl product and QA.',
        '',
      ].join('\n'),
    );
  }
  hub.push(
    '',
    '## Coverage',
    '',
    `${pipes.length} workflows · ${files.size} source files in explicit steps · ${data.byMethod.size} distinct step methods · ${ordered.length} indexed callables. See [[COVERAGE]] for boundaries. Shared method counts exclude file-only matches.`,
    '',
  );
  output.set('SACKERL_BRAIN.md', hub.join('\n'));
  output.set(
    'REQUIREMENTS.md',
    [
      '# Requirements by workflow',
      '',
      'Targets come from the pinned product documents. Read the corresponding pipeline for current behavior, failure cases and gaps.',
      '',
      '| Ticket | Requirement | Source | Pipeline | Regression evidence |',
      '|---|---|---|---|---|',
      ...pipes.map(({ id, requirement: [ticket, cite, scope], test }) =>
        ['', ticket, scope, code(cite), pipeLink(id), code(test[1]), ''].join(' | ').trim(),
      ),
      '',
    ].join('\n'),
  );
  let stale = 0;
  for (const [name, text] of output) {
    const target = path.join(vault, name);
    if (fs.existsSync(target)) {
      const previous = fs.readFileSync(target, 'utf8');
      if (previous === text) continue;
      // Obsidian reorders JSON properties and rewrites whitespace on open.
      if (name.endsWith('.canvas') && isDeepStrictEqual(JSON.parse(previous), JSON.parse(text)))
        continue;
    }
    stale++;
    if (check) console.error('Stale brain file ' + name);
    else {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, text);
    }
  }
  for (const dir of ['pipelines', 'canvas/pipelines']) {
    const folder = path.join(vault, dir);
    if (fs.existsSync(folder))
      for (const file of fs.readdirSync(folder)) {
        if (/\.(md|canvas)$/.test(file) && !output.has(dir + '/' + file))
          throw new Error('Review obsolete pipeline artifact ' + dir + '/' + file);
      }
  }
  console.log(
    `${pipes.length} pipelines, ${pipes.flatMap((p) => p.steps).length} steps, ${data.byMethod.size} step methods, ${stale} ${check ? 'stale' : 'updated'} files.`,
  );
  if (check && stale) process.exitCode = 1;
}
