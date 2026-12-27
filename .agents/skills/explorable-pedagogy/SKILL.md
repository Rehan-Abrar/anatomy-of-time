---
name: explorable-pedagogy
description: Educational design rules for Anatomy of Time's 13–18 audience — progressive disclosure, short explanations, analogies, meaningful experimentation, cognitive-load limits and accessible interaction. Use for any chapter copy, interaction concept, learning objective, onboarding, or review of whether an experience is understandable without physics knowledge.
---

# Explorable Pedagogy — Anatomy of Time

Authoritative sources: `docs/research/horology/01-audience-and-learning.md`,
`10-interaction-storyboard.md`, `docs/product/audience-profile.md`, `learning-objectives.md`,
`chapter-specifications.md`, `interaction-specifications.md`.

## Audience

Curious teenagers aged **13–18**: no watchmaking vocabulary, may dislike physics, may not know
algebra, limited attention span, want to interact rather than read a textbook. Design for a
13-year-old to finish without an equation; keep an 18-year-old interested with optional depth.
Never infantilise.

## Two depth levels

- **Level A (internal)** — full maths, physics, geometry, verification. Developer docs only.
- **Level B (visitor)** — short questions, familiar analogies, large diagrams, immediate
  feedback. No equations, tribology, gear modules, part numbers, servicing steps.

Technical terms appear only *after* the behaviour has been experienced, e.g. "the big spring that
stores power (mainspring)". Use "turn" not "angular displacement", "back-and-forth swing" not
"torsional harmonic oscillation".

## Core pattern

Curiosity → simple problem → optional prediction → direct interaction → visible consequence →
one-sentence explanation → optional "How it works" detail → next discovery. Let visitors discover
the answer before reading it. Do not quiz on every chapter or gate progress behind a quiz. Never
simplify by making a claim false.

## Central question

**Why doesn't a wound-up watch use all its energy at once?** Do not explain everything up front.

## Copy rules

- 30–70 words around a major experiment; one new term per moment; active verbs; short sentences.
- Optional detail is labelled ("How it works" / "The maths") and never required for progress.
- Analogies and their limits are recorded in the research pack. Reuse them; do not claim a spring
  "traps time".
- All core content must be reachable without algebra.

## Interaction rules

- First interaction visible immediately; the object responds on the first screen.
- Every major interaction must answer: what does the visitor manipulate, what changes, why, what
  is learned (see `docs/provenance/quality-requirements.md`).
- Feedback is immediate and causal; failures are informative, not punishing.
- Provide keyboard and button alternatives to drag / circular gestures; no forced scroll-jacking,
  no hover-only labels, no audio-only cues; opt-in sound; pause and reduced-motion support.
- Sandboxes have independent state and clear reset; the main watch state persists unless the
  visitor deliberately resets it.

## Cognitive-load limits

One concept per chapter. Seven visually identical slider cards are forbidden. Remove any
interaction that has no clear educational answer.

## When not to use

Not for visual styling, motion choreography, simulation internals or asset production. Those use
the W02 design skills, `simulation-engineering`, or `mechanical-illustration`.
