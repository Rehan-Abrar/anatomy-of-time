# Editorial Voice — Anatomy of Time

Visitor-facing copy standard for every page, scene, label and status message. This document
governs Level B text (things a visitor can read on screen). Level A engineering prose stays in
`docs/` and follows the plainer documentation conventions described in `AGENTS.md`.

## Reader and writer

- **Reader:** a curious 13–18-year-old who has never worn a mechanical watch, does not know what
  a barrel or an escapement is, and has not chosen to study horology. They are smart, impatient,
  and quick to spot when they are being sold something.
- **Writer:** an engineer who builds small machines and wants you to see what they see. Not a
  luxury brand, not a museum audio guide, not a mascot. Someone who can say "here is the weird
  part" without pretending to be a teenager.

The central question is always the same: **why doesn't a wound-up watch use all its energy at
once?** Every paragraph either moves toward that question or answers part of it.

## Voice rules

1. **Start with what the visitor can see.** Point at the object first ("This watch has stopped"),
   then explain. Never start with an abstraction.
2. **One idea per sentence.** Two short sentences beat one long clause stack. If a sentence has
   two commas and a semicolon, split it.
3. **Use concrete nouns the visitor already owns.** Spring, gear, tooth, wheel, crown, knob,
   push, catch, tick. Introduce each technical word only where the visitor has just seen the
   thing it names, and define it in the same breath ("A tiny catch holds the escape wheel back").
4. **No watchmaking vocabulary without a gloss.** "Arbor", "pallet", "barrel", "click",
   "escape wheel", "balance" are allowed only where the drawing shows that part and the sentence
   makes its job plain. Level A names (module, pitch diameter, impulse angle) never appear.
5. **Numbers keep their units and their honesty.** "12° per beat", "five beats a second",
   "4,400 turns". Approximations are said out loud ("about a second", "a day or two"). Never
   invent a precision the model does not have.
6. **Playfulness is allowed, cuteness is not.** "The catch that says 'not yet'" works because the
   mechanism does that. A wink that replaces an explanation does not.
7. **Direct address, sparing "you".** "Turn the crown" is better than "You can turn the crown."
   Use "you" where the visitor has a real choice or something happens to them ("you're packing
   energy in").
8. **End on the mechanism or the next action**, not on a moral about ingenuity.

## Banned moves (checked by the Humanizer pass)

- Opening clichés and staged openers: "Embark on a journey", "Delve into", "Ever wondered",
  "Imagine a world where", "Unlock the secrets".
- Inflated significance: "a testament to human ingenuity", "a marvel of engineering", "precision
  engineering at its finest".
- Marketing adjectives: bespoke, iconic, timeless (for a watch, unless literal), seamless,
  cutting-edge, world-class, revolutionary.
- Forced contrasts and triads used as rhythm filler ("not just a watch — it's a story").
- One-line dramatic closers that add no fact ("And that changes everything.").
- Bold text as decoration. Bold only marks a real label, key term or button.
- Emoji, exclamation-mark piling, rhetorical-question stacks.

## Sentence craft for this subject

- **Prefer the mechanism as the subject.** "The fork lets one tooth through", not "One tooth is
  allowed to pass by the fork".
- **Show cause and consequence in the same sentence where possible.** "Each slip gives the
  swinging balance wheel a little push."
- **Name numbers the way a person reads them:** "2.5 times a second" before "2.5 Hz"; "18,000
  beats an hour" is Level A only. At Level B use "five beats every second".
- **Do not simplify by making a claim false.** Recoil, lubricant friction and amplitude are
  omitted from the prototype model; the copy calls the drawing "simplified" instead of implying
  it is complete. When in doubt, add "in a real watch" rather than dropping the caveat.
- **Small seconds means small seconds.** The tiny dial at six o'clock is named in the opening
  scene so the visitor can connect the 12° escape-wheel step to the slow hand later.

## Humanizer integration

- Skill: `D:/Projects/Geekistan/skills/humanizer/SKILL.md`, MIT, revision `772ddef05eac`,
  package metadata v5.0.2, acquired W02 from `https://github.com/blader/humanizer`.
- Position in the pipeline: `explorable-pedagogy` decides what a passage must teach; the copy is
  drafted; `humanizer` does the final pass on how it reads.
- What Humanizer protects and never changes: quotations, claims, numbers, units, attributions,
  proper names, part labels, button text, and any qualifier required by
  `docs/product/learning-objectives.md` or the research pack.
- What it fixes here: staged/summary sentences, rhythmic triads, inflated language, filler
  ("simply", "just", "at its core"), repeated sentence shapes across parallel scenes, and
  decorative emphasis.
- The pass is logged in the work-package report. It is not a licence to rewrite a scene's facts.

## Worked edits from W02

| Direction | Before | After | Why |
|---|---|---|---|
| A · Notebook | "Something has to decide when the energy is allowed out. **That decision is the rest of this notebook.**" | "Something has to decide when the energy is allowed out." | The closer announces the structure instead of adding a fact; the plate rail already shows it. |
| A · Notebook | "Turn the push on the balance off and watch the ticking fade." | "Switch off the push on each beat and watch the ticking fade." | Matches the checkbox label the visitor is actually looking at. |
| A · Notebook | "turns 4400 times" | "turns 4,400 times" | Readability of a large number for the age band. |
| B · Museum | "There is no circuit and no cell inside. There is a coiled spring..." | "There's no circuit or battery inside — just a coiled spring..." | Removes "cell" jargon and the repeated "There is" opener. |
| B · Museum | "Two gears in mesh turn in opposite directions." | "When two gears touch, they turn in opposite directions." | "In mesh" is watchmaking vocabulary; "touch" is what the drawing shows. |
| B · Museum | "The spring is already wound in a watch that has stopped like this." | "A stopped watch like this one still has a wound spring." | Moves the subject to the watch and drops passive padding. |
| C · Playground | "Switch the pushes off and watch the balance give up. Switch them back on and it survives." | "Switch off the push on each beat and watch the swing fade. Switch it back on and the balance recovers." | "Survives" is vague and the two directions no longer say the same thing for the same control. |

## Naming and label conventions

- Controls say what happens: "Open the back" / "Close the watch", "Wind one turn", "Let it go",
  "Turn the driver once", "Run the tick", "Step one beat", "Reset".
- State readouts keep fixed labels across directions: Driver, Driven, Direction, Beats, Escape
  wheel, Energy left. A visitor who switches prototype should not have to relearn the table.
- Buttons do not change their name halfway through a scene.
- Prototype end markers are explicit and never pretend later chapters exist: "End of prototype A.
  These later chapters are specified but not built yet."
- Footer credit stays factual: "Educational model inspired by the ETA/Unitas 6498-1. Not
  manufacturing CAD."

## Reading level and testing

- Target: comfortable for a 13-year-old reading alone; no algebra, no assumed watchmaking.
- Check on every copy change: read the paragraph aloud; if a sentence needs a breath in the
  middle or a diagram to decode a metaphor, rewrite it.
- Keep the reading-level judgement qualitative; no automated readability score is treated as
  evidence.
