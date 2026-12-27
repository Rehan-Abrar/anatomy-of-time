# Audience Profile

Source: `docs/research/horology/01-audience-and-learning.md`, `10-interaction-storyboard.md`.
This file translates the research into design constraints.

## Primary audience

Teenagers **aged 13–18**. Assumptions:

- Has never opened a mechanical watch and does not know watchmaking terminology.
- May not enjoy physics and may not understand algebra.
- Has a limited attention span.
- Is curious about how everyday objects work.
- Wants to interact rather than read a technical textbook.

**Design target:** a 13-year-old can complete the experience without algebra or a manual; an
18-year-old still finds optional depth fascinating. Do not infantilise — teenagers can reason
about systems.

## Two depth levels

| Level | Who | Content |
|---|---|---|
| **A — Internal engineering** | Developers | Equations, ratios, simulation assumptions, geometry uncertainty, verification, part numbers. Lives in `docs/` and `reference-data/`. |
| **B — Visitor experience** | Visitors | Short questions, familiar analogies, large diagrams, immediate feedback, visible consequences, optional "How it works" detail. |

Default path must be fully understandable with Level A hidden.

## Visitor needs and design responses

| Need | Response |
|---|---|
| Immediate hook | First interaction is visible on the first screen; no long intro or marketing hero. |
| Quick understanding | 30–70 words around each experiment; one new term at a time; active verbs. |
| Familiar anchor | Everyday analogies (wind-up toy, bike gears, gate, playground swing, counter). |
| Agency | Direct manipulation with reset; keyboard/button alternatives. |
| Safety to experiment | Informative failures, retries without losing progress, virtual-only repairs. |
| Accessibility | WCAG 2.2 AA target: keyboard, visible focus, reduced motion, pause, opt-in sound, text alternatives, laptop and phone layouts. |
| Optional depth | Labeled "How it works / The maths" panels never required for progress. |

## Language rules

Prefer: "wind the spring", "watch the gears turn", "what happens if we remove this catch?",
"try making the wheel swing faster", "can you make the watch keep time?"

Avoid in visitor-facing content: differential equations, torsional harmonic oscillator, tribology,
gear module calculations, professional servicing procedures, manufacturer part numbers,
mechanical engineering jargon.

Introduce a technical term only after the behaviour is experienced, and always pair it with the
plain description, e.g. "the big spring that stores power (mainspring)".

## Non-goals for the audience

- Not an examination, school assignment or quiz sequence.
- Not a watchmaking or servicing manual.
- Not a memorisation test of part names, tooth counts or formulae.
- Not a luxury-watch advert.

## Accessibility requirements (specific to age group)

- No hover-only labels, tiny text, scroll-jacking, or audio-only cues.
- Dragging and circular gestures always have button/keyboard equivalents.
- Pause moving illustrations; honour `prefers-reduced-motion`.
- Sound is opt-in; winding clicks and escapement ticks are distinct but not required to learn.
- Every canvas/3D diagram has a text summary.
- Usability testing with volunteers in the intended age range should ask them to narrate
  reasoning, not rate visual appeal (see `docs/architecture/scientific-test-plan.md`, UX section).
