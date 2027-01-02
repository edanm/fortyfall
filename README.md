# Fortyfall

A 40-line falling-block sprint made for iPhone, in a single HTML file.

**Play: https://edanm.github.io/fortyfall/**

## Controls

**Aim & drop** (default): turn the piece, then tap where the piece
goes. You can tap in four ways (a setting):

- **Board** (default): hold a column on the board itself. The piece hovers over it; lift to drop.
- **Positions**: every position the piece can take is its own tile, under the
  columns it fills. Narrow pieces use two alternating
  rows, wider ones a staircase, so tiles never overlap. Tap one to drop there, or slide sideways first to adjust.
- **Columns**: hold a column, slide, lift or swipe up to drop. The ● block is the one that
  goes in your thumb's column: the middle or left edge, of either the
  whole piece or just its lowest blocks (settings). Tap areas can also sit on the
  lines between columns, where the ● goes on the line you touch.
- **Shape rows**: like Columns, with one row of the pad per orientation.

In all of them:

- Except in Board, tapping the field also turns: right half clockwise, left half counter-clockwise.
- For tucks and spins, swipe down. The piece lands without locking: keep sliding your
  finger to move it, turn it with the side buttons, then swipe up or tap Lock.
- A second thumb touching the pad drops the first piece. Pieces don't fall on their own
  in this mode.

The **wide** layout puts everything but the board in one bar at the top, with Undo and
Restart in the menu. **Side panels** keeps them beside a narrower board.

**Drag & flick**: drag to move, tap to rotate, flick down to drop, flick up to hold.
Pieces fall and lock as usual.

**Keyboard**: arrows, Space, ↑/X, Z, A (180°), C/Shift to hold, U to undo, R to restart.

**Undo** takes back the last placement or hold, as far back as you like, also after a run
ends. A run that used it isn't saved to best times.

## Rules

10×20 field, seven-piece bag, SRS rotation and wall kicks, hold, five previews.
Best times are kept on your device; both control schemes share one list.

## Development

Everything is in `index.html`.

- `node tools/test.js` runs the rule tests.
- `tools/bot.js`, pasted into the browser console, plays a whole run through the touch controls.
