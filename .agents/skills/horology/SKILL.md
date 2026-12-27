---
name: horology
description: Domain rules for the Anatomy of Time reference movement (ETA/Unitas 6498-1 inspired) — established mechanical relationships, terminology, known constants, prohibited assumptions and required scientific checks. Use whenever a task states, calculates, animates or asserts anything about watch mechanics, component behaviour, timing, ratios or the escapement.
---

# Horology — Anatomy of Time

The watch is an **educational mechanical model inspired by the ETA/Unitas 6498-1**, not
manufacturing-certified CAD or a digital twin. Research pack: `docs/research/horology/` (read
`00-START-HERE.md` first). Machine-readable reference: `reference-data/`.

## Authority hierarchy

1. Manufacturer-confirmed (`manufacturer`): ETA 2025 technical communication S02 (primary for
   current specifications and crown behaviour); 2014 guide S03 for silhouettes/assembly.
2. Independent measurement: S04 sample data — tooth counts and **outside** diameters, not
   factory tolerances or pitch diameters.
3. Derived: computed from the above with stated assumptions.
4. Educational approximation: explicitly labelled model choices.
5. Unknown: `null` — never fabricate a value.

## Reference movement (constants)

| Parameter | Value |
|---|---:|
| Movement diameter / height | 36.60 mm / 4.50 mm |
| Jewels | 17 |
| Oscillator | 2.5 Hz = 5 beats/s = 18,000 vph; 0.4 s cycle, 0.2 s beat |
| Power reserve | 46 h minimum · 52 h typical (model baseline uses 52 h) |
| Lift angle | 44° (not amplitude) |
| Crown | 3 o'clock, two positions; manual winding |
| Display | hours, minutes, small seconds (sub-seconds at 6) |
| Hacking | **false** — time setting does not stop the balance, train or seconds |

## Mechanical relationships (verified)

- Winding: crown → stem → winding pinion/sliding pinion/clutch → crown wheel (35 T) →
  ratchet wheel (56 T) → **barrel arbor** → mainspring → **barrel drum** (88 T) → centre pinion.
  Click holds the arbor during running. Winding train is not the going train.
- Going train (external meshes): barrel 88 → centre pinion 12 · centre 80 → third pinion 10 ·
  third 60 → fourth pinion 8 · fourth 70 → escape pinion 7.
  Ratios: 88/12, 8, 7.5, 10 → **4400:1** barrel-to-escape.
- Speeds: barrel 1/440 rpm · centre 1/60 rpm (1 rev/h) · third 2/15 rpm · fourth 1 rpm ·
  escape 10 rpm nominal average.
- Escape wheel: 15 teeth, 24° pitch → **12° net advance per beat average, 24° per oscillation,
  30 beats per revolution**. It does **not** spin continuously; it locks and releases.
- Motion works: cannon pinion 12 → minute wheel 36, minute pinion 10 → hour wheel 40 →
  **(36/12)·(40/10) = 12:1**. Seconds from the fourth-wheel shaft. Hands come from simulated
  state, never the system clock.
- Oscillator: `f = 2.5·sqrt(k/i)` with positive dimensionless factors at 1; `kappa/I =
  (5π)² = 246.740… s⁻²`; daily rate `86400·(f/2.5 − 1)`. Increasing stiffness raises frequency;
  increasing inertia lowers it. Hairspring (timing) ≠ mainspring (energy).
- Energy budget: normalised, calibrated to 52 h = **936,000 beats**, `1/936000` per completed
  beat. Never label it joules or newton-metres.

## Mandatory distinctions

- Mainspring = energy source. Hairspring = restoring spring of the oscillator. Never conflate.
- The escapement receives energy from the train and gives small impulses to the balance; it does
  not create energy or set the escapement timing by itself. Frequency comes from the oscillator.
- The balance oscillates about equilibrium; it does not spin.
- Pulling the crown to set time must not stop the balance, seconds or train. Setting changes only
  the hour/minute offset.
- Barrel drum (output) ≠ barrel arbor (wound by ratchet wheel). Spring attaches inner end to
  arbor, outer end to drum.
- "Second wheel" in ETA/S04 terminology = fourth wheel / seconds wheel. Use
  `fourth wheel (seconds wheel)`. Token-wheel IDs follow
  `reference-data/eta-part-crosswalk.json` (2025 positions in `eta_2025_position`); never use
  2014 and 2025 numbers interchangeably.

## Prohibited assumptions

Do not invent or imply: exact pivot coordinates, axial heights, tooth profiles, escapement
contact/banking geometry, mainspring torque curve, winding turn counts, physical inertia/stiffness/
damping/amplitude, measured real-world rate predictions, or calibrated CAD tolerances. Do not
treat reported gear modules as compatible mesh data — they differ within mating pairs. Do not
suggest a real watch's rate changes from arbitrary winding in the educational model.

## Required checks for any mechanical work

- Run the numeric fixtures in `reference-data/verification-cases.json`; all tests are in
  `docs/architecture/scientific-test-plan.md`.
- Confirm 30 beats = one escape revolution, 12°/beat average, direction alternation across four
  external meshes with coaxial wheel+pinion sharing angle.
- Confirm non-hacking behaviour in set mode.
- Label every approximation where it appears in UI or docs.
- Source references: `docs/research/horology/13-source-register.md` (S01–S21) and
  `14-uploaded-evidence-review.md`.

## When not to use

Do not use for art direction, typography, layout or purely presentational motion. Use
`simulation-engineering` for state/API contracts and `mechanical-illustration` for geometry/
visual rules.
