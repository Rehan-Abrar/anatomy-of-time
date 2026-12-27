# W07 — Interaction Contract Coverage Audit

Audit of the 21 stable interaction contracts in `docs/product/interaction-specifications.md`
against the code at the end of W07. The W06 audit flagged `CH07-01`, `CH07-02`, `CH07-03` and
`CH08-03` as planned in W07 and left `CH02-03` and `CH04-02` partial. This audit records what
the workshop and the finale delivered.

| Contract | Title | State after W07 | What the visitor does now | Evidence |
|---|---|---|---|---|
| CH01-01 | Inspect and reveal the movement | Delivered (W05) | Rotate the watch, open the case, reveal the movement | `experience.spec.ts` hero tests; `smoke.spec.ts` |
| CH01-02 | Try winding the stopped watch | Delivered (W05) | Drag or button-wind the crown; the watch still does not tick | `experience.spec.ts` winding; `chapters.spec.ts` |
| CH02-01 | Wind the cutaway barrel | Delivered (W05) | Wind a turn, watch the spring tighten against the arbor, read stored energy | `chapters.spec.ts` beat 1 |
| CH02-02 | Uncontrolled spring sandbox | Strengthened (W06) | Release the bare spring, watch it empty, compare with the regulated clock | `w06.spec.ts` |
| CH02-03 | The click: a one-way catch | **Partial (documented)** | Increment-only winding shows the spring cannot be unwound through the crown; there is no separate ratchet-click demonstration, and the workshop does not add one | Chapter 02 copy; `chapters.spec.ts` monotonic winding |
| CH03-01 | Toy gear pair (40:10) with count dots | Strengthened (W06) | Predict, then turn the driver and read the 4 : 1 ratio | `w06.spec.ts` |
| CH03-02 | Connect stages and reveal the real train | Strengthened (W06) | Compound wheel-and-pinion scene, shaft elevation, four train pairs in order | `chapters.spec.ts` |
| CH03-03 | Hands follow the train | Delivered (W05) | Hands and small seconds move with the train in chapter 07; the finale dial counts the same beats | `chapters.spec.ts`; `w07.spec.ts` finale |
| CH04-01 | Escapement cycle stepper | Strengthened (W06) | Five-stage stepper, 12° at the impulse stage | `w06.spec.ts` |
| CH04-02 | Unlocked wheel sandbox | **Partial (documented — lift-the-catch demo)** | The wheel beats one at a time and never free-runs, which is the chapter's teaching point. Case 03 of the workshop revisits the escapement as a fault rather than changing this demo | `experience.spec.ts` beat 3; `w07.spec.ts` case 03 |
| CH05-01 | Spring stiffness (rhythm sandbox) | Strengthened (W06) | Stiffness slider tightens the spiral and moves the reference coil out of step | `w06.spec.ts` |
| CH05-02 | Move rim weights (inertia) | Delivered (W06) | Drag the weights or use ↑ / ↓; the case 04 workshop repair reuses the same inertia model on its own engine | `w06.spec.ts`; `w07.spec.ts` case 04 |
| CH05-03 | Compare beat counts / reference clock | Delivered (W06) | Reference oscillator beside the balance; plain-language drift; case 04 compares against a reference balance and states a projected daily loss | `w06.spec.ts`; `w07.spec.ts` case 04 |
| CH06-01 | Impulse on/off (feedback loop) | Strengthened (W06) | Live strength trace and push flash; case 03 asks the visitor to diagnose the missing push from the fading swing | `w06.spec.ts`; `w07.spec.ts` case 03 |
| CH06-02 | Restart after decay | Strengthened (W06) | Restoring the push restarts the climb; in case 03 seating the lever alone does not revive a balance that has stopped — it still needs a start | `w06.spec.ts`; `w07.spec.ts` case 03; `workshop.test.ts` |
| CH07-01 | Energy fault repair | **Rebuilt in W07** | Case 01: the spring is empty; wind the crown (drag or button) and start the balance. Success only when the watch runs for 0.6 s of simulated time | `w07.spec.ts` cases 01 and crown drag; `workshop.test.ts` |
| CH07-02 | Rate fault repair | **Delivered in W07** | Case 04: the watch runs slow; move the rim weights inward (drag or buttons) until the rhythm is within 0.5% of 2.50 /s; the projection reads "Would lose about 54 minutes a day" before repair | `w07.spec.ts` case 04; `workshop.test.ts` |
| CH07-03 | Optional fault variants (connection, impulse, jam) | **Delivered in W07** | Case 02: coupling slid out of mesh — drag it back or press the button. Case 03: impulse lever lifted — seat it and restart the balance. A jam variant is not modelled; the three documented faults cover energy, connection and impulse | `w07.spec.ts` cases 02 and 03; `workshop.test.ts` |
| CH08-01 | Free exploration (pause, layers, trace, slow tick) | Strengthened (W06), **extended in W07** | The finale adds a running complete watch with selectable parts (spring, gears, escapement, balance, hands), a replayable energy path and pause/resume. Layers, exploded view and slow tick remain in the earlier chapters | `w07.spec.ts` finale tests; `experience.spec.ts` beat 5 |
| CH08-02 | Displayed time vs reference clock | Strengthened (W06) | Beat chain and step controls; the finale dial keeps the five-beats-a-second small seconds | `w06.spec.ts`; `w07.spec.ts` finale |
| CH08-03 | Crown push/pull: setting without stopping the tick | **Delivered in W07** | Pull the crown out with the button, set the hour hand back or forward by an hour, push it back. The small seconds keeps stepping and the beat counter keeps advancing | `w07.spec.ts` crown test |

## Deferred or superseded contracts

| Contract | Decision | Justification |
|---|---|---|
| CH02-03 | Partial, unchanged | The one-way catch is taught by increment-only winding and copy. Adding a separate click animation would duplicate chapter 02's existing barrel demonstration without a new learning gain; the workshop does not use winding as a fault. |
| CH04-02 | Partial, unchanged | The chapter deliberately shows one locked beat at a time; a free-running unscaped wheel is the failure case, not a sandbox goal. Case 03's fading balance carries that lesson with a real fault. |
| CH07-03 jam variant | Not implemented | The specification lists connection, impulse and jam as optional variants. Case 03 (missing impulse) engages the same symptom as a jam — a balance that swings and fades — and the model exposes no blocking fault beyond `missingImpulse`. Adding a jammed train would need a new engine fault flag, which is outside the W07 brief. |

## Summary

| State | Count |
|---|---|
| Delivered new in W07 | 3 (CH07-02, CH07-03, CH08-03) |
| Rebuilt in W07 | 1 (CH07-01) |
| Extended in W07 | 1 (CH08-01) |
| Strengthened in W06 and unchanged | 8 |
| Delivered in W05/W06 and unchanged | 6 |
| Partial, documented | 2 (CH02-03, CH04-02) |
