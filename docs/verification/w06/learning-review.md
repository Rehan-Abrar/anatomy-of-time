# W06 — Learning Review

Review of the deepened experiments against `docs/product/learning-objectives.md` (L1–L8) and the
13–18 audience rules in `docs/product/audience-profile.md`. Copy was read once as a visitor and
restated below in the words a visitor would use.

## Objective by objective

| # | Objective | Where W06 strengthens it | Why it lands |
|---|---|---|---|
| L1 | Winding stores energy in a spring | Chapter 02 comparison | Both cards start at the same 45% charge, so stored energy is something the visitor can see leave |
| L2 | Why a free spring cannot measure time | Comparison card + "Skip a minute ahead" | The bare spring empties in about a second. A minute of regulated ticking costs the same charge almost nothing. The contrast is an observation, not a claim |
| L3 | Gears transmit and change motion | Prediction chips, full-turn counter, shaft side view | The visitor commits to a guess first, then sees 1.00 vs −4.00 turns and two dots on one shaft, so ratio and direction have something to attach to |
| L4 | Why the escapement stops and releases | Five-stage stepper | The wheel moves 12° on the impulse step and not at all on the other four, so "one beat at a time" is something the visitor made happen |
| L5 | Why the balance swings regularly | Draggable rim weights, stiffness slider, reference coil | Moving real rim weights and seeing the reference drift out of step gives the visitor a physical cause for a rhythm change |
| L6 | Hairspring and mainspring have different jobs | Two-spring spread | Different colour, different housing, different behaviour as the watch runs, and one line each saying what the spring does |
| L7 | Beats become seconds, minutes, hours | Beat chain + step buttons | Five pips fill one second in front of the visitor; the same bars continue to 1 minute and 1 hour |
| L8 | Why a watch stops or runs at the wrong speed | Strength trace, missing-push caption, chapter 08 | A flat, falling line is visibly a different problem from a rhythm that is merely off; chapter 08 still asks for the diagnosis |

## Discovery, not quizzing

- The prediction chips are a guess, not a test: there is no score, no red X, and the wrong guess
  is answered with "Have a look at the counters: the small wheel turns the other way."
- The comparison, the stepper and the trace all reward a second press. Each one is cheap to
  repeat and never locks the visitor out.
- No streaks, badges, timers or progress percentages were added.

## Reading level

Every new string was checked against the 13–18 audience rule: no algebra, no symbols, no jargon
left unexplained.

- "Impulse. The wheel steps forward 12° and pushes the fork as it goes." — degrees are read
  straight off the drawing.
- "The bare spring is empty. The regulated watch is still ticking, with 45% left."
- "Your wheel is out of step with the reference. A watch running at this rhythm would gain about
  3 minutes a day." — a unit a teenager already has a feel for.
- The only numbers kept are the documented ones: 5 beats per second, 12° per beat, 40 and 10
  teeth, 4 : 1, 2.5 oscillations per second.

## Honesty and limits

- The comparison, the reference oscillator and the trace threshold are labelled teaching models;
  the fine note says skipping ahead moves the simulated clock, not the visitor's.
- The bare spring's discharge is qualitative, as the model says.
- The frequency readout still says 2.50 osc/s at rest so the visitor is not misled into reading a
  predictor as a measurement.
- No new physical constants were introduced; all values trace to
  `docs/research/horology/` and `docs/architecture/mechanical-model-specification.md`.

## Editorial pass

`docs/product/editorial-voice.md` and the external humanizer rules were applied to all new
copy. Changes made during the pass:

| Before | After |
|---|---|
| "Below is the same charge held back by an escape wheel and a balance. Let the wheel go above and this one starts ticking at the same moment." | "Below is the same charge, held back by an escape wheel and a balance. Release the bare spring above and this one starts ticking at the same moment." |
| "Opposite it is. Turn the driver the other way and they swap again." | "Opposite it is. Turn the driver back the other way and both wheels reverse." |
| "0 s per day" | "keeps perfect time" |
| "gains about 1 seconds a day" | "gains about 1 second a day" |

No qualifier or number was dropped. The voice stays direct address, plain tenses, short sentences.
