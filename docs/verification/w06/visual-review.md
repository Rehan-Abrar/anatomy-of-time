# W06 — Visual Review

Browser-rendered review of the deepened experiments at `http://localhost:5180/` (dev) and
`http://localhost:4180/anatomy-of-time/` (production build). Screenshots are in
`docs/verification/w06/screenshots/` and were captured by `tools/w06-shots.mjs`.

## Identity held

Watchmaker's Notebook: warm paper surfaces, brass for stored energy, teal for the oscillator,
red for the escapement, monospace labels, serif headings. The new comparison, stepper, trace
card and beat chain reuse the existing cards, buttons, gauges and label classes; nothing
introduces a new colour or type style.

## Cycle 1 — walk-through of the six chapters (desktop 1440, mobile 390)

Issues found and fixed:

1. **Chapter 03 — prediction chips unreadable on paper.** The `.chip` component was styled for
   the dark chapter; on the light panel its unselected state was cream text on cream. Added
   light-panel chip rules (ink border, ink text, motion-colour active state).
2. **Chapter 03 — shaft side view clipped.** The first viewBox (0 0 196 118) cropped the labels
   and the pinion dot. Enlarged to 0 0 210 146, moved the labels inside, and let the dots travel
   their full ellipse.
3. **Chapter 04 — "Pallet stones" label collided with the fork arm.** Moved the label to
   (420, 176) with a new leader line to the stone at (364, 208).
4. **Chapter 04 — escape wheel guide ring left the illustration.** The guide circle (r = 154)
   crossed the viewBox edge, which is what made it look sliced off in W05. The ring and its
   tooth ticks are now inside a translated group so the circle and its dashed ticks stay wholly
   inside the frame; asserted by a browser test that compares bounding boxes.
5. **Chapter 07 — beat pips off by one at the wrap.** `tickCount % 5` showed all pips dark at
   remainders of zero; now the remainder drives the pips and only a non-zero count lights them.
6. **Chapter 05 — drift read "0 s per day" beside "gains about …".** Rewrote the zero case to
   "keeps perfect time" and singularised the units ("1 second", "1 minute", "1 hour").

## Cycle 2 — after the fixes

- **Chapter 02** the two cards tell the whole story in one glance: the bare wheel fades with its
  gauge and reads 0%, the regulated card shows the escapement and balance with 45% and a running
  beat count. The skip button and its status line make the acceleration explicit, and the fine
  note labels the model.
- **Chapter 03** the prediction panel sits next to the playground without crowding it; the shaft
  elevation explains the compound scene under it.
- **Chapter 04** the stepper reads top to bottom on the right, the drawing on the left answers
  each stage: engaged stone, rocking fork, impulse arrow.
- **Chapter 05** the rim weights are visible on the balance rim and move with inertia; the
  reference coil sits in the panel as a second rhythm; the two-spring pair is a clear spread.
- **Chapter 06** the trace is a legible saw-tooth, the threshold line sits above it, and the
  caption explains the shape.
- **Chapter 07** the beat chain is a compact three-row diagram above the readouts, and the new
  step buttons line up with the existing controls.
- **Mobile 390** no horizontal overflow on any chapter (`tools/w06-shots.mjs`, `mobileOverflow:
  0`); the new blocks stack, the shaft view and trace scale inside their cards.

## Production

`tools/w06-prodcheck.mjs` loads `http://localhost:4180/anatomy-of-time/` at 1920, 1440, 1280,
768 and 390: HTTP 200, zero horizontal overflow at every width, chapter nav visible, no console
errors. Numbers in `performance.json`.
