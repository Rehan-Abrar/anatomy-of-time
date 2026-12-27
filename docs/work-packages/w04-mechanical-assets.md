# W04 — Mechanical Illustration, Asset Production and Visual Craftsmanship

## Objective

Significantly improve the visual representation of the mechanical system, establish a reusable
mechanical asset library, and make direct manipulation feel connected to the object.

## Scope delivered

- Reusable SVG geometry and component library under `src/illustrations/`.
- New opening experience: an interactive watch that can be wound and opened to reveal the
  movement.
- Refined mainspring, barrel, ratchet, click, winding stem and crown.
- Refined wheel-and-pinion, escapement, balance and hairspring components.
- Rebuilt connected movement with bridges, jewels, energy path, dial view and inspection controls.
- Bounded 2.5D spatial inspection prototype at `/prototypes/spatial/`.
- Continuous-pull release lever with threshold cancellation and keyboard fallback.
- Mobile-focused movement views and readable annotation sizes.
- Timing terminology corrections and Humanizer pass over modified copy.
- Asset provenance register updated.

## Out of scope

Engine replacement, additional chapters, manufacturing-grade geometry, W05 work.

## Deliverables and evidence

- `src/illustrations/geometry/gearGeometry.ts`
- `src/illustrations/components/index.ts`
- `src/illustrations/scenes/index.ts`
- `experience/index.html`, `src/experience/main.ts`, `src/experience/w04.css`
- `prototypes/spatial/index.html`, `src/prototypes/spatial/*`
- `docs/verification/w04/`
- Updated `DESIGN.md` and `docs/provenance/asset-provenance.md`
