# Scientific, educational and visual acceptance tests

All tests below are specifications, not executed application results. The included numerical fixture values were calculated from reference inputs; verify the implementation against them. Use Vitest for model tests, Playwright for browser interactions, and visual inspection for mechanical diagrams.

## Exact nominal arithmetic

| Test | Expected |
|---|---|
| Full oscillations per second | 2.5 |
| Beats per second | 5 |
| Period / half period | 0.4 s / 0.2 s |
| 1 s / 1 min / 1 h | 5 / 300 / 18,000 completed beats |
| Escape wheel | 10 rev/min; 1 rev/30 beats |
| Fourth wheel | 1 rev/min |
| Centre wheel | 1 rev/h |
| Hour wheel | 1 rev/12 h |
| Barrel | 1 rev/440 min |
| Barrel-to-escape multiplication | 4400 |
| Centre-to-fourth / centre-to-escape | 60 / 600 |
| Motion works | 12:1 |
| Full 52 h nominal | 936,000 beats; 468,000 cycles; 31,200 escape rev; 3,120 fourth rev; 52 centre rev; 52/(22/3) = 7.090909 barrel rev |
| 2.5001 Hz projected rate | +3.456 s/day |

Count intervals from a documented starting phase (first completed nominal event at t=0.2 s for reference fixture). Real initial phase is arbitrary. Include boundary tolerance. Verify four external train meshes alternate sign; wheel and its own pinion maintain fixed relative angle.

## State and failure cases

- Equal elapsed sim time under different render frame rates produces equivalent nominal counts and angles, within stated numerical tolerance.
- Advance 1 s in one call vs 10×0.1 s; no lost/double events. Test long delta and pause/resume, including tab visibility policy.
- At `budget=0`, no driven event can continue indefinitely; at baseline budget depletion stops within the documented model tolerance. No negative budget.
- Wind increases budget only in productive direction and mode; clamp full. Reverse does not let spring down. The setting action changes only hand offset; a running watch in set mode continues normal ticks and budget consumption (non-hacking, S02 p.18). Test entering/exiting set mode without interrupting nominal event progression.
- Locked wheel held still; inspection transitions never add extra completed ticks. Recoil if modelled cancels in the correct net advance.
- Each completed beat toggles side once; 2 complete beats advance 24°; 30 advance 360°. No animation callback duplicates event accounting.
- Positive stiffness increase raises ideal frequency; positive inertia increase lowers it. Changing factors maintains phase continuity.
- Missing impulse decreases amplitude; below threshold no more driven ticks. Friction fault does not fabricate energy. Reconnecting a fault restores its causal relationship, not all unrelated states.
- Reference clock advances with unpaused simulated time, indicated time with gear/tick state. In a stopped state the reference can advance while hands remain still.
- Sandbox reset does not reset main watch without a deliberate action. Views agree at identical snapshots.
- Reject invalid, nonfinite or negative time/parameter inputs according to documented API.

## Visual review

At each selected view and phase, inspect whether wheel/pinion shafts share angles, gear directions are consistent, spring ends attach, balance reverses, pallet pivots about its own axis, roller enters/exits fork near centre, tooth locks alternate and no visible impossible intersections occur. Schematic contact approximations must be labelled. Inspect movement front/back, exploded/assembled transitions, and dial hand directions. Do not claim calibrated real-world dynamics based on rendered appearance.

## Teen UX review

Use real browser tests and at least a small supervised usability trial with appropriate consent if possible. Target 6–9 minutes of genuine interactions, measure observed time rather than padding copy. Ask participants to explain both springs, the purpose of gears, what the catch does, and why the balance controls speed. Record whether each essential control is discoverable without instruction, whether learners distinguish energy and rhythm, and where they get stuck. Rewrite/revise if learners cannot answer core questions.

Check keyboard-only operation, dragging alternatives, accessible names, focus, readable labels, reduced motion, pause, opt-in audio, contrast, and narrow/laptop viewports [S12]. Test WebGL unavailable fallback. No console errors, broken links, hidden essential text or placeholder interactions. Run performance checks under representative hardware/throttling; report lab evidence, not fabricated field metrics.

## Completion rule

Do not label W03 or a finished site scientifically verified until these tests have actually been run. Any unverified manufacturer geometry or physical parameter must remain explicitly approximate/unknown. An accurate schematic is acceptable; an unsupported claim of a faithful digital twin is not.
