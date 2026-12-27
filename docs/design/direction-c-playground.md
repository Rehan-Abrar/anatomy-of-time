# Direction C — Mechanical Playground

Route: `/prototypes/playground/` (dev server `http://localhost:5180/prototypes/playground/`).
Source: `prototypes/playground/index.html`, `src/prototypes/playground/{main.ts,playground.css}`.
Real browser screenshots: `docs/verification/w02/playground/`.

## Concept

A toy box spilled on a table. Thick outlines, sticker labels, primary colours, and big buttons
that look made to be pressed. The visitor is not reading an exhibit; they are poking a machine
that answers back. Each experiment sits on its own saturated colour field so scrolling feels
like flipping to a new activity card, and the tone is direct: "Why doesn't the watch just go?"

The reference points are children's science magazines, sticker books, and arcade instruction
cards — energy and clarity, not irony. The anti-reference is a corporate landing page with
friendly blob illustrations and no substance.

## Visual system

| Token | Value | Use |
|---|---|---|
| Cream | `#fff3d6` | Page background |
| Cream deep | `#fbe6b8` | Secondary panels and empty state |
| Ink | `#1f1a12` | Text, borders, hard shadows |
| Blue | `#2c55dd` | Winding scene field |
| Red | `#ef4c36` | Escapement scene field and primary CTAs |
| Teal | `#159c86` | Gears / drive elements |
| Yellow | `#f7b32b` | Driver gear, hero blob, highlights |

- **Type:** Arial Rounded MT Bold / Trebuchet MS for display, Trebuchet MS for body. Heavy weights,
  tight tracking, very large headline sizes.
- **Shape language:** 3 px ink borders, 12–18 px corner radii, hard offset shadows
  (`6px 6px 0 ink`), pill chips, sticker labels rotated a few degrees. No blur, no gradients.
- **Colour fields alternate with cream:** scene 01 cream, 02 blue, 03 cream, 04 red, 05 cream.
  The change of field is the chapter break.
- **Colour never stands alone:** gear colours are repeated on the counter cards ("Driver turns",
  "Driven turns"); status messages sit in labelled cards; controls all have text.

## Scene-by-scene realisation

1. **Stopped watch (scene 01).** Hero "Why doesn't the watch just go?" with the word "go?" in a
   red tilted pill and a big yellow blob. In the scene, the watch is drawn in chunky outlines with
   yellow dots for hour markers and a sticker "wound up · going nowhere". "Show me inside" swaps
   the dial for a simplified labelled mechanism and flips to "Okay, close it".
2. **Wind it up (scene 02, blue field).** Barrel with striped drum, thick yellow spring, teal
   ratchet, red crown. Drag the round knob, press "Wind!" (one turn) or "Drop it" (reset). A
   chunky energy bar sits in a white card with a percentage. Playful, short status lines.
3. **Gears (scene 03, cream field).** "Gears make a small turn go a long way." Driver in yellow,
   driven in teal (or red when at 10 teeth), chips for 10 / 20 / 40 teeth, big "Turn it once" and
   Reset. Two counter cards (Driver turns / Driven turns, tinted to match the gears) and a
   direction line. A sticker on the drawing states the current pairing ("20 teeth in, 40 teeth
   out").
4. **The catch that says "not yet" (scene 04, red field).** Escape wheel in yellow, teal fork,
   blue balance rim with white face. "Run the tick" (black), "One beat" (pink), "Reset". Two
   checkbox toggles and three white counter cards. The status card is a black strip with cream
   text. Removing the catch produces the free-spin message.
5. **Continuation (scene 05).** "That's not the whole watch." Three coloured cards (teal, yellow,
   periwinkle) for the planned chapters, then a black "Prototype ends here." marker and the
   direction link. Cards are explicitly labelled as planned, not built.

## Interaction and motion

- Same shared simulation layer and control semantics as A and B; no separate engine.
- Big touch targets (minimum 44 px), drag on the knob, larger typographic scale than the other
  directions.
- Motion comes from the model (wheel rotation) only; no bounce or spring easing on state change,
  so reducing motion never hides feedback. The status text and counters update on every input.

## Strengths

- Highest immediate engagement and the clearest affordances: the "Wind!" and "Turn it once"
  buttons look meant to be pressed.
- Strongest visual contrast between scenes; colour fields do the navigation for a scrolling
  visitor.
- Enlarged counters and stickers make the important numbers readable at a glance.
- The tone is the most distinct of the three and the most likely to be shared by a teenager.

## Risks

- Visually the loudest; sustained over eight full chapters it could tire the eye and compete with
  the mechanism drawings.
- Rounded display type and thick borders are a style that needs strict discipline to avoid looking
  juvenile; the copy must stay matter-of-fact.
- Saturated red and blue fields reduce layout flexibility for long explanations, which the later
  chapters need.

## Refinement cycles

### Cycle 1 — first rendered review (1440, 390)

| Finding | Fix |
|---|---|
| The "stopped at 10:08" timeline label collided with the case ring | Removed it from the drawing; the 10:08 position is carried by the hands and the sticker. |
| The "wound up · going nowhere" sticker overlapped the bottom of the case | Repositioned the sticker to sit below and slightly left, clear of the rim. |
| Gear counters and checkbox controls were visually smaller than the headline promise | Kept the chunky card treatment; verified at 390 the counters remain legible and inside the card. |

### Cycle 2 — interaction screenshots and copy

| Finding | Fix |
|---|---|
| SVG labels shrank to ~8 px on mobile | Media query raises drawing label size to 17 px below 560 px. |
| "Switch the pushes off... it survives" was vague and inconsistent with A's wording | Rewrote to "Switch off the push on each beat and watch the swing fade. Switch it back on and the balance recovers." |
| Unchecked "Keep the catch" then pressing "One beat" silently re-engaged the catch in all three directions | Shared step handler no longer forces the catch on; stepping with the catch removed now correctly produces no tick. Regression covered by e2e in all three directions. |

## Verdict

The most engaging at first contact and the best showcase of affordance design, but the hardest to
sustain over the full eight-chapter experience without diluting the drawings.
