# Mechanical Model Specification

The authoritative engineering description of the mechanical watch model. Translated from
`docs/research/horology/` (mainly `03`, `04`, `05`, `06`, `07`, `09`) into implementable
requirements. Where a value is not known, the approximation is named and bounded.

**Model identity:** an educational, reduced-order model of a manual-wind Swiss lever watch
inspired by the ETA/Unitas 6498-1 — not a manufacturing replica and not a real-world rate
predictor.

## Provenance categories

Every constant below belongs to exactly one category:

- **manufacturer** — published by ETA (S01/S02/S03)
- **independent_measurement** — S04 sample data (outside diameters, tooth counts)
- **derived** — computed from the above with stated assumptions
- **educational_approximation** — chosen for teaching
- **unknown** — `null`, never fabricated

Reference datasets: `reference-data/calibre-6498-1.json`, `verification-cases.json`,
`measurement-table-6498-1.json`, `eta-part-crosswalk.json`.

## 1. Reference constants

| Quantity | Value | Category | Source |
|---|---:|---|---|
| Movement diameter / height | 36.60 mm / 4.50 mm | manufacturer | S01/S02 |
| Jewels | 17 | manufacturer | S01/S02 |
| Oscillator frequency | 2.5 Hz (18,000 vph) | manufacturer | S01/S02 |
| Beat interval | 0.2 s (5 beats/s) | derived | 2 × 2.5 Hz |
| Full oscillation period | 0.4 s | derived | — |
| Power reserve (min / typical) | 46 h / 52 h | manufacturer | S02 (2014 lists 46 h) |
| Balance lift angle | 44° (not amplitude) | manufacturer | S02 |
| Crown | 3 o'clock, two positions, manual winding | manufacturer | S01/S02 |
| Hacking | none (balance/train continue while setting) | manufacturer | S02 p.18 |
| Display | hours, minutes, small seconds | manufacturer | S01/S02 |
| Mainspring model budget | 936,000 beats (= 52 h × 3600 × 5) | educational_approximation | S02 typical |
| Normalised work per beat | 1/936,000 | educational_approximation | — |
| Stiffness/inertia factors (baseline) | 1.0 / 1.0 | educational_approximation | — |

## 2. Winding subsystem

**Path:** crown → winding stem → winding pinion / sliding pinion (clutch) → crown wheel (35 T) →
ratchet wheel (56 T) → barrel arbor → mainspring → barrel drum (88 T) → centre pinion.

- **Mode selection:** position 1 = winding; position 2 = time setting. Pulling the crown shifts the
  sliding pinion via the setting lever and yoke into the setting wheels and removes it from the
  winding train. Pushing it back restores winding.
- **Winding:** rotating the crown in the productive direction turns the arbor relative to the
  drum, adding spring deformation (`budget` increases, clamped to 1). The click prevents the arbor
  from unwinding; it is **not** the escapement. Reverse rotation does nothing to stored energy.
- **Barrel arbor vs drum:** arbor is wound by the ratchet wheel and held by the click; the drum
  carries the 88 teeth that drive the centre pinion during running.
- **Winding-train ratios (orientation only):** crown wheel 35 : ratchet 56 → 0.625 ratchet turns
  per crown-wheel turn; setting wheels 16:16 equal. Exact external crown-to-barrel ratio and
  winding turn count are **unknown** — use a virtual gesture gain and never claim real turns.
- **Time setting (non-hacking):** in set mode, rotation drives the setting wheels → minute wheel
  → hour/minute hands (via cannon pinion friction coupling); the going train, balance and small
  seconds continue normally if the watch is running. Setting changes only `handOffset`
  (hours/minutes); a stopped watch does not start from pulling the crown.

## 3. Mainspring (energy store)

- Energy is stored as a wound spring strip. Winding concentrates the inner coils near the arbor;
  running lets them relax outward toward the drum wall. Both ends remain attached (inner → arbor,
  outer → drum). Manual-wind barrel; no automatic bridle.
- **Model:** dimensionless `budget ∈ [0,1]`, debited by `1/936000` per completed beat (nominal).
  Never label this J or N·m. Optional toy spring view may show `torque = kθ`, `E = ½kθ²` but must
  be visually separate from the calibre reserve.
- **Unknown / not modelled:** measured torque curve, physical stiffness, energy capacity, usable
  arbor turns, nonlinear barrel behaviour. Rate does not change with winding level in this model.

## 4. Going train

Driving relationships and ratios (independent measured tooth counts, S04):

| Mesh | Driver teeth | Driven pinion teeth | Ratio | Direction |
|---|---:|---:|---:|---|
| Barrel → centre | 88 | 12 | 88/12 = 22/3 | reverses |
| Centre → third | 80 | 10 | 8 | reverses |
| Third → fourth | 60 | 8 | 7.5 | reverses |
| Fourth → escape | 70 | 7 | 10 | reverses |

Overall barrel → escape speed multiplication = **4400:1**. Centre → fourth = 60; centre → escape =
600. Four external meshes → barrel and escape shafts have the same sign in a common rear view.

Nominal speeds (derived):

| Shaft | RPM | Period | Net degrees per beat |
|---|---:|---|---:|
| Barrel | 1/440 ≈ 0.0022727 | 7 h 20 min | 12/4400° |
| Centre | 1/60 ≈ 0.0166667 | 60 min | 0.02° |
| Third | 2/15 ≈ 0.133333 | 7 min 30 s | 0.16° |
| Fourth (seconds) | 1 | 60 s | 1.2° |
| Escape | 10 (average) | 6 s | 12° |

- Each wheel and its pinion share a shaft and angle (coaxial compound pairs). Mesh occurs between
  a wheel and the next pinion at a separate axial level — not all wheels in one plane.
- Model: angles derive from `tickCount` (see `simulation-contract.md`), never continuous rotation
  in close-ups. Gear geometry is schematic: shared module per pair, `r = m·N/2`,
  `centreDistance = r₁ + r₂`; departures from reported outside diameters are logged.
- Ratios are exact for the given tooth counts (algebraic consistency), not manufacturing
  tolerances. Reported module estimates are not mesh-compatible and must not be reused as CAD.

## 5. Escapement (Swiss lever)

**Components:** escape wheel (15 asymmetric teeth), pallet fork with entry and exit pallets on
its own arbor, roller jewel on the balance staff, banking limits; safety roller/guard pin used
to resist unintended unlocking (not detailed in the basic model).

**Cycle (each beat, repeated with reversed balance direction and opposite side):**

`LOCKED_A → UNLOCK_A → IMPULSE_A → DROP_TO_B → LOCKED_B → UNLOCK_B → IMPULSE_B → DROP_TO_A → LOCKED_A`

| Stage | Wheel | Lever | Balance |
|---|---|---|---|
| Lock | held stationary | banked | free swing |
| Unlock | (slight recoil may occur) | roller jewel moves fork | supplies unlocking work |
| Impulse | advances under torque | transmits push | receives energy near centre |
| Drop/lock | reaches opposite lock | moves to opposite bank | leaves fork, free swing |

- **Timing contract:** 15 teeth → 24° pitch → 30 beats per wheel revolution → **12° average net
  advance per beat, 24° per complete oscillation**. Equal 12° half-steps are the educational
  approximation. Recoil is omitted unless explicitly modelled and must then cancel in net advance.
- At 5 beats/s → 10 RPM average escape speed. The wheel must lock and step; never spin
  continuously in the close-up. A locked wheel stays at its angle.
- Balance and lever are separate bodies; the lever moves only during engagement.
- No tick without drive/energy. Staging/scrubbing never adds ticks.
- **Unknown:** exact contact geometry, pallet contours, drop/run-to-banking timings, banking angles,
  draw. Use schematic teeth/pallets; label them; if contact cannot be drawn without intersections,
  use a clearly symbolic catch-and-wheel view. IS 29 referenced by ETA but not supplied.

## 6. Balance and hairspring (oscillator)

- Ideal torsional oscillator: `I·θ'' + c·θ' + κ·θ = appliedTorque`; natural frequency
  `f = √(κ/I)/(2π)`. Baseline 2.5 Hz → `κ/I = (5π)² = 246.740110… s⁻²`.
- Model controls: `f = 2.5·sqrt(stiffnessFactor / inertiaFactor)`, positive finite factors,
  baseline 1.0. Examples: k=1.04, i=1 → 2.54951 Hz; increasing i lowers f.
- Amplitude is the peak excursion from equilibrium (not full swing); lift angle 44° is unrelated.
  The reduced model uses a normalised envelope, not degrees. Without impulses damping reduces
  amplitude; when below an engagement threshold the train stops advancing. Frequency is set by
  stiffness/inertia; a start/reset may supply a labelled virtual nudge.
- Impulse transfer: on each eligible centre crossing, if energy is available, amplitude is
  adequate and no jam/missing-impulse fault applies, process one event: unlock → impulse → drop;
  consume one beat of budget, maintain amplitude with nominal gain, toggle side, commit 12°.
- Daily rate for constant f: `86400·(f/2.5 − 1)` seconds/day (illustrative extrapolation only).
- **Unknown:** physical inertia, stiffness, damping, amplitude in degrees, escapement torque,
  beat error. Never invent SI values.

## 7. Motion works and hands

- Cannon pinion (12 T) friction-coupled to the centre shaft → minute wheel (36 T) with coaxial
  pinion (10 T) → hour wheel (40 T). Reduction `(36/12)·(40/10) = 12:1`. Minute and hour hands
  rotate the same way after two external meshes.
- Small seconds on the fourth shaft (offset at 6 o'clock; ETA "second wheel" = our fourth wheel).
- Display (unwrapped internally, modulo at render):
  `indicatedSeconds = tickCount/5`;
  seconds angle = `6·t`°; minutes = `(t + handOffset)·0.1`°; hours = `(t + handOffset)/120`°.
  Clockwise from 12 o'clock. Hands come from simulated state, never the system clock.
- `handOffset` is set only in `set` mode and never adds ticks or energy.

## 8. Structural components

Mainplate with bearing seats; bridges: train bridge, barrel bridge, pallet bridge, balance bridge
with regulator; jewels as functional bearings; shock protection at balance; shafts/pivots; mounting
screws. Seven display layers are defined in `component-and-geometry-specification.md`.
Geometry not known: pivot coordinates, axial heights, but duties are.

## 9. Faults

Causal flags with explicit effects (see `simulation-contract.md` and research doc 11):
depleted energy, disconnected transmission, missing impulse, jammed escapement, stiff hairspring,
excess inertia, optional increased losses. `repaired` is derived from restored state.

## 10. Known limitations (accepted for this model)

Exact pivot coordinates, axial stack/hand heights, tooth profiles, escapement contact geometry,
mainspring torque curve, physical inertia/stiffness/damping/amplitude, winding turns, and
empirical rate predictions are unavailable. None blocks the schematic educational model; all are
labelled where relevant. See `docs/verification/w01/unresolved-questions.md`.
