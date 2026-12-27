# W02 Completion Report

Branch: `phase/w02-art-direction` (stacked draft PR against `phase/w01-scientific-discovery`).
Status: **complete — awaiting owner direction choice**. Not merged, not finalised.

## Verification summary

| Gate | Command | Result | Log |
|---|---|---|---|
| Type check | `npm run typecheck` | pass | `logs/typecheck.txt` |
| Lint | `npm run lint` | pass | `logs/lint.txt` |
| Format | `npm run format:check` | pass after Prettier over W02 files | `logs/format-check.txt` |
| Unit tests | `npm run test` | 20 passed (2 files) | `logs/unit-tests.txt` |
| Production build | `npm run build` | pass, 5 HTML pages emitted | `logs/build.txt` |
| Browser tests | `npm run test:e2e` | 19 passed (24.4 s), no console errors | `logs/e2e-tests.txt` |
| Responsive measurement | live DOM `scrollWidth === clientWidth` at 1920, 1440, 1280, 768, 390 | 0 pages with horizontal overflow | `logs/` + `responsive-*.png` |

All gates were executed on this branch after the final edits (formatting included). Nothing is
reported as passed without a log.

## A — What was built

Three complete browser-rendered prototype directions, each with five comparable scenes and one
shared simulation layer:

- **A · The Watchmaker's Notebook** — `/prototypes/notebook/`
- **B · The Museum of a Second** — `/prototypes/museum/`
- **C · Mechanical Playground** — `/prototypes/playground/`
- **Dev-only index** — `/prototypes/`

Each prototype has real interaction evidence under `docs/verification/w02/<slug>/`:
`desktop.png`, `winding.png`, `gears.png`, `escapement.png`, `mobile.png`,
`responsive-{1920,1280,768}.png`, and `interaction-evidence.md`.

## B — Editorial voice and Humanizer integration

- `docs/product/editorial-voice.md` written: reader, voice rules, banned moves, sentence craft,
  naming conventions, worked before/after edits.
- External skill `humanizer` (MIT, revision `772ddef05eac`, package v5.0.2) cloned into the shared
  library and registered: `docs/skills/inventory.md`, `routing-matrix.md`,
  `conflict-resolution.md`, `.agents/skills/skill-router/SKILL.md`, `AGENTS.md`.
- Position fixed in the pipeline: `explorable-pedagogy` decides what copy must teach; `humanizer`
  performs the final pass on how it reads; it never strips a required scientific qualifier.
- Coverage: all visitor-facing copy in all three prototypes received one pass; 7 worked edits
  recorded in the voice doc. No claims, numbers or controls were changed by the pass.
- No scripts or installers from the skill were executed.

## C — Direction A (Notebook)

Concept, tokens, scenes and two critique/refinement cycles in
`docs/design/direction-a-notebook.md`. Key refinements: removed colliding in-drawing labels, fixed
crown knob rotation to use an SVG transform, enlarged drawing labels below 560 px, removed a
structural closing sentence.

## D — Direction B (Museum)

`docs/design/direction-b-museum.md`. Key refinements: redrew the closed case-back with rim,
screws and engraving; enlarged the object stage; rewrote jargon ("cell", "in mesh") and passive
copy.

## E — Direction C (Playground)

`docs/design/direction-c-playground.md`. Key refinements: removed colliding labels, repositioned
the sticker clear of the case, enlarged mobile drawing labels, aligned winding/catch copy with the
other directions.

## F — Shared simulation layer

- `src/prototypes/shared/model.ts`: nominal constants, `gearPair`, `escapeAngleDegrees`,
  `WindingModel`, `EscapementModel`. Scaled beat cost `1/600` documented as prototype-only.
- `tests/unit/prototypeModel.test.ts`: 16 tests (unit suite total 20).
- Shared `ui.ts`, `svg.ts`, `proto-bar.css` helpers used by all three directions.

## G — Functional corrections made during review

- All three escapement step handlers no longer force the catch closed: stepping with the catch
  unchecked correctly produces no tick. Regression asserted in `tests/e2e/prototypes.spec.ts`.
- Favicon links added to all prototype HTML to remove a 404 console error.
- Notification: the earlier e2e assertion that expected a shared heading string was corrected —
  playground uses its own headline.

## H — Comparison and recommendation

`docs/verification/w02/comparison.md` scores all three against the W02 priority weights and
carries **one** recommendation: **Direction A · Notebook**, with two additive borrowings from B
(role-colour key and dark escapement panel). `DESIGN.md` remains provisional.

## I — Evidence integrity

- Screenshots were produced by Playwright in system Chrome from the running dev server; image
  files were opened and reviewed before the related fixes.
- The responsive pass measured overflow from the live DOM; it did not rely on visual inspection
  alone.
- Test and build logs are the raw command output saved to `docs/verification/w02/logs/`.
- Not measured in W02: automated contrast ratios, physical-device touch, screen-reader software
  output, and audio (not implemented). These are not claimed.

## J — Skill orchestration record

| Task | Lead | Supporting | Outcome |
|---|---|---|---|
| Editorial voice | `humanizer` | `explorable-pedagogy` (project) | voice doc; 7 edits |
| Art-direction framing | `oil-ui` | `taste-skill`, `ui-references` | three distinct directions |
| Prototype production | `frontend-design` | `mechanical-illustration` (project), `emil-design-eng` | shared-layer prototypes |
| Simulation wiring | `simulation-engineering` (project) | `horology` (project) | deterministic models, 16 unit tests |
| Verification | `webapp-testing` | `explorable-pedagogy` (project) | e2e suite, screenshots, logs |

Inactive as planned: shadcn, React/R3F/RN, WebXR, Motion runtime, Three.js/GSAP implementation
skills (the prototypes are SVG-only and animation-free).

## K — Next gate

Awaiting the project owner's choice of direction. On confirmation: finalise `DESIGN.md`, promote
the chosen prototype and archive the other two, then begin W03. **W03 has not been started.**
