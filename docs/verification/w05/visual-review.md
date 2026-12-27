# W05 — Visual Review

Browser-rendered review of the production root at `http://localhost:5180/` (dev) and
`http://localhost:4180/anatomy-of-time/` (production build). Screenshots are in
`docs/verification/w05/screenshots/`.

## Reference identity

Refined Watchmaker's Notebook: warm paper surfaces, serif display headings, monospace technical
labels, functional component colours, one dark "mechanical laboratory" chapter. The three W02
prototypes are untouched and remain outside the production journey.

## Cycles

### Cycle 1 — chapter walk-through (desktop 1440, mobile 390)

Reviewed each chapter image against the live page and fixed three material issues:

1. **Chapter 03 — compound illustration overlapped its own panel text.**
   `setTransform()` replaced the group `translate()` with a bare `rotate(angle cx cy)`, so the
   wheels rendered around the SVG origin. They painted over the "One shaft, two jobs" heading and
   paragraph. Fixed by composing translate + rotate in one transform string, matching the main
   gear stage.
2. **Chapter 03 — compound wheels did not mesh.**
   The idler shaft sat 15 units too far from the driver and the output pinion sat inside the
   idler rim. Re-seated to driver 56 → idler 133 → output 176 (pitch-radius sums) and trimmed the
   viewBox to `0 58 196 120`.
3. **Chapter 03 — gear stage had a large empty band.**
   The playground viewBox was 510×355 for content that ends at y≈316. Tightened to 510×322 and
   moved the wheel captions up with it; the card now hugs the mechanism.

Also fixed: chapter 07's "small seconds" dial label was printed over the hour-tick ring; moved it
into the clear band between the subdial and the ticks.

### Cycle 2 — after fixes

- Hero: the watch is the dominant object, offset to the right of the headline; primary action
  ("Start with the spring") and secondary ("Open the watch") are obvious; the crown readout sits
  under them.
- Chapter 03 reads as a designed spread: large gear card left, explanation and compound inset
  right, train explorer below on a light card, optional 4,400:1 disclosure at the bottom.
- Chapter 07 keeps the dark laboratory frame with the dial and movement side by side and the
  inspection chips below the art.
- Chapter 08: three checker items, four controls, and the dark finale panel below.
- Mobile 390: chapter nav scrolls horizontally, watch fills the width in the hero, gear layout
  stacks, inspection chips wrap to two rows, no horizontal overflow.

## Observations left for later phases

- The escape-wheel guide ring in chapter 04 is clipped at the left edge of its illustration.
  Cosmetic, pre-existing from W04; not changed here to avoid disturbing reviewed geometry.
- The repair illustration is deliberately sparse (escape wheel, balance, mainplate). W07 will
  build the full workshop.

## Not claimed

No independent anti-slop tool run and no real user testing happened in this session. The review
is a direct visual inspection of rendered output at the two stated widths plus the responsive
sweep in `performance.json`.
