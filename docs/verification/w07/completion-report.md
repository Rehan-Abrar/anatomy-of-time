# W07 — Completion Report

**Verdict: PASS**

Chapter 08 is now a watchmaker's workshop: four stopped watches, each with one fault the visitor
has to find from evidence and put right by working the movement. The chapter closes with the
restored watch running as one complete machine. Every verification command was run after the
last code and copy change.

## Branch and commits

| Field | Value |
|---|---|
| Branch | `phase/w07-repair-workshop` |
| Branch point | `a8fff2d` on `phase/w06-interactive-experiments` |
| Commits | `6161a34` workshop and finale · `d48b2d6` tests and tooling · docs commit contains this report |
| Pull request | https://github.com/Rehan-Abrar/anatomy-of-time/pull/8 (draft, stacked on `phase/w06-interactive-experiments`) |

## What changed

| Area | Change |
|---|---|
| Workshop | Four tabs, four fault cases on separate `WatchEngine` sessions: out of energy, broken link (coupling), missing push (impulse lever), racing the clock (rim weights) |
| Diagnosis | Live readouts (energy, balance swing, beats, rhythm), state-derived symptoms, projected daily drift, three-level optional hints, status line, success card with next case / try again |
| Direct manipulation | Drag the crown in a circle to wind; drag the coupling into mesh; drag the impulse lever onto the wheel; drag the rim weights radially — each with pointer capture and a keyboard or button equivalent |
| Simulation | New `src/simulation/workshop.ts` (`WorkshopSession`, `scenarioCriteriaMet`, drift calculation); success requires real engine state held for a sustained simulated window |
| Scene | New `src/illustrations/scenes/w07.ts` with the workshop movement and the finale watch, original procedural SVG |
| Finale | Restored watch running: selectable parts, replayable GSAP energy path, pause/resume, crown pull/push with hour setting that never stops the small seconds, closing paragraph |
| Styles | New `src/experience/w07.css` on the existing Watchmaker's Notebook tokens; focused mobile viewBox per case and label scaling to keep labels readable at any zoom |
| Tests | 18 new unit tests; 13 new browser tests; chapter 08 and prototype tests updated; prototype crown drag stabilised by scrolling the control into view before measuring |

New files: `src/simulation/workshop.ts`, `src/illustrations/scenes/w07.ts`,
`src/experience/w07.css`, `tests/unit/workshop.test.ts`, `tests/e2e/w07.spec.ts`,
`tools/w07-shots.mjs`, `tools/w07-perf.mjs`, `tools/w07-prodcheck.mjs`.

## Verification

| Check | Command | Result | Log |
|---|---|---|---|
| Type check | `npm run typecheck` | pass | `logs/typecheck.log` |
| Lint | `npm run lint` | pass | `logs/lint.log` |
| Format | `npm run format:check` | pass | `logs/format.log` |
| Unit tests | `npm run test` | 72 passing (54 before + 18 new) | `logs/unit.log` |
| Production build | `npm run build` | pass | `logs/build.log` |
| Browser tests | `npm run test:e2e` | 63 passing (50 before + 13 new) | `logs/e2e.log` |

Browser checks also passed on the production build served at
`http://localhost:4180/anatomy-of-time/` (`tools/w07-prodcheck.mjs`): HTTP 200 at 1920, 1440,
1280, 768 and 390; no horizontal overflow; no console errors; workshop case 01 and case 04
solved on every viewport; finale small seconds advancing on every viewport.

## Evidence package

| File | Contents |
|---|---|
| `interaction-coverage.md` | Audit of all 21 contracts: 3 delivered new in W07, 1 rebuilt, 1 extended, 8 strengthened in W06, 6 delivered earlier, 2 partial with justification |
| `interaction-evidence.md` | Each new interaction, its success rule and the test that proves it |
| `visual-review.md` | Two browser refinement cycles with the ten findings and fixes, responsive and production checks |
| `learning-review.md` | Objective-by-objective review (L1–L8) and the humanizer-style editorial pass |
| `performance.json` | 60.1 fps in the running workshop, 60.2 fps in the running finale, page metrics, 241 kB of built assets, production viewport checks |
| `screenshots/` | 50 captures: 5 viewports × 10 workshop and finale states |
| `logs/` | Local, git-ignored raw output of every verification command (as in W05 and W06) |

## Limitations

- No teenage visitor testing was run. The reading-level and learning claims are a reviewer's
  assessment against the project's skills and specifications.
- The jam variant mentioned as optional in `CH07-03` is not modelled; the three faults cover
  energy, connection and impulse (see `interaction-coverage.md`).
- The crown setting control in the finale has pull/push and ± 1 hour buttons but no dedicated
  "reset hands" button; resetting the finale pushes the crown in and re-winds.
- Performance figures are three-second samples on one desktop machine through headless Chrome,
  not field measurements.
- Two pre-existing timing-sensitive browser tests flaked once under parallel load during this
  work package (`chapters.spec.ts` deep-link test and the chapter 02 comparison test) and each
  passed on re-run and in the final full run; neither was modified.
- The W07 screenshots and logs show the state after the final copy pass; the development log and
  provenance rows were updated with them.
