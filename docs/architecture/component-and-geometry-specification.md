# Component and Geometry Specification

Canonical component naming, known dimensions, grouping, layers, pivots and geometry
approximations for assets and illustrations. Sources: `docs/research/horology/08-*`,
`14-uploaded-evidence-review.md`, `reference-data/measurement-table-6498-1.json`,
`reference-data/eta-part-crosswalk.json`. No final Blender assets or Three.js geometry are
produced in W01.

## Naming rules

- Canonical token IDs: sequence `P001`–`P042` mapped to the **2025 ETA position numbers**
  (`eta_2025_position`, primary authority). Semantic stable ID in the form `COMP-<ROLE>`.
  Keep 2014 numbers only as a crosswalk field — never use them interchangeably.
- Use **"fourth wheel (seconds wheel)"** for ETA's "second wheel"; "third wheel"; "centre wheel";
  "barrel drum" vs "barrel arbor"; "pallet fork"; "cannon pinion"; "hour wheel"; "minute wheel".
- Every asset carries metadata: `id`, `tokenId`, `eta2025`, `eta2014`, `role`, `shaftId`
  (rotating assembly or fixed), `layer`, `orientation`, `provenance`, approximation status.

## Motion-group glossary

`WINDING` (crown train, keyless works) · `ENERGY` (barrel arbor/spring/drum) · `TRAIN` (going
train) · `ESCAPEMENT` · `OSCILLATOR` (balance/hairspring/regulator) · `MOTION` (dial-side motion
works) · `STRUCTURE` (plates/bridges/jewels/screws).

## Component register (2025 positions)

| Token | ETA 2025 | ETA 2014 | Canonical component | Group | Shaft / pivot | Notes |
|---|---|---|---|---|---|---|
| P001 | 1 | 100 | Main plate, assembled/jewelled | STRUCTURE | fixed datum | Bearing seats |
| P002 | 1-1 | 3025 | Bottom balance shock absorber | OSCILLATOR | balance staff | Shock protection |
| P003 | 1-2 | — | Dial fasteners | STRUCTURE | fixed | Dial side |
| P004 | 2 | 443 | Setting lever | WINDING | keyless | Shifts sliding pinion |
| P005 | 3 | 410 | Winding pinion | WINDING | stem axis | Keyless |
| P006 | 4 | 407 | Sliding pinion (clutch) | WINDING | stem axis | Wind ↔ set |
| P007 | 5 | 401 | Winding stem | WINDING | stem axis | Crown input |
| P008 | 6 | 435 | Yoke | WINDING | keyless | Moves sliding pinion |
| P009 | 7 | 440 | Yoke spring | WINDING | fixed | — |
| P010 | 8 | 450 | Setting wheel | MOTION/WINDING | setting | 16 T, identical to P011 |
| P011 | 9 | 453 | Intermediate setting wheel | MOTION/WINDING | setting | 16 T, identical to P010 |
| P012 | 10 | 260 | Minute wheel (+ coaxial pinion) | MOTION | motion | 36 T wheel, 10 T pinion |
| P013 | 11 | 445 | Setting lever jumper | WINDING | fixed | — |
| P014 | 12 | 705 | Escape wheel (+ pinion) | ESCAPEMENT | escape | 15 T wheel, 7 T pinion |
| P015 | 13 | 210 | Third wheel (+ pinion) | TRAIN | third | 60 T / 10 T |
| P016 | 14 | 220 | Fourth wheel (seconds wheel, + pinion) | TRAIN | fourth | 70 T / 8 T; extended shaft for small seconds |
| P017 | 15 | 201 | Centre wheel (+ pinion) | TRAIN | centre | 80 T / 12 T |
| P018 | 16 | 110 | Train wheel bridge | STRUCTURE | fixed | Covers gear pivots |
| P019 | 17 | 180/1 | Complete barrel (drum + lid + arbor + spring) | ENERGY | barrel | Drum 88 T |
| P020 | 18 | 105 | Barrel bridge | STRUCTURE | fixed | Barrel/winding + centre bearing |
| P021 | 19 | 422 | Crown wheel ring | ENERGY | barrel axis | Ring for crown wheel |
| P022 | 20 | 420 | Crown wheel | WINDING | winding | 35 T; left-hand screw P042 |
| P023 | 21 | 430 | Click spring | WINDING | fixed | Biases click |
| P024 | 22 | 425 | Click | WINDING | fixed | One-way catch |
| P025 | 23 | 415 | Ratchet wheel | WINDING | barrel arbor | 56 T |
| P026 | 24 | 240 | Driver cannon pinion | MOTION | centre (friction fit) | 12 T |
| P027 | 25 | 710 | Pallet fork (entry/exit pallets) | ESCAPEMENT | lever arbor | Own pivot |
| P028 | 26 | 125 | Pallet bridge | STRUCTURE | fixed | Retains fork |
| P029 | 27 | 721 | Timed balance (+ roller/impulse jewel, staff) | OSCILLATOR | balance | OD 14.05 mm |
| P030 | 28 | 121/3 + parts | Balance bridge assembly | STRUCTURE | fixed | Regulator support |
| P031 | 28-1 | 121/3 | Balance bridge, jewelled | STRUCTURE | fixed | — |
| P032 | 28-2 | 375 | Stud support | OSCILLATOR | fixed | Outer hairspring end |
| P033 | 28-3 / 28-4 | 303/5 | Lower index and regulator pointer | OSCILLATOR | fixed (adjustable) | Two-piece regulator |
| P034 | 28-5 | 3024 | Upper balance shock absorber | OSCILLATOR | balance staff | — |
| P035 | 29 | 250 | Hour wheel | MOTION | centre (coaxial) | 40 T |
| P036 | 900 | 5443 | Setting lever screw | STRUCTURE | fixed | Fastener |
| P037 | 901 | 5445 | Setting lever jumper screw | STRUCTURE | fixed | Fastener |
| P038 | 902 | 5105/5110/5121 | Train/barrel/balance bridge screws | STRUCTURE | fixed | Identical per old manual |
| P039 | 903 | 5420 | Crown wheel screw (left-hand thread) | STRUCTURE | fixed | Left-hand |
| P040 | 904 | 5425 | Click screw | STRUCTURE | fixed | Fastener |
| P041 | 905 | 5415 | Ratchet wheel screw | STRUCTURE | fixed | Fastener |
| P042 | 906 | 5125 | Pallet bridge screw | STRUCTURE | fixed | Fastener |

The 2014 guide separately lists barrel drum 185, cover 190, arbor 195 and spring 770 — model these
as sub-components of P019 (drum, lid, arbor, mainspring).

## Rotating assemblies (coaxial groups)

Each group rotates rigidly with one angle and shares a pivot axis:

| Assembly | Components | Axis | Notes |
|---|---|---|---|
| Barrel | Drum 88 T (P019) | barrel | Arbor + spring separate; arbor wound by ratchet wheel |
| Centre | Centre wheel 80 T + centre pinion 12 T (P017) | centre | Motion works friction-coupled via cannon pinion P026 |
| Third | Third wheel 60 T + pinion 10 T (P015) | third | — |
| Fourth (seconds) | Fourth wheel 70 T + pinion 8 T (P016) | fourth | Small-seconds hand on extended shaft; offset from centre |
| Escape | Escape wheel 15 T + pinion 7 T (P014) | escape | Steps, does not spin continuously |
| Pallet fork | Fork + entry/exit pallets (P027) | lever | Own pivot, limited banked travel |
| Balance | Rim/spokes + staff + roller jewel (P029) | balance | Own pivot; oscillates about equilibrium |
| Motion works | Cannon pinion 12 T (P026), minute wheel 36 T + pinion 10 T (P012), hour wheel 40 T (P035) | centre (coaxial hour wheel) | Dial side |
| Winding train | Crown 35 T, ratchet 56 T, winding/sliding pinions, setting wheels 16/16 | various | Not part of the going train |

## Measured dimensions (independent sample, S04)

18 rows transcribed in `reference-data/measurement-table-6498-1.json`. Key values:

| Component | Teeth | Major/outside Ø (mm) | Reported module (not mesh data) |
|---|---:|---:|---:|
| Barrel drum | 88 | 17.30 | 0.191 |
| Centre wheel / pinion | 80 / 12 | 12.48 / 2.54 | 0.151 / 0.187 |
| Third wheel / pinion | 60 / 10 | 8.63 / 1.71 | 0.138 / 0.147 |
| Fourth wheel / pinion | 70 / 8 | 8.42 / 1.26 | 0.116 / 0.130 |
| Escape wheel / pinion | 15 / 7 | 6.34 / 0.97 | — / 0.111 |
| Balance wheel | — | 14.05 | — |
| Cannon pinion | 12 | 3.05 | 0.224 |
| Minute wheel / pinion | 36 / 10 | 8.30 / 2.51 | 0.214 / 0.216 |
| Hour wheel | 40 | 8.73 | 0.204 |
| Ratchet wheel | 56 | 13.76 | 0.234 |
| Crown wheel | 35 | 8.86 | 0.235 |
| Setting / intermediate setting wheel | 16 / 16 | 3.85 / 3.85 | 0.205 / 0.205 |

Rules: these are **outside** diameters on a worn sample, not pitch diameters or tolerances.
Reported module estimates differ within known mating pairs (e.g. barrel .191 vs centre pinion
.187) — never construct gears from them and expect exact mesh. Module ≈ Ø/(N + constant) is the
source's own profile assumption.

## Layers (rear to dial)

1. Dial and hands (separate small-seconds display at 6).
2. Dial-side motion works and keyless works (revealed only for winding/setting explanations).
3. Mainplate with pivot locations.
4. Barrel, going train and pinions at correct relative axial levels.
5. Bridges and supports (train, barrel, pallet, balance).
6. Escape wheel, pallet fork, roller, balance, hairspring.
7. Bearings, jewels, screws and structural details when useful.

Exploded view is a **presentation transform only**; assembled mode restores exact stored local
transforms. Do not use the exploded drawing's separations as running Z coordinates.

## Known topology (from S02/S03 drawings)

- Bridge side with stem upward: balance lower-left, large ratchet wheel right of centre, crown
  wheel above/left of it, train bridge on the left. Crown-right view (dial at 3) rotates the whole
  drawing consistently: balance upper-left. Use as topology reference, not scaled CAD.
- Barrel sits under the ratchet/barrel bridge; ratchet wheel couples to the arbor, drum teeth
  drive the centre pinion. Crown wheel and ratchet are winding train.
- Centre, third, fourth and escape each have wheel + pinion on a shared shaft; mesh occurs between
  a wheel and the next pinion at the correct axial level.
- Bridges: train bridge (gear pivots), barrel bridge (barrel, winding, centre bearing), pallet
  bridge (fork), balance bridge (balance + regulator).
- Dial side: keyless works + motion works; small-seconds shaft offset from centre.

## Geometry unknowns (not to be fabricated)

Pivot coordinates / centre distances; axial heights and hand-fitting stack (S02 p.20 refers to a
separate drawing not supplied); tooth profiles and root radii; root/module compatibility;
escapement contact geometry, banking and draw; drop/run-to-banking angles; IS 29 escape tooth
specification; barrel spring turns, strip length/width/thickness; tolerances.

## Approximation strategy

1. Schematic scale from measured outside diameters (e.g. barrel 17.30 and balance 14.05 against
   36.60 mm envelope).
2. For each schematic mesh choose one shared pitch module `m`, pitch radii `r = m·N/2`, centre
   distance `r₁ + r₂`; log the departure from the measured outside diameters.
3. Substitute equal 12° net escape half-steps and clearly schematic escapement geometry, with
   symbolic fallback if contact cannot be drawn without impossible intersections.
4. Pivots at logical shaft centres; each assembly anchored at its own pivot; layers separated
   with representative axial offsets.
5. Label all schematic geometry in documentation and (where relevant) in UI; never call it CAD.
