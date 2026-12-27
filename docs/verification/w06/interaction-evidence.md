# W06 — Interaction Evidence

Each new or changed interaction was driven through Chrome (Playwright) against
`http://localhost:5180/`. Automated coverage lives in `tests/e2e/w06.spec.ts` (9 tests); this
page records what each one does and what was observed.

| Interaction | What the visitor does | Observed result | Test |
|---|---|---|---|
| Chapter 02 comparison | Release the bare spring | The bare wheel empties to 0% in about a second and fades; the regulated side still shows 45% and its beat counter climbs | `w06.spec.ts:9` |
| Chapter 02 comparison | Press "Skip a minute ahead" | Only the regulated teaching clock advances: ~300 beats counted, energy unchanged at 45% (one minute of a 45%-charged model), main watch untouched | `w06.spec.ts:34` |
| Chapter 02 comparison | "Rewind both" | Both cards return to the starting state and the skip button disables again | same tests |
| Chapter 03 prediction | Choose "The same way" or "The opposite way" | The chip becomes pressed (`aria-pressed="true"`) and the note asks the visitor to turn the driver | `w06.spec.ts:50` |
| Chapter 03 full turn | Press "Turn it once" | Driver counters read 1.00 / −4.00; the note confirms the prediction or corrects it without scoring | `w06.spec.ts:50` |
| Chapter 03 shaft | Press "Turn the input" | The wheel dot and the pinion dot travel round the same shaft line, the pinion four times faster | `desktop-ch03-shaft.png` |
| Chapter 04 stepper | Back / Next step / Play | Five labelled stages; the wheel only turns at Impulse (12° each time), the engaged stone, the fork and the direction arc are highlighted | `w06.spec.ts:67` |
| Chapter 04 guide ring | Scroll to the chapter | The escape wheel guide ring now sits entirely inside the illustration; the bounding box is checked against the SVG box | `w06.spec.ts:105` |
| Chapter 05 rim weights | Drag a weight, or focus it and press ↑ / ↓ | Inertia changes in 0.02 steps, `aria-valuenow` follows, the weight moves outward, the frequency readout slows | `w06.spec.ts:123` |
| Chapter 05 reset | "Back to normal" | Stiffness and inertia return to 1.00 and the frequency to 2.50 osc/s | `w06.spec.ts:123` |
| Chapter 05 reference | Move either control | The reference coil keeps its own 2.5 Hz swing; the caption switches from "in step" to "out of step" and states the drift in days, minutes or seconds | `w06.spec.ts:160` |
| Chapter 05 springs | Scroll past the sandbox | Mainspring in its barrel and the hairspring on its balance are shown side by side, in different colours, labelled with their jobs | `desktop-ch05-springs.png` |
| Chapter 06 trace | Start the balance | The trace fills with the saw-tooth of pushes; switching the push off turns it into a fall and the caption says why | `w06.spec.ts:177` |
| Chapter 06 push flash | Watch the balance | A small arc flashes on the balance each time the escape wheel pushes; the effect is skipped under reduced motion | `desktop-ch06-trace.png` |
| Chapter 07 beat chain | "Step one beat" / "Step five beats" | One pip lights per beat; five beats fill the seconds bar to 1 s and the dial reads 00:00:01 while the reference clock reads real time | `w06.spec.ts:208` |
| Chapter 07 inspection | View chips and "Whole movement" | Views still switch and clear part highlights; the reset is styled apart from the view toggles | `experience.spec.ts` beat 5 |

## State isolation

The chapter 02 comparison owns its own `WatchEngine`, created beside the sandbox and advanced in
the same animation loop. `w06.spec.ts` asserts that skipping a minute on it leaves the main
watch's stored energy and beat count at zero.

## Keyboard, pointer and reduced motion

- Rim weights are `role="slider"` elements with `tabindex="0"`, `aria-valuenow` updated on every
  change; ↑ / ↓ move them in 0.02 steps.
- The prediction chips are real buttons with `aria-pressed`.
- The stepper buttons, skip, rewind and step-beat controls are plain buttons.
- Pointer drags use pointer capture and are cancelled cleanly on pointer up/cancel.
- `w06.css` disables the new transitions and flashes under `prefers-reduced-motion: reduce`; the
  reduced-motion browser test (`experience.spec.ts`) still passes.

## Console

Every W06 test fails on any console error. All 9 tests reported none.
