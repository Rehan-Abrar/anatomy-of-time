# W06 — Interactive Experiments, Deepened

## Objective

W05 delivered a complete, well-written site whose experiments worked. W06 makes those
experiments teach. Every chapter's interaction is turned from a control panel into a tactile
cause-and-effect moment: the visitor predicts, acts with their hands, and sees immediately what
the mechanism did and why.

No new chapters, no redesign of the site, no new runtime, no changes to the simulation's
authority. Only the six experiment chapters (02–07) and their copy are in scope.

## Inputs and dependencies

- W05 HEAD `71d04a6` on `phase/w05-editorial-website` (branch point for this work).
- `docs/product/interaction-specifications.md` (21 contracts, CH01-01 … CH08-03).
- `docs/product/learning-objectives.md` (L1–L8), `docs/product/editorial-voice.md`.
- `docs/architecture/mechanical-model-specification.md` and `simulation-contract.md`
  (source of every physical statement and constant).
- `.agents/skills/horology/`, `.agents/skills/explorable-pedagogy/`,
  `.agents/skills/simulation-engineering/`, `.agents/skills/mechanical-illustration/`,
  external `humanizer` (editorial refinement of visitor-facing copy).

## Requirements delivered

| # | Requirement | Delivered as |
|---|---|---|
| 1 | Audit the 21 interaction contracts | `docs/verification/w06/interaction-coverage.md` — every contract classified Delivered / Strengthened / Planned, with evidence |
| 2 | Uncontrolled vs controlled energy release | Chapter 02 two-card comparison: bare spring (empties in ~1 s) beside the same charge held by an escapement and balance; "Skip a minute ahead" advances only the teaching clock |
| 3 | Gear playground discovery | Predict-then-turn chips (`aria-pressed`), 4:1 readout with a "Turn it once" full-turn control, completed-turns counters, wheel-and-pinion side elevation (`#compound-shaft-art`) whose two dots share one shaft, full compound train |
| 4 | Escapement experiment | Five-stage stepper (locked → unlocking → impulse → drop → locked other side) with Back / Next step / Play, stage-aware illustration (engaged stone, fork, impulse arrow) and a repaired guide ring that no longer leaves the viewBox |
| 5 | Playable rhythm | Rim weights on the balance are dragged directly with the pointer (keyboard ↑/↓ in 0.02 steps); a reference oscillator swings beside the balance; "Back to normal" resets; frequency and drift update live |
| 6 | Two springs distinguished | `#springpair-art` — mainspring in its barrel (brass, winds down as energy is spent) beside the hairspring and balance (teal, tightens and relaxes); each label states its job |
| 7 | Impulse and energy-loss feedback | Chapter 06 amplitude trace (130-sample ring buffer) showing the saw-tooth of pushes and the fall without them, a push flash on the balance, and a trace caption that changes when the push is missing |
| 8 | Timing error understandable | Drift is stated in plain time ("loses about 3 minutes a day"), the reference coil shows in-step / out-of-step, and the accelerated skip is labelled as a teaching model |
| 9 | Ticking becomes time | Chapter 07 beat chain: five pips → 1 second, seconds bar → 1 minute, minutes bar → 1 hour, linked to "Step one beat" / "Step five beats" |
| 10 | Movement inspection refined | Inspect chips labelled for what they show, a dashed "Whole movement" reset, and layer / part controls that keep the checked state visible |
| 11 | Meaningful discovery moments | Prediction chips, the comparison reveal, the stepper, and the trace — all without quizzes, scoring, streaks or badges |
| 12 | Direct-manipulation craftsmanship | Pointer capture on the rim weights and the crown drag, `touch-action: none`, ≥44 px hit targets, keyboard alternatives for every pointer action, reduced-motion block for the new animations |

## Constraints honoured

- Watchmaker's Notebook art direction, palette and typography unchanged; new pieces use the
  existing component and motion colours.
- Scientific truth: no new constants were invented. The comparison, reference oscillator and
  target line are labelled as teaching models.
- State isolation: the chapter 02 comparison owns a separate `WatchEngine`; it never touches the
  main watch or the sandbox.
- Simulation remains renderer-independent; the presentation layer only reads `snapshot()`.
- Non-hacking time setting: nothing in W06 stops the balance or train.
- Accessibility: every new control is a real button or an ARIA slider with `aria-valuenow`;
  new animation is disabled under `prefers-reduced-motion`.

## Out of scope

W07 repair workshop, `CH07-03` optional fault variants, `CH08-03` crown push/pull time setting,
any new chapter, any new dependency or animation runtime.

## Deliverables

- `src/experience/w06.css`
- `src/illustrations/scenes/w06.ts`
- changes to `index.html`, `src/experience/main.ts`, `src/illustrations/components/index.ts`,
  `src/illustrations/scenes/index.ts`, `src/illustrations/scenes/gears.ts`
- `tests/e2e/w06.spec.ts` (9 browser tests)
- `tools/w06-shots.mjs`, `tools/w06-perf.mjs`, `tools/w06-prodcheck.mjs`
- `docs/verification/w06/` — interaction coverage, interaction evidence, visual review,
  learning review, performance, logs, screenshots, completion report

## Verification commands

`npm run typecheck` · `npm run lint` · `npm run format:check` · `npm run test` ·
`npm run build` · `npm run test:e2e`

Logs: `docs/verification/w06/logs/`.

## Completion class

PASS — see `docs/verification/w06/completion-report.md`.
