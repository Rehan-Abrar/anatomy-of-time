# Chapter Specifications

Implementable chapter contracts. Behaviour of individual controls is in
`interaction-specifications.md` (IDs referenced below). Scientific truth comes from
`docs/architecture/simulation-contract.md` and the research pack.

Common to all chapters:

- **Audience level**: Level B copy; Level A detail only in optional "How it works" panels.
- **Narrative state**: progress is revisitable; main watch state persists; sandboxes reset
  independently.
- **Accessibility**: keyboard-operable controls, pause, reduced motion, text summaries of
  diagrams, no audio-only cues.
- **Copy budget**: 30–70 words around each experiment; one new term per moment.
- **Approximation labels**: any schematic contact or qualitative sandbox is labelled.

---

## Chapter 01 — A stopped watch

- **Objectives**: L1 (first hint), hook; establish the central question.
- **Visitor question**: "This watch has stopped. What's wrong with it?"
- **Starting state**: stopped movement (`status = stopped`, `budget = 0`), hands frozen, balance
  at rest. No battery visible under the caseback.
- **Visible components**: closed watch → caseback removed → mainplate, barrel, train, escapement,
  balance (schematic), dial side optional.
- **Core interactions**: CH01-01 (inspect / rotate / reveal), CH01-02 (try winding).
- **Discovery**: winding stores energy, the gears nudge toward the escapement and lock, but
  nothing ticks — the watch needs a rhythm, not just power.
- **One-sentence takeaway**: "The power is there — but something has to let it out one tick at a
  time."
- **Est. time**: 35 s.
- **Misconceptions**: it is not a battery; winding is not yet a repair.
- **Boundaries**: no history lecture, no marketing hero; this chapter may be short.
- **Handoff**: simulation exposes `budget`, `tickCount = 0`, oscillator amplitude 0; artifact is a
  starter state other chapters build on.

## Chapter 02 — Wind it up

- **Objectives**: L1, L2, first half of L6.
- **Visitor question**: "Where does a watch's power come from — and why doesn't it all escape at
  once?"
- **Starting state**: same stopped watch carried forward; `mode = wind`.
- **Visible components**: crown and stem, winding pinion/sliding pinion, crown wheel, ratchet
  wheel, click, barrel cutaway with mainspring, barrel drum teeth.
- **Core interactions**: CH02-01 (wind cutaway barrel), CH02-02 (uncontrolled spring sandbox),
  CH02-03 (inspect the click).
- **Discovery**: winding tightens the spring and stores power; a free spring dumps its energy
  quickly; the click stops the winding backwards.
- **One-sentence takeaway**: "A spring can store power, but on its own it just lets go."
- **Est. time**: 75 s.
- **Misconceptions**: it is not a battery; more winding does not make an ideal watch tick faster;
  reverse winding does not release energy.
- **Boundaries**: show qualitative uncontrolled release (not a measured duration); no automatic
  bridle; no torque curves.
- **Handoff**: model field `budget` (0→1 bounded), `wind(delta)` productive-direction-only.

## Chapter 03 — Make tiny turns bigger

- **Objectives**: L3, L7 (intro).
- **Visitor question**: "How can a turning barrel drive a fast little wheel — and the hands?"
- **Starting state**: main watch stopped/wound from ch.02; gear sandbox independent.
- **Visible components**: toy 40:10 pair with dots; then the real compound train (barrel 88 →
  centre 12, centre 80 → third 10, third 60 → fourth 8, fourth 70 → escape 7); motion works
  (cannon pinion 12, minute wheel 36/10, hour wheel 40) and dial hands.
- **Core interactions**: CH03-01 (toy pair + dots), CH03-02 (connect stages, reveal real train,
  direction alternation), CH03-03 (hands follow the train), ratio selector (keyboard-accessible).
- **Discovery**: a small driven gear turns faster and in the opposite direction; pairs multiply
  the change; the hands are driven by the train.
- **One-sentence takeaway**: "Gears don't make time — they pass motion along and change how fast
  it turns."
- **Est. time**: 65 s.
- **Misconceptions**: gears do not set the length of a second; the train is not a chain.
- **Boundaries**: optional ratio numbers only; no module calculations; don't alter the reference
  watch from the toy sandbox.
- **Handoff**: `gearAngle(s)` derived from tick state with sign alternation; sandbox state
  isolated.

## Chapter 04 — The gate

- **Objectives**: L4.
- **Visitor question**: "Why don't the gears just spin?"
- **Starting state**: magnified orthographic escapement inspection; wheel held locked; main
  watch state isolated from inspection stepping until connected in ch.06.
- **Visible components**: escape wheel (15 teeth, club-like schematic teeth), entry/exit pallets
  on the pallet fork, fork arbor, roller jewel on the balance staff, banking limits.
- **Core interactions**: CH04-01 (step through lock → unlock → impulse → drop/catch, both sides),
  CH04-02 (unlocked wheel sandbox).
- **Discovery**: the train advances in small controlled steps; the catch alternates sides; 12°
  average net advance per beat; 30 beats per escape revolution.
- **One-sentence takeaway**: "The catch turns one big spin into tiny steps."
- **Est. time**: 90 s.
- **Misconceptions**: the escape wheel does not continuously spin at 10 rpm in close-up; drop ≠
  unlocking; the lever is not attached to the balance.
- **Boundaries**: no draw/safety-roller detail in the default path; symbolic contact if exact
  geometry is unsupported; label the schematic.
- **Handoff**: state machine `LOCKED_A → UNLOCK_A → IMPULSE_A → DROP_TO_B …`; `side`, `stage`,
  `tickCount`; staging never adds extra ticks.

## Chapter 05 — Find the rhythm

- **Objectives**: L5, second half of L6.
- **Visitor question**: "What decides how fast the balance swings?"
- **Starting state**: oscillator sandbox (independent), baseline stiffness 1, inertia 1,
  frequency 2.5 Hz, beat counter.
- **Visible components**: balance wheel (rim + spokes + weights), hairspring (spiral attached at
  inner and outer ends), beat counter, frequency readout.
- **Core interactions**: CH05-01 (spring stiffness), CH05-02 (move rim weights in/out), CH05-03
  (compare beat counts / optional drift).
- **Discovery**: stiffer spring = faster rhythm; more inertia (weights out) = slower rhythm;
  frequency is set by spring and wheel, not by how hard you wind.
- **One-sentence takeaway**: "A spring and a swinging wheel set a steady rhythm."
- **Est. time**: 80 s.
- **Misconceptions**: the balance does not spin; lift angle 44° is not amplitude; the hairspring
  is not the mainspring.
- **Boundaries**: normalised factors only; no invented SI inertia/stiffness; optional formula
  panel for older learners.
- **Handoff**: `setOscillatorFactors(k, i)`, `f = 2.5·sqrt(k/i)`, beat counter from events.

## Chapter 06 — Keep it going

- **Objectives**: L6, L2 (resolution), L8 (intro).
- **Visitor question**: "The rhythm controls the power — but what keeps the rhythm going?"
- **Starting state**: oscillator coupled to the real escapement; running with impulse enabled,
  baseline stability.
- **Visible components**: escapement close-up plus balance, energy indicator, impulse toggle,
  amplitude indication (normalised, labelled).
- **Core interactions**: CH06-01 (turn impulse off → decay; on → sustain), CH06-02 (restart /
  energy supply).
- **Discovery**: without pushes the swing dies; each release gives the balance a small push; the
  oscillator sets the pace, the train supplies the energy.
- **One-sentence takeaway**: "The swing decides when; the spring decides how much."
- **Est. time**: 65 s.
- **Misconceptions**: escapement does not create energy; no perpetual motion; amplitude and
  frequency are different.
- **Boundaries**: no fake ticks without energy; restart may need a labelled virtual nudge.
- **Handoff**: impulse fault flag; sustained amplitude via nominal gain/loss; ticks only on
  eligible centre crossings.

## Chapter 07 — Fix the watch

- **Objectives**: L8, applies L1–L7.
- **Visitor question**: "Can you get this watch running accurately again?"
- **Starting state**: repair workshop with the main movement. Default journey contains at least
  two faults: depleted energy and an incorrect oscillator rate (stiff hairspring or excess
  inertia). Optional variants: disconnected transmission, missing impulse, jammed escapement.
- **Visible components**: full schematic movement, energy gauge, beat counter/reference clock,
  diagnostic hints ("Is there energy?", "Is motion reaching the catch?", "Is the rhythm too
  fast?"), reset/retry.
- **Core interactions**: CH07-01 (energy fault), CH07-02 (rate fault), plus optional
  CH07-03/04/05 variants.
- **Discovery**: energy and accuracy are different problems; fixing one may leave the other.
- **One-sentence takeaway**: "A watch needs power and the right rhythm — they're not the same
  thing."
- **Est. time**: 95 s.
- **Misconceptions**: real watches can have overlapping faults; this is an educational model,
  not a repair guide. Never invite opening a wound real watch.
- **Boundaries**: no real servicing instructions, lubrication or pallet adjustment; "repaired" is
  derived from restored state, not a magic answer.
- **Handoff**: `setFault`, `budget`, oscillator factors, hand offset; evaluation from state.

## Chapter 08 — It ticks

- **Objectives**: L7, synthesis of all.
- **Visitor question**: "How does a regular rhythm become seconds, minutes and hours?"
- **Starting state**: complete functioning movement after repair; running.
- **Visible components**: full movement, dial with hands and small seconds, energy indicator,
  layer/exploded control, energy-path trace, optional crown set-mode demonstration.
- **Core interactions**: CH08-01 (free exploration: pause/resume, inspect, layers, power trace,
  slow tick), CH08-02 (compare displayed time with reference clock), CH08-03 (optional: crown
  push/pull non-hacking check).
- **Discovery**: every tick advances the train; the train moves the hands; the watch keeps time
  while the reference clock agrees at baseline.
- **One-sentence takeaway**: "One spring stores the power, one swings the rhythm, and the count
  turns that rhythm into time."
- **Est. time**: 45 s.
- **Misconceptions**: seconds step 5 times per second in the idealised model, not once; hands
  can be set separately while the watch keeps ticking.
- **Boundaries**: no system-clock substitution; no unsupported claim of real-world rate
  accuracy; optional labels only.
- **Handoff**: full snapshot API, `handOffset`, `referenceTime`, layer/exploded presentation
  transforms.
