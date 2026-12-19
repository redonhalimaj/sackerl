// File nodes are relative to the dedicated docs/brain vault.
import assert from 'node:assert/strict';

export const layers = {
  Mobile: '5',
  Web: '4',
  Client: '6',
  Postgres: '3',
  UI: '2',
};

class Canvas {
  nodes = [];
  edges = [];

  text(id, text, x, y, width, height, color) {
    this.nodes.push({ id, type: 'text', text, x, y, width, height, color });
  }

  file(id, file, x, y, width, height) {
    this.nodes.push({ id, type: 'file', file, x, y, width, height });
  }

  connect(fromNode, toNode, label, color, vertical = false) {
    this.edges.push({
      id: fromNode + '--' + toNode,
      fromNode,
      toNode,
      fromSide: vertical ? 'bottom' : 'right',
      toSide: vertical ? 'top' : 'left',
      label,
      color,
    });
  }

  legend() {
    this.text(
      'legend',
      '### Layers\n\nColors identify where code runs. Red links point to other workflows.',
      -560,
      490,
      480,
      150,
    );
    Object.entries(layers).forEach(([name, color], i) =>
      this.text('layer-' + name, name, -560, 670 + i * 70, 480, 55, color),
    );
  }

  serialize() {
    const ids = new Set(this.nodes.map((n) => n.id));
    assert.equal(
      new Set([...this.nodes, ...this.edges].map((n) => n.id)).size,
      this.nodes.length + this.edges.length,
      'Duplicate canvas ID',
    );
    for (const { fromNode, toNode } of this.edges)
      assert(ids.has(fromNode) && ids.has(toNode), 'Dangling canvas edge');
    for (const [i, a] of this.nodes.entries()) {
      for (const b of this.nodes.slice(i + 1)) {
        assert(
          a.x + a.width <= b.x ||
            b.x + b.width <= a.x ||
            a.y + a.height <= b.y ||
            b.y + b.height <= a.y,
          'Overlapping cards ' + a.id + ' / ' + b.id,
        );
      }
    }
    return JSON.stringify({ nodes: this.nodes, edges: this.edges }, null, 2) + '\n';
  }
}

export function detail(p) {
  const c = new Canvas();
  c.file('note', 'pipelines/' + p.id + '.md', -560, 0, 480, 460);
  c.legend();
  c.text(
    'guide',
    '### ' +
      p.title +
      '\n\nRead down for numbered steps, including alternatives. Open any method for its callers and uses. Follow red links for shared methods or files.',
    0,
    -240,
    660,
    205,
  );
  c.text(
    'peers',
    '### Related pipelines\n\nShared methods first. File overlap alone is weaker evidence.',
    900,
    -200,
    500,
    165,
    '1',
  );
  for (const { n, method: m, action, relations } of p.steps) {
    const body = `**${n} · ${action}**\n\n${m.layer}  ·  [[Sackerl/CODEMAP#^${m.id}|${m.name}]]\n\n\`${m.file}:${m.line}\``;
    c.text(
      's' + n,
      body + (relations ? '\n\n**Related steps**  ' + relations : ''),
      0,
      (n - 1) * 350,
      660,
      307,
      layers[m.layer],
    );
    if (n > 1) c.connect('s' + (n - 1), 's' + n, undefined, undefined, true);
  }
  let y = 0;
  for (const { peer, exact, files, steps } of p.peers) {
    const labels = exact.length ? exact.map((m) => m.name) : files;
    const label = exact.length ? 'Same method' : 'Same file only';
    const list = labels.map((name) => '• `' + name + '`').join('\n');
    const height = 200 + labels.reduce((size, s) => size + 30 * Math.ceil(s.length / 46), 0);
    c.text(
      peer.id,
      `### [[pipelines/${peer.id}|${peer.title}]]\n\n${label} · steps ${steps.join(', ')}\n\n${list}`,
      900,
      y,
      500,
      height,
      '1',
    );
    for (const n of steps) c.connect('s' + n, peer.id, exact.length ? 'method' : 'file', '1');
    y += height + 45;
  }
  return c.serialize();
}

export function gallery(pipes) {
  const c = new Canvas();
  c.file('start', 'SACKERL_BRAIN.md', -630, 0, 580, 1050);
  pipes.forEach(({ id, title, steps }, i) => {
    const x = (i % 4) * 575;
    const y = Math.floor(i / 4) * 630;
    const file = 'canvas/pipelines/' + id + '.canvas';
    c.text(
      'title-' + id,
      '### [[' +
        file +
        '|' +
        title +
        ']]\n\n[[pipelines/' +
        id +
        '|Read notes]] · ' +
        steps.length +
        ' steps',
      x,
      y,
      535,
      145,
      layers[steps[0].method.layer],
    );
    c.file(id, file, x, y + 155, 535, 420);
  });
  return c.serialize();
}

export function whole(pipes, files) {
  const c = new Canvas();
  c.legend();
  c.text(
    'title',
    '## Sackerl · pipelines and source files\n\nEach line connects a pipeline to a file used in its steps. Open a pipeline for precise methods and branches.',
    -560,
    0,
    480,
    260,
  );
  pipes.forEach(({ id }, i) => c.file(id, 'pipelines/' + id + '.md', 0, i * 265, 380, 220));
  const y = new Map();
  for (const [file, uses] of files) {
    const layer = uses[0].method.layer;
    const x = 710 + Object.keys(layers).indexOf(layer) * 540;
    if (!y.has(layer)) {
      c.text('heading-' + layer, '## ' + layer, x, -130, 490, 90, layers[layer]);
      y.set(layer, 0);
    }
    const names = [...new Set(uses.map((s) => s.method.name))];
    const owners = new Set(uses.map((s) => s.pipeline));
    const height = 160 + names.reduce((size, s) => size + 28 * Math.ceil(s.length / 46), 0);
    const id = 'file-' + c.nodes.length;
    c.text(
      id,
      '**`' +
        file +
        '`**\n\n' +
        owners.size +
        ' pipeline(s)\n\n' +
        names.map((n) => '• ' + n).join('\n'),
      x,
      y.get(layer),
      490,
      height,
      layers[layer],
    );
    y.set(layer, y.get(layer) + height + 40);
    for (const owner of owners)
      c.connect(owner, id, undefined, owners.size > 1 ? '1' : layers[layer]);
  }
  return c.serialize();
}

export function impact(range, changed, files) {
  const c = new Canvas();
  const affected = new Map();
  const unknown = [];
  for (const file of changed) {
    const matches = files.get(file);
    if (!matches) {
      unknown.push(file);
      continue;
    }
    const source = 'change-' + c.nodes.length;
    c.text(source, '`' + file + '`', 0, c.nodes.length * 170, 500, 130, '6');
    for (const id of new Set(matches.map((s) => s.pipeline))) {
      if (!affected.has(id)) affected.set(id, affected.size);
      c.connect(source, id, undefined, '1');
    }
  }
  for (const [id, index] of affected)
    c.file(id, 'pipelines/' + id + '.md', 800, index * 245, 480, 200);
  c.text(
    'summary',
    `## Change impact · ${range}\n\n${changed.length} changed source or test files · ${affected.size} pipelines to review · ${unknown.length} unmapped\n\nMatches use file paths. Inspect the diff and indirect callers before choosing tests.`,
    0,
    -250,
    1280,
    200,
    '1',
  );
  if (!changed.length)
    c.text(
      'empty',
      '### No source changes in this comparison\n\n[[canvas/01-pipelines.canvas|Browse pipelines]] · [[Sackerl/CODEMAP|Find a method]]',
      0,
      0,
      580,
      180,
      '4',
    );
  if (unknown.length)
    c.text(
      'unmapped',
      '### Check by hand\n\n' + unknown.map((f) => '- `' + f + '`').join('\n'),
      -720,
      0,
      650,
      130 + unknown.length * 65,
      '2',
    );
  return c.serialize();
}
