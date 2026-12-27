# W06 — Interaction Contract Coverage Audit

Audit of the 21 stable interaction contracts in `docs/product/interaction-specifications.md`
against the code at the end of W06. Each row records what the contract asks for, what exists,
and the evidence that proves it runs. "Strengthened" means the contract was already delivered
and W06 raised its teaching value; "Planned" means it is deliberately left for a later work
package.

| Contract | Title | State after W06 | What the visitor does now | Evidence |
|---|---|---|---|---|
| CH01-01 | Inspect and reveal the movement | Delivered (W05) | Rotate the watch, open the case, reveal the movement | `experience.spec.ts` hero tests; `smoke.spec.ts` |
| CH01-02 | Try winding the stopped watch | Delivered (W05) | Drag or button-wind the crown; the watch still does not tick | `experience.spec.ts` winding; `chapters.spec.ts` |
| CH02-01 | Wind the cutaway barrel | Delivered (W05) | Wind a turn, watch the spring tighten against the arbor, read stored energy | `chapters.spec.ts` beat 1; `desktop-ch02-wind.png` |
| CH02-02 | Uncontrolled spring sandbox | **Strengthened** | Release the bare spring, watch it empty, and compare it side by side with the same charge held by an escapement and a balance. "Skip a minute ahead" advances only the regulated teaching clock | `w06.spec.ts` (2 tests); `desktop-ch02-compare-*.png` |
| CH02-03 | The click: a one-way catch | Partial (W05) | Explained in copy; winding is increment-only, so the spring visibly cannot be un-wound through the crown. No separate ratchet-click demonstration | `index.html` chapter 02 copy; `chapters.spec.ts` wind monotonicity |
| CH03-01 | Toy gear pair (40:10) with count dots | **Strengthened** | Guess the direction first, then turn the driver (drag, button, arrow keys, or "Turn it once"); completed turns read 1.00 vs −4.00 and the ratio is stated as 4 : 1 | `w06.spec.ts` predict/full-turn; `chapters.spec.ts`; `desktop-ch03-predict.png` |
| CH03-02 | Connect stages and reveal the real train | **Strengthened** | Compound wheel-and-pinion scene, a side elevation showing the wheel and its pinion turning on one shaft, then the four train pairs revealed in order | `chapters.spec.ts` compound + train; `desktop-ch03-shaft.png` |
| CH03-03 | Hands follow the train | Delivered (W05) | The hands and small seconds move with the train in chapter 07 | `chapters.spec.ts`; `desktop-ch07-time.png` |
| CH04-01 | Escapement cycle stepper | **Strengthened** | Step a single beat with Back / Next step / Play through five labelled stages; the wheel advances 12° only at the impulse stage; the drawing highlights the engaged stone, the fork and the direction of travel | `w06.spec.ts` stepper tests; `desktop-ch04-impulse.png` |
| CH04-02 | Unlocked wheel sandbox | Partial — lift-the-catch demo | Dragging the catch (or pressing the button) releases one beat at a time; the wheel never free-runs, which is the point of the chapter | `experience.spec.ts` beat 3 |
| CH05-01 | Spring stiffness (rhythm sandbox) | **Strengthened** | Stiffness slider visibly tightens the hairspring spiral, changes frequency and drift, and moves the reference coil out of step | `w06.spec.ts` reference-oscillator test; `desktop-ch05-mistuned.png` |
| CH05-02 | Move rim weights (inertia) | **Delivered** | Drag the two brass rim weights around the balance, or focus one and use ↑ / ↓ in 0.02 steps; the readout, radius and frequency follow | `w06.spec.ts` keyboard + pointer drag test; `desktop-ch05-rhythm.png` |
| CH05-03 | Compare beat counts / reference clock | **Delivered** | A reference oscillator swings beside the balance; the caption says in step / out of step and translates the error into plain time per day | `w06.spec.ts`; `desktop-ch05-rhythm.png` |
| CH06-01 | Impulse on/off (feedback loop) | **Strengthened** | A live strength trace shows the saw-tooth of pushes; switching the push off turns it into a fall; a flash marks each push on the balance | `w06.spec.ts` trace test; `desktop-ch06-trace.png`, `desktop-ch06-decay.png` |
| CH06-02 | Restart after decay | **Strengthened** | The trace caption explains that no pushes are coming in, so restoring the push restarts the swing and it climbs back | `w06.spec.ts` trace test; `experience.spec.ts` beat 6 |
| CH07-01 | Energy fault repair | Delivered (W05) | Chapter 08: wind, start, restore the push; the watch ticks again | `chapters.spec.ts` repair test |
| CH07-02 | Rate fault repair | Planned (W07) | Not in W06 scope | — |
| CH07-03 | Optional fault variants | Planned (W07) | One fault is offered in chapter 08 | — |
| CH08-01 | Free exploration (pause, layers, trace, slow tick) | **Strengthened** | View chips are labelled for what they show, "Whole movement" resets the inspection, bridges toggle, parts can be picked, speed 1× / ¼× | `experience.spec.ts` beat 5 |
| CH08-02 | Displayed time vs reference clock | **Strengthened** | Beat chain five pips → 1 second → 1 minute → 1 hour, plus "Step one beat" / "Step five beats" with the dial and the reference clock side by side | `w06.spec.ts` beat-chain test; `desktop-ch07-counting.png` |
| CH08-03 | Crown push/pull: setting without stopping the tick | Planned (W07+) | Not in W06 scope | — |

## Summary

| State | Count |
|---|---|
| Strengthened in W06 | 9 |
| Delivered new in W06 (CH05-02, CH05-03) | 2 |
| Delivered unchanged (W05) | 5 |
| Partial (documented) | 2 |
| Planned for a later work package | 3 |
| **Total** | **21** |

Every contract that the visitor can reach today is exercised by at least one automated browser
test; the three planned contracts are named in the W06 scope as out of bounds, not gaps left by
accident.
