# Visitor copy audit — Mechanical Playground rewrite

Editorial pass over every visitor-facing string in the redesign branch
(`redesign/mechanical-playground`). The pass follows the `humanizer` skill (v5.0.2) after
`explorable-pedagogy` fixed what each line had to say: knowledgeable friend, short sentences,
no stock phrases, no em dashes in prose, no chat leftovers.

## Files reviewed

| File | What was reviewed |
|---|---|
| `index.html` | Hero eyebrow, headline, lede, CTAs, all 10 chapter badges/headings/intros, stage hints, status lines, fine notes, discovery notes, panel labels, button labels, workshop case names, finale copy, footer, sources |
| `src/experience/main.ts` | Hero open/closed captions, winding/let-go/gear/catch/balance strings, escapement stage text, repair `SCENARIO_COPY` (four cases: brief, hints, success titles and copy), finale part notes, crown-out note, aria-label and status strings |
| `src/experience/spatial.ts` | Layer labels, hotspot names, hotspot notes, hint line for the layered watch |

## Voice rules applied

- Open with the thing the visitor can see or do, not with a definition.
- One idea per sentence; join clauses with a period or a comma, never a dash.
- Keep every scientific qualifier exactly as specified (reference calibre, teaching model,
  qualitative bare-wheel discharge, 4,400 : 1 train, five beats a second, 12° per beat).
- Names stay plain: "catch" for the pallet fork until the visitor meets it, "give it a turn"
  for winding, "Poke around and find out" instead of a generic start pitch.

## Before → after examples

| Where | Before | After |
|---|---|---|
| Hero lede | A long paragraph explaining stored energy and regulation | "There's a spring inside. It's wound up. So why does a mechanical watch tick slowly instead of spinning itself empty in one second? Poke around and find out." |
| Hero badge | "An interactive explanation of mechanical timekeeping" | "Take a watch apart without a screwdriver" |
| Chapter 2 heading | "Energy is stored, not released" | "The whole watch runs on one bent strip of steel." |
| Chapter 3 heading | "Unregulated release" | "A spring alone makes a terrible clock." |
| Crown hint | "Drag the crown around its circle, or focus it and press ↑." | "Drag the crown round in a circle. Or press ↑." |
| Energy note | "Energy here is a share of a full wind, not a measured amount in joules." | "This is a share of a full wind, not joules. Wound right up, it runs for about two days." |
| Gate status | "The fork holds the wheel. Nothing moves until you lift." | Kept (already plain). |
| Repair case 1 | "Stopped dead" + long brief | Kept title, trimmed brief to the visible symptom plus where to look. |
| Buttons | "Wind a turn", "Empty it", "Skip a minute ahead" | "Give it a turn", "Let it run out", "Jump a minute ahead" |

## What was deliberately kept

- Necessary numbers and comparisons (40 ÷ 10 = 4, 12°, 30 steps per escape-wheel turn, 2.5
  oscillations per second, 4,400 : 1).
- Every "teaching model" caveat, including the finale's fine note about lubrication, wear and
  temperature, and the bare-wheel discharge note. Shortening them would have removed the
  qualifier that keeps the page honest.
- Technical part names after their plain introduction (pallet fork, escape wheel, hairspring),
  because the workshop and the spatial view both use them.

## Remaining issues / not covered

- The `showcase/` page (internal W02 comparison, not linked from the visitor route) was not
  part of this pass.
- Alt text and aria-labels on inline SVGs were checked for truthfulness but not rewritten where
  they already matched the drawing's accessible name.
- No screen-reader session has been run; copy was reviewed in source and in the rendered page.
- Two long fine notes in the "Keep" section still use the earlier wording; they read plainly and
  were left for the next copy pass rather than risk an unverified edit.

## Motion and interaction pass (second sweep)

Rewritten for the interaction upgrade: the "Let it go" lab (one shared action, states that say
what is happening, a conclusion that appears only after the release), the gear controls
("Turn ¼ turn", "One full turn", "One turn, slow motion", the slow-motion badge and direction
line), and the teaching-model note that keeps the bare wheel's roughly one-second discharge
clearly labelled as an illustration, not a measured watch time. No em dashes were introduced.

## Final refinement pass

Rendered-copy review of all ten chapters plus the finale. Rewritten: the spatial chapter
heading (a stacked watch, said plainly instead of a "not X, it's Y" construction), its
introduction (why the layers sit on each other), the layer captions that change as the stack
opens, and the three part notes, which now say where each part lives and what covers it.
The search for "not X, but Y", one-line closers and textbook phrasing found no other passages
that needed rewriting; the existing chapter bridges already carry the story forward.
