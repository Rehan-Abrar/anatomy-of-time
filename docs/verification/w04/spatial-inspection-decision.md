# W04 — Spatial inspection prototype decision

## Prototype

Location: `/prototypes/spatial/` (source in `prototypes/spatial/index.html`,
`src/prototypes/spatial/main.ts` and `src/prototypes/spatial/spatial.css`).

It presents the movement as four layered SVG sheets (movement/mainplate, bridges, dial,
case/glass) inside a CSS 2.5D stack. The visitor can:

- drag or use arrow keys to tilt the stack;
- separate the layers with a slider (`Layer separation`);
- hide or show individual layers;
- flatten the stack to an assembled front view;
- reset the view.

Screenshots: `docs/verification/w04/screenshots/spatial-desktop.png`,
`spatial-tilted.png`, `spatial-mobile.png`.

## Options considered

| Approach | Benefits | Costs and risks |
|---|---|---|
| Three.js / WebGL with procedural geometry or GLB | True rotation, perspective and independently positionable 3D parts | Adds a renderer and asset pipeline; 3D machinery is hard to read without careful lighting and camera control; risk to the W03 performance baseline; needs fallback; overkill for the single educational point ("wheels and pinions sit at different heights, under bridges and a dial") |
| 2.5D layered SVG (selected) | Reuses the W04 SVG components and vocabulary directly; crisp at every zoom; tiny runtime (~2.4 kB gzip JS for the prototype); works with keyboard and reduced motion; degrades to static SVG without WebGL | Only layer-order depth, not full 3D shapes; cannot show true thickness or arbitrary camera angles |

Blender was not used: the W04 production illustrations are procedural SVG, and importing
manufactured-looking 3D geometry would not have improved the central explanatory point enough
to justify a new pipeline and payload.

## Decision

**Retain as a bounded prototype; revise before production promotion.**

Reasons to retain:

- It does answer the intended question: separating the sheets makes the stacking order obvious,
  and hiding the dial or bridges exposes the wheel train underneath.
- It reuses the same geometry and colour language as the production experience, so the
  illustration vocabulary stays coherent.
- It is cheap in payload and runs without WebGL.
- The first rendered screenshots show the dial floating clearly ahead of the movement; on mobile
  the stage remains legible at 390 px and has no horizontal overflow.

Reasons not to promote it directly into the flagship sequence yet:

- The exploded view currently relies on a fixed stack depth; only the dial and case look strongly
  separated at the default 45% setting. A production version should open with a stronger
  default separation and/or per-layer labels.
- There are no component selection or hotspot annotations yet; a visitor cannot ask "what is
  this wheel?" inside the prototype.
- It is a prototype route outside the main experience and is not linked from the flagship
  narrative, only from the development prototype index.
- Genuine user testing has not been run; the claim that depth helps understanding is an
  instructional-design expectation, not measured evidence.

## Measured impact

The prototype is a separate entry point and adds no JavaScript to `/experience/`. Its built
bundle is approximately 2.40 kB gzip JS and 1.19 kB gzip CSS. The experience bundle remains
36.21 kB gzip JS (lower than the W03 baseline). The page loads with no console errors.
