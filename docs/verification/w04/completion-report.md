# W04 — Mechanical Illustration, Asset Production and Visual Craftsmanship

## Completion classification

**PASS**

The mechanical illustrations are materially rebuilt from W03 rather than recoloured. The
opening is an interactive watch, the components share one reusable procedural library, direct
manipulation is improved (including a continuous release lever), mobile inspection has focused
component views, a working 2.5D spatial prototype has been evaluated with a documented decision,
and all automated gates pass. Genuine user testing with teenagers remains outstanding and is
not claimed.

## Repository

- Branch: `phase/w04-mechanical-assets` (based on W03 commit `27c1707`).
- Working tree: W04 changes committed below; pre-existing untracked
  `docs/verification/w02.zip` and `docs/verification/w03.zip` preserved.
- Draft PR: https://github.com/Rehan-Abrar/anatomy-of-time/pull/5 (stacked against
  `phase/w03-mechanical-engine`).
- W05 was not started.

## Mechanical assets

- **Created**: reusable geometry toolkit (`src/illustrations/geometry/gearGeometry.ts`),
  component library (`src/illustrations/components/index.ts`) and scene builders
  (`src/illustrations/scenes/index.ts`).
- **Components**: complete watch, mainplate, bridges, crown, winding stem, mainspring, barrel,
  ratchet wheel, click, centre/third/fourth wheels with coaxial pinions, 15-tooth escape wheel,
  pallet fork with two stones, balance wheel, breathing hairspring, jewels and hands.
- **Method**: original procedural TypeScript/SVG, no third-party assets, no Blender/GLB files.
- **Reuse**: the same geometries and layout constants serve the flagship scenes and the spatial
  prototype; proportions are consistent across scales.
- **Educational simplifications**: schematic tooth forms, approximate pivots, illustrative bridge
  shapes and stylised escapement contact surfaces. These are documented in the provenance
  register and not presented as manufacturing dimensions.

## Visual improvements

- Opening: passive abstract spring replaced by an interactive watch that winds, opens to reveal
  the movement, and reports stored energy.
- Winding: recognisable barrel drum, arbor, ratchet, click and a spring spiral that deforms with
  the stored budget rather than merely rotating.
- Escapement: refined 15-tooth escape wheel, clear fork and stones, a five-step beat sequence
  and a dedicated close-up inspection view.
- Balance: refined rim and screws; hairspring path regenerated from oscillator displacement.
- Complete movement: coherent assembly with mainplate, layered wheels/pinions, bridges, jewels,
  energy path and inspection controls.
- Mobile: movement view uses the available width; focused views for dial, movement, energy path,
  escapement and balance; labels at 14 px desktop / 17 px mobile.
- Readability: scroll reveals no longer hide text behind opacity; reduced-motion mode keeps all
  copy readable.
- Before-and-after screenshots: `docs/verification/w04/before-after/`.
- Two screenshot-driven refinement cycles are documented in `asset-review.md`.

## Spatial inspection

- **Prototype**: `/prototypes/spatial/`, a 2.5D layered SVG stack of movement, bridges, dial and
  case/glass with tilt, layer separation, layer toggles, assemble and reset.
- **Technology**: layered SVG + CSS 3D transforms. Chosen over Three.js because it reuses the
  production illustration vocabulary, avoids a new renderer/asset pipeline, and keeps the
  experience bundle lightweight (prototype adds no JS to `/experience/`).
- **Educational benefit**: demonstrates stacking order and shared pivots — wheels and pinions sit
  at different heights under the bridges and dial.
- **Visual quality**: clear at desktop and 390 px; layer edges separate visibly at the default
  setting, though the default depth is modest.
- **Performance**: prototype JS ~2.4 kB gzip, CSS ~1.19 kB gzip; separate route.
- **Decision**: **retain as a bounded prototype; revise before any production promotion**
  (needs stronger default separation, component selection/hotspots, and user testing). Evidence
  and reasoning in `spatial-inspection-decision.md`.

## Interaction improvements

- Opening watch: `Open the watch` toggle and crown wind button, both driven by the engine.
- Release lever: continuous pointer pull with travel, threshold release and spring-back
  cancellation; listener moved to the lever group so the grip works anywhere on the lever;
  keyboard alternative preserved.
- Balance: pointer displacement feeds the oscillator; visuals follow the snapshot.
- Movement inspection: view chips and bridge toggle have pressed state and explanatory notes.
- The simulation engine was not modified in W04.
- Evidence: `interaction-evidence.md`.

## Scientific verification

- Unit suite: 54 tests passed (3 files), including all 34 engine tests.
- Browser suite: 33 tests passed in 1.1 min (system Chrome, 2 workers).
- `typecheck`, `lint`, `format:check`, `build` all pass.
- Timing terminology corrected: one oscillation = two beats; reference rate 2.50 oscillations per
  second (5 beats/s); escape wheel steps 12° on average per beat (half a tooth's spacing);
  visitor-facing "swing" status strings replaced with oscillation/balance language.
- Existing modelling limits remain: simplified escapement contact geometry, schematic pivots,
  normalised energy budget, no claim of physical ETA 6498-1 validation.
- Logs: `docs/verification/w04/logs/`.

## Educational quality

- Opening immediately connects an everyday object (a watch) to the question of stored energy.
- Visible deformation and stage highlighting (spring, lever, catch sequence, hairspring) connect
  cause and effect rather than animating decoration.
- Potential misconceptions remain: schematic drawings may suggest exact proportions or contact
  geometry; the spatial prototype could be read as true manufacturing layering without the
  honesty note.
- No participant testing was conducted in W04. The W03 formative protocol remains ready; real
  teenage user testing is still required.

## Performance and accessibility

- Measured in Playwright/Chrome during the connected watch: 181 frames in 3 s, average 16.63 ms,
  worst gap 17.2 ms, zero long tasks. DOM node count rose to 1,282 from 531 in W03 due to richer
  SVG components.
- Built experience JS: 98.21 kB raw / 36.21 kB gzip (below the W03 38.69 kB gzip baseline).
- No horizontal overflow at 1920/1440/1280/768/390 px; mobile touch emulation overflow 0.
- Reduced motion verified for text visibility and winding.
- Not tested: real touch hardware, screen-reader walkthrough, browser engines other than Chrome.
