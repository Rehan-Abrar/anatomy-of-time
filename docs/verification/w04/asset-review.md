# W04 — Asset and visual review

## Asset library

The reusable library lives under `src/illustrations/`:

| File | Contents |
|---|---|
| `geometry/gearGeometry.ts` | Shared geometry helpers: club-tooth watch wheels, pointed 15-tooth escape wheel, pinion leaves, Archimedean springs, tapered spokes, screws, jewels and rim marks |
| `components/index.ts` | Reusable assemblies: wheel + spokes + coaxial pinion, escapement wheel + pinion, balance + rim screws + hairspring, pallet fork with two stones |
| `scenes/index.ts` | Composed scenes: opening watch (dial and movement layers), winding, release, catch, balance, connected movement, experiment; shared layout constants |

All illustrations are procedural SVG rendered by TypeScript. No Blender or Three.js asset was
needed for the production scenes; the library shares topology and coordinate conventions so the
same wheel, jewel, screw and arbor can be reused at different scales.

### Components present

| Component | Where it appears | Representation notes |
|---|---|---|
| Complete watch | Opening; connected movement overview | Case, bezel, crown, dial, hour and minute hands, small seconds |
| Mainplate | Connected movement, spatial prototype | Circular plate with pivot/perlage rings |
| Bridges | Connected movement; bridge toggle; spatial prototype | Curved bridges and balance cock drawn over the wheel train |
| Crown and winding stem | Opening; winding | Knurled crown with grip marks; winding train follows the crown gesture |
| Mainspring and barrel | Opening (visible when opened); winding; connected movement | Layered barrel, arbor, band and a spiral whose radius and tightness are driven by budget |
| Ratchet wheel and click | Winding | Ratchet with one-way pawl that nudges during winding |
| Centre, third, fourth wheels | Connected movement; spatial prototype | Wheel, spokes, hub, coaxial pinion and separate arbor |
| Escape wheel | Release, catch, rhythm, connected movement, spatial prototype | 15 pointed asymmetric teeth; 12° average step per beat |
| Pallet fork | Catch, connected movement | Two coloured pallet stones, fork arms and pivot |
| Balance and hairspring | Rhythm, connected movement, experiment | Rim, spokes, screws; spiral tightens and relaxes with oscillator displacement |
| Jewels | Connected movement; spatial prototype | Functional red pivot stones at arbor locations |
| Hands | Opening; connected movement | Hour, minute and small-seconds hands derived from the same snapshot |

## Visual refinement cycles

### Cycle 1 — after first build and rendered screenshots

Screenshots were captured for the opening (closed and open), beats 1–6, watch inspection views
and 390 px layouts. Findings that were fixed:

- Winding annotations overlapped the crown and spring; labels were repositioned to clear the
  drawing.
- Annotation type was too small at desktop and mobile widths; labels were raised to 14 px desktop
  and 17 px mobile.
- The hero initially read as a static watch; open/close state, the energy readout and a working
  crown action were added so the opening is interactive immediately.
- In the connected watch, the replacement of the abstract dial cut-away left the bridge toggle
  ambiguous; it was relabelled with explicit on/off state.
- The release lever could not be grabbed at its centre because a decorative child circle
  intercepted the pointer; the drag listener now lives on the whole lever group.

### Cycle 2 — after interaction and copy refinements

- Beat 3 gained a visible five-step beat list tied to the animation so the sequence is readable
  at the visitor's pace.
- Inspection views (whole watch, dial, movement, energy path, escapement, balance) now change the
  viewBox and explanatory note together, giving mobile a focused component view instead of a
  scaled-down desktop overview.
- Timing language was standardised: one oscillation equals two beats; the reference rate is
  `2.50 osc/s`; labels and status messages no longer use "swing" for both a half-cycle and a
  full cycle.
- Essential text is no longer hidden by scroll reveals: the reveal now settles vertical offset
  only, so body copy is readable before animation completes and in reduced-motion mode.

## Before-and-after evidence

All images are in `docs/verification/w04/before-after/` at comparable desktop widths, with
mobile evidence from 390 px captures.

| Area | W03 | W04 | What changed |
|---|---|---|---|
| Opening | `before-opening.png` | `after-opening.png` | Abstract spring graphic replaced by an interactive watch with crown winding, open-case movement, and live energy |
| Winding | `before-winding.png` | `after-winding.png` | Barrel drum, ratchet, click and visibly deforming mainspring; crown grip |
| Release wheel | `before-release-wheel.png` | `after-release-wheel.png` | Wild wheel rebuilt with spokes and rim detail; lever follows pointer continuously |
| Escapement | `before-escapement.png` | `after-escapement.png`, `after-escapement-closeup.png` | 15-tooth pointed escape wheel, recognisable fork and stones, dedicated close-up view |
| Balance | `before-balance.png` | `after-balance.png` | Refined rim and screws; hairspring breathes from oscillator displacement |
| Complete watch | `before-complete-watch.png` | `after-complete-watch.png` | Coherent movement with mainplate, bridges, jewels, energy path and inspection controls |
| Mobile | `before-mobile-watch.png` | `after-mobile-watch-movement.png` | Focused movement view occupies the available width instead of shrinking the desktop overview |

## Remaining visual limitations

- The movement is schematic: pivots and bridge shapes are illustrative, not measured positions.
- The escapement shows stylised locking surfaces, not contact-accurate geometry.
- Dense desktop movement labels remain present at mobile widths only in the focused views where
  they fit; the overview intentionally shows fewer labels.
- The spatial prototype shows layer order and pivot alignment only; it does not simulate real
  plate thicknesses or heights.
