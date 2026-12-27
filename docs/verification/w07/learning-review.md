# W07 — Learning and Editorial Review

## Learning objectives

| Objective | Where W07 serves it | How it can be checked |
|---|---|---|
| L1 — Energy is stored in the mainspring | Case 01: an empty spring stops the watch; winding is the only thing that gives it something to work with | The visitor winds the crown and reads Stored energy before the balance will run |
| L2 — A gear train carries the turn and changes speed | Case 02: the drive stops at a coupling; the turn never reaches the escapement | Following the wheels from the barrel to the coupling shows where the turn stops |
| L3 — The escapement lets the wheel through one tooth at a time | Case 03: the escape wheel is present and the train connected, but without the impulse lever it cannot keep the balance going; the finale note states 12° per beat | The lever seated → beats resume; the success card explains the push |
| L4 — The balance and hairspring set the rhythm | Case 04: the balance runs slow; the rim weights decide how hard it is to turn | Moving the weights inward brings the rhythm to 2.50 /s and the drift to within a minute or two a day |
| L5 — Rate error is understood in plain time | Case 04: "Would lose about 54 minutes a day." before repair; "Keeps time to within a minute or two a day." after | Reading the drift line before and after moving the weights |
| L6 — Energy is spent continuously, not all at once | All cases: stored energy falls as the watch runs; the finale energy path shows the route from spring to hands | Readout falls over time; the path button replays the path |
| L7 — Ticking becomes time | The finale: the small seconds steps five times a second, the hands count those steps, and the crown-out control shows setting the hands without stopping the seconds | Selecting "hands"; pulling the crown out and watching the seconds keep stepping |
| L8 — The whole machine works as one system | The finale: selectable spring, gears, escapement, balance and hands, plus the energy path and the closing paragraph | Part buttons and their notes; the closing paragraph |

## Evidence observations

- Each case offers evidence before any action: readings, symptoms and the scene. The visitor has
  to compare them and work the faulty part; the hint ladder gives the location and the action
  only at the third hint, and only if asked.
- Success never arrives from a single click: the engine has to run for a sustained simulated
  window, so winding a case 01 or re-seating a coupling on a dead balance leaves the visitor
  with an accurate "still needs a start" status rather than a false success.
- Case 03 deliberately rewards careful observation: restoring the push while the balance is
  still swinging revives it at once, but restoring it after the swing has died means the balance
  must be started again — the same fact the chapter 06 experiment taught.

## Editorial (humanizer-style) pass

Every visitor-facing string added in W07 was reviewed after implementation. What changed:

| Before | After | Reason |
|---|---|---|
| Every case below has one of them broken. | In each case below, one of them has gone wrong. | Case 04 is not broken, it is mistuned — the intro must not contradict the case |
| Stuck? A hint points at where to look — it does not answer for you. | Stuck? Hints come one at a time and stop short of working the part for you. | States the three-level behaviour honestly |
| Start with the part that stores the energy. Is there any in it? | …Is there any left? | Plain English |
| The spring was simply empty. Wound up, it can drive the train… Now each beat feeds it a small push, so the swing keeps going. | The spring was simply empty. Wound, it drives the train, and the balance only needed a start. From then on every swing gets a small push back, so the swing keeps going on its own. | The push goes to the swing; "feeds it" was imprecise |
| The watch was running on the wrong rhythm. … five beats a second brings the hands back in line… | The watch was running at the wrong rhythm. The weights decide how hard the balance is to turn. Set right, the balance beats five times a second and the hands keep pace with the reference. | Agreement and rhythm of the sentence |
| Would loses about 54 minutes a day. | Would lose about 54 minutes a day. | Grammar, caught in the first screenshot pass |
| …because this movement does not hack. | …because setting the time on this movement does not stop the watch. | "Hack" is watchmaking jargon; the level B copy must need no glossary |
| An idealised teaching movement: it ignores friction, wear and oil, so a projected daily rate is a calculation, not a promise about a real watch. | …so its running is a model, not a promise about a real watch. | The finale no longer shows a daily rate |
| The spring is empty. Give the watch some energy first. | The spring is empty. Wind it a turn to give the watch something to work with. | Matches the starting HTML copy |

Claims kept deliberately: "about 54 minutes a day" (the model's 8% inertia error at 5 beats/s),
"beats five times a second" (nominal 2.5 Hz), "12°" (half of the 15-tooth escape wheel), "about
two days" (52 h nominal reserve) and "about seven hours" (barrel rotation from the 4,400:1
ratio). The fine notes keep stating that the mechanism is an educational model.

## Honest limits

- No teenage reader or teacher reviewed the copy in this work package; the reading-level check
  is the reviewer's judgement against `explorable-pedagogy` and `editorial-voice`.
- No visitor testing was run; the visitor journey claims are design arguments, not measured
  outcomes.
