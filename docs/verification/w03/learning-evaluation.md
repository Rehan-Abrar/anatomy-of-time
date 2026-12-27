# W03 Learning Evaluation Protocol and Findings

## What the flagship is designed to teach

After the six beats a visitor should be able to answer:

1. Where does the watch get its energy?
2. What happens when that energy is released without regulation?
3. What does the catch do?
4. What makes the ticking regular?
5. Why does the balance need repeated impulses?

The experience is designed for ages 13–18 with no algebra, no differential equations and no watch
vocabulary assumed.

## Protocol (for a future evaluation session)

- 3–6 participants aged 13–18 who have not worn a mechanical watch.
- No coaching while they use `/experience/`; start at the hero, let them choose how far to go.
- Screen recording and think-aloud notes; take 3–4 minutes of experimentation as the target.
- Immediately after, ask the five questions above in plain words without showing the page.
- Probe interactions: "Show me where the energy is stored", "What happens if you take the push
  away?", "How far does the escape wheel move each time the catch lifts?"
- Record genuine answers, misconceptions and points of hesitation. Do not score on terminology
  recall alone; accept plain-language descriptions ("the spring" / "the wheel that swings").
- Pass bar: at least 4 of 5 concepts explained correctly by most participants, no systematic
  confusion about the catch or the balance's need for pushes.

## W03 findings — structured expert walkthrough only

**No teenagers participated in W03. No participant feedback or learning outcome is claimed.**
What follows is a structured self-review by the implementer walking the experience without
coaching, recorded honestly as design analysis rather than evaluation data.

| Question | How the experience supports it | Walkthrough assessment | Risk |
|---|---|---|---|
| Where does the energy come from? | Beat 1 shows a coiled mainspring tightening around its arbor with the share of energy rising; the copy says the spring stores energy and that the click lets it turn one way. | Support is clear: visible spring tightening + percentage + "Energy is stored. Nothing is moving yet." | A visitor who scrolls past Beat 1 skipping the winding sees an empty spring and later hints to add energy; requires one click. |
| What happens without regulation? | Beat 2 is a dark, explicitly separate teaching wheel; the visitor watches it spin and the energy bar drop to 0%, with a time result and the statement that a real watch never does this. | Clear contrast between "burst" and steady ticking; the explicit disclaimer avoids implying a watch does this. | The "starter charge" label when Beat 1 was skipped may need explanation; the sandbox sync now avoids contradictory percentages. |
| What does the catch do? | Beat 3 lets the visitor lift the catch; the wheel jumps visibly 12° per lift and locks, with a step counter. | The 12° jump and counter are directly observable. The fork drawing supports the idea, though the schematic contact is not traceable geometry. | The two stones are small on a phone; "lift the catch" may be read as the separate lever rather than the fork. |
| What makes ticking regular? | Beat 4 lets the visitor drag and release a balance wheel; it swings at 2.5 swings/s, the linked escape wheel steps once per swing and the rate text stays constant. | The steady rate and linked stepper are visible. Without reading, the connection is supported by spatial proximity and the counter. | A visitor might credit the escape wheel rather than the oscillator; Beat 5 copy states the balance swings at its own pace. |
| Why does the balance need repeated impulses? | Beat 6 removes the push while the swing is running; amplitude % falls and the swing dies. Restoring the push and restarting recovers it. Beat 5's intro explains friction. | Directly manipulable and consequence is immediate; the "Swing strength" readout quantifies the decay. | The word "impulse" appears in the drawing caption but not in the main button copy, which says "push the balance on each beat" — good for audience, but real user testing is needed to confirm the link is made. |

## Copy decisions verified in the browser

- Headings ask the question a visitor is about to answer rather than naming the part.
- Watchmaking words are introduced next to the object: "arbor", "pallet fork", "escape wheel",
  "hairspring" each appear with a caption or drawing, and "beats" is explained as swings.
- Uncommon claims are qualified in the interface: energy is called a share of a full wind, not
  joules; the drift readout states it is arithmetic from the model; the footer states the drawing
  is schematic, not manufacturing CAD; Beat 2 explicitly says a real watch never releases freely.
- Humanizer pass: removed structural announcements, tightened captions, replaced "in mesh" and
  "cell" vocabulary, aligned control wording ("Lift the catch", "push the balance on each beat")
  with the drawing labels, and kept required scientific qualifiers.

## What still needs real testing

- Whether the Beat 3 fork/catch terminology lands with 13–18-year-olds.
- Whether Beat 2's separate teaching wheel is understood as a thought experiment rather than a
  description of a watch.
- Time to complete: target 2–4 minutes; not measured with people yet.
- Whether the recap's fifth statement is reachable without scrolling back to Beat 5.
- Follow-up: run the protocol with at least three participants before or during W04, and record
  verbatim answers in this file without editing out misconceptions.
