# Direction B — The Museum of a Second

Route: `/prototypes/museum/` (dev server `http://localhost:5180/prototypes/museum/`).
Source: `prototypes/museum/index.html`, `src/prototypes/museum/{main.ts,museum.css}`.
Real browser screenshots: `docs/verification/w02/museum/`.

## Concept

A permanent gallery exhibit with its lights on. The visitor enters "Room 01" and walks through
numbered rooms; each room has a wall caption, one large object under glass, and a set of
controls at waist height. Room 04 — the escapement — is deliberately dark, like a dimmed
mechanism case, so the spark of the impulse is the only thing that moves.

The reference points are science and design museums: large object first, short caption, a colour
key that tells you what each part does. The anti-reference is an interactive kiosk with rounded
cards and a spinning logo.

## Visual system

| Token | Value | Meaning |
|---|---|---|
| Gallery | `#f3f4f1` | Default wall |
| Gallery tint | `#e4e9e4` | Object stage / tinted panel |
| Ink | `#10181b` | Text and outlines |
| Slate | `#5b686c` | Secondary text |
| Line | `#c9d0cd` | Rules and borders |
| Energy | `#c88a24` | Spring / stored energy |
| Transmission | `#8d7a52` | Gear train |
| Oscillator | `#2c6e8f` | Balance wheel and hairspring |
| Impulse | `#dc4b27` | Escapement escape wheel / impulse |
| Structure | `#8b9698` | Plates, bridges, labels |

- **Type:** Bahnschrift (DIN-style) for display headings, Segoe UI for body. Uppercase, tracked
  small labels for room numbers ("03 · TRANSMISSION") and stat keys. This is signage typography,
  not editorial typography.
- **Layout:** alternating two-column rooms (caption left, object right; reversed on the next
  room), generous vertical breathing room, full-bleed dark band for the escapement room. No
  cards, no shadows; borders are 1 px rules.
- **Colour key:** a legend of five dots with text labels appears in Room 01 and repeats only as
  labels on drawings. Colour is always paired with shape and label (orange = stored energy,
  blue = oscillation, red-orange = impulse).
- **Object treatment:** flat tinted stage behind each drawing, 1–2 px dark outlines, no
  gradients, mono-line annotations in small caps.

## Scene-by-scene realisation

1. **Room 01 — The stopped watch.** Hero with a large dial at 10:08 and "Stopped at 10:08. No
   battery inside." Then the room: "No battery. So what is it waiting for?". The case-back starts
   closed (caseback drawing with six screws and "17 JEWELS · 2.5 HZ" engraving); "Open the case"
   reveals the labelled movement in the exhibit's functional colours and the colour key.
2. **Room 02 — Stored energy.** "Turn the crown and the spring takes the strain." Barrel with
   amber spring spiral, ratchet + click, stem and crown. Circular crown drag, "Wind one turn"
   (8% steps), "Release" to empty. Energy readout is a bar plus a percentage. Status copy: relaxed
   → started → building → fully wound.
3. **Room 03 — Transmission.** "Change the gear, change the speed." Segmented control for
   10/20/40 teeth (20 default), "Turn the driver once", Reset. Three stat columns: Driver, Driven,
   Direction. A plain-language sentence under the stats explains the result in the current state.
   The diagram uses two coloured position dots so a half-turn is visible.
4. **Room 04 — The escapement (dark).** "A catch that releases the gears one step at a time."
   Escape wheel in orange, pallet fork in slate with red stones, balance wheel in blue with
   hairspring. Same control set as A but presented as exhibit controls: Run the tick / Step one
   beat / Reset, Push the balance on each beat, Keep the catch in place. Readouts: Beats, Escape
   wheel, Energy left. The status explains the free-spin contrast when the catch is removed.
5. **Room 05 — Beyond this prototype.** "The exhibit continues when the watch runs again."
   Three lines for the specified repair workshop and final room, then an explicit end-of-prototype
   marker and direction links.

## Interaction and motion

- Circular crown drag via Pointer Events plus a keyboard slider; all other controls are real
  buttons, radio-like segmented buttons (`aria-pressed`) and checkboxes.
- No animation library. The escapement loop reads the model each frame and stops when paused or
  when reduced motion is requested.
- The dark room changes background and stage tokens only; no JS theme switching.

## Strengths

- The clearest educational structure of the three: numbered rooms, a legend, and stat blocks
  that read like exhibit labels.
- The functional colour system is the most explicit mapping of part → role, and it supports the
  later chapters directly.
- The dark escapement room creates a strong change of pace and focuses attention on the one
  mechanism where "energy released in steps" is visible.
- Signage type holds up at a distance and on projectors or classroom displays.

## Risks

- Feels more institutional than personal; the voice is clear but less distinctive than A.
- The alternating room layout leaves large empty areas on very wide screens (reviewed at 1920; the
  two-column grid stays centred with a max width).
- The colour system is load-bearing; any future palette change must preserve the five role
  colours and their labels.

## Refinement cycles

### Cycle 1 — first rendered review (1440, 390)

| Finding | Fix |
|---|---|
| Closed case-back read as an empty box with two lines of text | Redrew it as a caseback: inner rim, six screws, engraved "CASE BACK", "17 JEWELS · 2.5 HZ", and the instruction. |
| Drawings sat slightly small inside the tinted stage | Raised the object max width from 540 px to 580 px. |
| Hero stacked the headline into three narrow lines | Kept: it reads as a cover title; verified at 1920 and 768 that no word breaks. |
| Body text at 1.05 rem was comfortable; room labels were small on mobile | Verified room labels stay uppercase tracked and legible at 390 px. |

### Cycle 2 — interaction screenshots and copy

| Finding | Fix |
|---|---|
| "There is no circuit and no cell inside. There is..." read like two caption drafts | Rewrote to "There's no circuit or battery inside — just a coiled spring..." |
| "Two gears in mesh" assumed watchmaking vocabulary | Changed to "When two gears touch, they turn in opposite directions." |
| Passive sentence about the already-wound spring | Rewrote with the watch as subject: "A stopped watch like this one still has a wound spring." |
| Gear scene needed proof that the direction reverses and speed changes | Verified with the 40-tooth screenshot: 1.0 driver turn → 0.50 driven turns, opposite direction, blue dot visibly half-way round (bottom). |

## Verdict

The most immediately legible and classroom-ready direction, and the strongest colour semantics.
Its risk is character: without the editorial voice it could drift toward a generic museum
template.
