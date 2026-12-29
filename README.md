# Fortyfall

A 40-line falling-block sprint made for iPhone, in a single HTML file.

**Play: https://edanm.github.io/fortyfall/**

## Controls

**Aim & drop** (default): one touch places a piece. The pad's columns sit directly under
the board's, and the pad is split into rows, one per orientation.

- Touch the row for the shape you want, under the column you want. Slide sideways to
  adjust and lift to drop. Slide up off the pad to cancel.
- For tucks and spins, slide down into the bottom strip and lift. The piece lands without
  locking and you get turn, move, fall and lock buttons.
- A second thumb touching down drops the first piece, so you can alternate thumbs.
  Pieces don't fall on their own in this mode.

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
