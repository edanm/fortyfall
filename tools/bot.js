// End-to-end check: paste into the browser console on the game page. A simple bot
// plays a whole run through the real turn buttons and pad.
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const pad = document.getElementById('pad'), W = 10;
  const fire = (el, type, x, y, id = 1) => el.dispatchEvent(new PointerEvent(type, { pointerId: id, clientX: x, clientY: y, bubbles: true }));
  const score = (g, look, col) => {
    const p = g.lowest(g.aim(look, col)), grid = g.grid.map(r => r.slice());
    for (const [x, y] of Engine.cellsOf(p)) grid[y][x] = 'x';
    const kept = grid.filter(r => !r.every(Boolean)), lines = grid.length - kept.length;
    while (kept.length < grid.length) kept.unshift(Array(W).fill(''));
    let holes = 0, height = 0, bumps = 0, last = null;
    for (let x = 0; x < W; x++) {
      let top = kept.findIndex(r => r[x]); if (top < 0) top = kept.length;
      const h = kept.length - top; height += h;
      for (let y = top; y < kept.length; y++) if (!kept[y][x]) holes++;
      if (last !== null) bumps += Math.abs(h - last); last = h;
    }
    return lines * 8 - holes * 36 - height * 5 - bumps * 2;
  };
  opts.scheme = 'aim'; opts.pad = 'positions'; syncOpts(); layout();
  document.getElementById('restartBtn').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  await sleep(1300);
  while (state === 'play') {
    let best = null;
    Engine.LOOKS[game.piece.type].forEach(look => {
      for (let col = 0; col <= W - game.width(look); col++) {
        const s = score(game, look, col);
        if (!best || s > best.s) best = { s, look, col };
      }
    });
    const press = id => document.getElementById(id).dispatchEvent(new PointerEvent('pointerdown', { pointerId: 2 }));
    for (const id of [[], ['rotR'], ['rotR', 'rotR'], ['rotL']][best.look]) press(id);
    const r = pad.getBoundingClientRect(), wide = game.width(best.look);
    const x = r.left + boardX + (best.col + wide / 2) * cell, rows = tileRows(wide), y = r.top + (best.col % rows + .5) * r.height / rows;
    const before = game.pieces;
    fire(pad, 'pointerdown', x, y); fire(pad, 'pointerup', x, y);
    if (game.pieces !== before + 1) return 'piece did not lock';
    await sleep(5);
  }
  return { state, won: game.won, lines: game.lines, pieces: game.pieces, time: document.getElementById('final').textContent };
})();
