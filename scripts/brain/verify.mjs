// Check navigation inside the dedicated vault and the older standalone receipt diagram.
import assert from 'node:assert/strict';
import console from 'node:console';
import fs from 'node:fs';
import path from 'node:path';

const brain = 'docs/brain';
const map = 'docs/code-map';
const read = (file) => fs.readFileSync(file, 'utf8');
const methods = new Map();
for (const file of fs
  .readdirSync(map + '/generated')
  .filter((f) => f.startsWith('Methods - ') && f.endsWith('.md'))) {
  for (const section of read(map + '/generated/' + file)
    .split('\n## ')
    .slice(1)) {
    const id = section.match(/ \^(s-[a-f0-9]+)\n/)[1];
    assert(!methods.has(id), 'Duplicate method ' + id);
    methods.set(id, {
      name: section.split('\n')[0],
      page: file.slice(0, -3),
      calls: section.split('\n').find((line) => line.startsWith('Calls / references:')),
    });
  }
}

const index = read(brain + '/Sackerl/CODEMAP.md');
const blocks = new Set([...index.matchAll(/ \^(s-[a-f0-9]+)\n/g)].map((m) => m[1]));
assert.deepEqual(
  blocks,
  new Set(methods.keys()),
  'Brain and source map disagree on method identities',
);

let links = 0,
  steps = 0,
  cards = 0,
  canvases = 0;
function checkStep(a, b, kind) {
  const { name, page } = methods.get(b);
  const target = '[[' + page + '#^' + b + '|' + name + ']]' + (kind ? ' (' + kind + ')' : '');
  assert(methods.get(a).calls.includes(target), 'Unresolved method path ' + a + ' → ' + b);
  steps++;
}

function checkLinks(file, text, legacy = false) {
  const ids = [];
  const normalized = text.replaceAll('\\|', '|');
  for (const [, target, anchor, label] of normalized.matchAll(
    /\[\[([^#|\]]+)(?:#([^|\]]+))?(?:\|([^\]]+))?\]\]/g,
  )) {
    links++;
    if (anchor?.startsWith('^s-')) {
      const id = anchor.slice(1);
      const m = methods.get(id);
      assert(
        m && target === (legacy ? m.page : 'Sackerl/CODEMAP'),
        file + ': missing method ' + target + '#' + anchor,
      );
      assert(
        m.name === label || m.name.endsWith('.' + label),
        file + ': wrong label for ' + m.name,
      );
      ids.push(id);
    } else {
      const dest = path.join(
        legacy ? map : brain,
        target + (target.endsWith('.canvas') ? '' : '.md'),
      );
      assert(fs.existsSync(dest), file + ': missing ' + dest);
      if (anchor) assert(read(dest).includes('## ' + anchor + '\n'), file + ': missing ' + anchor);
    }
  }
  for (const [, wrapped, plain] of normalized.matchAll(/\]\((?:<([^>]+)>|([^)]+))\)/g)) {
    const target = wrapped ?? plain;
    if (/^(https?:|#)/.test(target)) continue;
    const dest = path.resolve(path.dirname(file), decodeURIComponent(target.split('#')[0]));
    assert(fs.existsSync(dest), file + ': missing ' + target);
  }
  if (file === brain + '/Method Correlations.md') {
    for (const line of normalized.split('\n').filter((l) => l.includes(' → '))) {
      const chain = [...line.matchAll(/#\^(s-[a-f0-9]+)\|/g)].map((m) => m[1]);
      assert.equal(chain.length, line.split(' → ').length, 'Broken method chain ' + line);
      for (let i = 1; i < chain.length; i++) checkStep(chain[i - 1], chain[i]);
    }
  }
  return ids;
}

function checkCanvas(file, legacy = false) {
  const { nodes, edges } = JSON.parse(read(file));
  const ids = new Set();
  for (const item of [...nodes, ...edges]) {
    assert(item.id && !ids.has(item.id), 'Missing or duplicate canvas ID in ' + file);
    ids.add(item.id);
  }
  const lookup = new Map();
  for (const node of nodes) {
    if (node.type === 'file')
      assert(
        fs.existsSync(path.join(legacy ? map : brain, node.file)),
        file + ': missing vault file ' + node.file,
      );
    lookup.set(node.id, checkLinks(file, node.text ?? '', legacy));
  }
  for (const { fromNode, toNode, label } of edges) {
    assert(lookup.has(fromNode) && lookup.has(toNode), 'Dangling edge in ' + file);
    if (legacy) {
      const from = lookup.get(fromNode),
        to = lookup.get(toNode);
      assert(from.length && to.length, 'Missing method on receipt edge');
      for (const a of from) for (const b of to) checkStep(a, b, label);
    }
  }
  cards += nodes.length;
  canvases++;
}

const workflows = read(brain + '/SACKERL_BRAIN.md');
const topics = read(brain + '/QUESTION_BANK.md');
const overview = read(brain + '/Sackerl.canvas');
for (const name of fs
  .readdirSync(brain + '/components', { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)) {
  const file = 'components/' + name + '/KNOWLEDGE.md';
  if (fs.existsSync(brain + '/pipelines/' + name + '.md')) {
    assert(
      workflows.includes('](pipelines/' + name + '.md)') &&
        workflows.includes('](canvas/pipelines/' + name + '.canvas)'),
      'Unlinked pipeline ' + name,
    );
  } else {
    assert(
      topics.includes('](' + file + ')') && overview.includes(file.slice(0, -3) + '|'),
      'Unlinked topic ' + name,
    );
  }
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name.startsWith('.') ||
      entry.name === 'handoffs' ||
      entry.name === 'comparison.canvas'
    )
      continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith('.md')) checkLinks(file, read(file));
    else if (file.endsWith('.canvas')) checkCanvas(file);
  }
}
walk(brain);
checkCanvas(map + '/Receipt methods.canvas', true);
assert(steps && links && methods.size, 'Empty navigation');
console.log(
  `Checked ${canvases} canvases, ${cards} cards, ${links} wiki links and ${steps} curated call steps.`,
);
