# Direction A — The Watchmaker's Notebook

Route: `/prototypes/notebook/` (dev server `http://localhost:5180/prototypes/notebook/`).
Source: `prototypes/notebook/index.html`, `src/prototypes/notebook/{main.ts,notebook.css}`.
Real browser screenshots: `docs/verification/w02/notebook/`.

## Concept

A working notebook left open on a bench. Not a finished book — working notes. Every experiment is
a numbered plate pinned to a ruled page, with a small figure number, a wide margin column for
asides, and a rail on the left that tells you where you are. The camera is close to the object:
the watch is large, drawn in fine ink lines like a technical sketch, and the page has the warmth
of uncoated paper.

The reference points are editorial: printed laboratory notebooks, botanical plates and
exhibition catalogues. The anti-reference is a luxury watch advert — no black-and-gold, no hero
photography, no glow.

## Visual system

| Token | Value | Use |
|---|---|---|
| Paper | `#f2ecdd` | Page background |
| Paper deep | `#e8e0cc` | Panel and control backgrounds |
| Ink | `#26221b` | Headings, primary lines, primary text |
| Graphite | `#6d6657` | Secondary text, captions |
| Hairline | `#c9bfa8` | Rules dividing plates |
| Spring blue | `#3c6379` | Mainspring, energy mentions |
| Impulse rust | `#a8442c` | Pallet stones, the "not yet" catch, primary action |
| Ochre | `#b1832b` | Small accents (ratchet/energy marker) |

- **Type:** Georgia / Times serif for headings and body (editorial voice); Consolas / ui-monospace
  for figure labels, ragged-right instrument captions and the small numeric readouts. No webfont
  requests; system serif keeps the page fast and offline-friendly.
- **Grid:** on desktop a three-column plate: 96 px rail (plate/figure number), flexible body
  column capped at a readable measure, 220 px margin-note column separated by a hairline. The
  intro is left-aligned with the body column, not centred.
- **Rules instead of cards.** Panels are open drawings on paper; separators are single 1 px
  hairlines. Nothing has rounded corners or a drop shadow.
- **Colour is functional.** Blue is only the spring/energy; rust is only the escapement's impulse
  parts. Every colour cue sits next to a text label or a labelled figure, never alone.

## Scene-by-scene realisation

1. **Stopped watch (Plate 01).** Dial at 10:08 with a small-seconds subdial at 37 s. "Open the
   back" swaps the drawing for a labelled movement schematic (barrel, train, balance, fork) and
   flips the button to "Close the watch". Figure caption under the drawing states the stopped
   time and that the small seconds rests at 37.
2. **Wind the spring (Plate 02).** Barrel drum with tick marks, blue mainspring spiral whose
   turns visualise the stored energy, ratchet + click labelled beside the drum, winding stem and
   crown. The crown can be dragged in a circle (Pointer Events) or stepped by keyboard
   (ArrowUp/ArrowDown on the slider) and "Wind one turn" adds 8%. "Let it go" resets to zero.
   Status copy moves from relaxed, to strain, to fully wound.
3. **Gear ratio (Plate 03).** A 20-tooth driver and a driven gear the visitor chooses (10 / 20 /
   40 teeth via a labelled select). "Turn the driver once" animates one driver revolution and
   the driven gear rotates by `-20/teeth` turns. One dot per gear makes whole turns countable.
   Numeric readouts: Driver, Driven, Direction. The margin note gives the real watch's four-pair
   chain and the 4,400:1 figure.
4. **Escapement (Plate 04).** "A catch that says 'not yet'". Escape wheel (15 teeth), pallet fork
   with two rust-coloured stones, balance wheel with hairspring. Run the tick / Step one beat /
   Reset; checkboxes for "Give the balance a push on each beat" and "Keep the catch in place".
   Readouts: Beats, Escape wheel angle, Energy left. Removing the catch lets the wheel spin
   freely and drains the stored energy — the contrast with the regulated state is shown in text.
5. **Continuation (Plate 05).** Three ledger entries for the chapters that are specified but not
   built (keep it going, fix the watch, it ticks), followed by a dashed "End of prototype A"
   marker and the direction links.

## Interaction and motion

- Native pointer drag on a circular hit area, with keyboard access via the slider role.
- No animation library. Rotation is applied directly from model state every frame, with
  `prefers-reduced-motion` disabling the free-running rAF loop so only explicit steps update the
  drawing.
- State, labels and the drawing are updated from the same `EscapementModel` / `WindingModel`
  snapshot; the DOM never keeps a second timer.

## Strengths

- Strongest editorial identity and the most coherent hierarchy: a visitor always knows which
  plate they are on and what to read first.
- Margin notes let a curious visitor go deeper without breaking the main path.
- The paper palette is calm, high-contrast for text, and reads well for long explanations.
- Typography carries the tone: it sounds like a person's notebook even before a word is read.

## Risks

- The serif/mono combination and the counting-rail layout demand attention to spacing; on small
  screens the rail collapses and plate identity becomes weaker.
- Fewer obvious affordances than Direction C; a restless visitor may not realise the crown is
  draggable until they read the hint.
- Warm paper needs careful contrast checks for secondary graphite text (see verification).

## Refinement cycles

### Cycle 1 — first rendered review (1440, 390)

Screenshots reviewed: desktop full page, mobile full page.

| Finding | Fix |
|---|---|
| "stopped · 10:08" SVG label collided with the top of the case ring | Removed the in-drawing label; the figure caption below already states the stopped time. |
| Stray hidden "pallet fork" annotation line in the escapement drawing | Deleted the unused line and text node. |
| Drawings felt slightly under-scaled in the body column | Raised the drawing canvas maximum from 560 px to 600 px. |
| Barrel caption overlapped the drum's bottom tick marks | Moved the caption baseline down by 16 SVG units. |

### Cycle 2 — interaction screenshots, keyboard and copy

Screenshots reviewed: `winding.png`, `gears.png`, `escapement.png`, `desktop.png`, `mobile.png`.

| Finding | Fix |
|---|---|
| Rotating the crown knob with a CSS `style.transform` moved it out of its dashed ring (SVG origin) | Replaced with an SVG `transform="rotate(deg 32 32)"` attribute on the knob group. |
| SVG labels shrank to ~7 px on 390 px screens | Media query raises figure label size to 15 px in the drawing canvas below 560 px. |
| Copy pass found one structural closer and one inconsistent control name | Removed "That decision is the rest of this notebook."; aligned "Switch off the push on each beat" with the checkbox label; 4400 → 4,400. |

## Verdict

The strongest of the three as an editorial object and the best fit for long-form explanation.
Its main risk is discoverability, which is solvable with a clearer first-scene affordance if this
direction is chosen.
