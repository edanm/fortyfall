# Fortyfall

A 40-line falling-block sprint made for iPhone, in a single HTML file.

**Play: https://edanm.github.io/fortyfall/**

## Controls

**Aim & drop** (default): turn with the buttons on either side, then pick a column.

- Hold a column on the pad under the board, slide to adjust and lift to drop.
- For tucks and spins, swipe up while holding. The piece lands without locking and you
  can slide it, spin it with the side buttons, then lock it (or cancel).
- A second thumb touching the pad drops the first piece. Pieces don't fall on their own
  in this mode.

**Drag & flick**: drag to move, tap to rotate, flick down to drop, flick up to hold.
Pieces fall and lock as usual.

**Keyboard**: arrows, Space, ↑/X, Z, A (180°), C/Shift to hold, R to restart.

## Rules

10×20 field, seven-piece bag, SRS rotation and wall kicks, hold, five previews.
Best times are kept on your device; both control schemes share one list.

## Development

Everything is in `index.html`.

- `node tools/test.js` runs the rule tests.
- `tools/bot.js`, pasted into the browser console, plays a whole run through the touch controls.
