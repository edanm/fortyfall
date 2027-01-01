// Rule tests for the engine embedded in index.html.  Run: node tools/test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const src = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const mod = { exports: {} };
new Function('module', src)(mod);
const { Game, LOOKS, TYPES, W, H, TOP, cellsOf } = mod.exports;

const withPiece = type => { const g = new Game(1); g.piece = g.fresh(type); return g; };
const fill = (g, rows) => rows.forEach((r, i) => [...r].forEach((ch, x) => g.grid[H - rows.length + i][x] = ch === '#' ? 'I' : ''));
const count = g => g.grid.flat().filter(Boolean).length;

// every 7 pieces from the bag are all different
{ const g = new Game(7), seq = [g.piece.type, ...Array.from({ length: 69 }, () => g.take())];
  for (let i = 0; i < 70; i += 7) assert.strictEqual(new Set(seq.slice(i, i + 7)).size, 7); }

// every shape can be aimed at every column on an empty board
for (const t of TYPES) for (const look of LOOKS[t]) {
  const g = withPiece(t);
  for (let col = 0; col <= W - g.width(look); col++) {
    const p = g.aim(look, col);
    assert.strictEqual(Math.min(...cellsOf(p).map(c => c[0])), col, `${t} ${look} ${col}`);
    assert.strictEqual(Math.max(...cellsOf(g.lowest(p)).map(c => c[1])), H - 1);
  }
}

// line clear and counting
{ const g = withPiece('I'); fill(g, ['#########.', '#########.', '#########.', '#########.']);
  g.piece = g.aim(1, 9); assert.strictEqual(g.drop(), 4);
  assert.strictEqual(g.lines, 4); assert.strictEqual(count(g), 0); }

// T-spin double through an overhang, using SRS rotation
{ const g = withPiece('T');
  fill(g, ['##........', '#...######', '##.#######']);
  g.piece = g.lowest(g.aim(1, 2));
  assert(g.rotate(1), 'rotates into the slot');
  g.piece = g.lowest();
  assert.strictEqual(g.lock(), 2); }

// sliding under an overhang
{ const g = withPiece('O'); fill(g, ['####......', '..........', '..........']);
  g.piece = g.lowest(g.aim(0, 4));
  assert(g.shift(-1, 0) && g.shift(-1, 0));
  assert(Math.min(...cellsOf(g.piece).map(c => c[0])) === 2); }

// an aim blocked by a tall wall stops short rather than teleporting
{ const g = withPiece('O'); for (let y = 0; y < H; y++) g.grid[y][7] = 'I';
  assert.strictEqual(Math.max(...cellsOf(g.aim(0, 8)).map(c => c[0])), 6); }

// hold swaps once per piece
{ const g = new Game(3), first = g.piece.type, second = g.queue[0];
  assert(g.hold()); assert.strictEqual(g.held, first); assert.strictEqual(g.piece.type, second);
  assert(!g.hold()); g.drop(); assert(g.hold()); assert.strictEqual(g.piece.type, first); }

// stacking in one column tops out
{ const g = new Game(5); for (let i = 0; i < 100 && !g.over; i++) g.drop(); assert(g.over && !g.won && TOP === 20); }

// the 40th line wins
{ const g = withPiece('I'); g.lines = 39; fill(g, ['#########.']); g.piece = g.aim(1, 9); g.drop(); assert(g.won); }

// undo rewinds placements and holds exactly, including the pieces still to come
{ const g = new Game(11), state = () => JSON.stringify([g.grid, g.queue, g.seed, g.piece, g.held, g.holdUsed, g.lines, g.pieces]);
  const seen = [];
  for (let i = 0; i < 30; i++) { seen.push(state()); if (i % 5 === 2) g.hold(); else { g.piece = g.aim(0, (i * 3) % 7); g.drop(); } if (g.over) break; }
  const ahead = state();
  for (let i = seen.length - 1; i >= 0; i--) { assert(g.undo()); assert.strictEqual(state(), seen[i], 'step ' + i); }
  assert(!g.undo() && g.undone && !g.over && ahead); }

// undo restores cleared lines
{ const g = withPiece('I'); fill(g, ['#########.']); g.piece = g.aim(1, 9); g.drop(); assert.strictEqual(g.lines, 1);
  g.undo(); assert.strictEqual(g.lines, 0); assert.strictEqual(count(g), 9); assert.strictEqual(g.piece.type, 'I'); }

console.log('all engine tests passed');
