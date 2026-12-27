# W06 — Working Progress Checkpoint

Live document. Updated after every substantial milestone.

## Current state

| Item | Value |
|---|---|
| Branch | `phase/w06-interactive-experiments` |
| Base | `phase/w05-editorial-website` @ `71d04a6` |
| Active task | W06 delivered; awaiting review |
| Status | Complete — PASS |
| Pull request | https://github.com/Rehan-Abrar/anatomy-of-time/pull/7 (draft, stacked on W05) |

## Completed requirements

| # | Requirement | State |
|---|---|---|
| 1 | Audit the 21 interaction contracts | Done — `docs/verification/w06/interaction-coverage.md` |
| 2 | Uncontrolled vs controlled energy release | Done — chapter 02 comparison + skip a minute |
| 3 | Gear playground discovery | Done — predict chips, turn counters, full-turn button, shaft side view |
| 4 | Escapement experiment | Done — five-stage stepper, stage-aware drawing, guide ring repaired |
| 5 | Playable rhythm | Done — draggable rim weights, reference oscillator, reset |
| 6 | Two springs distinguished | Done — `#springpair-art` spread |
| 7 | Impulse and energy-loss feedback | Done — amplitude trace, push flash, missing-push caption |
| 8 | Timing error understandable | Done — plain-language drift, in-step / out-of-step caption, labelled acceleration |
| 9 | Ticking becomes time | Done — beat chain + step-one / step-five beats |
| 10 | Movement inspection refined | Done — labelled views, "Whole movement" reset |
| 11 | Meaningful discovery moments | Done — no quizzes, scores, streaks or badges |
| 12 | Direct-manipulation craftsmanship | Done — pointer capture, touch-action, keyboard alternatives, reduced motion |

## Pending requirements

None for W06. W07 has not been started.

## Recently modified files

- `index.html`, `src/experience/main.ts`, `src/experience/w06.css`
- `src/illustrations/scenes/w06.ts`, `src/illustrations/scenes/index.ts`,
  `src/illustrations/scenes/gears.ts`, `src/illustrations/components/index.ts`
- `tests/e2e/w06.spec.ts`
- `tools/w06-shots.mjs`, `tools/w06-perf.mjs`, `tools/w06-prodcheck.mjs`
- `docs/work-packages/w06-interactive-experiments.md`, `docs/work-packages/w06-progress.md`
- `docs/verification/w06/`

## Implementation decisions

- The chapter 02 comparison owns a **separate** `WatchEngine` (not the sandbox), so "Skip a
  minute ahead" can advance a teaching clock without touching the main watch or the sandbox.
- The regulated comparison ticks at the reference 5 beats/s; the bare wheel's discharge stays
  qualitative. Both are labelled a teaching model in a fine note.
- Escapement stepping reuses `manualAdvanceBeat()` so a step costs the same energy as a real
  beat, and the wheel rotates 12° only when the stepper crosses the impulse stage.
- Rim weights are `role="slider"` elements with pointer capture, `aria-valuenow`, and ↑ / ↓
  keyboard steps of 0.02; the radius maps 56 SVG units to the full 0.2 inertia range.
- The reference oscillator is driven analytically at 2.5 Hz from simulation time, so it never
  touches `WatchEngine` state.
- The amplitude trace is a 130-sample ring buffer sampled about every 70 ms from `snapshot()`;
  the push flash is driven by `beatSerial`, never by presentation timers.
- Drift uses graded units (hours / minutes / seconds) and states direction in plain words.

## Latest test results

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run format:check` — pass
- `npm run test` — 54 passing
- `npm run build` — pass
- `npm run test:e2e` — 50 passing (including 9 new W06 tests)

Logs are in `docs/verification/w06/logs/`.
