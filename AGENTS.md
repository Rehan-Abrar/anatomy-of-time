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

## Required reading order

1. `AGENTS.md` (this file)
2. `PRODUCT.md` — experiential concept, chapters, engagement target
3. `ARCHITECTURE.md` — stack, module boundaries, simulation/renderer separation
4. `DESIGN.md` — provisional art direction and discovery requirements (final identity is chosen in W02)
5. `docs/skills/routing-matrix.md` — who leads which task
6. `docs/work-packages/<current>.md` — scope and acceptance criteria
7. `docs/provenance/quality-requirements.md` — quality bar and evaluation framework

Specialised references: `docs/research/references.md`, `docs/skills/inventory.md`,
`docs/skills/conflict-resolution.md`, `docs/provenance/asset-provenance.md`,
`docs/provenance/third-party-attributions.md`, `docs/development/development-log.md`.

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

It resolves the library path, picks one lead skill and at most two supporting skills, and points
to the exact `SKILL.md` files. The portable instructions for contributors on other machines are
in `docs/skills/routing-matrix.md` and `docs/skills/inventory.md`.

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
simulation, production assets and the final website.

## Documentation expectations

- Every work package has a file in `docs/work-packages/` with scope, inputs, dependencies,
  skills, requirements, acceptance criteria, verification commands and completion class.
- Record decisions in `docs/decisions/` (short ADRs).
- Keep `docs/provenance/asset-provenance.md` current for every asset.
- Append meaningful work to `docs/development/development-log.md`.
- Do not duplicate the same instructions across many files — reference them.
