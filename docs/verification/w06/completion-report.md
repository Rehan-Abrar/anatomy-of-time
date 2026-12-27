# W06 — Completion Report

**Verdict: PASS**

The six experiment chapters now behave like a watchmaker's bench: the visitor guesses, does
something with their hands, and sees the mechanism answer. Every verification command was run
after the last code change.

## Branch and commits

| Field | Value |
|---|---|
| Branch | `phase/w06-interactive-experiments` |
| Branch point | `71d04a6` on `phase/w05-editorial-website` |
| Commits | `940e78f` feature · `9db38bc` tests and tooling · `cab3cf6` docs · plus the checkpoint commit |
| Pull request | https://github.com/Rehan-Abrar/anatomy-of-time/pull/7 (draft, stacked on `phase/w05-editorial-website`) |

## What changed

| Area | Change |
|---|---|
| Chapter 02 | Bare-spring vs regulated comparison on two separate engines, "Skip a minute ahead" with an explicit teaching-model note, "Rewind both" |
| Chapter 03 | Predict-then-turn chips, completed-turn counters, "Turn it once", shaft side elevation for the compound pair |
| Chapter 04 | Five-stage escapement stepper (Back / Next / Play), stage-aware drawing, guide ring repaired inside the viewBox |
| Chapter 05 | Draggable rim weights (pointer + keyboard), reference oscillator, in-step / out-of-step caption, two-spring comparison spread, "Back to normal" |
| Chapter 06 | Amplitude trace with a threshold line, push flash on the balance, missing-push caption |
| Chapter 07 | Beat chain (5 beats → 1 s → 1 min → 1 h), "Step one beat", "Step five beats" |
| Chapter 08 | Inspect chips labelled for what they show; "Whole movement" reset styled apart |

New files: `src/experience/w06.css`, `src/illustrations/scenes/w06.ts`,
`tests/e2e/w06.spec.ts`, `tools/w06-shots.mjs`, `tools/w06-perf.mjs`,
`tools/w06-prodcheck.mjs`.

## Verification

| Check | Command | Result | Log |
|---|---|---|---|
| Type check | `npm run typecheck` | pass | `logs/typecheck.log` |
| Lint | `npm run lint` | pass | `logs/lint.log` |
| Format | `npm run format:check` | pass | `logs/format-check.log` |
| Unit tests | `npm run test` | 54 passing | `logs/unit-tests.log` |
| Production build | `npm run build` | pass | `logs/build.log` |
| Browser tests | `npm run test:e2e` | 50 passing (41 before + 9 new) | `logs/e2e-tests.log` |

Browser tests also passed on the production build served at
`http://localhost:4180/anatomy-of-time/` (`tools/w06-prodcheck.mjs`): HTTP 200 at 1920, 1440,
1280, 768 and 390 with no horizontal overflow and no console errors.

## Evidence package

| File | Contents |
|---|---|
| `interaction-coverage.md` | Audit of all 21 contracts: 9 strengthened, 2 delivered new, 5 delivered, 2 partial, 3 planned |
| `interaction-evidence.md` | What each new interaction does and which test proves it |
| `visual-review.md` | Two browser refinement cycles, the six issues found and fixed, mobile and production checks |
| `learning-review.md` | Objective-by-objective review (L1–L8) and the editorial (humanizer) pass |
| `performance.json` | 60.2 fps in the running watch, 144 ms DOMContentLoaded, 203 kB of built assets, viewport checks |
| `screenshots/` | 24 captures: desktop per chapter, mobile per chapter, key states |
| `logs/` | Raw output of every verification command |

## Limitations

- `CH07-02`, `CH07-03` and `CH08-03` from the interaction specification remain planned for a
  later work package; they were outside the W06 brief.
- `CH02-03` (the click as a one-way catch) is explained in copy and implied by increment-only
  winding, with no separate ratchet-click demonstration.
- `CH04-02` remains the lift-the-catch demo rather than a free-running wheel; that is the
  chapter's teaching point.
- Performance numbers are a 3-second sample on one desktop machine through headless Chrome, not
  a field measurement.
- Two verification runs flaked on tests that pointer-drag a control while another animation is
  running; the W06 drag test now pauses the oscillation first, and the pre-existing prototype
  drag test flaked once under parallel load and passed on re-run.
