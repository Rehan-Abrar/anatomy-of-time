---
name: simulation-engineering
description: Engineering rules for the Anatomy of Time authoritative mechanical simulation — state ownership, determinism, units, invariants, event handling, renderer/audio boundaries and verification. Use whenever writing, reviewing or testing simulation code, or connecting views, interactions, gestures or audio to mechanical state.
---

# Simulation Engineering — Anatomy of Time

Authoritative specs: `docs/architecture/simulation-contract.md`,
`mechanical-model-specification.md`, `scientific-test-plan.md`,
`docs/research/horology/09-simulation-contract.md`. Existing boundary: `src/simulation/`.

## Non-negotiable architecture

```text
User input → interaction controller → simulation → authoritative state
           → SVG / Three.js / Audio presentation
```

- The simulation is pure, renderer-independent, deterministic TypeScript (no DOM, no Three.js,
  no GSAP, no timers).
- Animation timelines, frame rate, CSS, scroll or audio callbacks never determine, advance or
  reset mechanical state.
- All views read one authoritative snapshot; presentation may interpolate visually but the
  committed value must match the event exactly.
- No second simulation architecture. Sandboxes/experiments own separate state with explicit reset.

## Units and conventions

- `simTime` seconds; angles unwrapped radians internally (degrees only for display/presentation
  and dial angles); frequencies Hz; offsets seconds; budget dimensionless `[0,1]`.
- Rear/bridge-side view: escape-forward = positive. Escape + → fourth − → third + → centre − →
  barrel + (four sign alternations over four external meshes). Convert signs for front views.
- Nominal constants: 2.5 Hz, 5 beats/s, 30 beats per escape revolution, 12° net escape advance per
  beat, 936,000 beats budget (52 h typical), `1/936000` work per beat, stiffness/inertia factors 1.

## Required state

`simTime`, `referenceTime`, `mode` (wind/set), `crownRotation` (input), `budget`, `tickCount`,
oscillator phase/amplitude/stiffnessFactor/inertiaFactor, escapement `side` (A/B) and `stage`
(lock/unlock/impulse/drop), gear angles derived from `tickCount`, `handOffset`, fault flags,
`status`. See `docs/architecture/simulation-contract.md` for the full field table and transitions.

## Invariants

- Exactly one tick per valid completed escapement event; 30 beats = 360° escape; each completed
  beat toggles side once; stage inspection/recoil never adds ticks.
- No event without energy: a locked train never advances because a render timer fired.
- No negative budget; wind counts only in wind mode and productive direction; reverse winding
  does not discharge.
- Non-hacking: `setCrownMode('set')` and `setHands(delta)` never stop the oscillator, train or
  seconds when powered; they change only the hour/minute offset.
- Gear angles derive from event state (coaxial wheel+pinion share angle); hands derive from gear
  state, not the system clock.
- Positive stiffness increase raises ideal frequency; positive inertia increase lowers it; phase
  stays continuous.
- Missing impulse → amplitude decays → ticks stop. Removing energy stops the driven train.
- Same simulated time → same state regardless of frame rate, step count or pause/resume.

## Implementation guidance

- Event-driven, reduced-order model (phase progression + amplitude envelope + discrete escapement
  events), not a multibody solver.
- Process all crossed events chronologically within a step (fixed step e.g. 1/240 s or analytic
  scheduler); never drop beats on long deltas; cap render work, not simulated beats.
- Normalised educational parameters only; never present them as SI physical measurements.
- `advance(simSeconds)`, `pause()`, `resume()`, `reset()`, `snapshot()` deterministic contract;
  reject non-finite/negative inputs; explicit tab-visibility policy.
- Audio events only from committed beats; mute/aggregate at high speed.

## Verification expectation

Every simulation change runs the tests in `docs/architecture/scientific-test-plan.md`
(Vitest for model, Playwright for integration). Planned tests that are not implemented must stay
marked as planned — never report unrun tests as passing.

## When not to use

Not for visual design, asset modelling or copy. Use `horology` for mechanical truth.
