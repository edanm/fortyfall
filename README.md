# Fortyfall

A 40-line falling-block sprint made for iPhone, in a single HTML file.

**Play: https://edanm.github.io/fortyfall/**

## Controls

**Aim & drop** (default): one choice of shape, one touch per piece.

1. Tap the orientation you want in the row above the pad.
2. Touch the pad under the column where it should go, slide to adjust, lift to drop.

Slide up off the pad to cancel. Pull down to sink the piece to the floor, then slide or
tap a shape to tuck or spin it, and lift to lock. A second thumb touching down drops the
first piece, so you can alternate thumbs. Pieces don't fall on their own in this mode.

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
