# ARCHITECTURE.md — Anatomy of Time

## Stack (foundation, W00)

| Concern | Choice | Version (installed W00) |
|---|---|---|
| Build tool | Vite | 8.4.6 |
| Language | TypeScript (strict) | 6.0.3 |
| 3D rendering | Three.js | 0.188.0 |
| Three.js types | @types/three | 0.188.0 |
| Presentation motion | GSAP | 3.15.1 |
| Unit tests | Vitest | 5.1.2 |
| Browser tests | Playwright + system Chrome | 1.66.1 |
| Lint / format | ESLint + typescript-eslint / Prettier | 10.x / 3.10.3 |
| Hosting | GitHub Pages + Actions | — |

Excluded by default: React, React Three Fiber, Next.js, Tailwind, shadcn/ui, Bootstrap, a
database, auth, SSR, and multiple animation runtimes. Any material change needs an ADR in
`docs/decisions/`. W00's ADR is `docs/decisions/0001-foundation-architecture.md`.

## Module boundaries

```text
src/
├── simulation/      Pure deterministic mechanical model (no DOM, no Three.js)
├── renderer/        Three.js scene, procedural geometry, GLB loading
├── interactions/    Pointer/keyboard controllers that feed the simulation
├── illustrations/   Native SVG technical diagrams
├── chapters/        Chapter composition and narrative state
├── audio/           Web Audio procedural/mechanical sound
├── styles/          Custom CSS (design tokens, editorial layout)
└── main.ts          Application bootstrap
```

Data flow — the simulation is the single source of truth:

```text
User input → Interaction controller → Mechanical simulation → Authoritative state
           → SVG / Three.js / Audio presentation
```

## Simulation and scientific specifications (W01)

Implementation contracts established in W01 (no simulation code yet):

- `docs/architecture/mechanical-model-specification.md` — physical/educational model, constants,
  approximations, limitations.
- `docs/architecture/simulation-contract.md` — authoritative state, units, conventions, API,
  transitions, faults, renderer/audio boundaries.
- `docs/architecture/component-and-geometry-specification.md` — component IDs, 18-row measurement
  data, coaxial groups, layers, unknown geometry and approximation strategy.
- `docs/architecture/scientific-test-plan.md` — formal test IDs; simulation tests are planned.

Authority for mechanical facts: `docs/research/horology/` and `reference-data/` (supplied
research pack, copied verbatim). `src/simulation/gearTrain.ts` (W00 pure helper) is the seed of
the simulation module; extend this architecture, do not add a parallel one.

The model is an **event-driven reduced-order simulation**: phase progression with
`f = 2.5·sqrt(k/i)`, an amplitude envelope, discrete escapement events at centre crossings,
a normalised energy budget (936,000 beats for 52 h typical), gear/hand angles derived from
`tickCount`, and explicit causal fault flags.

## Mechanical simulation principles

- The renderer is a view of the simulation. Animation timelines cannot determine mechanical truth.
- Frame rate cannot determine the watch's timing (fixed timestep or analytic stepping).
- Chapter transitions cannot silently reset relevant mechanical state.
- Different views agree about the current state.
- Physical quantities use documented units; simplified models disclose assumptions.
- Reproducible results for the same physical input; no hiding simulation error with visuals.

Initial target: a simplified manually wound movement with a Swiss lever escapement (crown and
stem, winding mechanism, mainspring and barrel, wheel train, escape wheel, pallet fork, balance
wheel, hairspring, impulse transfer, oscillation, time indication). No automatic winding, date,
chronograph or tourbillon until the core model is validated.

Mathematical research to cover in W01/W03: elastic potential energy, angular displacement and
velocity, torque, gear ratios, rotational inertia, oscillation frequency, friction and damping,
energy transfer, escapement events, accumulated timing error, and an idealised torsional
oscillator for the balance. Distinguish physically accurate relationships, educational
approximations, visual simplifications and unsupported assumptions.

Strategy: analytical gear relationships + deterministic numerical integration + discrete
escapement events (lock/unlock states) + oscillator dynamics + energy accounting + fault states.
Do not trust a generic rigid-body engine to reproduce miniature watch mechanics without
independent validation.

## Rendering strategy

Hybrid: SVG for precise instructional diagrams, Three.js for spatial exploration, Blender for
detailed mechanical assets (GLB/glTF), CSS + GSAP for editorial motion, Web Audio for mechanical
feedback. Not every chapter needs a 3D canvas. Don't build the full engine in W00.

## Motion ownership

| Type | Owner |
|---|---|
| Mechanical motion (gears, escapement, balance, hands) | Simulation |
| Narrative motion (chapter transitions, reveals, camera, annotations) | Motion-design spec + GSAP/CSS |
| Interface motion (hover, press, focus, gestures) | Interaction engineering |

No two animation libraries control the same property. Respect `prefers-reduced-motion`; provide
pause controls; preserve mechanical state during presentation transitions.

## Performance targets

LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 · smooth animation on ordinary laptops · zero unresolved
console errors · WebGL-failure fallback · lazy-load non-essential heavy assets. Targets are
goals, not claims.

## Accessibility

Target WCAG 2.2 AA: semantic HTML, keyboard navigation, visible focus, accessible names,
contrast, alternatives to dragging, screen-reader-compatible explanations, reduced motion, pause
and audio controls, text scaling, responsive layout.

## Deployment

GitHub Pages at https://rehan-abrar.github.io/anatomy-of-time/ using base path
`/anatomy-of-time/` (configured in `vite.config.ts` for production builds). Workflow:
`.github/workflows/deploy.yml` runs `npm ci`, typecheck, unit tests, `vite build`, and deploys
`dist/` with least-privilege permissions. Pages must be enabled in repository settings (Source:
GitHub Actions) by the owner.

## Asset directories

- `assets/blender/` — editable Blender sources
- `assets/models/` — production GLB/glTF
- `assets/illustrations/` — source illustrations
- `assets/audio/` — audio sources
- `public/` — static files copied verbatim by Vite; reference with `import.meta.env.BASE_URL`
  or imported URLs so the `/anatomy-of-time/` base path resolves.
