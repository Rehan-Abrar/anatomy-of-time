# W08–W09 editorial audit

Date: 2026-12-28
Scope: every visitor-facing string in `index.html`, `src/experience/main.ts` and the W08–W09
illustration copy in `src/illustrations/scenes/index.ts` and `src/illustrations/scenes/w07.ts`.

Method: read the copy at Level B (a 13-year-old should understand it without algebra), then
applied the project editorial skills (`explorable-pedagogy` and Humanizer) while protecting
numbers, scientific qualifiers and mechanical claims. The pass removed unnecessary technical
jargon and corrected wording that no longer matched the simulation. Nothing in the pass changed
the mechanical model except the calibration tolerance, which is recorded separately below.

## Changes applied

| Location | Before | After | Why |
|---|---|---|---|
| Chapter 08 heading | Four watches that do not work. | Four watches on the bench. None of them works quite right. | Names the actual repair bench and reads like a person speaking. |
| Escape wheel wording (chapters 04, 05, 08 and scenes) | half a tooth | half the distance from one tooth to the next | "Half a tooth" was wrong; the step is half the 24° pitch between teeth. |
| Escapement view note | The pallet fork pushes the escape wheel, which gives the balance a small push. | The escape wheel steps 12° on average per beat and pushes the pallet fork, which gives the balance a small push. | Restores the true cause-and-effect order and keeps the average 12° step. |
| W07 copy and labels | motion works | a small set of gears under the dial | Plain language; the mechanism is named in the views that show it. |
| W07 copy and labels | arbor | shaft (where the technical word was not needed) | Keeps the engineering term in Level A docs and the accessible name where it helps. |
| W07 coupling interaction | mesh / small coupling | slide the coupling until it touches / pulled out of contact | The visitor sees two wheels meeting; "touch" is verifiable on screen. |
| W07 case 03 | impulse lever / lever | pallet fork | Matches the part name used everywhere else and in the buttons. |
| Chapter 02/03 and W07 copy | small wheel / Each mesh reverses direction | driven wheel / Each pair of touching wheels reverses direction | Consistent everyday nouns without losing the reversal rule. |
| Calibration feedback | keeps perfect time (within ±0.5%) | no measurable drift / Keeps time to within a minute or two a day (within ±0.1%) | The displayed claim now follows from `RHYTHM_TOLERANCE = 0.001`; 0.1% is about 86 s/day. |
| Finale fine print | it ignores friction | a simplified model of energy loss. Real watches also face lubrication, wear and temperature | Acknowledges real losses instead of claiming friction does not exist. |
| Finale heading and lead | The watch is running. This is what you are looking at. | Every part you have met, working in one watch. | Connects the four repair cases to the complete movement without implying it is one of them. |
| Finale closing | …and that is how a trapped spring becomes a way of keeping time. | …an escapement lets it out one step at a time, and the hands count the steps. | Shorter, concrete, and parallel to the energy-path explanation. |
| Solved case titles | generic fault titles remained after success | Wound and running · The drive gets through · The swing holds · In step with the reference | The case closes on the repaired state; the label also appends "· repaired". |
| Solved case copy | every swing gets a small push back | from the escapement | Names the source of the push and removes the unexplained agent. |
| W07 buttons and hints | small wheel / lever / mesh | driven wheel / pallet fork / touch | Matches the visible parts and the direct-manipulation model. |
| Rhythm chapter caption | One step per beat | 1 step per beat (unchanged label; unstyled disc fixed in CSS) | The label was accurate; the unstyled black background was a visual defect. |
| Hero and watch caption | second hand | small seconds hand | The dial shows a small seconds subdial, not a centre seconds hand. |
| Various | simply / perfect / exact emphasis | plain statements | Removes empty intensifiers and unverifiable claims. |

## Mechanical and numerical claims checked

- 2.5 oscillations per second = 5 beats per second = 18,000 beats per hour.
- 12° average escape-wheel step per beat = half of the 24° tooth pitch.
- `RHYTHM_TOLERANCE` = 0.001 (0.1%); 0.1% of 86,400 s = 86.4 s per day, inside "a minute or
  two a day". The unit test in `tests/unit/workshop.test.ts` guards this relationship.
- The lecture/demo model is still described as educational, not a rate predictor for a real
  calibre.
- Real-world losses are named (lubrication, wear, temperature) without claiming to model them.

## Read-aloud and accessibility notes

- Zeros and labels the tests depend on are unchanged: `#ws-case-title`, `#ws-case-label`,
  `#ws-drift`, `#repair-title`, the rhythm buttons and the initial status line all keep their
  meaning. `tests/e2e/w07.spec.ts` now also checks the repaired titles and drift feedback.
- Ctrl+F check: no remaining "half a tooth", "impulse lever" or "ignores friction" in the
  visitor-facing files.
