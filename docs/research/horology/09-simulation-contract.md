# Implementation contract — a small deterministic educational simulation

## Decision

Implement an event-driven, reduced-order model, not a full multibody contact solver. It is sufficient to convey accurate causal relationships to teens and preserve exact nominal kinematics. The model is not a virtual manufacturing test or an empirical rate predictor. Advanced geometric contact can be added only after actual geometry evidence is available.

### Shared state

| State | Type/units | Meaning |
|---|---|---|
| simTime | seconds | model elapsed time, independent of wall time |
| referenceTime | seconds | ideal comparison clock, advances with simTime |
| mode | wind / set | crown engagement |
| budget | [0,1] | remaining normalised barrel work |
| tickCount | integer >=0 | completed valid escape events |
| phase | unwrapped radians | oscillator phase |
| stiffnessFactor, inertiaFactor | positive dimensionless | 1 at reference |
| amplitude | dimensionless | reduced-model swing magnitude; not degrees unless explicitly scaled |
| side | A/B | locked pallet side |
| stage | lock/unlock/impulse/drop | presentational state based on event phase |
| handOffset | seconds | independent hour/minute setting offset |
| faults | flags/parameters | changes in causal state |
| status | stopped/running/unregulated | mode of experiment |

Use explicit immutable snapshots or single source of truth. Avoid state duplication between chapters, renderer, audio and controls. Sandbox experiments have independent state with clear reset/return; main movement persists. No real-clock substitution for indicated watch time.

## Nominal time and energy budget

52 h * 3600 * 5 = 936,000 nominal beats. Choose a normalised work debit of `1/936000` per completed beat in the reference scenario. At baseline, this calibrates full-wind reserve to 52 h; use tolerance for floating-point accumulation. Prefer accumulating exact integer nominal work credits or robust bounds. This is an educational calibration, not a measured mainspring energy curve. If friction or frequency changes, a per-beat budget yields an illustrative changed reserve, not a real estimate. Winding increments budget in a bounded way with a chosen virtual gesture gain; no claims about number of real crown turns. One may present remaining nominal run time `budget*52h` only as a baseline estimate, not as a guarantee under modified parameters.

## Reduced oscillator and escapement

An acceptable first implementation uses phase progression with `f=2.5*sqrt(k/I)` and a separate amplitude envelope. Choose deterministic, dimensionless decay/loss and impulse gain parameters, document their values as educational, and keep baseline amplitude stable through a nominal gain/loss balance. At each eligible centre-crossing, evaluate energy, engagement, and amplitude threshold; process an unlock/impulse/drop event if permitted. Each successful event consumes budget once, maintains amplitude via the impulse model, toggles side and commits a net step. Free oscillation decays without impulses; when below an explicit model threshold, stop; never advance a locked train because a render timer fired. Phase alone may continue briefly while the oscillator visibly decays. A stopped state may require a virtual start nudge if needed; clearly label it as a model choice.

To avoid fake events on restart or changing frequency, integrate phase incrementally, detect crossings within each step, process all crossed events in chronological order and preserve phase continuity. A fixed timestep (e.g. 1/240 s as an engineering choice) or analytical event scheduler can be used. Do not drop events during frame delays. Cap rendering work, not simulated beat counts; for long fast-forward use an analytic nominal shortcut only when it is equivalent to the detailed model. Explicitly handle visibility changes (pause/resume policy), step boundaries, and input changes. Determinism tests compare equal simulated time and same initial state.

For visual playback of each beat, use a stage interpolation around the event and make the total displacement exactly agree with the committed event. A simple staged animation may hold, unlock, advance and relock; optional recoil must cancel in net displacement. Keep previous/next stage in an inspection sandbox or a snapshot/replay controller to avoid accidental double debit or tick. Do not allow a paused simulation to advance from animation completion callbacks.

## Gear/hand derivation

Choose escape-forward positive in the common rear-view coordinate. `escapeDeltaDegrees = 12*tickCount` (equal-half-step model); fourth = `-escape/10`; third = `-fourth/7.5`; centre = `-third/8`; barrel = `-centre/(88/12)`. Include phase interpolation only as a view of the same event, not a second source of truth. Angle offsets for meshing may be stored separately. Convert signs for front-view display. Nominal indicated elapsed seconds = `tickCount/5`. Dial seconds = indicated * 6, minutes = (indicated + handOffset)*0.1, hours = (indicated + handOffset)/120. Keep angles unwrapped until render. If changing the actual gear train in an advanced sandbox, derive the hands from that train rather than the nominal tick formula.

## Inputs and faults

- `wind(delta)`: productive direction and wind mode only; clamp budget; reverse rotation does not subtract budget.
- `setCrownMode(mode)`: no automatic reset, no energy change.
- `setHands(deltaSeconds)`: set mode only, affects minute/hour offset, not seconds or train; S02 p.18 confirms non-hacking time setting. A running watch continues ticking in set mode; do not freeze the oscillator or budget consumption.
- `setOscillatorFactors(k,i)`: positive finite values, preserve phase.
- `setFault(fault)`: consistent causal effects; disconnected drive blocks energy input; no impulses allow decay; jam blocks successful release; no spring energy stops driven train.
- `advance(simSeconds)`, `pause()`, `resume()`, `reset()`, `snapshot()`: deterministic contract, valid inputs, no duplicate tick. Do not let real-world time elapse during explicit pause.

The unregulated spring and manual catch playground can be separate qualitative models; no exact uncontrolled speed is known. Repair scenarios should use explicit model states (see 11), not arbitrary success flags.

## Audio / rendering

Use audio events from completed beats, with opt-in sound and realistic distinction between winding clicks and escapement sounds. At high simulation speeds, mute or aggregate audio instead of queuing thousands of clicks. Never use audio as a timing authority. Renderers read snapshots; GSAP handles editorial motion only. Use consistent numbers in SVG, 3D and labels. Verify with 12 before production integration.
