# W03 Visual Review

Two review-and-refinement cycles were performed against real browser screenshots in Chrome.
Screenshots are under `docs/verification/w03/screenshots/`; the earlier W02 prototype baseline is
`docs/verification/w02/notebook/desktop.png`.

## Cycle 1 — first rendered review

Inspected: full-page desktop (1440), full-page mobile (390), and per-beat element captures.

| Finding | Fix |
|---|---|
| Unregulated wheel rendered as a black disc: the CSS selector missed the path class | Corrected the SVG role selectors; the wheel now shows its vermilion teeth, cream rim, spokes and amber hub. |
| Connected-watch gears also rendered near-black for the same selector reason, hiding the transmission | Corrected `.hw-wheel-teal`; the train now reads as light teal wheels over the dark stage with cut-out centres. |
| Catch drawing had the pallet stones floating clear of the escape wheel — the mechanism looked broken | Rebuilt the catch geometry: 15-tooth escape wheel moved in, pallet fork pivoted closer with two arm paths and both stones touching tooth positions; fork rocks ±3° on each beat. |
| Anchor navigation hid the heading under the sticky top bar | Added `scroll-padding-top` and `scroll-margin-top` (72 px). |
| Watch console said "The spring is empty" while energy was shown at 36% | Status is now derived from the same snapshot as the energy readout. |
| Beat 2 test wheel kept the initial 45% starter charge after the visitor wound 36% in Beat 1 — disconnected state | Beat 2 now re-syncs its teaching sandbox from the real spring whenever its section enters view and it is not running. |
| Stiffness drift readout produced +10198 s/day at 1.25, hard to read | Slider range narrowed to 0.9–1.1 and drift formats to hours per day above 3600 s. |

## Cycle 2 — second rendered review after fixes

Inspected: updated Beat 1, 2, 3, 4, 5 (idle and running), 6, plus mobile Beat 5.

| Finding | Fix |
|---|---|
| Watch cutaway labels overlapped gear teeth and lost contrast against the newly coloured wheels | Removed three gear labels and kept only barrel, escape wheel and balance in clear dark space; added a plain part-order line below the console (barrel → centre → third → fourth → escape wheel → balance). |
| "Small seconds" label sat inside the subdial ring | Moved below the subdial at y = 164. |
| Escape wheel / pallet labels collided with fork and teeth in Beat 3 | Moved "Escape wheel" below-left and "Two pallet stones" clear of the fork. |
| Beat 4 preview caption overflowed the stage right edge | Shortened to "1 step per swing" under the preview wheel. |
| Start/Running button was ink-on-dark and nearly invisible on the watch console | Energy token used for primary action inside dark sections. |
| Impulse button text contrast measured 4.37:1 | Darkened `--impulse` to `#a33d27` → 5.39:1. |
| Crown caption touched the dashed drag orbit | Caption moved down; scroll anchoring verified. |

## What changed from the W02 Notebook prototype

- Composition: six varied beat layouts (split stage/panel, dark centre stage, wide catch stage
  with counter, reversed rhythm split, dark full-width watch theatre with console, lab bench)
  instead of repeated plates.
- Illustrations: procedural, layered components — barrel teeth, spring coils that visibly tighten
  with energy, ratchet and click, knurled crown with drag orbit, 15-tooth escape wheel, two-stone
  pallet fork, rim-screwed balance with hairspring, 6-wheel cutaway, case and dial with markers
  and small-seconds register. No generic circles or stock gear sprites remain.
- Interaction: winding moved onto the crown itself (circular pointer gesture plus keyboard and
  buttons), release lever in the drawing, draggable catch, draggable balance, integrated sliders
  and a custom toggle switch with preserved native/ARIA semantics.
- Typography and colour: darker ink for secondary copy, larger in-drawing labels on mobile,
  role-colour key applied across all drawings, dark sections used for contrast rather than drama.
- Motion: mechanical transforms come from snapshots; GSAP is limited to one-time heading reveals;
  hero spiral pauses under reduced motion.
- Audio: optional Web Audio ticks driven by committed beat events, muted by default.

## Critique against the W03 quality bar

- The mechanism drawings now read as recognisable parts and the causal links (spring tightness ↔
  budget, catch ↔ 12° step, swing ↔ escape wheel, ticks ↔ hands) are visible without reading.
- Two weaknesses remain: the watch cutaway is dense on a phone (parts are recognisable but small),
  and the catch drawing is schematic rather than a faithful escapement, so the fork's interaction
  with teeth is indicated by contact points rather than traced contact geometry.
- The release lever is currently a pointer shortcut on the knob plus a button; there is no
  continuous drag-stroke resistance to pull. Functionally equivalent, not as tactile as the crown.

## Outstanding visual improvements for later

- Optional slow-motion beat inspection with pallet positions staged (the current slow mode scales
  the whole simulation, including the beat).
- Photographic or 3D element is not planned; SVG clarity is sufficient for this explanation.
- Further copy/annotation polish after real user testing.
