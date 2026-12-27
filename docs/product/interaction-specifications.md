# Interaction Specifications

Implementation contracts for every major visitor interaction. IDs are stable and referenced by
`chapter-specifications.md`, `docs/architecture/simulation-contract.md` and later work packages.

**Not implemented in W01.** Each spec defines behaviour precisely enough that W03–W07 do not need
to invent it.

Common rules for every interaction:

- Input is routed through an interaction controller; the simulation owns all mechanical state.
- Every interaction has a keyboard/button alternative and a pause/reduced-motion behaviour.
- Audio is optional (opt-in) and never required to understand an outcome.
- Sandbox state is independent of the main watch; "Reset" restores the documented initial state.
- Acceptance tests marked "planned" are executed in W03+ (see `scientific-test-plan.md`).

---

## CH01-01 — Inspect and reveal the movement

| Field | Specification |
|---|---|
| Identifier | `CH01-01` |
| Chapter | 01 — A stopped watch |
| Learning objective | Hook; establish the central question (L1 hint). |
| Initial state | `status = stopped`, `budget = 0`, `tickCount = 0`, watch intact (caseback closed). |
| Visible components | Closed watch (dial, crown, hands frozen) → caseback removed → mainplate, barrel, train, escapement, balance. |
| User action | Rotate the watch / drag a reveal slider / press "Open the back". |
| Input method | Pointer drag on watch (rotate), scroll/toggle or button to open caseback; keyboard: arrow keys rotate, Enter/Space reveals. |
| Simulation state affected | None (presentation only). |
| Expected mechanical response | None; the movement is static and stopped. |
| Visual feedback | Caseback lifts; the schematic movement is revealed; hands remain frozen. |
| Optional audio | Soft caseback click (off by default). |
| Reset behaviour | Returns to closed watch; does not alter state. |
| Completion condition | Movement revealed (or the visitor continues). |
| Keyboard alternative | "Reveal movement" button; left/right arrows rotate. |
| Touch behaviour | Drag to rotate; tap to reveal. No multi-touch requirement. |
| Reduced-motion | Rotation snaps or is disabled; reveal cuts instantly. |
| Potential misunderstandings | "There is no battery — so what makes it run?" |
| Scientific assumptions | The watch is mechanical; no battery/electronics. |
| Functional acceptance tests (planned) | Movement becomes visible after reveal; no tick is generated; no console errors; keyboard and pointer both work. |

## CH01-02 — Try winding the stopped watch

| Field | Specification |
|---|---|
| Identifier | `CH01-02` |
| Chapter | 01 |
| Learning objective | L1 hint and central mystery. |
| Initial state | Revealed movement, stopped; `mode = wind`, `budget = 0`. |
| Visible components | Crown, stem, winding train, barrel spring (cutaway hint), gear train, locked escapement, resting balance. |
| User action | Turn the crown (drag or button) to wind. |
| Input method | Circular/rotary pointer drag; "Wind" button; keyboard: hold W / arrow keys. |
| Simulation state affected | `crownRotation`, `budget` (increases, clamped to ≤1), barrel spring visual. |
| Expected mechanical response | Spring tightens; the train nudges and locks at the stationary escapement; no beats occur; the balance stays at rest. |
| Visual feedback | Spring coils more tightly; a short nudge of the train; the escapement holds; counter shows energy stored. |
| Optional audio | Winding ratchet clicks distinct from ticking. |
| Reset behaviour | "Rewind" resets budget to 0 and spring visual. |
| Completion condition | Visitor winds and observes the watch does not yet tick. |
| Keyboard alternative | "Wind" button (each press adds one unit); "Rewind". |
| Touch behaviour | Drag on crown; button fallback. |
| Reduced-motion | Spring updates without tween; no shake animations. |
| Potential misunderstandings | Winding is not the whole answer; no tick is not a bug. |
| Scientific assumptions | Energy can be stored but the watch needs the escapement/oscillator to run (chapters 04–06). A stopped watch needs a start nudge. |
| Functional acceptance tests (planned) | Winding increases `budget` and never exceeds 1; `tickCount` stays 0; `status = stopped`; no fake animation ticks. |

## CH02-01 — Wind the cutaway barrel

| Field | Specification |
|---|---|
| Identifier | `CH02-01` |
| Chapter | 02 — Wind it up |
| Learning objective | L1. |
| Initial state | Main watch stopped; `budget = 0`; `mode = wind`; barrel cutaway visible. |
| Visible components | Crown, stem, winding pinion, sliding pinion, crown wheel, ratchet wheel, click, barrel arbor, barrel drum, mainspring strip. |
| User action | Rotate the crown to wind; watch the spring tighten. |
| Input method | Rotational drag on the crown; "Wind" button; keyboard W / arrow keys. |
| Simulation state affected | `crownRotation`, `budget` clamped; `mode` must be `wind`. |
| Expected mechanical response | Ratchet wheel turns the barrel arbor, spring deforms against the drum; reverse rotation does nothing to `budget`. |
| Visual feedback | Spring winds tighter near the arbor; energy gauge rises; at the full mark a gentle stop cue appears. |
| Optional audio | Ratchet click per step. |
| Reset behaviour | Rewind sets `budget = 0` and restores the relaxed spring visual. |
| Completion condition | Visitor winds to a usable energy level (≥ 25% or full). |
| Keyboard alternative | "Wind" button with increment steps; no direction needed. |
| Touch behaviour | Large crown hit area; button fallback. |
| Reduced-motion | No spring overshoot tween; direct update. |
| Potential misunderstandings | "More winding makes it tick faster?" (No — answer in copy); reverse winding does not release energy. |
| Scientific assumptions | Mainspring stores energy; arbor vs drum distinct; click prevents arbor unwinding; spring ends stay attached. |
| Functional acceptance tests (planned) | `budget` rises monotonically during wind and clamps at 1; reverse direction leaves `budget` unchanged; energy indicator matches `budget`. |

## CH02-02 — Uncontrolled spring sandbox

| Field | Specification |
|---|---|
| Identifier | `CH02-02` |
| Chapter | 02 |
| Learning objective | L2. |
| Initial state | Independent sandbox: toy spring relaxed, separate from the main watch. |
| Visible components | Simplified spring-and-gear (no escapement, no catch), release button, reset. |
| User action | Wind the toy spring, then release it. |
| Input method | "Wind" and "Release" buttons; pointer drag optional. Keyboard: W / R. |
| Simulation state affected | Sandbox-only spring energy; never touches the main watch's `budget`. |
| Expected mechanical response | The unregulated spring unwinds rapidly and stops; qualitative, not a measured duration. |
| Visual feedback | Fast uncontrolled spin of the toy wheel; spring relaxes; side-by-side hint that this cannot keep time. |
| Optional audio | Fast whirr (off by default). |
| Reset behaviour | "Rewind" restores toy spring to relaxed state. |
| Completion condition | Visitor releases the spring and sees it dump its energy quickly. |
| Keyboard alternative | Buttons; Space triggers release when focused. |
| Touch behaviour | Large buttons. |
| Reduced-motion | Unwind shown at reduced speed or as a step result, not a strobe. |
| Potential misunderstandings | "Is a watch just a slower spring?" — no, it needs a controlled rhythm. |
| Scientific assumptions | Qualitative uncontrolled release; no exact speed claimed. |
| Functional acceptance tests (planned) | Sandbox release never changes `budget` or `tickCount`; reset restores sandbox only. |

## CH02-03 — The click: a one-way catch

| Field | Specification |
|---|---|
| Identifier | `CH02-03` |
| Chapter | 02 |
| Learning objective | L1/L4 bridge: stored energy needs a catch. |
| Initial state | Barrel cutaway with click highlighted; `budget` > 0. |
| Visible components | Ratchet wheel teeth, click and click spring, barrel arbor. |
| User action | Toggle reverse rotation / press "Let go" to see the click hold. |
| Input method | Button "Try to unwind"; pointer drag on ratchet optional. |
| Simulation state affected | Presentation/validation of click behaviour; no energy change in either mode. |
| Expected mechanical response | The click engages a ratchet tooth and blocks the arbor from turning backwards; the spring stays wound. |
| Visual feedback | Click rides over the tooth on winding, engages on reverse; arrow shows blocked direction. |
| Optional audio | Single click on engagement. |
| Reset behaviour | "Continue" returns to the normal barrel view. |
| Completion condition | Visitor observes the click blocks reverse rotation. |
| Keyboard alternative | "Try to unwind" button. |
| Touch behaviour | Buttons. |
| Reduced-motion | Static engaged/blocked frames. |
| Potential misunderstandings | Click is not the escapement; the ratchet/winding train is not the going train. |
| Scientific assumptions | Spring-biased one-way catch; the click holds the arbor so the drum drives the train. |
| Functional acceptance tests (planned) | Reverse attempt leaves `budget` unchanged; state marks click engaged/blocked. |

## CH03-01 — Toy gear pair (40:10) with count dots

| Field | Specification |
|---|---|
| Identifier | `CH03-01` |
| Chapter | 03 — Make tiny turns bigger |
| Learning objective | L3. |
| Initial state | Sandbox: 40-tooth driver and 10-tooth driven gear meshed, one coloured dot each, angle 0. |
| Visible components | Two gears with countable teeth, dots, turn counter, input turn control, ratio selector. |
| User action | Turn the driver one full revolution (or set a number of turns). |
| Input method | Rotary drag on the driver; "Turn +1" button; ratio selector via keyboard; numeric step optional. |
| Simulation state affected | Sandbox angle of both gears; not the main watch. |
| Expected mechanical response | Driven gear turns 4× and in the opposite direction for each driver turn (40/10). |
| Visual feedback | Dot makes the number of turns countable; counters; direction arrows; optional "4 turns" label. |
| Optional audio | None required. |
| Reset behaviour | "Reset pair" returns angles to 0. |
| Completion condition | Visitor turns the driver and observes 4× opposite turns. |
| Keyboard alternative | "Turn +1" and "Reset" buttons; ratio selector with arrow keys. |
| Touch behaviour | Drag; button fallback. |
| Reduced-motion | Instant angle update; no spin easing. |
| Potential misunderstandings | "Smaller gear turns slower?" — no, faster; direction reverses at each external mesh. |
| Scientific assumptions | External gear pair `deltaDriven = −deltaDriver · N_driver / N_driven`; toy pair is not the reference train. |
| Functional acceptance tests (planned) | After one driver turn, driven turns 4 and sign is opposite; ratio selector recalculates correctly for N:M. |

## CH03-02 — Connect stages and reveal the real train

| Field | Specification |
|---|---|
| Identifier | `CH03-02` |
| Chapter | 03 |
| Learning objective | L3, L7 (intro). |
| Initial state | Toy pair from CH03-01; "Reveal the watch train" option locked until the visitor has turned the pair once. |
| Visible components | Compound stages: barrel 88 → centre pinion 12 → centre 80 → third pinion 10 → third 60 → fourth pinion 8 → fourth 70 → escape pinion 7; coaxial wheel+pinion on each shaft. |
| User action | Connect/add stages one at a time; compare stage speeds; optionally input one barrel turn to watch the cascade. |
| Input method | "Add next stage" button; pointer inspect; keyboard arrows step through stages. |
| Simulation state affected | Presentation stage progression; demonstration angles derived from an inspection input, not from `tickCount`. |
| Expected mechanical response | Each added stage increases speed; an external mesh reverses direction; wheel and pinion on the same shaft share angle. |
| Visual feedback | Stage-by-stage highlight; speed readout ("escape turns 4400× for one barrel turn"); direction arrows alternate. |
| Optional audio | None required. |
| Reset behaviour | "Back to toy pair" returns to CH03-01 state. |
| Completion condition | All four meshes shown and the visitor sees the connected train. |
| Keyboard alternative | "Add next stage" button. |
| Touch behaviour | Buttons/scrubber. |
| Reduced-motion | Stage transitions cut; no auto-spin. |
| Potential misunderstandings | All gears on one plane; centre-to-fourth ratio confusion. |
| Scientific assumptions | Ratios 88/12, 8, 7.5, 10; overall 4400; four external meshes give same sign for the same-side view of barrel and escape shaft. |
| Functional acceptance tests (planned) | Stage count = 4; displayed speeds match 1/440, 1/60, 2/15, 1, 10 rpm; direction signs alternate. |

## CH03-03 — Hands follow the train

| Field | Specification |
|---|---|
| Identifier | `CH03-03` |
| Chapter | 03 |
| Learning objective | L7 (intro). |
| Initial state | Dial with hour/minute hands and small seconds at 6; motion works schematic available. |
| Visible components | Cannon pinion 12, minute wheel 36, minute pinion 10, hour wheel 40, fourth-wheel seconds shaft, dial hands. |
| User action | Advance the train by a chosen number of beats (e.g. 5, 300, 30) and watch the hands. |
| Input method | "Add 1 second / 1 minute" buttons; keyboard; optional scrubber. |
| Simulation state affected | Inspection time input (inspection mode only, independent from the main state), derived from nominal beats. |
| Expected mechanical response | Small seconds advances one step per beat (5 steps/s); minute hand turns 1/60 of a dial per 60 s; hour hand one hour mark per hour; reduction 12:1. |
| Visual feedback | Hands sweep in steps; labels for tick count; optional "12 turns of minutes = 1 hour". |
| Optional audio | Tick sounds optional. |
| Reset behaviour | "Reset hands" returns to 0 (inspection sandbox). |
| Completion condition | Visitor observes hand relationships. |
| Keyboard alternative | Buttons for +1 s / +1 min. |
| Touch behaviour | Buttons. |
| Reduced-motion | Step updates instantly. |
| Potential misunderstandings | Seconds hand ticks 5×/s not 1×/s in the idealised model; hands are coupled to the train. |
| Scientific assumptions | (36/12)(40/10) = 12; seconds = 6·t°, minutes = 0.1·t°, hours = t/120°; unwrapped angles internally. |
| Functional acceptance tests (planned) | 5 beats → seconds +1.2°, 300 beats → minute +6°, 18000 beats → hour +30°; no system-clock input; motion-works ratio 12. |

## CH04-01 — Escapement cycle stepper

| Field | Specification |
|---|---|
| Identifier | `CH04-01` |
| Chapter | 04 — The gate |
| Learning objective | L4. |
| Initial state | Magnified orthographic escapement, `stage = LOCKED_A`, `side = A`, wheel stationary at 0°, balance shown at its free-swing position. |
| Visible components | Escape wheel (15 club-like schematic teeth), entry and exit pallet stones on a pallet fork pivoting on its own arbor, fork/roller jewel, balance staff with roller, banking. |
| User action | Step through the cycle: Next stage / Previous stage, Play cycle, switch locking side, scrub through one complete beat. |
| Input method | "Next stage" and "Prev" buttons; play/pause; speed control; keyboard Space/arrow keys; slider scrub. |
| Simulation state affected | Inspection escapement state machine: `LOCKED_A → UNLOCK_A → IMPULSE_A → DROP_TO_B → LOCKED_B → UNLOCK_B → IMPULSE_B → DROP_TO_A`. Inspection mode is isolated from main state until ch.06. |
| Expected mechanical response | Locked wheel stays still while balance swings freely; unlocking releases; impulse advances the wheel 12° (net, equal-step educational approximation); relock on the opposite side; next beat completes 24°. |
| Visual feedback | Highlight active contact, direction arrows, stage label, net angle indicator, side A/B; never show the wheel spinning continuously. |
| Optional audio | Single tick on completed stage event only if sound is on. |
| Reset behaviour | "Reset cycle" returns to `LOCKED_A` at 0°, no ticks recorded in main state. |
| Completion condition | Visitor completes a full two-beat (24°) cycle on both sides. |
| Keyboard alternative | Next/Prev/Pause buttons; slider with arrow keys. |
| Touch behaviour | Large step buttons; swipe optional. |
| Reduced-motion | Manual stepping only; auto-play disabled by default. |
| Potential misunderstandings | Drop ≠ unlock; lever is not attached to the balance; 10 rpm is an average, not a continuous spin. |
| Scientific assumptions | Schematic contact labelled; equal 12° net half-steps; 30 beats per revolution; lever moves only during engagement; recoil omitted from the basic model. |
| Functional acceptance tests (planned) | Each completed beat toggles side once and +12°; 2 beats = 24°; 30 beats = 360°; scrubbing does not add ticks; locked stage has zero wheel motion. |

## CH04-02 — Unlocked wheel sandbox

| Field | Specification |
|---|---|
| Identifier | `CH04-02` |
| Chapter | 04 |
| Learning objective | L4 (contrast). |
| Initial state | Independent sandbox: a driven wheel with the catch removed, stationary. |
| Visible components | Simplified escape/toothed wheel, release control, on-screen label "schematic, no catch". |
| User action | Release the wheel. |
| Input method | "Release" button; keyboard Space. |
| Simulation state affected | Sandbox only; never touches main `tickCount`/`budget`. |
| Expected mechanical response | The wheel spins freely and quickly (qualitative), showing what the escapement prevents. |
| Visual feedback | Fast spin then stop (or endless toy spin with "not a clock" note); comparison card. |
| Optional audio | Whirr optional. |
| Reset behaviour | "Reset" restores held state. |
| Completion condition | Visitor releases and sees the free spin. |
| Keyboard alternative | Button. |
| Touch behaviour | Button. |
| Reduced-motion | Reduced-speed spin or static before/after. |
| Potential misunderstandings | "So the catch slows the gears down?" — it releases in controlled steps. |
| Scientific assumptions | Qualitative demonstration, no measured duration. |
| Functional acceptance tests (planned) | Sandbox release does not change main state; sandbox reset restores held state. |

## CH05-01 — Spring stiffness (rhythm sandbox)

| Field | Specification |
|---|---|
| Identifier | `CH05-01` |
| Chapter | 05 — Find the rhythm |
| Learning objective | L5. |
| Initial state | Oscillator sandbox: `stiffnessFactor = 1`, `inertiaFactor = 1`, `f = 2.5 Hz`, amplitude steady, beat counter running. |
| Visible components | Balance wheel with hairspring, stiffness slider (or +/- buttons), frequency readout, beat counter. |
| User action | Make the hairspring stiffer or softer. |
| Input method | Slider, +/- buttons, keyboard arrows when focused; optional numeric field for older visitors. |
| Simulation state affected | `stiffnessFactor` (positive, clamped e.g. 0.5–2.0); phase preserved. |
| Expected mechanical response | Frequency rises with stiffness (`f = 2.5·sqrt(k/i)`); e.g. +4% stiffness → (2.54951 Hz), not 2.6 Hz. |
| Visual feedback | Balance swings faster; frequency readout updates; beat counter accelerates. |
| Optional audio | Tick rate follows beat events (optional). |
| Reset behaviour | "Reset oscillator" returns factors to 1. |
| Completion condition | Visitor makes the balance swing faster or slower and sees the beat counter change. |
| Keyboard alternative | +/- buttons; slider arrow keys. |
| Touch behaviour | Slider + buttons. |
| Reduced-motion | Marked oscillation or numeric readout instead of fast motion. |
| Potential misunderstandings | "Stiffer spring means more energy?" — it changes rhythm, not energy storage; hairspring ≠ mainspring. |
| Scientific assumptions | Ideal torsional oscillator; normalised factors; phase preserved. |
| Functional acceptance tests (planned) | Increasing k raises f by sqrt(k); decreasing k lowers f; phase continuity; frequency readout matches formula. |

## CH05-02 — Move rim weights (inertia)

| Field | Specification |
|---|---|
| Identifier | `CH05-02` |
| Chapter | 05 |
| Learning objective | L5. |
| Initial state | Same oscillator sandbox; weights at reference radius, `inertiaFactor = 1`. |
| Visible components | Balance rim with movable weights, inertia readout, frequency readout. |
| User action | Move weights outward or inward. |
| Input method | Drag weights (pointer), +/- "Out"/"In" buttons, keyboard arrows. |
| Simulation state affected | `inertiaFactor` (positive, clamped); phase preserved. |
| Expected mechanical response | Weights further from centre increase inertia → slower rhythm; inward → faster. |
| Visual feedback | Weights visibly move; frequency readout and beat counter respond. |
| Optional audio | Tick rate changes (optional). |
| Reset behaviour | "Reset weights" returns to reference radius. |
| Completion condition | Visitor observes slower rhythm with weights out. |
| Keyboard alternative | "Out"/"In" buttons. |
| Touch behaviour | Large drag targets; buttons. |
| Reduced-motion | Numeric/readout presentation of the change. |
| Potential misunderstandings | Inertia depends on mass distribution, not just total mass; a bigger/heavier rim slows the rhythm. |
| Scientific assumptions | Idealised rotational inertia factor; no SI inertia claimed. |
| Functional acceptance tests (planned) | Increasing i lowers f by 1/sqrt(i); phase continuity; combinations of k and i follow `2.5·sqrt(k/i)`. |

## CH05-03 — Compare beat counts / reference clock

| Field | Specification |
|---|---|
| Identifier | `CH05-03` |
| Chapter | 05 |
| Learning objective | L5, L8 intro. |
| Initial state | Two compare states: reference 2.5 Hz and the visitor's tuned oscillator; clock runs from simulated time only. |
| Visible components | Two beat counters, two frequency readouts, optional projected drift in seconds/day (`86400·(f/2.5 − 1)`). |
| User action | Run both for a chosen simulated duration and compare counts; optional detail panel opens the formula. |
| Input method | "Compare" button; duration selector; "How it works" toggle; keyboard accessible. |
| Simulation state affected | Sandbox compare run only. |
| Expected mechanical response | Different frequencies accumulate different beat counts over the same simulated time. |
| Visual feedback | Side-by-side counters and drift projection; if tuned to reference, counts match. |
| Optional audio | None. |
| Reset behaviour | "Reset compare" restores both counters. |
| Completion condition | Visitor compares and (optionally) tunes to match reference. |
| Keyboard alternative | Buttons and duration selector. |
| Touch behaviour | Buttons. |
| Reduced-motion | Counters update in steps; no animated motion required. |
| Potential misunderstandings | Drift extrapolation assumes constant frequency and is illustrative, not a real-world prediction. |
| Scientific assumptions | `dailyError = 86400·(f/2.5 − 1)`; a brief drift is not a guaranteed daily result. |
| Functional acceptance tests (planned) | f = 2.5001 Hz → +3.456 s/day; equal f → zero drift; compare sandbox never alters main state. |

## CH06-01 — Impulse on/off (the feedback loop)

| Field | Specification |
|---|---|
| Identifier | `CH06-01` |
| Chapter | 06 — Keep it going |
| Learning objective | L6, L2 resolution. |
| Initial state | Real escapement coupled to oscillator; `budget` > 0; `running`; impulse enabled; steady baseline amplitude; `mode = wind`. |
| Visible components | Escapement close-up + balance, energy gauge, impulse switch, amplitude indicator (normalised, labelled), beat counter. |
| User action | Turn impulse off and watch; turn it back on. |
| Input method | Toggle/switch; keyboard Space; buttons. |
| Simulation state affected | `faults.missingImpulse` flag; amplitude envelope; tick processing. |
| Expected mechanical response | With impulse off, amplitude decays; below the engagement threshold no more beats/train advance; balance may keep swinging briefly. With impulse on, the oscillator sustains and the train ticks. |
| Visual feedback | Shrinking swing arc, slowing/stopping ticks, gear train clearly stopped; energy gauge still showing stored power. |
| Optional audio | Tick stops when beats stop (optional). |
| Reset behaviour | "Restore impulse" re-enables; if amplitude is below start threshold, offer a labelled "Nudge to restart". |
| Completion condition | Visitor disables impulse, observes decay and stopping, then restores it and sees ticking resume. |
| Keyboard alternative | Toggle button. |
| Touch behaviour | Toggle button. |
| Reduced-motion | Decay shown as numeric amplitude/steps; optional slow-motion mode. |
| Potential misunderstandings | The escapement does not create energy; stopping is not a reset of the main watch; amplitude ≠ frequency. |
| Scientific assumptions | Normalised envelope with deterministic decay/impulse gain; no tick without energy; baseline gain/loss balanced. |
| Functional acceptance tests (planned) | With missingImpulse and no new impulses, amplitude strictly decreases and ticks stop below threshold; enabling restores ticks when amplitude/nudge allows; `budget` never increases except by winding. |

## CH06-02 — Restart after decay

| Field | Specification |
|---|---|
| Identifier | `CH06-02` |
| Chapter | 06 |
| Learning objective | L6, L8 intro. |
| Initial state | Oscillator has decayed and the watch is stopped with `budget > 0`; impulse restored. |
| Visible components | Stopped balance near equilibrium, remaining energy gauge, "Start" control. |
| User action | Start the watch again. |
| Input method | "Start / nudge" button; keyboard Space. |
| Simulation state affected | Initial amplitude set by a labelled virtual nudge (model choice); phase continuity preserved. |
| Expected mechanical response | Balance begins swinging; impulses sustain it; train resumes ticking if `budget > 0`. |
| Visual feedback | Swing grows to steady amplitude; ticks resume; counters continue from the committed `tickCount`. |
| Optional audio | Optional tick resume. |
| Reset behaviour | None needed; "Start" is idempotent for the stopped state. |
| Completion condition | Watch running again with steady amplitude. |
| Keyboard alternative | Button. |
| Touch behaviour | Button. |
| Reduced-motion | Instant state transition. |
| Potential misunderstandings | Restart is a model choice, not a real-world action; the watch does not run without energy. |
| Scientific assumptions | Virtual nudge supplies a small starting amplitude; no sustained motion from zero power; tick count never lost or doubled. |
| Functional acceptance tests (planned) | With `budget = 0`, start does not produce ticks; with `budget > 0` and impulse on, ticks resume from exact previous `tickCount`. |

## CH07-01 — Energy fault repair

| Field | Specification |
|---|---|
| Identifier | `CH07-01` |
| Chapter | 07 — Fix the watch |
| Learning objective | L8. |
| Initial state | Workshop: watch observed stopped; hidden fault `budget = 0` (depleted energy); other parameters nominal. |
| Visible components | Schematic movement, energy gauge, beat counter, hint chips ("Is there energy?", "Is motion reaching the catch?", "Is the rhythm too fast?"), repair controls. |
| User action | Investigate hints; wind the watch; restart if needed. |
| Input method | Crown wind (drag/button), "Start", reset/retry. |
| Simulation state affected | `budget`, status; fault cleared explicitly by restoring energy. |
| Expected mechanical response | After winding (and restart) the train ticks; beat count and hands advance; energy gauge falls slowly. |
| Visual feedback | Ticking resumes; "repaired" derived from restored state; before/after card. |
| Optional audio | Optional tick resume. |
| Reset behaviour | "Retry fault" restores the depleted state. |
| Completion condition | Watch running at nominal rate (energy problem solved). |
| Keyboard alternative | Wind/Start buttons. |
| Touch behaviour | Buttons. |
| Reduced-motion | Reduced speed; instant updates. |
| Potential misunderstandings | Repairing energy does not fix a wrong rate; don't imply real diagnosis from one number. |
| Scientific assumptions | Faults are explicit causal flags; energy and rate faults are independent. |
| Functional acceptance tests (planned) | Fault state derives "repaired" only when budget > 0 and ticks occur; fixing energy does not modify oscillator factors. |

## CH07-02 — Rate fault repair

| Field | Specification |
|---|---|
| Identifier | `CH07-02` |
| Chapter | 07 |
| Learning objective | L8. |
| Initial state | Running watch with a hidden rate fault (e.g. `stiffnessFactor = 1.04` or `inertiaFactor = 1.15`); energy sufficient. |
| Visible components | Running movement, reference clock vs watch time, beat count, rhythm controls (hairspring stiffness, rim weights), diagnostic hints. |
| User action | Compare watch time/rate with reference; adjust stiffness or inertia back to nominal; restart as needed. |
| Input method | Sliders/buttons for stiffness and inertia; reference compare; "How it works" optional. |
| Simulation state affected | `stiffnessFactor`, `inertiaFactor`, displayed rate vs reference. |
| Expected mechanical response | Reducing excessive stiffness or excess inertia brings frequency back to 2.5 Hz; beat counts then match the reference. |
| Visual feedback | Rate readout ("faster"/"slower", optional projected s/day), beat counter alignment, "repaired" derived from state. |
| Optional audio | Optional tick. |
| Reset behaviour | "Retry fault" restores the original fault values. |
| Completion condition | Frequency within a small tolerance of reference and counters aligning. |
| Keyboard alternative | Buttons/sliders with arrows. |
| Touch behaviour | Buttons. |
| Reduced-motion | Numeric comparison. |
| Potential misunderstandings | Tuning is not winding; fixing the rate does not restore missing energy. |
| Scientific assumptions | Ideal frequency `f = 2.5·sqrt(k/i)`; projected drift is illustrative. |
| Functional acceptance tests (planned) | Clearing rate fault via factors restores nominal frequency; an energy fault remains independent; "repaired" requires both rate within tolerance and running. |

## CH07-03 — Optional fault variants (connection, impulse, jam)

| Field | Specification |
|---|---|
| Identifier | `CH07-03` |
| Chapter | 07 |
| Learning objective | L8 (extension). |
| Initial state | Variant selected: disconnected transmission (`engagement = false`), missing impulse (`impulseGain = 0`), or jammed escapement (`unlock` blocked). |
| Visible components | Workshop movement and the matching control (reconnect shaft, restore impulse, clear blockage). |
| User action | Identify the affected link from the visible consequences and restore it. |
| Input method | Buttons for each repair; reset. |
| Simulation state affected | Matching fault flag only. |
| Expected mechanical response | Disconnected train: no power reaches escapement. No impulse: amplitude decays, ticks stop. Jam: no successful unlock/advance. Restoring one clears only that fault. |
| Visual feedback | Cause highlighted after diagnosis; before/after comparison. |
| Optional audio | Optional. |
| Reset behaviour | "Retry fault" restores. |
| Completion condition | Watch ticks again with remaining faults unchanged. |
| Keyboard alternative | Buttons. |
| Touch behaviour | Buttons. |
| Reduced-motion | Static before/after. |
| Potential misunderstandings | Real watches may have overlapping faults; this is a virtual model, not a repair guide. |
| Scientific assumptions | Faults are explicit causal flags; no arbitrary success flags. |
| Functional acceptance tests (planned) | Each fault produces only its documented causal effect; repairing one does not change other fault flags. |

## CH08-01 — Free exploration (pause, layers, trace, slow tick)

| Field | Specification |
|---|---|
| Identifier | `CH08-01` |
| Chapter | 08 — It ticks |
| Learning objective | L7 + synthesis. |
| Initial state | Complete movement running after repair; `budget` > 0; baseline frequency. |
| Visible components | Full movement, dial, energy gauge, layer/exploded control, energy-path trace, pause/resume, slow-motion tick, component inspect labels. |
| User action | Pause/resume; hide or reveal layers; toggle exploded view; trace the energy path; slow a tick; inspect a component. |
| Input method | Buttons, toggles, keyboard shortcuts, pointer hover/click (with focus equivalents). |
| Simulation state affected | Pause freezes simulated time only; layers/exploded are presentation transforms; slow-motion changes presentation rate, not mechanical timing. |
| Expected mechanical response | Paused: all state unchanged; resume continues continuously; exploded view restores exact transforms. |
| Visual feedback | Layer reveal, highlighted power path, slow-motion ticks with committed net advance, labels with plain names. |
| Optional audio | Opt-in ticks, muted in slow motion if needed. |
| Reset behaviour | "Reset movement" available but deliberate; pause does not reset. |
| Completion condition | Open exploration; no forced gate. |
| Keyboard alternative | All toggles and inspect reachable by keyboard; labels focusable. |
| Touch behaviour | Tap targets; no hover-only labels. |
| Reduced-motion | Slow-motion optional; no auto parallax; reduced runs safer. |
| Potential misunderstandings | Pause is a tool, not a fault; the seconds hand steps 5×/s; part numbers hidden in optional detail. |
| Scientific assumptions | Presentation never authors mechanical state; exploded view is transform only. |
| Functional acceptance tests (planned) | Pause/resume preserves `simTime` continuity and `tickCount`; exploded view round-trip equals original transforms; no duplicate ticks from animation callbacks. |

## CH08-02 — Displayed time vs reference clock

| Field | Specification |
|---|---|
| Identifier | `CH08-02` |
| Chapter | 08 |
| Learning objective | L7, L8. |
| Initial state | Running movement at nominal baseline; reference clock starts with simulated time. |
| Visible components | Dial hands + small seconds, reference clock, beat counter, optional "How it works" drift field. |
| User action | Run the watch and compare with the reference clock; optionally observe after a fast-forward simulation. |
| Input method | Play/pause; simulation speed control; "Compare" view. |
| Simulation state affected | `simTime`, `referenceTime`, displayed hands derived from `tickCount`. |
| Expected mechanical response | At baseline, 5 beats per second; seconds hand steps in five small steps per second; modulo 60/60/12 display; watch time matches reference at nominal frequency. |
| Visual feedback | Side-by-side clocks; beat counter advancing; optional drift readout ("faster/slower"). |
| Optional audio | None. |
| Reset behaviour | "Reset" returns to initial simulated time (deliberate). |
| Completion condition | Visitor compares and understands the rhythm has become time. |
| Keyboard alternative | Buttons and speed selector. |
| Touch behaviour | Buttons. |
| Reduced-motion | Clocks update in coarse steps; no sweeping motion. |
| Potential misunderstandings | System clock is never used; hands follow the simulation, not the browser time. |
| Scientific assumptions | Indicated seconds = `tickCount/5`; seconds = 6·t°; minutes = 0.1·t°; hours = t/120°; unwrapped internally. |
| Functional acceptance tests (planned) | Dial angles match tick count after arbitrary run; reference time matches simulated time; stopping leaves hands frozen while reference may advance in compare mode. |

## CH08-03 — Crown push/pull: setting without stopping the tick

| Field | Specification |
|---|---|
| Identifier | `CH08-03` |
| Chapter | 08 (optional inspect mode) |
| Learning objective | L7 / crown behaviour (non-hacking). |
| Initial state | Running watch with sufficient energy; `mode = wind`; small seconds ticking. |
| Visible components | Crown, stem, sliding pinion/keyless works (schematic), setting wheels, hour/minute hands, small seconds. |
| User action | Pull the crown out to position 2; turn to change hour/minute hands; push it back in. |
| Input method | "Pull / Push" toggle; crown drag or buttons for set; keyboard accessible. |
| Simulation state affected | `mode = set`; `handOffset` (hours/minutes only); `budget` and `tickCount` continue normally. |
| Expected mechanical response | Pulling the crown does not stop the balance, train or small seconds; turning in position 2 changes only hour/minute hands; energy continues to be consumed; pushing back restores winding mode. |
| Visual feedback | Crown position indicator; small seconds keeps stepping; hour/minute hands shift; mode label. |
| Optional audio | None required. |
| Reset behaviour | "Reset hands" returns hand offset to 0; "Push crown in" returns to wind. |
| Completion condition | Visitor observes the watch keeps ticking while hands are set. |
| Keyboard alternative | Mode toggle and +/- hand buttons. |
| Touch behaviour | Large crown controls; buttons. |
| Reduced-motion | Instant hand updates. |
| Potential misunderstandings | "Setting the time stops the seconds like on a quartz watch" — not on this movement (non-hacking). |
| Scientific assumptions | S02 p.18 confirms two positions and non-hacking time setting; hand offset is an educational model; setting does not add beats or consume energy. |
| Functional acceptance tests (planned) | In set mode, advancing 1 s produces 5 beats and +1 s of small seconds while `budget` decreases normally; `setHands(3600 s)` changes hand offset by 3600 s with 0 extra beats and 0 budget change; stopped watch does not start from crown pull. |
