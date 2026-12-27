---
name: mechanical-illustration
description: Visual and geometric rules for drawing Anatomy of Time's watch components — coaxial assemblies, layers, pivots, wheel/pinion scale, colour semantics, functional simplification and geometry uncertainty. Use when designing SVG diagrams, Three.js or Blender models, or reviewing mechanical illustrations for plausibility.
---

# Mechanical Illustration — Anatomy of Time

Sources: `docs/research/horology/08-structure-geometry-and-assets.md`,
`14-uploaded-evidence-review.md`, `04-winding-and-mainspring.md`,
`05-gears-and-display.md`, `06-swiss-lever-escapement.md`, and
`docs/architecture/component-and-geometry-specification.md`, `reference-data/`.

## Mechanical truth first

- Each rotating assembly pivots on its own shaft; **wheel and its pinion are rigidly coaxial** and
  share one angle. Escape wheel, pallet lever and balance have separate axes.
- Mesh happens between a wheel and the *next* pinion at the correct axial layer — never put all
  big wheels edge-to-edge on one flat plane.
- External meshes reverse direction; use the rear-view sign convention from
  `simulation-engineering`.
- Barrel: drum + lid + arbor + spring distinct. Spring inner end attaches to the arbor, outer end
  to the drum; strip stays inside the barrel. Conventional manual-wind spring — not an automatic
  bridle.
- Hairspring: outer end fixed to stud, inner end follows the balance arbor; the spring must not
  rotate as a rigid disc.
- Escapement: escape wheel (15 asymmetric/club teeth), pallet fork with entry/exit pallets
  pivoting on its own arbor, roller jewel on the balance; lever moves only during engagement,
  banking limits its travel. Escape wheel locks and steps — never continuously spins in close-up.
- Locked wheel is stationary; 12° average net per beat (24° per oscillation) only on completed
  events.
- Hands attach on the dial side; small seconds at 6 o'clock is driven by an offset fourth-wheel
  shaft. Dial crown at 3.

## Layers (rear to dial)

Dial/hands and sub-seconds → dial-side motion/keyless works → mainplate → barrel + going train at
correct relative levels → bridges → escapement, lever, roller, balance, hairspring → bearings,
jewels, screws. Dial-side keyless/motion works are only shown when explaining winding/setting.
Exploded views are presentation transforms only; returning restores exact local transforms.

## Dimensions and scale

- Verified envelope: 36.60 mm diameter × 4.50 mm height. Observed outside diameters: barrel
  17.30 mm, balance 14.05 mm, plus the 18-row table in
  `reference-data/measurement-table-6498-1.json`. These are **outside** diameters, not pitch
  diameters; use them for relative scale only.
- Without calibrated pivot coordinates: choose compatible pairwise pitch geometry per mesh
  (`r = m·N/2`, centre distance `r1+r2`) and log departures from reported outside diameters.
  Never combine independent reported module values as exact mesh data.
- Do not claim exact scale, tolerances, axial heights, tooth profiles or contact geometry. Do not
  copy ETA manual illustrations or competitor artwork — produce original illustrations.

## Colour semantics (functional, not decorative)

Energy (warm) · transmission/motion (neutral or brass) · oscillator (blue) · escapement contact /
impulse (red) · structure (grey). Always pair colour with shape or label — never colour alone.
Palette tokens are provisional until W02.

## Simplification and fallback

- Prefer clear section/cutaway views over transparent-everything overlays; keep readable
  silhouettes; avoid realistic threads and heavy metal textures.
- If exact contact cannot be achieved, use a clearly labelled schematic/symbolic interaction
  instead of intersecting photorealistic parts.
- Label schematic approximations in the UI or nearby notes. An accurate schematic is acceptable;
  a false claim of faithful CAD is not.

## Review gate

Before approving any illustration or model, check: coaxial wheel/pinion angles, mesh directions,
small-seconds offset, spring attachments, balance reversal, lever on its own pivot, alternating
locks, no obviously impossible intersections, labelled approximations. Record what was inspected.

## When not to use

Not for art direction, layout typography or non-mechanical interface graphics.
