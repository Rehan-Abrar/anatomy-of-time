# Calculation Verification — W01

Actual arithmetic executed during W01 with Node v24.12.0 against the supplied fixtures
(`reference-data/`). This verifies the **research numbers**, not a simulation implementation.
All values below were produced by a script run in W01; full script output is summarised here.

## Independent calculations

| Calculation | Result | Fixture / expected | Status |
|---|---|---|---|
| Train ratios 88/12, 80/10, 60/8, 70/7 | 7.333333, 8, 7.5, 10 | — | verified |
| Overall barrel→escape multiplication | **4400** | 4400 | PASS |
| Centre→fourth | 80/10 × 60/8 = **60** | 60 | PASS |
| Centre→escape | 60 × 10 = **600** | 600 | PASS |
| Beats per second = 2 × 2.5 Hz | **5** | 5 | PASS |
| Vibrations per hour | **18,000** | 18,000 | PASS |
| Escape revolution rate (5 ÷ 30) | **10 rpm** | 10 | PASS |
| Fourth wheel rate | **1 rpm** | 1 | PASS |
| Third wheel rate | **2/15 ≈ 0.13333 rpm** | 2/15 | PASS |
| Centre wheel rate | **1/60 ≈ 0.016667 rpm** (1 rev/h) | 1/60 | PASS |
| Barrel rate | **1/440 ≈ 0.0022727 rpm** | 1/440 | PASS |
| Motion works (36/12)(40/10) | **12** | 12 | PASS |
| Escape advance per beat (360°/30) | **12°** | 12° | PASS |
| Full 52 h budget = 52·3600·5 | **936,000 beats** | 936,000 | PASS |
| Per-beat normalised work | **1.0683760683760685e−6** | matches JSON | PASS |
| Full-budget revolutions | escape 31,200 · fourth 3,120 · centre 52 · barrel 7.090909 | matches | PASS |
| κ/I = (2π·2.5)² = (5π)² | **246.74011002723395 s⁻²** | matches JSON | PASS |
| f at stiffness 1.04, inertia 1 | **2.5495097567963927 Hz** | matches fixture | PASS |
| 2.5001 Hz projected daily error | **+3.4560000000034563 s/day** | +3.456 | PASS |

## Fixture cases verified

`verification-cases.json` → 6 nominal cases (1 s, 6 s, 60 s, 3600 s, 43200 s, 187200 s):
for each, beats, full oscillations, escape/fourth/third/centre/barrel revolutions, hour-hand
revolutions and remaining normalised budget were recomputed from first principles and matched
within relative tolerance 1e-9. **6/6 PASS.**

- Sign convention reproduced: escape +, fourth −, third +, centre −, barrel +. Example at 1 s:
  escape +0.166667 rev, fourth −0.016667, third +0.002222, centre −0.0002778,
  barrel +3.78788e−5.
- Hour hand at 43,200 s = 1.0 revolution; at 187,200 s = 4.3333 (16 h / 12 h).

`verification-cases.json` → oscillator cases: both checked (see table above).

`verification-cases.json` → crown-mode cases: checked logically against the contract and the
manufacturer source (S02 p.18): set mode advances 5 beats and +1 s small seconds with normal budget
consumption; `setHands(3600 s)` adds 3600 s of hand offset with 0 extra beats and 0 budget change.
They cannot be executed against a simulation yet (not implemented) — **planned tests T-C01/T-C02**.

## Measurement table consistency

18 rows inspected; 16 rows with a reported module satisfy
`majorDiameter / (teeth + moduleConstant) ≈ moduleReported` (all within 0.0005 mm): **PASS**.
Escape wheel and balance wheel have no reported module by design. Note: modules differ within
mating pairs and are not valid mesh data.

## Crosswalk consistency

42 functional entries; 42 unique 2025 IDs; 42 unique 2014 reference strings; key mappings verified
(escape 12, third 13, second/fourth 14, centre 15, pallet fork 25, hour wheel 29): **PASS**.

## Not verified (planned simulation tests)

All tests in `docs/architecture/scientific-test-plan.md` T-K*, T-S*, T-O*, T-E*, T-C* and T-F*
that require a running simulation are **planned**, not executed. No simulation implementation
exists in W01 beyond the W00 pure ratio helper
(`src/simulation/gearTrain.ts`, unit-tested 4/4 in W00 and re-run in the W01 regression).
