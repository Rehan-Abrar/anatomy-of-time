# AGENTS.md — Anatomy of Time

Primary entry point for every coding agent working on this repository.

## Project identity

**The Anatomy of Time** — an interactive exploration of mechanical timekeeping, from stored
energy to regulated motion.

Repository: https://github.com/Rehan-Abrar/anatomy-of-time

The visitor investigates a stopped mechanical watch, learns why it cannot simply release all its
energy at once, and progressively discovers how the mainspring, gear train, escapement, balance
wheel and hairspring cooperate to measure time. The differentiator is a playable watchmaker's
workshop with investigation and repair, not a luxury-watch advert or a slider collection.

## Current architecture (W00)

| Layer | Choice |
|---|---|
| Build | Vite 8, vanilla TypeScript (strict) |
| Rendering | Three.js + native SVG |
| Presentation motion | GSAP (never authoritative mechanical state) |
| Simulation | Deterministic, renderer-independent TypeScript in `src/simulation/` |
| Audio | Web Audio API |
| Tests | Vitest (unit) + Playwright (browser) |
| Deploy | GitHub Pages via GitHub Actions, base path `/anatomy-of-time/` |
| Dev server | `npm run dev` on port **5180** (5173 is reserved on shared machines) |

Not used by default: React, React Three Fiber, Next.js, Tailwind, shadcn/ui, SSR, a backend,
or a second animation runtime. A material change needs a decision record in
`docs/decisions/`.

## Scientific and educational authority (W01)

- **Reference calibre:** an educational mechanical model inspired by the ETA/Unitas 6498-1 — not
  manufacturer CAD or a real-world rate predictor.
- **Research pack:** `docs/research/horology/` (`00-START-HERE.md` first; 15 docs, S01–S21 source
  register). Engineering datasets: `reference-data/` (calibre, verification cases, 18-row
  measurement table, 42-part ETA crosswalk). Copies are verbatim; do not reformat them.
- **Specifications:** `docs/architecture/mechanical-model-specification.md`,
  `simulation-contract.md`, `component-and-geometry-specification.md`, `scientific-test-plan.md`.
- **Experience:** `docs/product/audience-profile.md`, `learning-objectives.md`,
  `visitor-journey.md`, `chapter-specifications.md`, `interaction-specifications.md`,
  `scope-priorities.md`.
- **Provenance:** keep manufacturer-confirmed, independent measurement, derived, educational
  approximation and unknown distinct. Never invent missing geometry or physical constants; list
  gaps in `docs/verification/w01/unresolved-questions.md`.
- **Non-hacking:** time setting never stops the balance, train or small seconds.
- **Two depth levels:** Level A engineering stays in docs; Level B visitor copy needs no algebra
  and is understandable to a 13-year-old.

## Required reading order

1. `AGENTS.md` (this file)
2. `PRODUCT.md` — experiential concept, chapters, engagement target
3. `ARCHITECTURE.md` — stack, module boundaries, simulation/renderer separation
4. `DESIGN.md` — provisional art direction and discovery requirements (final identity chosen after W02)
   and `docs/product/editorial-voice.md` for visitor-facing voice
5. `docs/skills/routing-matrix.md` — who leads which task
6. `docs/work-packages/<current>.md` — scope and acceptance criteria
7. `docs/provenance/quality-requirements.md` — quality bar and evaluation framework
8. For any mechanical or educational task: `docs/research/horology/00-START-HERE.md`, then the
   relevant `docs/architecture/` and `docs/product/` specifications.

Specialised references: `docs/research/references.md`, `docs/skills/inventory.md`,
`docs/skills/conflict-resolution.md`, `docs/provenance/asset-provenance.md`,
`docs/provenance/third-party-attributions.md`, `docs/provenance/research-provenance.md`,
`docs/development/development-log.md`, `docs/verification/w01/`.

## Instruction precedence

1. Explicit project owner requirements.
2. Security, licensing, scientific correctness and accessibility.
3. Approved architecture and this file.
4. Approved `DESIGN.md` and product requirements.
5. Current work-package specification.
6. Project-specific technical specifications.
7. Assigned lead skill.
8. Explicitly selected supporting skills.
9. Default agent preferences.

If a skill conflicts with a higher-level requirement, follow the higher-level requirement and
record the conflict. Never silently resolve a major architectural or art-direction decision.

## Skill routing

The specialist skill library lives **outside** the repo at `D:/Projects/Geekistan/skills`
(override with `ANATOMY_SKILL_LIBRARY`). Load skills on demand — never all at once.

Start every design, motion, rendering, asset, testing or review task by loading the project's
router skill:

- `.agents/skills/skill-router/SKILL.md`

Project-specific domain skills (in-repository, active):

- `.agents/skills/horology/SKILL.md` — mechanical truth, constants, prohibited assumptions
- `.agents/skills/explorable-pedagogy/SKILL.md` — 13–18 audience rules and copy principles
- `.agents/skills/simulation-engineering/SKILL.md` — authoritative state, determinism, invariants
- `.agents/skills/mechanical-illustration/SKILL.md` — coaxial geometry, layers, colour semantics

- `D:/Projects/Geekistan/skills/humanizer/SKILL.md` — **primary editorial refinement** for every
  visitor-facing text change (added W02, revision `772ddef05eac`, MIT). It runs after
  `explorable-pedagogy` has fixed what the copy must say and protects claims, numbers, quotations
  and attributions. Never let it drop a required scientific qualifier.

The router resolves the external library path, picks one lead skill and at most two supporting
skills, and points to the exact `SKILL.md` files. Project domain rules outrank external skills on
mechanical truth. The portable instructions for contributors on other machines are in
`docs/skills/routing-matrix.md` and `docs/skills/inventory.md`.

## Development rules

- Read existing documentation before changing anything.
- Inspect the actual repository state; prefer evidence over assumption.
- Keep the simulation independent of the renderer: input → interaction controller → simulation
  → authoritative state → presentation (SVG / Three.js / audio).
- Animation timelines, frame rate and chapter transitions must never determine or reset
  authoritative mechanical state.
- Use documented physical units and disclose modelling assumptions.
- Test every material change; review real rendered browser output; never report an unexecuted
  test as passed.
- Never print credentials or secrets. Never commit them.
- Do not force-push, rewrite history, discard user changes, or auto-merge into `main`.
- Preserve the MIT licence.
- Do not move, delete or modify the shared external skill library.
- Do not commit the research ZIP (`anatomy-of-time-research-v2.zip` is ignored) or reformat
  supplied research docs/datasets (`docs/research/horology/`, `reference-data/` are verbatim).

## Testing requirements

| Check | Command |
|---|---|
| Type check | `npm run typecheck` |
| Unit tests | `npm run test` |
| Browser tests | `npm run test:e2e` |
| Lint | `npm run lint` |
| Format check | `npm run format:check` |
| Production build | `npm run build` |

A work package closes only when its listed verification commands have actually run and the
evidence is recorded under `docs/verification/`.

## Work-package boundaries

Work packages W00–W12 are listed in `docs/work-packages/`. Execute only the authorised work
package; do not move into the next one automatically. W00 stops before art direction, full
simulation, production assets and the final website. W01 delivered research integration and
implementation-ready specs; it did not implement the simulation, assets or UI. W02 is art
direction and browser-rendered visual prototypes.

## Documentation expectations

- Every work package has a file in `docs/work-packages/` with scope, inputs, dependencies,
  skills, requirements, acceptance criteria, verification commands and completion class.
- Record decisions in `docs/decisions/` (short ADRs).
- Keep `docs/provenance/asset-provenance.md` current for every asset.
- Append meaningful work to `docs/development/development-log.md`.
- Do not duplicate the same instructions across many files — reference them.
