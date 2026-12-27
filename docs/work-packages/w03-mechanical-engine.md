# W03 — Production Mechanical Engine and Flagship Playable Experience

Status: **complete — PASS** (see `docs/verification/w03/completion-report.md`).

## Objective

Replace prototype-only simulation with a reusable production mechanical engine and build one
polished, connected flagship experience answering: *why doesn't a wound-up watch use all its
energy at once?*

## Delivered

- `src/simulation/{constants,types,engine}.ts` — deterministic event-driven engine: winding and
  energy budget, going train with the specified tooth counts, oscillator, event-driven escapement,
  time indication, non-hacking time setting, fault foundation, unregulated teaching release.
- `tests/unit/engine.test.ts` — 34 tests covering nominal arithmetic, kinematics, determinism,
  oscillator, crown behaviour and faults.
- `experience/index.html`, `src/experience/{main.ts,experience.css,illustrations.ts}` — flagship
  six-beat experience at `/experience/`.
- `tests/e2e/experience.spec.ts` — 9 browser tests for interaction, audio opt-in, responsiveness.
- DESIGN.md updated to the adopted Notebook-refined direction; rejected directions archived in
  `docs/archive/w02-rejected-directions.md` without deleting history or evidence.
- Evidence under `docs/verification/w03/`.

## Constraints honoured

- Simulation never imports DOM, SVG, GSAP or audio.
- No React, Tailwind, shadcn, Three.js or additional animation runtime added; GSAP used only for
  one-time editorial reveals.
- No research expansion or manufacturing-precision work.
- Prototype routes and tests preserved for regression coverage.
