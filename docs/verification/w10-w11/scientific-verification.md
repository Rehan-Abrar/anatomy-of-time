# W10 scientific verification matrix

Verified against `src/simulation/` (the production engine), `reference-data/` and the W01
specifications. **The reference movement is an educational model inspired by the ETA/Unitas
6498-1, not a rate predictor for a physical watch.**

Test commands: `npm run test` (84 tests, 5 files). New in this package:
`tests/unit/scientific-matrix.test.ts` (11 tests).

## 1. Reference movement — ETA/Unitas 6498-1

| Requirement | Source | Implementation | Test | Observed | Result |
|---|---|---|---|---|---|
| Manually wound | `02-reference-calibre.md` | `WatchEngine.wind()` | `T-S06` | Only positive wind adds energy; no rotor model exists | PASS |
| 2.5 complete oscillations per second | `02-reference-calibre.md` | `NOMINAL.frequencyHz = 2.5` | `T-N01` | `frequencyHz === 2.5` | PASS |
| 5 beats per second | `02-reference-calibre.md` | `NOMINAL.beatsPerSecond = 5` | `T-N01`, `T-E` | First beat at 0.2 s, cadence 5/s | PASS |
| Two beats per oscillation | `03-gear-train.md` | phase crossing every π | `T-K` | `beatsPerEscapeRev = 30` = 15 teeth × 2 | PASS |
| 18 000 beats per hour | `02-reference-calibre.md` | `NOMINAL.beatsPerHour` | `T-N01` | 5 × 3600 = 18 000 | PASS |
| 46 h minimum / 52 h typical reserve | `02-reference-calibre.md` | `nominalBudgetBeats = 936 000`, `workPerBeat = 1/936 000` | `T-N11`, `T-N11b` | A full wind runs 936 000 beats then stops cleanly | PASS |
| 15-tooth escape wheel | `03-gear-train.md` | `TRAIN.escapeWheelTeeth = 15` | `T-N06` | 30 beats = one 360° revolution | PASS |
| Avg 12° net advance per beat | `03-gear-train.md` | `NOMINAL.escapeDegPerBeat = 12` | `T-N14` | 1 beat → 12°, 5 beats → 60° | PASS |
| Hours, minutes, offset small seconds | `04-escapement.md` | `snapshot().hands` | `T-K` hands | 0.1°/s minute, 1/120°/s hour, 6°/s small seconds | PASS |
| Non-hacking crown | `08-crown-and-setting.md` | `setHands()` in `set` mode only | `T-C01..C03` | Hands offset, tick count and small seconds unaffected | PASS |

## 2. Gear transmission

Reference tooth counts (88/12, 80/10, 60/8, 70/7, 15) are in `src/simulation/constants.ts`.

| Requirement | Implementation | Test | Observed | Result |
|---|---|---|---|---|
| 4 400:1 overall multiplication | `NOMINAL.barrelToEscapeRatio` | `T-N06..N10` | `(88/12)(80/10)(60/8)(70/7) = 4400` | PASS |
| External gear directions alternate | `DEG_PER_BEAT` signs | `T-K` direction | escape +, fourth −, third +, centre −, barrel + | PASS |
| Coaxial wheel and pinion share one shaft | `DEG_PER_BEAT` derivation | `T-K` | shared per-stage ratio | PASS |
| Relative speeds consistent | `DEG_PER_BEAT` | `W10 nominal RPM table` | see below | PASS |
| No contradictory visual motion | `snapshot().gears` drives every SVG | `T-N14`, `w06` stepper | one source of angles | PASS |

Nominal average rotational speeds (from the engine snapshot at 5 beats/s):

| Component | Published | Observed | Result |
|---|---:|---:|---|
| Barrel | 1/440 rpm | 0.0022727 rpm | PASS |
| Centre wheel | 1/60 rpm | 0.0166667 rpm | PASS |
| Third wheel | 2/15 rpm | 0.1333333 rpm | PASS |
| Fourth wheel | 1 rpm | 1.0000000 rpm | PASS |
| Escape wheel | 10 rpm | 10.0000000 rpm | PASS |

## 3. Escapement

| Requirement | Implementation | Test | Observed | Result |
|---|---|---|---|---|
| Locked and released states | `stage`, `side`, manual stepper | `T-N14`, `w06` stepper | 5-stage walk, lock restored after each step | PASS |
| Alternating operation | `commitBeat()` toggles `side` | `T-E` | A → B → A | PASS |
| Correct net advancement | `DEG_PER_BEAT.escape = 12` | `T-N14` | 12° per beat, never more | PASS |
| No continuous rotation presented as regulated | `advanceUnregulated()` separate path | `T-N14`, `unregulated` test | regulated mode never exceeds 12°/beat | PASS |
| Balance ↔ impulse relationship | `escapeEligible()` threshold | `T-O06..O09` | No beat below 0.16 amplitude | PASS |
| Consistent wording | `docs/verification/w08-w09/editorial-audit.md` | manual | "half the distance from one tooth to the next" | PASS |

The escapement geometry is **schematic**. Contact mechanics, recoil and drop are not modelled and
are not claimed.

## 4. Oscillator

`f = 2.5 × sqrt(stiffnessFactor / inertiaFactor)` — `WatchEngine.computeFrequency()`.

| Requirement | Test | Observed | Result |
|---|---|---|---|
| Stiffness raises frequency | `T-O` sqrt(k/i), `W10` boundary | factor 1.08 → slower; 0.92 → faster | PASS |
| Inertia lowers frequency | `T-O` sqrt(k/i) | workshop case 04 at 1.08 inertia runs 2.41 osc/s | PASS |
| Impulses sustain, none decay | `T-O06`, `T-O07` | envelope decays with τ = 4 s; impulse gain 0.04/beat | PASS |
| Restart follows the documented model | `T-O09` | `start()` sets 0.62 amplitude, no hidden state | PASS |
| No unexplained state jumps | `T-S`, `T-O` phase | phase preserved across parameter changes | PASS |

## 5. Timing error

`dailyError = 86400 × (actualFrequency / nominalFrequency − 1)` — `snapshot().dailyDriftSeconds`
and `projectedDailyError()`.

| Requirement | Test | Observed | Result |
|---|---|---|---|
| Correct sign | `describeDrift` tests | faster → gain, slower → lose | PASS |
| Seconds ↔ minutes conversion | `describeDrift` | 1.08 inertia → "lose about 54 minutes a day" | PASS |
| Numbers agree with prose | `W10` tolerance test | every "keeps time" case is inside ±86.4 s/day | PASS |
| Reference comparison uses its own clock | `T-S09` | `referenceTime` advances with `simTime` while indication follows beats | PASS |
| Accelerated projections labelled | `cmp-skip` copy, "Projected drift" label | projection labelled as such in UI | PASS |

## 6. Calibration tolerance

`RHYTHM_TOLERANCE = 0.001` → ±86.4 s/day. Reachable rim-weight positions are 1.08 down to 0.92 in
0.02 steps, with a magnetic snap to 1.00 inside ±0.006; only the snapped 1.00 satisfies the
tolerance, so the case is achievable but not accidental.

**Correction made in this package.** `describeDrift()` previously called a rhythm "keeps time"
below 90 s/day, which exceeded the tolerance the repair is judged against. It now uses
`RHYTHM_TOLERANCE * 86400`, so the prose can never promise more accuracy than the challenge
accepts. A regression test sweeps 0.9–1.1 inertia and fails if the wording and the criterion
disagree.

**Correction made in this package.** Chapter 05 previously displayed "no measurable drift" when
`|dailyDriftSeconds| < 0.05`. Because the value is a projection from a model, the copy now reads
"keeps the reference rate". The three distinct ideas stay separate in the interface:

| Idea | Where it appears |
|---|---|
| Zero / rounded-to-zero modelled drift | Chapter 05 "Projected drift" — "keeps the reference rate" |
| Within the accepted challenge tolerance | Workshop case 04 success ("In step with the reference") |
| A physically measured rate | Never claimed anywhere in the product |

## 7. Energy model

| Requirement | Test | Observed | Result |
|---|---|---|---|
| Winding is bounded | `T-S06`, `W10` | 20 × 0.25 clamps at 1.0 | PASS |
| Reverse winding cannot remove energy | `T-S06`, `W10` | `wind(-5)` leaves budget unchanged | PASS |
| Normalised energy stays in [0,1] | `W10` long run | non-increasing across 400 000 steps | PASS |
| Operating consumption is consistent | `T-S05` | one `workPerBeat` per completed beat | PASS |
| Depleted energy stops operation | `T-O08`, `W10` | budget 0 → 0 further beats | PASS |
| No unexplained energy generation | `W10` | monotonic non-increase asserted | PASS |

Energy is a **normalised 0..1 budget, not joules**, and the interface says so.

## 8. Time semantics

| Concept | Implementation | Verified behaviour |
|---|---|---|
| Real elapsed browser time | `frame()` with `dt = min(elapsed, 0.1)` | A large gap is capped at 100 ms; `visibilitychange` resets the frame clock |
| Simulated mechanical time | `snapshot().simTime` | Advances only inside `advance()` |
| Presentation animation time | GSAP timelines, CSS transitions | Never writes engine state |
| Accelerated educational projection | `cmp-skip` ("Skip a minute ahead") | Advances only the regulated teaching clock; main watch stays at 0 beats |
| Manual demonstration steps | `manualAdvanceBeat()` | Advances one beat, leaves `simTime` at 0 |
| Indicated time | `hands.indicatedSeconds` | beats / 5 + hand offset |

Quarter speed (`0.25`) calls `engine.advance(dt * 0.25)`: the mechanical laws are unchanged, so
one wall-clock second at quarter speed equals 0.25 s of simulated time (tested).

**Remaining limitations.** `referenceTime` currently advances identically to `simTime`; it is
retained as a separate field for a future drifting reference but today only documents the
convention. Normalised energy is not a physical quantity. The escapement, the unregulated
release and the friction model remain educational approximations, labelled as such in the
interface.
