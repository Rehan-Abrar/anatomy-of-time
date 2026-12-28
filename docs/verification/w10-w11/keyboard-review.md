# W10 keyboard review

Spec: `tests/e2e/w10-keyboard.spec.ts` (7 tests). All seven pass.

The review is not "every button is focusable". It checks that the whole experience can be driven
without a pointer, and that representative learning and repair tasks are actually **completed**
with the keyboard.

## Tab order

The Tab order was walked from the top of the document with 160 presses and checked against a
list of every control the experience depends on (30 controls):

`sound-toggle`, `hero-open`, `hero-wind`, `wind-turn`, `wild-release`, `gear-driver`,
`gear-turn`, `predict-opposite`, `esc-next`, `catch-lift`, `balance-hit`, `balance-weight-a`,
`exp-stiffness`, `exp-inertia`, `balance-start`, `exp-impulse`, `exp-start`, `view-movement`,
`watch-start`, `speed-slow`, `watch-step`, `ws-wind-turn`, `ws-start`, `ws-hint`, `ws-reset`,
`finale-pause`, `finale-crown`, `finale-path-btn`.

**Result: all present in the Tab order.** `cmp-skip` is deliberately excluded: it is `disabled`
until the bare spring has been released, so it correctly leaves the order until then.

The skip link is the very first tab stop and moves focus to the first experiment.

## Focus visibility

- 45 consecutive Tab presses: every focused control was hit-tested with
  `document.elementFromPoint` at its own centre, skipped only for controls that live inside the
  sticky bar itself. **No focused control was obscured** by the sticky header.
- The 150 ms skip-link reveal is allowed to settle before measuring.
- 80 Tab presses from the skip link produced more than six distinct focus stops, so focus is not
  trapped anywhere.

## Tasks completed with the keyboard only

| Task | Keys used | Result |
|---|---|---|
| Navigate to a chapter | `Tab` + `Enter` on the chapter nav | PASS |
| Predict the gear direction | `Tab` + `Enter` on the predict chip, `aria-pressed` updates | PASS |
| Turn the driver wheel | focus the driver, then arrow keys — both readouts move | PASS |
| Change hairspring stiffness and balance weight | focus the range input, then arrow keys; the rhythm readout responds | PASS |
| Treat the sliders as a way back to nominal | arrow keys return the readout to exactly 2.50 osc/s | PASS |
| Start the balance | `Tab` + `Enter`; beats increment past 1 | PASS |
| Step the escapement | `Tab` + `Enter` on the step button | PASS |
| Repair case 01 | `Enter` on "Wind a turn", then `Enter` on "Start the balance" → the success card appears | PASS |
| Repair case 04 | `Enter` on the case tab, then `Enter` on "in" until the rhythm reads 2.50 /s → the success card appears | PASS |
| Pause and resume the finale | `Enter` toggles `aria-pressed` both ways | PASS |
| Pull the crown in the finale | `Enter` sets `aria-pressed="true"` | PASS |
| Replay the energy path | `Enter` produces the note | PASS |
| Turn sound on and off | `Enter` toggles `aria-pressed` and the label | PASS |

Case 04 was completed the way a visitor would: reading the rhythm back after each press. Twelve
keypresses overshoot to the minimum inertia and leave the watch running fast, which confirms the
control is real rather than a scripted success.

## Direct-manipulation equivalents

Every drag gesture has a keyboard and a button route:

| Gesture | Keyboard | Button |
|---|---|---|
| Wind the crown (hero, chapter 02, chapter 09, finale) | arrow keys on the crown `role="slider"` | "Wind a turn" |
| Turn the driver wheel | arrow keys on the driver | "Turn it once" |
| Lift the catch | arrow keys on the lever | "Lift the catch" |
| Move the balance weights | arrow keys on each weight | "in" / "out" buttons, and the HTML range inputs |
| Seat the pallet fork, reconnect the coupling | arrow keys on the handle | "Restore" / "Connect" |

Covered by the W07 test `keyboard alternatives reach every direct-manipulation action` plus the
W10 tasks above.

## Gesture edge cases

- Pointer capture: dragging a handle and releasing outside the figure does not leave the drag
  active. Releasing over another control does not trigger that control.
- Touch emulation at 390 × 844 and 360 × 780: the crown, coupling and weight handles respond to
  drag, and each has the button equivalent at a comfortable size.
- The magnetic snap around nominal inertia means a keyboard visitor cannot stop one step off
  nominal and be told it is wrong — pressing "in" until the readout says 2.50 lands exactly on
  the accepted value.

## Not covered

- A real switch-control or voice-control session.
- On-screen keyboard on a physical phone.
