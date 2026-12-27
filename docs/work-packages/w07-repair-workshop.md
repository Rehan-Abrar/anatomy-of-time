# W07 — The Watchmaker's Workshop and the Running Finale

## Objective

W06 made the experiments teach. W07 turns the last chapter into a bench: four stopped watches,
each with one fault to find from evidence rather than from a list of answers, and an ending that
shows the restored watch as a complete machine. The visitor leaves having diagnosed faults with
their hands and having seen how the parts they have met since chapter 01 work together as one
system.

## Inputs and dependencies

- W06 HEAD `a8fff2d` on `phase/w06-interactive-experiments` (branch point for this work).
- `docs/product/interaction-specifications.md` — `CH07-01`, `CH07-02`, `CH07-03`, `CH08-01`,
  `CH08-03`, plus the audit in `docs/verification/w06/interaction-coverage.md`.
- `docs/product/learning-objectives.md` (L1–L8), `docs/product/visitor-journey.md`,
  `docs/product/chapter-specifications.md`, `docs/product/scope-priorities.md`.
- `docs/architecture/mechanical-model-specification.md`, `simulation-contract.md`.
- `docs/research/horology/00-START-HERE.md` and the non-hacking crown note (S02 p.18).
- Project skills `horology`, `simulation-engineering`, `mechanical-illustration`,
  `explorable-pedagogy`; external `humanizer`, `unslop`, `emilkowalski`, `impeccable` guidance.

## Requirements delivered

| # | Requirement | Delivered as |
|---|---|---|
| 1 | Roughly four scientifically grounded fault scenarios | Case 01 out of energy (empty mainspring), case 02 broken link (coupling out of mesh), case 03 missing push (impulse lever lifted off the escape wheel), case 04 racing the clock (rim weights set too far out, slow balance, projected daily loss) |
| 2 | Genuine diagnosis through observable evidence, not multiple choice | Symptoms list, live readings, drift projection and the scene itself; the visitor repairs by working the mechanism, and each case is solved only when the `WatchEngine` state shows sustained running |
| 3 | Success derived from real simulation state with sustained-operation checks | `WorkshopSession.solved` requires the success criteria in `scenarioCriteriaMet` held for a continuous window (`sustainedSeconds`), measured in simulation time, not animation time |
| 4 | Works under slow motion and acceleration | The workshop advances with the same simulation step as everything else; success is checked against the engine, and the reduced-motion run is covered by a browser test |
| 5 | Direct manipulation with pointer capture and keyboard equivalents | Drag the crown in a circle to wind, drag the coupling into mesh, drag the impulse lever onto the wheel, drag the rim weights radially; every one has a button or arrow-key alternative |
| 6 | Progressive optional hints (3 levels) | "Give me a hint" reveals one hint at a time; hints reset when the case changes or is reset |
| 7 | Scenario isolation, reset and no forced completion | Every case owns its own `WorkshopSession` and `WatchEngine`; switching tabs never leaks state; "Reset this case" restores it; cases can be visited in any order and none gates the finale |
| 8 | Memorable interactive finale | The restored watch runs: select spring, gears, escapement, balance or hands; play the energy path; pause and resume; pull the crown out to set the hands while the small seconds keeps stepping |
| 9 | Preserve the Watchmaker's Notebook design | Existing tokens and components only; new styles in `src/experience/w07.css` |
| 10 | No new runtime, backend or dependency | No package changes; GSAP is the existing presentation runtime |
| 11 | Keep existing tests green and fix the flaky prototype drag test | 54 unit tests unchanged and passing; 50 existing browser tests pass; the prototype crown-drag test scrolls the control into view before measuring |
| 12 | Humanizer-style editorial pass and two browser visual refinement cycles | Recorded in `docs/verification/w07/learning-review.md` and `visual-review.md` |
| 13 | Responsive checks at 1920, 1440, 1280, 768 and 390 | `tools/w07-prodcheck.mjs` against the production build: HTTP 200, no overflow, no console errors |

## Constraints honoured

- **Scientific truth:** every fault is one the model already supports (`missingImpulse`,
  `disconnectedTrain`, empty budget, inertia outside tolerance) and the constants come from
  `constants.ts`; no new physical constants were invented. Case 04 states a projected daily rate
  and flags it as a model.
- **State isolation:** each case has its own engine; the finale has its own engine and never
  reads the workshop state. The earlier experiments are untouched.
- **Simulation independence:** the presentation reads `snapshot()` and drives only presentation
  GUIs; the fault, wind, connection, impulse and inertia changes go through the engine API.
- **Non-hacking:** pulling the crown sets only hour and minute hands; the balance, train and
  small seconds keep running and the beat counter keeps advancing.
- **Accessibility:** real buttons with `aria-pressed`, `role="slider"` weights with
  `aria-valuenow`, pointer capture, `touch-action`, visible focus, `prefers-reduced-motion`
  handling for the energy path and transitions.
- **Copy:** Level B visitor copy, no jargon such as "hack", no quiz wording, no score.

## Out of scope

A fifth fault case, chapter 08 free-exploration layers (covered by the finale and earlier
chapter), Blender/GLB assets, any new chapter, any new dependency or animation runtime.

## Deliverables

- `src/simulation/workshop.ts`, `tests/unit/workshop.test.ts`
- `src/illustrations/scenes/w07.ts`, `src/experience/w07.css`
- `index.html` chapter 08 section, `src/experience/main.ts` wiring
- `tests/e2e/w07.spec.ts`, updated `tests/e2e/chapters.spec.ts` and `tests/e2e/prototypes.spec.ts`
- `tools/w07-shots.mjs`, `tools/w07-perf.mjs`, `tools/w07-prodcheck.mjs`
- `docs/verification/w07/` (evidence package)

## Verification commands

```
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run test:e2e
npm run build
```

## Completion class

Complete — PASS. See `docs/verification/w07/completion-report.md`.
