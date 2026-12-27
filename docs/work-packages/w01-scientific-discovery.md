# W01 — Research Integration, Scientific Specification and Educational Experience

## Scope

Integrate the supplied horology research archive, validate its internal consistency and produce
implementation-ready scientific, educational and interaction contracts. No final art direction,
production frontend, final mechanical assets, full simulation or chapter implementation.

## Inputs

- `anatomy-of-time-research-v2.zip` (20 files: 16 Markdown + 4 JSON datasets).
- W00 foundation at `a0c0ba8` (governance, architecture, skill router, tests).
- Shared skill library at `D:/Projects/Geekistan/skills` (read-only during W01).

## Dependencies

- External research pack (supplied).
- Node 24 / npm 11 for verification.
- W00 toolchain (Vitest, Playwright, ESLint, Prettier, Vite).

## Assigned skills (lead + supporting)

- Lead authority: supplied horology research, project architecture, audience requirements.
- Project skills created: `horology`, `explorable-pedagogy`, `simulation-engineering`,
  `mechanical-illustration`.
- Supporting external skills consulted by role (interaction/a11y guidance only): Emil Kowalski
  skills, UI/UX Pro Max, Anthropic `skill-creator`; no broad design-reference discovery (belongs
  to W02). Inactive: Oil UI, Taste, frontend-design, impeccable, unslop, Three.js/Blender/GSAP
  implementation skills, motion, shadcn.

## Implementation requirements

- Extract archive outside repo; preserve existing README; integrate into
  `docs/research/horology/` and `reference-data/`; ignore the ZIP without ignoring extracted
  research.
- Read every document and dataset completely; validate JSON and arithmetic.
- Produce product docs (`docs/product/`): audience profile, learning objectives, visitor journey,
  chapter specifications, interaction specifications, scope priorities.
- Produce architecture docs (`docs/architecture/`): mechanical model specification, simulation
  contract, component & geometry specification, scientific test plan.
- Create project-specific skills and update router.
- Maintain provenance categories and record unresolved questions.
- Preserve W00 architecture and regression suite; no second simulation architecture.

## Acceptance criteria

- [x] 20 archive files extracted; no unexpected/empty/executable files; all JSON valid.
- [x] All research documents and datasets read completely.
- [x] Gear, frequency and timing values independently recomputed and matched.
- [x] Crown operating modes and non-hacking behaviour verified against S02.
- [x] Conflicts identified and documented; no silent unsupported choices.
- [x] 8 chapters with objectives; 21 interaction contracts with all required fields.
- [x] Audience 13–18 constraints encoded; no algebra required in default path.
- [x] Simulation contract defines authoritative state, units, conventions, transitions, faults,
      render/audio boundaries.
- [x] Component IDs, dimensions, coaxial groups, layers and unknowns documented.
- [x] Scientific test plan is formal, marks simulation tests as planned.
- [x] Custom skills created and router updated.
- [x] Project docs updated (AGENTS/PRODUCT/ARCHITECTURE/DESIGN/log/provenance).
- [x] Regression checks pass (typecheck, lint, format:check, test, build, test:e2e).
- [x] ZIP ignored; research preserved verbatim; README preserved.
- [x] W02 not started; no production UI/assets/simulation created.

## Verification commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm run test:e2e
```

## Evidence

`docs/verification/w01/` — research-integration-report, calculation-verification,
unresolved-questions, completion-report.

## Known limitations

- Simulation tests are planned, not executed (no simulation yet).
- Exact geometry, torque curves and oscillator physical parameters remain unknown (documented).
- No usability testing yet; scheduled for W06+/W10.

## Outstanding decisions

- Visibility-change pause policy and audio aggregation thresholds (W03).
- Final art direction (W02).

## Completion classification

See `docs/verification/w01/completion-report.md`.
