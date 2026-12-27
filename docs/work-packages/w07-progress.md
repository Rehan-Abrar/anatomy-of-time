# W07 — Working Progress Checkpoint

Live document. Updated after every substantial milestone.

## Current state

| Item | Value |
|---|---|
| Branch | `phase/w07-repair-workshop` |
| Base | `phase/w06-interactive-experiments` @ `a8fff2d` |
| Active task | W07 delivered; awaiting review |
| Status | Complete — PASS |
| Pull request | https://github.com/Rehan-Abrar/anatomy-of-time/pull/8 (draft, stacked on `phase/w06-interactive-experiments`) |

## Completed requirements

| # | Requirement | State |
|---|---|---|
| 1 | Four grounded fault cases | Done — energy, transmission, impulse, rhythm |
| 2 | Diagnosis from evidence, not multiple choice | Done — symptoms, readings, drift, scene; solved only from engine state |
| 3 | Sustained-operation success checks | Done — `sustainedSeconds` per case, simulation time |
| 4 | Slow motion / acceleration safety | Done — reduced-motion test; success checked in simulation time |
| 5 | Direct manipulation + keyboard equivalents | Done — crown, coupling, lever, weights, each with a button or arrow-key route |
| 6 | Three-level optional hints | Done — one at a time, reset on case change |
| 7 | Isolation, reset, no forced completion | Done — separate `WatchEngine` per case; tabs never leak state |
| 8 | Memorable finale | Done — running watch, selectable parts, energy path, pause, non-hacking crown setting |
| 9 | Watchmaker's Notebook design preserved | Done — existing tokens only |
| 10 | No new runtime or backend | Done — no dependency changes |
| 11 | Existing tests green; prototype drag test fixed | Done — 54 + 18 unit, 50 + 13 browser |
| 12 | Editorial and visual refinement | Done — humanizer pass, two recorded visual cycles |
| 13 | Responsive checks | Done — 1920, 1440, 1280, 768, 390 on the production build |
| 14 | Evidence package and completion report | Done — `docs/verification/w07/` |

## Pending requirements

None for W07. W08 has not been started.

## Recently modified files

- `index.html`, `src/experience/main.ts`, `src/experience/w07.css`
- `src/simulation/workshop.ts`, `src/illustrations/scenes/w07.ts`
- `tests/unit/workshop.test.ts`, `tests/e2e/w07.spec.ts`, `tests/e2e/chapters.spec.ts`,
  `tests/e2e/prototypes.spec.ts`
- `tools/w07-shots.mjs`, `tools/w07-perf.mjs`, `tools/w07-prodcheck.mjs`
- `docs/work-packages/w07-repair-workshop.md`, `docs/work-packages/w07-progress.md`
- `docs/verification/w07/`

## Implementation decisions

- Each case is a `WorkshopSession` that owns its own `WatchEngine`, so switching tabs is instant
  and cannot leak state between cases or into the earlier chapters.
- Case 04 uses the engine's existing inertia input (`inertiaFactor` 1.08, about 8% slower) rather
  than a new fault flag; the repair snaps the weights to nominal when they are within
  `INERTIA_SNAP` of the target, so the tolerance is achievable by dragging.
- The rhythm case auto-starts and keeps the balance running so the visitor can compare the
  rhythm with the reference at once; the other three cases start stopped so the evidence is
  readable before acting.
- The coupling and lever keep their drawn position as a transient drag state and fall back if
  the visitor lets go before the threshold; the button equivalent goes straight through the same
  threshold logic so both routes behave alike.
- Narration and symptoms are derived from the snapshot on every frame, so the copy never claims
  a state the engine does not have (for example, "Rhythm: nothing to measure" while the balance
  is at rest).
- The finale advances its own engine only while it is on screen and not paused; the energy path
  is a GSAP timeline that is skipped to its final state under reduced motion.
- The crown setting control calls `setCrownMode('set')` and `setHands(±3600)`; the engine's
  non-hacking behaviour leaves `tickCount` and `budget` untouched.
- The mobile view crops the movement to the fault area per case, and the SVG label size is
  scaled from the viewBox so labels keep the same on-screen size at every zoom.
