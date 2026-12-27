# Learning Objectives

Source: `docs/research/horology/01-audience-and-learning.md`,
`10-interaction-storyboard.md`, `11-faults-and-diagnostics.md`, and the W01 brief.

## Central question

**Why doesn't a wound-up watch use all its energy at once?**

## Visitor-level objectives

By the end, the visitor can explain, in their own words:

| # | Objective | Primary chapter | Evidence of understanding |
|---|---|---|---|
| L1 | How winding stores energy in a spring. | 02 | Explains that turning the crown tightens a spring which holds energy; distinguishes it from a battery. |
| L2 | Why a freely released spring cannot accurately measure time. | 02 | Predicts/says that it would unwind too fast to be a clock. |
| L3 | How gears transmit and change motion. | 03 | Explains that a small gear turns faster than a large one, in the opposite direction, and that pairs multiply the change. |
| L4 | Why the escapement repeatedly stops and releases the gears. | 04 | Describes lock → release → advance → catch on the other side, giving small steps instead of free spin. |
| L5 | Why the balance wheel swings regularly. | 05 | Says the hairspring pulls it back to centre, and that stiffer spring = faster rhythm, heavier rim = slower rhythm. |
| L6 | Why the hairspring and mainspring have different jobs. | 02 + 05 + 06 | Distinguishes energy storage from timing; does not confuse the two springs. |
| L7 | How repeated mechanical movements become seconds, minutes and hours. | 03 + 08 | Connects counted beats to the gear train and hands; says the hands show time produced by the mechanism. |
| L8 | Why a watch may stop or run at the wrong speed. | 06 + 07 | Distinguishes an energy problem from a rhythm problem and applies the right fix. |

## Non-required knowledge

The visitor does **not** need to memorise: all component names, tooth counts, manufacturer
numbers, formulae, exact dimensions or servicing instructions.

## Developer-level objectives

Internal documentation and simulation must encode, correctly and separately:

- Winding path, click behaviour, non-hacking time setting, crown modes.
- Gear train ratios (4400:1) and direction alternation; coaxial wheel/pinion.
- 30 beats per escape revolution, 12° average net escape advance per beat.
- 2.5 Hz oscillator, 5 beats/s, 30 beats per revolution, 12:1 motion works.
- Normalised energy budget (936,000 beats for 52 h), oscillator factors, event model.
- Provenance and uncertainty of every value.

## Assessment approach

Do not turn chapters into quizzes. Understanding is verified by the usability check:

1. What powers a watch?
2. What sets its rhythm?
3. What would happen without the escapement?

and by observing whether visitors can repair the simulated faults (chapter 07). If learners
confuse the two springs or see the escapement as a motor, revise the explanation.
