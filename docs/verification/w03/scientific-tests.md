# W03 Scientific Verification

Engine: `src/simulation/engine.ts`, `src/simulation/constants.ts`, `src/simulation/types.ts`.
Tests: `tests/unit/engine.test.ts` (34 tests) plus the pre-existing gear and prototype suites.
Raw log: `docs/verification/w03/logs/unit-tests.txt` — **54 passed (3 files)**, run on this branch.

## What the engine is

A deterministic, event-driven reduced-order model with exact nominal kinematics and an
educational oscillator/energy envelope. It has no DOM, timer, renderer, GSAP or audio dependency.
Callers pass simulated seconds to `advance()` and read a plain snapshot.

### Exact numerical model (analytical)

| Subsystem | Model |
|---|---|
| Going train | Exact tooth-count ratios: barrel 88 / centre pinion 12, centre wheel 80 / third pinion 10, third wheel 60 / fourth pinion 8, fourth wheel 70 / escape pinion 7 → 4400:1. Signs alternate per mesh: escape +, fourth −, third +, centre −, barrel +. |
| Escape wheel | 12° net per completed beat; 30 beats per revolution; first beat at 0.2 s nominal. |
| Time indication | Small seconds = 6° × beats/5; minutes = 0.1° × (seconds + hand offset); hours = (seconds + offset)/120°. Hands come from tick count, never the system clock. |
| Oscillator frequency | `f = 2.5 · sqrt(stiffnessFactor / inertiaFactor)` Hz; phase preserved on parameter change. |
| Energy budget | Normalised 0..1; 1 beat consumes exactly `1/936000`, matching 52 h at 5 beats/s (936,000 beats). Not joules. |

### Educational approximations (explicitly not measurements)

| Approximation | Behaviour | Why it is acceptable for teaching |
|---|---|---|
| Oscillator envelope | Harmonic phase accumulates at `f`; amplitude decays exponentially (τ = 4 s at baseline) and each committed beat adds a fixed sustain impulse (`+0.04`, capped at 1). Amplitude below 0.16 cannot unlock the escapement. | Reproduces nominal rhythm, decay without impulses, recovery with impulses, and start/stop behaviour without pretending to model hairspring hysteresis or escapement perturbation. |
| Escapement stepping | Event at each oscillator half-swing; the wheel jumps by 12° (half a tooth pitch). No recoil; no contact geometry. | Teaches intermittent advancement rather than continuous rotation; avoids false precision. |
| Unregulated release | With the catch removed, a qualitative teaching model drains the store at 0.45/s and spins the wheel at `(0.35 + 0.65·budget)·1440°/s`. Beats are not counted. | Shows free release as a fast burst, clearly distinct from regulated ticking. Used in Beat 2 only. |
| Manual catch step | `manualAdvanceBeat()` commits one beat with the oscillator idle. | Lets a visitor operate the catch by hand in Beat 3. |
| Energy | Normalised share, not experimental measurements. | Matches the W01 contract. |
| Drift | `86400·(f/2.5 − 1)` seconds/day, an arithmetic consequence of the frequency formula. | Shown as a model projection, labelled as such in the UI. |

## Coverage against the W01 test plan

### Exact numerical assertions

| Plan IDs | Test in `engine.test.ts` | Result |
|---|---|---|
| T-N01..N05 | nominal frequency, beat rate, period, escape rev rate | pass |
| T-N06..N10 | train ratios, fourth wheel 1 rev/min, barrel ~440 min, 4400:1, motion works 12:1 | pass |
| T-N11, N11b | 52 h budget = 936,000 beats; full run ends at 0 budget and stops cleanly | pass |
| T-N12..N13 | verification fixtures: drift 3.456 s/day; stiffness 1.04 → 2.54951 Hz; completed-beat table | pass |
| T-N14 | escape +12°/beat, 60° after 1 s (not continuous spin) | pass |
| T-K01..K03 | alternating mesh signs, coaxial ratios, 30 beats = 360° | pass |
| T-K04, K05 | 2 beats = 24°, hand angles from tick count, 1 h → +30° hour hand | pass |
| T-K06 | unwrapped angles over 1 h | pass |
| T-S01, S02 | frame-rate independence: 1 s once = 10 × 0.1 s | pass |
| T-S03 | 60 s single advance = 300 beats | pass |
| T-S04 | pause freezes time and does not lose beats on resume | pass |
| T-S05 | nominal depletion at small budget, non-negative, no ticks after empty | pass |
| T-S06 | one-way winding, clamping at 1, reverse ignored, no winding in set mode | pass |
| T-S09 | reference clock advances while stopped indicated time stays at zero | pass |
| T-S12 | negative/NaN advance and invalid factors throw without state change | pass |
| T-S13 | snapshot edits do not mutate engine state | pass |
| T-O01..O04 | sqrt(k/i) response to stiffness and inertia | pass |
| T-O05 | phase preserved across factor change | pass |
| T-O07 | sustained amplitude above threshold, budget equals beats consumed | pass |
| T-O08, O09 | zero energy produces no beats; `start()` restores after decay | pass |
| T-E01..E03 | one side toggle/tick/budget unit per beat; cadence from 0.2 s; jam stops ticks and clearing restores | pass |
| T-C01..C04 | non-hacking set mode keeps beats and small seconds; `setHands(3600)` changes offset only; pulled crown on stopped watch does not start; set mode does not wind | pass |
| T-F01..F05 | depleted energy, disconnected train, missing impulse decay, stiff hairspring faster, excess inertia slower, nominal restored | pass |
| Reset | documented initial state restored | pass |

### Educational-model assertions (qualitative, not physical validation)

| Behaviour | Test | Result |
|---|---|---|
| Missing impulse → amplitude decays to zero and ticks stop | T-O06 | pass |
| Unregulated catch removal → wheel turns, budget drains, zero beats counted | unregulated teaching test | pass |
| Stage field present in snapshot (`locked`/`impulse`); presentational only | snapshot / types | pass |

### Not yet covered / deliberately out of scope

- T-S08, T-S10, T-S11 (no ticks from animation callbacks, sandbox isolation, multi-view agreement)
  are verified in the browser suite at the level of the flagship UI, not as engine unit tests.
- T-O10 daily drift formula is tested for the 2.5001 Hz fixture; the browser displays the same
  arithmetic.
- Exact contact geometry, recoil, lubrication, amplitude-dependent rate and thermal effects are
  not modelled and are not claimed.
- No claim is made that this model reproduces measurements of a physical ETA/Unitas 6498-1.
