# Scientific Test Plan

Formal acceptance tests translated from `docs/research/horology/12-verification-and-acceptance.md`
and `reference-data/verification-cases.json`. **All simulation tests below are planned**; nothing
in this list has been executed against a full simulation (W03+). W01 verified only the research
fixtures arithmetically — see `docs/verification/w01/calculation-verification.md`.

Legend: **U** = Vitest unit test, **I** = Playwright integration, **V** = visual/schematic review,
**UX** = browser usability/a11y review, **M** = manual review with participants.

## 1. Nominal arithmetic (unit, exact)

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-N01 | Full oscillations per second | 2.5 | U |
| T-N02 | Beats per second / per hour | 5 / 18,000 | U |
| T-N03 | Oscillation period / beat interval | 0.4 s / 0.2 s | U |
| T-N04 | Completed beats in 1 s / 1 min / 1 h | 5 / 300 / 18,000 | U |
| T-N05 | Escape wheel revolution rate | 10 rpm; 1 rev per 30 beats | U |
| T-N06 | Fourth wheel / centre wheel / hour wheel rates | 1 rpm / 1 rev per h / 1 rev per 12 h | U |
| T-N07 | Barrel rate | 1 rev per 440 min | U |
| T-N08 | Barrel-to-escape multiplication | 4400 | U |
| T-N09 | Centre-to-fourth / centre-to-escape ratios | 60 / 600 | U |
| T-N10 | Motion-works reduction | 12:1 | U |
| T-N11 | 52 h nominal budget totals | 936,000 beats; 468,000 cycles; 31,200 escape rev; 3,120 fourth rev; 52 centre rev; 7.090909 barrel rev | U |
| T-N12 | 2.5001 Hz projected rate | +3.456 s/day | U |
| T-N13 | Fixture match | All nominal cases in `verification-cases.json` match within tolerance (relative 1e-9) | U |
| T-N14 | Escape advance | 12° average net per beat; 24° per oscillation; clear of continuous spin | U |

## 2. Kinematics and direction

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-K01 | Four external train meshes alternate sign | escape +, fourth −, third +, centre −, barrel + in common rear view | U |
| T-K02 | Coaxial wheel and pinion | share one angle on each shaft | U |
| T-K03 | 30 completed beats | escape angle +360° | U |
| T-K04 | 2 completed beats | escape angle +24°, side toggled twice | U |
| T-K05 | Hand angles from tick count | 5 beats → sec +1.2°; 300 → min +6°; 18,000 → hour +30°; modulo at render | U/I |
| T-K06 | Unwrapped internal angles | no 0–360 wrap error over 52 h | U |
| T-K07 | Front/rear view signs | flip all components consistently, never one | V |

## 3. State, determinism and time stepping

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-S01 | Frame-rate independence | same elapsed sim time → equal counts/angles within tolerance | U |
| T-S02 | Step granularity | 1 s in one call = 10 × 0.1 s (no lost/double events) | U |
| T-S03 | Long delta | all events processed chronologically; beat count correct | U |
| T-S04 | Pause / resume | paused sim time frozen; resume continuous; no catch-up burst after visibility change | U/I |
| T-S05 | Budget depletion at baseline | stops at documented tolerance; never negative | U |
| T-S06 | Wind direction/mode | budget rises only in wind mode productive sign; clamps at 1; reverse no change | U |
| T-S07 | Locked wheel stationary | inspection transitions add no extra ticks; locked stage has zero wheel motion | U/I |
| T-S08 | No animation-induced ticks | animation completion callbacks cannot increment `tickCount` | I |
| T-S09 | Reference vs indicated clock | reference advances with unpaused sim time; indicated follows tick state; stopped shows frozen hands | U/I |
| T-S10 | Sandbox isolation | sandbox reset never alters main watch | U/I |
| T-S11 | View agreement | all views read identical snapshot at the same time | I |
| T-S12 | Invalid inputs | negative / non-finite time or factors rejected, no state change | U |
| T-S13 | Snapshot immutability | consumers cannot mutate authoritative state | U |

## 4. Oscillator

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-O01 | Baseline frequency | 2.5 Hz from baseline factors | U |
| T-O02 | Stiffness response | raising stiffnessFactor raises f by √k; 1.04 → 2.54951 Hz | U |
| T-O03 | Inertia response | raising inertiaFactor lowers f by 1/√i | U |
| T-O04 | Combined factors | `f = 2.5·sqrt(k/i)` within tolerance | U |
| T-O05 | Factor change continuity | phase preserved, frequency changes smoothly, no fake events | U |
| T-O06 | Decay without impulse | amplitude decreases; below threshold ticks stop | U |
| T-O07 | Sustain with impulse | nominal gain/loss balances for stable amplitude at baseline energy | U |
| T-O08 | Zero energy | no sustained oscillation/ticks from zero power | U |
| T-O09 | Virtual nudge | `start()` only when stopped; labelled; never creates beats with budget 0 | U |
| T-O10 | Daily drift formula | `86400·(f/2.5 − 1)` matches fixture; illustrative only | U |

## 5. Escapement and crown behaviour

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-E01 | Each completed beat | toggles side once; increments tick once; consumes one budget unit | U |
| T-E02 | Beat cadence | at baseline 5 beats/s */ events (phase convention: first completed beat at 0.2 s) | U |
| T-E03 | Jam fault | no unlock/advance while engaged; clearing restores | U |
| T-E04 | Stage stepping | lock/unlock/impulse/drop transitions never add ticks; net advance 12° | U |
| T-C01 | Non-hacking setting | in `set` mode, advancing 1 s → 5 beats, +1 s small seconds, normal budget consumption (fixture `non_hacking_setting`) | U/I |
| T-C02 | Hand offset only | `setHands(3600)` → offset +3600 s, 0 extra beats, 0 budget change, 0 small-seconds advance (fixture `setting_offset_only`) | U/I |
| T-C03 | Crown pull on stopped watch | does not start it | U |
| T-C04 | Winding in set mode | set mode never winds/charges budget | U |

## 6. Faults and repair

| ID | Assertion | Expected | Suite |
|---|---|---|---|
| T-F01 | Depleted energy | budget 0 stops driven train; balance briefly decays; no negative budget | U |
| T-F02 | Disconnected transmission | no power reaches escapement; no ticks | U |
| T-F03 | Missing impulse | amplitude decays; ticks stop below threshold; restoring requires causal restart | U |
| T-F04 | Stiff hairspring | faster rate; hands gain time; tuning to 1 restores nominal | U |
| T-F05 | Excess inertia | slower rate; hands lose time; tuning restores nominal | U |
| T-F06 | Repaired derivation | "repaired" derived from restored state; fixing one fault leaves others intact | U/I |

## 7. Browser integration (planned; Playwright)

| ID | Assertion |
|---|---|
| T-B01 | Every chapter page loads with no console errors. |
| T-B02 | CH02 winding: crown drag and Wind button both raise energy; reverse drag does not lower it. |
| T-B03 | CH03 ornaments: turning toy driver once rotates driven exactly 4× opposite direction. |
| T-B04 | CH04 stepper: Next/Prev/Pause and slider work; 0 extra ticks from stepping; locked wheel stationary. |
| T-B05 | CH05: stiffness and inertia controls change the displayed frequency consistently; reset restores 2.5 Hz. |
| T-B06 | CH06: impulse off decays/stops; on restores; no duplicate ticks across pause/resume. |
| T-B07 | CH07: energy fault and rate fault are independently repairable; "repaired" appears from state. |
| T-B08 | CH08: crown non-hacking demo keeps small seconds running in set mode; hands-only offset. |
| T-B09 | Keyboard-only route through all core interactions; visible focus; drag alternatives exist. |
| T-B10 | Reduced-motion and pause work; audio opt-in; no audio-only cues. |
| T-B11 | WebGL-unavailable fallback keeps explanatory content and SVG diagrams usable. |
| T-B12 | No revealed placeholder or non-functional controls on shipped pages. |

## 8. Visual schematic review checklist (V)

At chosen views and stages verify: wheel+pinion coaxial angles; mesh directions; spring attachments
(arbor & drum, hairspring stud & arbor); balance reverses rather than spins; pallet pivots on its
own axis; roller enters/exits near centre; locks alternate; no tooth/pallet passes through solid
material; schematic approximations labelled; exploded/assembled round-trip; dial hand directions
and small-seconds offset; source-artwork licence compliance (original illustrations only).

## 9. Teen usability review (UX/M, planned with consent)

- Browser tests and supervised usability sessions in the 13–18 range; narrate reasoning, not only
  rate appeal.
- Target 6–9 minutes of genuine interaction; measure observed time rather than padding copy.
- Ask: What powers a watch? What sets its rhythm? What would happen without the escapement? Do you
  confuse the two springs?
- Record discoverability without instructions, energy-vs-rhythm distinction, and stuck points.
- Report lab evidence honestly; never fabricate field or engagement metrics.

## Completion rule

Do not label W03 or any released site scientifically verified until these tests have actually
been run and recorded. W01 evidence covers only the research-fixture arithmetic (T-N01–T-N14
inputs) and the W00 regression suite.
