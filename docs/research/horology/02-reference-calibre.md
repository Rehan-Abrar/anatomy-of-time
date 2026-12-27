# Reference calibre — ETA/Unitas 6498-1

A calibre is a movement design. We use the 6498-1 because its large manual-wind architecture offers a useful reference for demonstrating the essential mechanisms, with a small-seconds display and no complications needed. The website should say “an educational model inspired by the ETA 6498-1” rather than implying it reproduces factory CAD.

## Published facts [S01, S02]

| Property | Value |
|---|---|
| Movement diameter | 36.60 mm |
| Movement height | 4.50 mm (not complete watch thickness) |
| Winding | Manual |
| Display | Hours, minutes, small seconds |
| Crown | 3 o’clock (bracelet view); two positions, non-hacking time setting (S02 p.18) |
| Jewel count | 17 |
| Regulator system | ETACHRON |
| Nominal oscillator | 2.5 Hz = 18,000 vibrations/hour |
| Minimum power reserve | 46 hours (2025 technical communication) |
| Typical power reserve | 52 hours (same document) |
| Typical balance lift angle | 44° (not amplitude) |

The 2014 document [S03] lists 46 hours running time. Use the newer document for the minimum/typical distinction, not a promise about every individual watch. Do not confuse this movement with 6497 or 6498-2 variants. Use a simple 12-hour dial with sub-seconds; the bracelet display is shown on S02 p.18 with small seconds at six. Exact internal geometry remains schematic.

## Provenance categories

- `manufacturer`: S01/S02 explicitly publish the value.
- `independent_measurement`: S04 reports measured sample data; not factory tolerances.
- `derived`: computed from the above using stated assumptions.
- `educational_approximation`: an intentionally chosen model or visual dimension.
- `unknown`: no supported value; use null rather than fabricating a dimension.

### Numerical baseline

5 half-swings (beats) per second; 2.5 full oscillations per second; 0.2 s between evenly spaced beats; 0.4 s per full cycle. At nominal operation, each beat advances indicated time by 0.2 seconds. Actual watches may have unequal intervals (beat error) and rate variations.

The measured wheel counts in 05 match nominal timing algebraically. This confirms internal consistency, not manufacturing tolerances. The JSON includes these counts and selected outside diameters. Exact pivot coordinates, tooth shapes, winding turns, mainspring material properties and torque curves remain unavailable.
