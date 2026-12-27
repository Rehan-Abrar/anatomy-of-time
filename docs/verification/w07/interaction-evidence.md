# W07 — Interaction Evidence

What each new interaction does, which part of the code owns it, and which test proves it runs.

## The workshop cases

| Case | Fault in the engine | What the visitor can do | Success check |
|---|---|---|---|
| 01 Out of energy | Empty budget (`initialBudget: 0`), `autoStart: false` | Wind the crown in a circle or press "Wind a turn"; drag or press "Start the balance" | Engine running and beating for 0.6 s of simulated time |
| 02 Broken link | `missingImpulse: false`, `disconnectedTrain: true`, budget 0.86 | Drag the coupling into mesh or press "Slide the coupling into mesh"; start the balance | Coupling seated, balance swinging, beats counted for 0.6 s |
| 03 Missing push | `missingImpulse: true`, budget 0.9 | Watch the swing fade; drag the impulse lever onto the wheel or press "Restore the push"; start the balance again | Lever seated, balance above the impulsive threshold, sustained for 1 s |
| 04 Racing the clock | `inertiaFactor: 1.08`, budget 0.9, `autoStart: true` | Drag the rim weights inward or press "Move weights inward"; four steps reach nominal | Relative frequency error within 0.5% of 2.5 Hz, held for 1 s |

The solver is `scenarioCriteriaMet` in `src/simulation/workshop.ts`; it reads only the engine
snapshot and the accumulated simulated time, so slow frames or reduced motion cannot change the
outcome.

### Proof

| Claim | Test |
|---|---|
| Each case starts with exactly its own fault and no state leaks | `workshop.test.ts` "initialises each case with exactly its documented fault", "keeps every scenario on its own engine"; `w07.spec.ts` "each case starts with its own fault and switching does not leak state" |
| Winding alone does not solve a case | `workshop.test.ts` "is not solved by winding alone — the balance still has to move"; `w07.spec.ts` "case 01: winding alone does not repair it; the balance has to run" |
| One instant of running is not enough | `workshop.test.ts` "needs more than a single instant of running" |
| A disconnected train cannot drive the balance | `workshop.test.ts` "cannot drive the balance while the coupling is out" |
| The coupling can be dragged into mesh (short drag falls back, full drag seats it) | `w07.spec.ts` "case 02: dragging the coupling into mesh restores the drive" |
| Seating the coupling alone does not start a stopped balance | `workshop.test.ts` "does not invent motion when the coupling is re-seated on a stopped balance" |
| Missing impulses let the swing die | `workshop.test.ts` "swings briefly and dies without impulses"; `w07.spec.ts` "case 03: the swing fades, and moving the lever back makes it hold" |
| Restoring the push does not start a dead balance, but does keep a living one going | `workshop.test.ts` "does not start a dead balance just by restoring the push", "keeps running once the push is restored and the balance nudged" |
| The lever is also draggable | `w07.spec.ts` "case 03: the lever can also be dragged down into place" |
| Case 04 is out of tolerance; only the right weights solve it | `workshop.test.ts` "runs with enough energy but out of step with the reference", "counts as repaired only inside the frequency tolerance", "snaps and clamps the rim-weight inertia"; `w07.spec.ts` "case 04: weights move the rhythm and the repair needs the tolerance" |
| Small and large simulation steps reach the same result | `workshop.test.ts` "reaches the same result in small and large simulation steps" |
| The projected drift is stated in plain units | `workshop.test.ts` "describes the projected daily error in plain units" |
| The crown can be dragged in a circle to wind | `w07.spec.ts` "dragging the crown winds the spring" |
| Hints come one at a time and reset with the case | `w07.spec.ts` "hints advance one at a time and reset when the case changes" |
| Every direct-manipulation action has a keyboard or button route | `w07.spec.ts` "keyboard alternatives reach every direct-manipulation action" |
| Reset restores the fault after a repair | `workshop.test.ts` "reset restores the initial fault after a repair"; `chapters.spec.ts` chapter 08 test |

## The finale

| Interaction | Behaviour | Proof |
|---|---|---|
| Part buttons (spring, gears, escapement, balance, hands) | Each selects a part, lights it in the scene and replaces the note with its job | `w07.spec.ts` "the finished watch runs, explains its parts and pauses" |
| Energy path | GSAP draws the path from barrel to hands; the button replays it; under reduced motion the path appears at once | `w07.spec.ts` "the energy path can be replayed"; reduced-motion test |
| Pause / resume | Freezes only the finale's own engine; the beats stop and resume continuously | `w07.spec.ts` finale test |
| Crown pull / push with hour setting | `setCrownMode('set')`, `setHands(±3600)`; the small seconds keeps stepping | `w07.spec.ts` "pulling the crown out sets the hands without stopping the seconds" |

## Isolation and non-interference

| Claim | Evidence |
|---|---|
| The workshop never touches the main watch or the earlier experiments | `chapters.spec.ts` "isolated teaching spring does not disturb the main watch state"; each workshop case owns a separate engine (`workshop.test.ts`) |
| The finale owns its own engine and does not read workshop state | `src/experience/main.ts` (`finaleEngine`); finale tests run after all four cases were interacted with |
| Reduced motion changes presentation only | `w07.spec.ts` reduced-motion describe block |
