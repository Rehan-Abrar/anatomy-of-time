# Simulation Contract

Implementation contract for `src/simulation/` (W03+). Source research:
`docs/research/horology/09-simulation-contract.md`, `docs/architecture/mechanical-model-specification.md`.
This specifies interfaces — no simulation code is implemented in W01. The W00 boundary
(`src/simulation/gearTrain.ts`, pure gear-ratio helper) is the seed of this module; extend it, do
not create a parallel architecture.

## Design decision

An **event-driven, reduced-order deterministic model** — not a multibody contact solver. It
preserves exact nominal kinematics and causal relationships for teaching; it is not a virtual
manufacturing test or empirical rate predictor.

## Layering

```text
input / gesture
  → interaction controller (src/interactions, chapter state)
  → simulation (pure TS, no DOM / Three.js / GSAP / timers)
  → authoritative snapshot (immutable)
  → views: SVG diagrams, Three.js scene, DOM labels, Web Audio events
```

Presentation may interpolate visually between committed states but must end exactly on the
committed value. Animation callbacks, CSS, GSAP, scroll or audio never advance state. Sandbox
experiments hold separate state instances with explicit reset; the main watch persists across
chapters.

## State model

```ts
type CrownMode = 'wind' | 'set';
type Status = 'stopped' | 'running';
type PalletSide = 'A' | 'B';
type EscapementStage = 'locked' | 'unlock' | 'impulse' | 'drop';

interface Faults {
  noEnergy: boolean;          // derived/effective when budget <= 0
  disconnectedTrain: boolean; // engagement false: power cannot reach escapement
  missingImpulse: boolean;    // impulse gain zero
  jammedEscapement: boolean;  // unlock disabled
  // oscillator faults are expressed via factors:
  // stiff hairspring => stiffnessFactor > 1; excess inertia => inertiaFactor > 1
  increasedLoss: boolean;     // optional
}

interface OscillatorState {
  phase: number;            // unwrapped radians
  amplitude: number;        // dimensionless normalised envelope, not degrees
  stiffnessFactor: number;  // > 0, baseline 1
  inertiaFactor: number;    // > 0, baseline 1
}

interface SimulationState {
  simTime: number;          // seconds, simulated elapsed
  referenceTime: number;    // seconds, ideal comparison clock
  mode: CrownMode;          // wind / set
  crownRotation: number;    // radians, input accumulator
  budget: number;           // [0,1] normalised remaining barrel work
  tickCount: number;        // integer >= 0 completed escape events
  oscillator: OscillatorState;
  side: PalletSide;         // locked pallet side
  stage: EscapementStage;   // presentational/event phase
  handOffset: number;       // seconds, hour/minute setting offset (set mode only)
  faults: Faults;
  status: Status;
  // gear angles, hands and displayed time are DERIVED (see below)
}
```

Derived values (pure functions of state):

```ts
escapeAngleDeg  = 12 * tickCount                       // equal-half-step approximation
fourthAngleDeg  = -escapeAngleDeg / 10
thirdAngleDeg   = -fourthAngleDeg / 7.5
centreAngleDeg  = -thirdAngleDeg / 8
barrelAngleDeg  = -centreAngleDeg / (88 / 12)
indicatedSeconds = tickCount / 5
secondsDialDeg  = 6 * indicatedSeconds
minutesDialDeg  = 0.1 * (indicatedSeconds + handOffset)
hoursDialDeg    = (indicatedSeconds + handOffset) / 120
frequencyHz     = 2.5 * Math.sqrt(stiffnessFactor / inertiaFactor)
```

Unwrapped internally; apply modulo 360 only at render. `simTime` and `referenceTime` advance
together while unpaused; indicated time comes only from `tickCount`/`handOffset`.

## Units and conventions

- Time: seconds. Angles: radians internally for oscillator phase, degrees in the derived gear/hand
  helpers (documented, converted at the boundary). Frequency: Hz. Offset: seconds. Budget and
  amplitude: dimensionless.
- **Coordinate convention:** rear/bridge-side view; escape-forward positive. Sign pattern over the
  four meshes: escape + → fourth − → third + → centre − → barrel +. A front/dial view flips the
  apparent direction of all rotating parts consistently; never mirror one component alone.
- Constants: `FREQUENCY_HZ = 2.5`, `BEATS_PER_SECOND = 5`, `BEATS_PER_ESCAPE_REV = 30`,
  `ESCAPE_DEG_PER_BEAT = 12`, `NOMINAL_BUDGET_BEATS = 936000`, `WORK_PER_BEAT = 1/936000`,
  `ESCAPE_TO_FOURTH = 10`, `FOURTH_TO_THIRD = 7.5`, `THIRD_TO_CENTRE = 8`,
  `CENTRE_TO_BARREL = 88/12`, `MOTION_WORKS_REDUCTION = 12`.

## Commands (deterministic API)

```ts
wind(delta: number): void;            // wind mode only; productive sign; budget clamped [0,1]; reverse does nothing
setCrownMode(mode: CrownMode): void;  // no reset, no energy change; running watch keeps ticking in set mode
setHands(deltaSeconds: number): void; // set mode only; changes handOffset; 0 extra beats, 0 budget change
setOscillatorFactors(k: number, i: number): void; // finite > 0; preserves phase
setFault(fault: keyof Faults, enabled: boolean): void;
start(): void;                        // labelled virtual nudge when stopped with amplitude 0 (model choice)
advance(simSeconds: number): void;    // reject negative/non-finite; process all events chronologically
pause(): void;                        // freeze simulated time; no state loss
resume(): void;
reset(): void;                        // documented initial state
snapshot(): SimulationSnapshot;       // immutable, renderer-safe view of state + derived values
```

Invalid inputs (negative/NaN/Infinity times or factors) are rejected with a documented error and no
state change.

## Stepping and events

- Integrate phase incrementally (fixed step such as 1/240 s, or analytic event scheduler), detect
  centre crossings within each step, process every crossed eligible event in chronological order,
  and preserve phase continuity. Never drop beats on long deltas; for long fast-forward an
  analytic shortcut is allowed only when equivalent to the detailed model.
- At each eligible crossing: require `budget > 0`, no `missingImpulse`, no `jammedEscapement`, no
  `disconnectedTrain`, amplitude above the engagement threshold and drive available. If eligible,
  perform one event: consume `1/936000` budget, sustain amplitude (nominal gain/loss balance),
  toggle `side`, increment `tickCount`, commit a 12° net step. If not eligible and there is no
  drive, do not tick.
- Oscillator decay: without impulses, amplitude decays deterministically; below threshold the
  train stops and `status → stopped`. `stage` (`locked/unlock/impulse/drop`) is an event-phase view
  for presentational stepping and inspection, never a second source of truth.
- **Pause and visibility:** paused → `simTime` does not advance; a tab-visibility policy is
  explicit (recommended: pause on hidden, resume without catch-up burst). Rendering work is
  capped, not simulated beat counts.
- **Simulation speed:** fast-forward multiplies `advance` input, never alters frequency or event
  logic. Audio is muted/aggregated at high speeds.

## Non-hacking requirement (manufacturer-confirmed)

Pulling the crown to position 2 (`mode = 'set'`) must **not** stop the oscillator, train or small
seconds when the watch is running. `setHands` changes hour/minute offset only. A stopped watch
does not start merely because the crown is pulled.

## Fault semantics

| Fault | Effect | Recovery |
|---|---|---|
| Depleted energy | `budget = 0`: train cannot advance; balance may briefly decay | `wind()` |
| Disconnected transmission | `disconnectedTrain`: power cannot reach escapement; no ticks | clear flag |
| Missing impulse | `missingImpulse`: no impulse energy; amplitude decays; ticks stop | clear flag + `start()` if needed |
| Jammed escapement | `jammedEscapement`: unlock disabled; no ticks or advance | clear flag |
| Stiff hairspring | `stiffnessFactor > 1`: faster rate, hands gain time | tune toward 1 |
| Excess inertia | `inertiaFactor > 1`: slower rate, hands lose time | tune toward 1 |
| Increased losses (optional) | higher damping/energy cost: smaller sustained amplitude or stop | reduce virtual friction |

"Repaired" is derived from the restored state (running and, for rate faults, frequency within
tolerance), never an arbitrary success flag. Repairing one fault does not clear unrelated faults.

## Renderer and audio boundaries

- Renderers receive `snapshot()` (or a render-ready projection) and never mutate state.
  SVG, Three.js, labels and audio read the same numbers.
- Presentation interpolation (e.g. staged beat animation, exploded view, camera) uses
  previous/committed snapshots; total visible displacement agrees with committed events; optional
  recoil cancels to net 12°.
- Audio subscribes to committed beat events (opt-in), distinguishes winding clicks from
  escapement ticks, and is never a timing authority.

## Verification

Tests in `docs/architecture/scientific-test-plan.md` (unit: Vitest; integration: Playwright).
Tests requiring the full simulation are **planned**, not yet executed. W01 only verifies the
existing pure gear helper and the research fixtures.
