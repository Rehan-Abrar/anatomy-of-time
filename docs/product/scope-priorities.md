# Scope Priorities

Classifies features so later work packages can avoid excessive complexity. Sources:
`docs/research/horology/00-START-HERE.md`, `10-interaction-storyboard.md`,
`11-faults-and-diagnostics.md`; W01 brief.

## Essential educational experience (must ship)

| Feature | Chapter | Notes |
|---|---|---|
| Winding (crown, barrel, spring, click) | 02 | Drag or keyboard/button; bounded; reverse does not discharge. |
| Stored energy and uncontrolled-release comparison | 02 | Separate qualitative sandbox. |
| Gear transmission (speed/direction, compound pairs) | 03 | Toy 40:10 pair + real train reveal. |
| Escapement (lock/unlock/impulse/drop) | 04 | Step/scrub/slow; both locking sides; symbolic fallback. |
| Oscillation (stiffness, inertia) | 05 | Two compare states + beat count; no forced maths. |
| Energy feedback loop | 06 | Impulse off/on; decay and restart. |
| Time display (hours, minutes, small seconds) | 03/08 | Derived from simulated state, never system clock. |
| Connected final movement | 08 | All subsystems coherent; pause/resume; reset. |
| Simplified repair workshop | 07 | At least two faults in the default journey: depleted energy and wrong frequency. |
| Accessible controls and alternatives | all | Keyboard, buttons, reduced motion, pause, opt-in audio. |
| Mechanically consistent model | all | One authoritative simulation; provenance labels. |

## High-value enhancements (planned, may follow core)

- Exploded / X-ray / layer view.
- Slow-motion tick inspection and snapshot replay.
- Energy-path tracing through barrel → train → escapement → oscillator.
- Additional repair faults (disconnected transmission, missing impulse, jammed escapement).
- Optional sound: distinct winding clicks vs escapement ticks.
- Reference clock comparison and projected seconds/day drift view.
- Crown push/pull demonstration of non-hacking setting (optional inspect mode).

## Optional advanced exploration (for curious older visitors)

- Detailed regulation factors and formula panel (`f = 2.5·sqrt(k/i)`).
- Timing-error / drift charts computed from simulator events.
- Advanced geometry inspection and the 18-row measurement table.
- Detailed mathematical explanations behind "The maths".
- Lift-angle vs amplitude explanation.

## Out of scope by default

- Manufacturing-certified CAD accuracy or exact ETA dimensions.
- Finite-element analysis or multibody contact solvers.
- Complete lubrication simulation or tribology.
- Professional watch servicing / time-setting instructions for real watches.
- Automatic winding (bridle representation is out of scope for the manual-wind model).
- Chronographs, tourbillons, date or other complications.
- Detailed materials science.
- Battery/electronic quartz comparison as a main feature.
- Photorealistic timegrapher traces with arbitrary numbers.
- Real-time field performance claims or measured rate predictions.

## Complexity decisions

- **Removed from default**: part numbers, ratios shown as formulae, recoil modelling in the basic
  escapement view, professional beat-error diagnostics.
- **Deferred**: additional repair scenarios, drift chart, beat-error display, real-time audio
  synthesis beyond clicks/ticks, X-ray shader work.
- **Kept despite effort**: the escapement close-up and the feedback loop — they carry the central
  concept; a faithful schematic beats omitting them.
- **Not allowed**: features without a clear learning answer (e.g. decorative particles,
  non-functional controls, arbitrary sliders).

Rule: additional complexity must justify its educational value.
