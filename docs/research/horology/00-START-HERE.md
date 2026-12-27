# Anatomy of Time — technical knowledge base

**Research edition:** 27 December 2026, revision 2 • **Audience:** ages 13–18 • **Reference:** ETA/Unitas 6498-1 • **Scope:** educational mechanical model, not a manufacturing drawing or repair manual.

## Instructions for the implementation agent

This pack is the authoritative starting reference for W01–W07. The research and calculations are supplied; do not launch another broad discovery exercise. Read this file first, then the audience and experience brief, then only the mechanism files relevant to the current work package. Use the included source register if a precise fact needs clarification. If evidence is missing, use the documented educational approximation or report the gap; never silently invent a manufacturer value. Preserve existing repo governance and skill routing. These files are internal documentation, not website copy.

**Core learning goal:** a mechanical watch stores energy in one spring, uses gears to transmit that energy, and counts a regular rhythm established by a second spring and a swinging wheel. The escapement connects power and rhythm.

### Read order

| File | Purpose |
|---|---|
| [01](01-audience-and-learning.md) | Teen-facing teaching and content rules |
| [02](02-reference-calibre.md) | Real watch specification and certainty |
| [03](03-system-map-and-glossary.md) | Whole machine and part vocabulary |
| [04](04-winding-and-mainspring.md) | Energy source and winding |
| [05](05-gears-and-display.md) | Exact gearing, hand motion |
| [06](06-swiss-lever-escapement.md) | Lock, unlock, impulse, relock |
| [07](07-balance-and-hairspring.md) | Timing physics and drift |
| [08](08-structure-geometry-and-assets.md) | Asset modelling constraints |
| [09](09-simulation-contract.md) | Engineering model and API behaviour |
| [10](10-interaction-storyboard.md) | What to build for visitors |
| [11](11-faults-and-diagnostics.md) | Playable repair experiments |
| [12](12-verification-and-acceptance.md) | Scientific and UX checks |
| [13](13-source-register.md) | Evidence, access status, limitations |
| [14](14-uploaded-evidence-review.md) | Reviewed manufacturer drawings, photos, complete measurement table and component crosswalk |

Read 14 before asset or crown-mode work. The 2025 manual confirms non-hacking time setting. Full raw measurements and the ETA ID crosswalk are also in `reference-data/measurement-table-6498-1.json` and `reference-data/eta-part-crosswalk.json`.

Machine-readable values are in `reference-data/calibre-6498-1.json`; analytic fixtures are in `reference-data/verification-cases.json`. Resolve references from the project root. Do not put developer-only equations or tables on the default website.

### Mandatory model boundaries

- Build a simplified manual-wind Swiss lever watch, not a digital replica of a particular manufactured movement.
- Exact: published frequency and nominal ratio-derived motion. Independently reported: tooth counts and outside diameters. Approximate: torque curve, losses, oscillator inertia/stiffness, escapement contact geometry and power reserve under faults.
- The two springs have different jobs. An energy source is not a clock. A gear train does not create timing on its own.
- One authoritative simulation drives every view; animations cannot invent movement.
- A teen must be able to finish without solving an equation, memorising names, reading a long manual or manipulating a real watch.
- Independent educational project: use truthful model descriptions and provenance. Do not represent a fully AI-built project as meeting Hack Club's AI restrictions.

### Scope gate

The pack supports a defensible schematic educational experience now. Exact 6498-1 CAD, micrometre tolerances, measured torque and rate predictions are not supported. No manufacturing-quality CAD or actual watch was tested. See 13 for targeted missing documents; none is required to begin the schematic model.
