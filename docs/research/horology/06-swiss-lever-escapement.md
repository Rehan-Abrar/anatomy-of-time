# The escapement: the most important mechanism

## Teen-facing explanation

A wound watch wants to spin its gears. A tiny two-sided catch holds the final wheel in place. When the swinging balance comes back, it opens the catch briefly. The wheel moves a little, gives the balance a push, then gets caught on the other side. That repeating event makes the watch tick. [S05, S08]

## Actual components

- Escape wheel: receives torque through its pinion; special teeth have locking and impulse surfaces.
- Pallet lever/fork: pivots about its own arbor; two pallet stones engage the wheel alternately (entry and exit).
- Roller jewel (impulse pin): attached to the roller on the balance staff; interacts with the fork.
- Banking surfaces: limit lever travel. Draw biases the lever against its bank when locked.
- Safety roller and guard pin: resist unintended unlocking during free swing. [S08, S17, S18]

The balance and lever are separate rotating bodies. The pallet fork is not attached rigidly to the balance wheel, and does not swing through the same large angle. The escapement is detached for most of each balance swing.

## One beat, simplified into visible stages

| Stage | Wheel | Lever | Balance |
|---|---|---|---|
| Rest/lock | Tooth held against pallet; stationary | Banked | Free swing away and back |
| Unlock | Slight reverse motion may occur before forward release | Roller jewel moves fork | Supplies unlocking work |
| Impulse | Advances under driving torque | Transmits push | Receives energy near centre |
| Drop/lock | Advances to opposite locking contact | Moves to opposite bank | Leaves fork, continues freely |

Then repeat with reversed balance direction and opposite locking side. Horopedia's detailed description calls the final drop/run-to-banking region safety features. Our four visual labels are simpler, not a change to the mechanics. [S08] The fine timing of contact, recoil, drop and run-to-banking depends on geometry. Do not equate drop with unlocking despite ambiguous translation terminology in some sources. [S17]

## Timing contract

For a conventional 15-tooth Swiss lever, 30 completed beats correspond to one wheel revolution. Each complete two-beat oscillation corresponds to 24 degrees net advance. Average per beat 12 degrees. At 5 beats/s this gives 10 RPM. [S14, S15] The reference implementation may use equal 12° net steps as a symmetric educational approximation; detailed contact modelling may make entry/exit steps slightly unequal while retaining 24° per complete cycle.

A locked wheel should remain at its locked angle, except for explicitly modelled recoil during unlocking. Do not turn it at a constant 10 RPM in the close-up. The train may be animated using the same stepwise phase in all views. Recoil need not be included in the basic model; if omitted, identify the animation as simplified.

## Recommended state machine

`LOCKED_A -> UNLOCK_A -> IMPULSE_A -> DROP_TO_B -> LOCKED_B -> UNLOCK_B -> IMPULSE_B -> DROP_TO_A -> LOCKED_A`.

`LOCKED` includes free travel while the oscillator moves away and returns. The next transition requires a returning balance in the engagement region with enough drive/unlocking ability in the educational model. At a completed event toggle locking side, increment the tick once and advance net angle once. If drive is absent, do not generate a fake tick. No fixed timer independent of balance frequency. Presentation may slow and step through these stages without adding extra ticks.

## Visual requirements

Use an enlarged orthographic view, not a tiny full-watch render. Show both pallet stones, separate wheel/lever/balance axes and the roller jewel. Animate the lever only during engagement. Highlight contact and direction with text and shapes. In schematic mode, do not represent unvalidated contact paths as precision CAD. No tooth or pallet should obviously pass through solid material; if exact contact cannot be achieved use a clearly marked symbolic view (catch and wheel) rather than photorealistic intersecting parts.

## Interaction

Start with a held wheel; advance through Lock, Unlock, Push, Catch. Offer play/pause, next/previous stage, speed control and an alternate side. A simple unregulated sandbox can show what happens when the catch is absent; this is intentionally not a precision fault simulation. Follow by connecting the balance: a self-sustaining rhythm emerges only while energy is supplied. The learner should leave understanding both directions of feedback: balance releases wheel, wheel pushes balance.
