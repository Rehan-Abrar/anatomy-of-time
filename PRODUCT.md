# PRODUCT.md — The Anatomy of Time

## Working title

**The Anatomy of Time**

## Central question

**Why doesn't a fully wound mechanical watch release all its energy immediately?**

## Reference calibre and audience (W01)

The watch is an **educational mechanical model inspired by the ETA/Unitas 6498-1** (manual wind,
17 jewels, 2.5 Hz / 18,000 vph, small seconds, non-hacking time setting) — not manufacturing CAD.
Primary audience: **teenagers aged 13–18** with no watchmaking vocabulary and no assumed algebra.
Default path must be finishable by a 13-year-old; optional depth keeps an 18-year-old curious.

- Audience profile: `docs/product/audience-profile.md`
- Learning objectives: `docs/product/learning-objectives.md`
- Visitor journey & timings: `docs/product/visitor-journey.md`
- Chapter contracts: `docs/product/chapter-specifications.md`
- Interaction contracts (21): `docs/product/interaction-specifications.md`
- Scope priorities: `docs/product/scope-priorities.md`

## Experience concept

An interactive educative website where the visitor investigates a stopped mechanical watch in a
watchmaker's workshop, learns the underlying principles through direct manipulation and
experimentation, and eventually makes the watch work.

Qualities: an exceptional explorable explanation, a contemporary interactive science museum, a
carefully designed editorial publication, a mechanically accurate engineering simulation, and a
polished interactive experience.

Non-goals: luxury-watch advertising, watch store, SaaS dashboard, generic landing page, a pile
of unrelated sliders, a clone of an existing mechanical-watch explorable, or a visually
impressive but functionally shallow demo.

## Chapter sequence (confirmed in W01)

The supplied storyboard (`docs/research/horology/10-interaction-storyboard.md`) was adopted as the
primary input. Default-path estimate: **550 s ≈ 9 min 10 s** (research estimate, to be verified by
usability testing; optional depth targets 10–15 minutes).

1. **A stopped watch** — inspect and reveal the movement; winding stores energy but nothing ticks;
   establish the central mystery. (35 s)
2. **Wind it up** — wind a cutaway barrel; release a separate uncontrolled spring; inspect the
   click. Power can be stored, but a free spring can't keep time. (75 s)
3. **Make tiny turns bigger** — gear pair with countable dots; connect the real train; hands
   follow the train. (65 s)
4. **The gate** — step through lock → unlock → push → catch; unlocked-wheel sandbox. The train
   moves in controlled steps. (90 s)
5. **Find the rhythm** — adjust spring stiffness and rim weights; compare beat counts. Balance +
   hairspring set frequency. (80 s)
6. **Keep it going** — impulse off/on feedback loop; decay and restart. The rhythm controls
   release and receives energy. (65 s)
7. **Fix the watch** — diagnose an energy fault and a rate fault; simplified virtual workshop. Energy
   and accuracy are different problems. (95 s)
8. **It ticks** — complete movement free exploration; trace power; slow a tick; compare hands with
   a reference clock; optional non-hacking crown demonstration. (45 s)

## Engagement target

Approximately 10–15 minutes of meaningful exploration (default path estimate 9 min 10 s plus
optional depth). No padding through long paragraphs, forced animations or repeated interactions.
Every major interaction has a clear educational purpose.

## Signature interactions (target)

Physical winding by circular gesture · mechanical X-ray/layer hiding · energy tracing ·
freezing and scrubbing a tick · predict-and-reveal parameter changes · controlled breakage ·
reference-clock comparison · repair workshop.

All essential interactions need accessible alternatives (keyboard, buttons, numeric input,
reduced motion, pause controls, clear focus). Every interaction contract is specified in
`docs/product/interaction-specifications.md`.

## Public presentation

The public interface stays focused on mechanical timekeeping and the educational experience. No
AI branding, development-tool promotion or process commentary in the UI. Keep required
third-party attribution and truthful authorship.

## Competition status

Hack Club Explorables is studied as a quality benchmark only. This independent workflow does not
satisfy Hack Club's AI-contribution restrictions and must not be represented as an eligible
competition entry.

See `DESIGN.md` for art-direction constraints and `ARCHITECTURE.md` for technical architecture.
