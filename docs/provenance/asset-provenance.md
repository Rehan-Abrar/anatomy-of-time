# Asset Provenance

Every visual and audio asset in the project is original work created for Anatomy of Time. No
third-party illustrations, photographs, textures, 3D models or recordings are bundled.

## Register

| Asset name | File location | Creation method | Source / author | Licence | Attribution | Modifications | Export settings | Verification | Status |
|---|---|---|---|---|---|---|---|---|---|
| `favicon.svg` | `public/favicon.svg` | Hand-authored SVG (W00) | Anatomy of Time project | MIT (project) | none | — | n/a | Reviewed source | Placeholder |
| W03 beat illustrations | `src/experience/illustrations.ts` (legacy, superseded in W04) | Hand-authored procedural SVG (W03) | Anatomy of Time project | MIT (project) | none | Superseded by the W04 component library; file remains only where still imported | n/a | Rendered in W03 | Superseded |
| Geometry toolkit | `src/illustrations/geometry/gearGeometry.ts` | Procedural TypeScript/SVG (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG strings, no raster export | Unit-tested indirectly through engine and browser tests; visually reviewed | Production |
| Component library | `src/illustrations/components/index.ts` | Procedural TypeScript/SVG (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG strings | Browser rendering verified at desktop/mobile widths | Production |
| Scene builders | `src/illustrations/scenes/index.ts` | Procedural TypeScript/SVG (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG strings | Browser rendering and state consistency verified | Production |
| Opening watch (closed / open) | `src/illustrations/scenes/index.ts` (`heroWatchMarkup`) | Procedural SVG layers with CSS state transition (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG, two layers (dial and movement) | Reviewed in `docs/verification/w04/screenshots/` | Production |
| Crown, winding stem, ratchet, click, barrel and mainspring | `src/illustrations/scenes/index.ts` (`windingSceneMarkup`) | Procedural SVG with path-driven spring deformation (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG | Winding tests and screenshot review | Production |
| Release wheel and lever | `src/illustrations/scenes/index.ts` (`unregulatedSceneMarkup`) | Procedural SVG with pointer-driven lever transform (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG | Lever threshold and cancellation browser tests | Production |
| Catch, fork and 5-step beat sequence | `src/illustrations/scenes/index.ts` (`catchSceneMarkup`) | Procedural SVG (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG | 12° step browser test and screenshot review | Production |
| Balance and breathing hairspring | `src/illustrations/scenes/index.ts` (`balanceSceneMarkup`) | Procedural SVG, spiral deformation driven by oscillator displacement (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG | Oscillator browser tests; visual review | Production |
| Connected movement | `src/illustrations/scenes/index.ts` (`watchSceneMarkup`) | Procedural SVG with dial, movement, bridges and glass layers (W04) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG, inspection viewBox presets | State consistency, view controls and screenshot review | Production |
| Spatial inspection layers | `src/prototypes/spatial/main.ts` | Procedural SVG in a CSS 2.5D stack (W04 prototype) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG, CSS transforms | Interaction test and desktop/mobile screenshots | Prototype |
| Ticking audio | `src/experience/main.ts` (`TickAudio`) | Synthesised in the browser with Web Audio API (W03) | Anatomy of Time project | MIT (project) | none | — | No audio files; generated on user opt-in | No autoplay; browser test confirms muted by default | Production |
| Gear playground, compound wheel-and-pinion, train explorer and repair scene | `src/illustrations/scenes/gears.ts` | Procedural SVG geometry composed from the W04 component library (W05) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG strings; ratio and rotation driven by the page state | Browser tests cover ratio, direction reversal, reset and repair; screenshot review in `docs/verification/w05/screenshots/` | Production |
| Workshop movement and finale watch | `src/illustrations/scenes/w07.ts` | Procedural SVG geometry composed from the W04 component library, new for W07 (2026) | Anatomy of Time project | MIT (project) | none | — | Runtime SVG strings; state driven by `WatchEngine` snapshots and `WorkshopSession` | Browser tests cover every fault case, the finale and reduced motion; screenshot review in `docs/verification/w07/screenshots/` | Production |

## Educational representations

All mechanical illustrations are simplified educational representations. Tooth profiles, pivot
positions, bridge outlines and thicknesses are schematic and are not manufacturing drawings. The
reference calibre ETA 6498-1 informs tooth counts, ratios and component relationships only; no
manufacturer drawing, photograph or 3D model was copied.

## Rules

- Every asset must be listed here with creation method, source/author, licence, attribution and
  verification status.
- Do not use copyrighted third-party assets without permission or a compatible licence.
- Do not copy illustrations from competing explorables.
- Do not present mechanically inaccurate assets as accurate engineering models.
- Editable sources (`assets/blender/`, `assets/illustrations/`, `assets/audio/`) stay separate
  from production-ready optimised assets (`assets/models/`, `public/`).
- Blender/GLB assets must record inspection results (triangle count, dimensions, pivots,
  materials) from the asset pipeline before being marked production-ready.
- No Blender or GLB assets are currently in the project; the W04 library is procedural SVG.
