# DESIGN.md — Anatomy of Time

**Status: adopted in W03.** The Watchmaker's Notebook (Direction A from W02) is the production
direction, refined with explicit role colours, object-focused compositions and a dark escapement
section from the Museum direction, and with the directness and large touch targets of the
Playground direction. Archived rejected directions are documented in
`docs/archive/w02-rejected-directions.md`; their prototypes and evidence remain in Git as
development references only and are not linked from the production experience.

## The direction in one line

A working watchmaker's notebook that someone left open on a bench: warm paper, fine technical
rules, numbered beats, large annotated drawings, and controls built into the mechanism rather
than parked beside it.

## Established decisions (treat as stable)

### Colour and meaning

Colour is functional and always paired with a label or shape. Never use colour alone.

| Role | Token | Value | Used for |
|---|---|---|---|
| Paper | `--paper` | `#f3eee2` | Page field |
| Paper deep | `--paper-deep` | `#e9e1cf` | Stages, secondary fills |
| Card | `--paper-card` | `#faf6ec` | Drawing stages, panels |
| Ink | `--ink` | `#1d2924` | Text, structural lines |
| Ink soft | `--ink-soft` | `#44524b` | Body copy |
| Hairline | `--hairline` | `#c9bda4` | Rules and borders |
| Energy | `--energy` / `--energy-bright` | `#a16d1c` / `#c08c2f` | Mainspring, stored energy, winding |
| Motion | `--motion` | `#24626e` | Balance wheel, hairspring, transmission |
| Impulse | `--impulse` | `#b64a32` | Escape wheel, pallet stones, key actions |
| Structure | `--structure` | `#7b8882` | Arbors, bridges, fixed parts |
| Dark stage | `--dark` / `--dark-soft` | `#17231f` / `#20302b` | Release and connected-watch sections |
| Focus | `--focus` | `#1f5f8b` | Keyboard focus ring |

Section pacing is part of the system: paper for winding, dark for unregulated release, paper-deep
for the catch, paper for the rhythm, dark for the assembled watch, paper for the experiment.

### Typography

- Headings and body: Georgia / Iowan Old Style / Times New Roman serif stack. No webfont
  requests. Editorial character, offline-safe, fast.
- Labels, controls, readouts, annotations: Consolas / Courier New monospace, uppercase with
  letter-spacing for controls and eyebrow labels.
- Long-form support copy: Segoe UI / system UI sans for body passages where screen readability
  matters (intro paragraphs, status lines).
- Figure labels scale up below 560 px (15 px) instead of shrinking.

### Illustration language

- Schematics built procedurally in SVG (`src/experience/illustrations.ts`), never raster or
  photographic. Clarity over photorealism.
- Consistent stroke system: 1.4–2 px for outlines, 5–11 px for rims and energy bands, 1 px
  dashed leaders and annotation lines; structural parts are muted grey-green and cream, moving
  energy parts use the role colours, the impulse parts use vermilion.
- Components are recognisable: toothed wheels and pinions, barrel drum with a coiled mainspring,
  ratchet and click, knurled crown, two-stone pallet fork, escape wheel with pointed teeth,
  balance wheel with rim screws, spokes and hairspring spiral.
- Mechanical state is drawn from simulation snapshots (wheel angles, spring tightness, oscillator
  displacement) rather than from decorative timers.
- Every drawing has a `<title>` and `<desc>`; labels are in-drawing text for visual clarity and
  are not the only accessible name.

### Interaction

- Direct manipulation comes first: drag the crown around its circle, pull the release lever, drag
  the catch, twist the balance wheel. Every gesture has a button and a keyboard equivalent, with
  a visible focus ring.
- Controls sit inside the explanatory composition: the energy readout beside the winding drawing,
  the catch lever in the escapement drawing, the watch console directly below the dial.
- Buttons are custom-styled (hard offset shadow, mono uppercase labels, 44–46 px minimum height)
  while keeping native button/input semantics and ARIA only where needed (sliders, switches,
  meters, live regions).
- Audio is opt-in behind a persistent sound toggle and follows committed simulation beats only.

### Motion

- Mechanical motion is owned by the simulation (snapshot → transform). Interface transitions are
  short (≤ 0.12 s) and never imply mechanical state changes.
- GSAP is used only for the once-per-section editorial reveal; it never advances mechanics.
- `prefers-reduced-motion` disables decorative loops, reveal animations and transitions while
  leaving the mechanical simulation fully functional.

### Composition

- Varied chapter anatomy: split stage/panel (wind), dark centred stage with aside (release),
  wide stage with side counter (catch), reversed split (rhythm), full-width dark theatre with
  console (watch), lab bench with sliders (experiment), closing numbered recap.
- Purposeful whitespace, no ornament that does not carry meaning; no repeated heading-paragraph-
  image-control template.

## Details that may evolve through production refinement

- Exact spacing scale, section paddings and font-size clamps.
- Annotation text positions inside drawings.
- Which mechanical sub-parts are shown schematically versus simplified further.
- Fine details of the catch lever and release lever.
- Whether later chapters reuse the `--dark` stage or introduce a third surface.
- Slider ranges in the oscillator experiment (`0.9–1.1` now chosen so effects stay comprehensible).
- Copy edits within the Humanizer rules in `docs/product/editorial-voice.md`.

## Explicitly avoided

Generic dashboard cards, glassmorphism, neon or gold-luxury gradients, photographic hero
imagery, fake measurements, decorative particles, scroll-jacking, controls detached from their
mechanism without a reason, forced uppercase everywhere, tiny faint captions, and any animation
that changes the apparent mechanical state without a simulation event behind it.

## Educational constraints on design (from W01)

- Functional colour semantics are honoured and never used alone.
- Visitor copy is short and readable for teenagers; Level A engineering detail never appears in
  the default path.
- Every drawing has a readable text alternative and no hover-only labels.
- Motion serves explanation; pause, reduced-motion and step inspection exist where the mechanism
  moves.
- Winding, dragging and circular gestures always have button/keyboard alternatives.

## W04 production asset library (adopted)

- Reusable procedural SVG components live in `src/illustrations/geometry/`, `components/` and
  `scenes/`. They share tooth geometry, spokes, screws, jewels and arbor conventions so the same
  part reads consistently in every scene.
- Three representation levels are now established: conceptual single-idea scenes (release wheel,
  catch), detailed component illustrations (barrel, escapement, balance, connected movement), and
  a separate bounded 2.5D spatial inspection prototype at `/prototypes/spatial/`.
- The opening is an interactive watch: crown winding and open-the-case reveal are immediate,
  using the same functional colours as the movement views.
- Functional mechanical colour roles remain unchanged: energy in amber, motion in teal, impulse
  in red, structure in grey. Dark stages keep the same roles with lightened variants for contrast.
- Component labels are never smaller than 14 px desktop / 17 px mobile inside illustrations.
- The timing vocabulary is fixed: one oscillation equals two beats, the reference rate is 2.50
  oscillations per second, and the escape wheel advances 12° per beat on average (half a tooth's
  spacing).
- The spatial prototype is retained as a prototype only; it is not part of the production
  flagship route.
