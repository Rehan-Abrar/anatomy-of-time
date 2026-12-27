# Repair workshop and virtual diagnostics

The workshop is a game about an educational model, not instructions to repair a physical watch. Real mechanical watches may have multiple overlapping faults; do not imply diagnosis from a single number. ETA specifies qualified service personnel [S02]. Never encourage opening a wound mainspring barrel.

## Minimal causal scenarios

| Scenario | Model change | Observation | Learning action |
|---|---|---|---|
| No stored energy | budget = 0 | driven train stationary; balance may briefly decay | wind and restart |
| Disconnected transmission | engagement flag false | power cannot reach escapement | reconnect the virtual shaft/pair |
| Missing impulse | impulse gain zero | balance amplitude decays; train eventually stops | restore impulse transfer |
| Jammed escapement | successful unlock disabled | no completed ticks/advance | clear the explicitly simulated blockage |
| Stiff hairspring | stiffnessFactor > 1 | faster ideal beat rate; hands gain time | tune factor towards reference |
| Excess inertia | inertiaFactor > 1 | slower ideal rate; hands lose time | move weights in or restore inertia |
| Increased losses (optional) | damping or energy cost increased | smaller sustained amplitude or stop | reduce virtual friction |

Use at least two scenarios in the default journey: depleted energy and incorrect frequency. Other scenarios are optional. No real lubricant, pallet stone adjustments or risky service procedures needed. A nominal model should not assign precise real-world symptoms to one fault. Restore variables and evaluate observed outcomes; a “repaired” flag must be derived from the restored state rather than selecting a magic answer.

## Diagnostics vocabulary

- Rate: how fast/slow indicated time changes relative to reference, expressed in seconds/day if extrapolated.
- Amplitude: peak angular excursion from equilibrium (degrees if actual angle known). A normalised envelope in the reduced model is not a measured amplitude in degrees.
- Beat error: asymmetry in alternating beat intervals; timing instruments use acoustic events and conventions, so do not claim that a simple interval difference reproduces an instrument's exact displayed beat error.
- Lift angle: a setting used when deriving amplitude from timing sounds; reference ETA 44°; not amplitude. [S02, S21]

For the first release show simply “running / stopped,” “faster / slower,” beat count, and comparison to a reference clock. Optional drift view computes a constant-frequency projected seconds/day. Do not fake a professional timegrapher trace with arbitrary numbers; if a trace is offered later, use actual simulated event timestamps and clearly label the method as illustrative.

## Feedback

After each attempt explain which relationship changed. Example: restoring energy may make the movement run but does not correct an oscillator tuned too fast. Permit retries without resetting all progress. In the full movement, repairing one fault must not silently repair unrelated faults. Show a small before/after comparison and a plain-language conclusion.
