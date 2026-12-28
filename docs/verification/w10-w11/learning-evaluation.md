# W10 learning-objective review

A structured **expert walkthrough** of the complete website against the eight core learning
objectives in `docs/product/learning-objectives.md`.

**No genuine teenage participants have taken part in any phase of this project.** Nothing in this
document is a claim about measured learning. It records what the finished site offers for each
objective, where a visitor could still misread it, and whether the site addresses that.

## How the walkthrough was done

Each objective was followed through the live production build in order, from the opening watch to
the finale, at 1440 × 900 and 390 × 844. Where an experiment produces a numeric result, the
number was checked against the simulation contract as well (see `scientific-verification.md`).

## Objective-by-objective record

### 1. Explain how winding stores energy

- **Experiment:** Chapter 02. Drag the crown, or press "Wind a turn". The barrel cutaway tightens
  its spring; the gauge fills.
- **Manipulates:** The crown (drag or arrow keys) and the "Empty it" control.
- **Observable consequence:** The percentage rises and the spring coils visibly tighten; emptying
  returns it to a relaxed coil.
- **Intended learning:** Winding is what puts energy into the spring, and the amount is finite.
- **Potential misconception:** "Winding forever is fine."
- **Addressed?** Yes — winding clamps at 100 % and the gauge stops rising. Reverse winding does
  nothing, which the interface never presents as a way to remove energy.

### 2. Explain why stored energy alone cannot measure time

- **Experiment:** Chapter 03. Two springs side by side: the bare one is released and empties in
  seconds; the regulated one keeps ticking.
- **Manipulates:** "Let it go", then "Skip a minute ahead".
- **Observable consequence:** The bare wheel spins and its gauge collapses; the regulated side
  still holds its charge and is still counting beats.
- **Intended learning:** A spring on its own spends everything at once; timekeeping needs a
  brake.
- **Potential misconception:** "A bigger spring would run a watch longer and that is all there is
  to it."
- **Addressed?** Yes — the same spring is used on both sides, so the contrast is the control, not
  the amount of energy.

### 3. Understand how gears transmit motion

- **Experiments:** Chapter 04 — the ratio playground and the compound wheel-and-pinion, then the
  five-station going-train explorer.
- **Manipulates:** Predict the direction, then turn the driver a full turn; change the driven
  tooth count (10 / 20 / 40); step the train station by station.
- **Observable consequence:** 40 ÷ 10 gives 4:1 and the driven wheel turns the other way; the
  compound pairs a big wheel with a small pinion on one shaft; the train walk ends at one beat
  every 0.2 s.
- **Intended learning:** Tooth counts set the ratio, meshing wheels reverse, and one slow turn
  can become many fast ones.
- **Potential misconception:** "Gears make extra energy" or "bigger gears are always faster".
- **Addressed?** Yes — the readouts show turns, not power, and the ratio note states the
  arithmetic in plain words. The compound diagram shows both members on a shared shaft.

### 4. Understand controlled release through the escapement

- **Experiment:** Chapter 05. A 15-tooth escape wheel held by a two-stone fork, walked through
  five labelled stages.
- **Manipulates:** "Lift the catch", then step or play the beat sequence.
- **Observable consequence:** The wheel moves 12° and locks again; the step counter advances one
  beat per cycle.
- **Intended learning:** The escapement releases the train one step at a time and in alternation.
- **Potential misconception:** "The escape wheel turns smoothly", or "each step is a whole tooth".
- **Addressed?** Yes — the wheel only moves at the impulse stage, and the description gives the
  twelve-degree step as half the average distance from one tooth to the next (the previous "half
  a tooth" wording was corrected in W08–W09).

### 5. Understand the role of regular oscillation

- **Experiments:** Chapter 06 — the balance wheel and hairspring with a reference oscillator, and
  Chapter 07 — the friction and sustaining-impulse trace.
- **Manipulates:** Move the rim weights, change hairspring stiffness, start the balance, start
  and stop the impulses.
- **Observable consequence:** The frequency readout changes as √(stiffness/inertia); with
  impulses off the swing decays and the beats stop.
- **Intended learning:** A balance sets a steady pace; without a push on every beat the swing
  fades.
- **Potential misconception:** "The spring drives the wheels directly" or "the balance never
  stops without help".
- **Addressed?** Yes — the trace line falls visibly when impulses are removed, and the frequency
  readout responds in both directions.

### 6. Distinguish mainspring and hairspring

- **Experiment:** Chapter 06, "Two springs. Two different jobs." — a side-by-side comparison.
- **Manipulates:** Nothing to drag; the comparison sits next to the balance experiment, so the
  pair can be read together.
- **Observable consequence:** The mainspring is shown storing energy in the barrel; the hairspring
  is shown giving back a small, fast swing at the balance.
- **Intended learning:** Same word, different job: one stores, one regulates.
- **Potential misconception:** "They are two of the same thing."
- **Addressed?** Yes — the heading names the distinction and each spring's caption states its
  job.

### 7. Understand how repeated movement becomes readable time

- **Experiment:** Chapter 08 — the connected movement with its view chips, live readouts and
  speed control.
- **Manipulates:** Switch views (overview, dial, movement, energy, escapement, balance), start,
  pause, step a beat, step five beats, and slow to quarter speed.
- **Observable consequence:** Five beats fill the seconds chain; the beat count and the indicated
  clock advance together at exactly 5 beats per second.
- **Intended learning:** The hands are counting beats — five to a second, and the same train
  carries hours and minutes.
- **Potential misconception:** "The hands are driven separately from the escapement."
- **Addressed?** Yes — the beat chain and the hands read from the same tick count, and the
  reference clock is shown next to the indicated time so the two ideas stay separate.

### 8. Diagnose simplified mechanical faults

- **Experiment:** Chapter 09, the workshop: four single-fault cases on the bench.
- **Manipulates:** Wind, start, reconnect the coupling, seat the pallet fork, move the rim
  weights; reset the case; step the hints.
- **Observable consequence:** The symptom list turns over as the real simulation state changes,
  and the case is only marked repaired after the mechanism sustains operation.
- **Intended learning:** A watch can fail for one of several distinct reasons, and the symptom
  narrows the search.
- **Potential misconception:** "The watch is broken", or "the fix is the same each time".
- **Addressed?** Yes — each case isolates one fault, the symptom list is derived from the engine,
  and the success copy explains the cause rather than only congratulating the visitor.

## Coverage summary

| Objective | Experiment present | Direct manipulation | Observable consequence | Misconception addressed |
|---|---|---|---|---|
| 1 Stored energy | Yes | Yes | Yes | Yes |
| 2 Energy alone cannot keep time | Yes | Yes | Yes | Yes |
| 3 Gear transmission | Yes | Yes | Yes | Yes |
| 4 Controlled release | Yes | Yes | Yes | Yes |
| 5 Regular oscillation | Yes | Yes | Yes | Yes |
| 6 Mainspring vs hairspring | Yes | Not direct (comparison only) | Yes | Yes |
| 7 Movement becomes readable time | Yes | Yes | Yes | Yes |
| 8 Diagnose simplified faults | Yes | Yes | Yes | Yes |

**Weakest link:** objective 6 is a static comparison with no direct manipulation. It is placed
next to the balance experiment so the two can be read together, and the copy names each spring's
job. This is a deliberate scope choice, not an oversight.

**Unverified:** whether any of this actually changes a 13–18-year-old visitor's understanding.
See `user-testing-protocol.md` for the owner-run protocol that would answer that question.
