# DESIGN.md — Anatomy of Time (provisional)

**Status: provisional.** W00 establishes direction constraints only. The final visual identity is
chosen in W02 through actual browser-rendered prototypes. Do not treat the palette or typefaces
below as immutable design tokens yet.

## Direction (previously proposed cinematic black-and-gold luxury treatment: rejected)

We are pursuing a combination of:

- A watchmaker's technical notebook.
- A contemporary interactive science museum.
- A carefully crafted editorial publication.
- An approachable mechanical playground.

## Visual principles

Generous whitespace · large precise mechanical illustrations · strong editorial typography ·
warm neutral backgrounds · functional component colours · fine technical annotations · deliberate
composition · meaningful spatial transitions · direct manipulation · readable explanations ·
restrained interface chrome · controlled visual rhythm.

The mechanical illustrations and simulations carry the experience; the interface supports them.

## Avoid

Generic dashboard grids · excessive cards · glassmorphism · neon gradients · decorative metallic
effects · fake technical measurements · excessive uppercase labels · unnecessary rounded
containers · gratuitous parallax · animations with no explanatory value · generic hero sections ·
excessive navigation · stock-image-style compositions · inconsistent illustration styles · fake
or non-functional controls · arbitrary floating elements · excessive particles · luxury-brand
advertising aesthetics · repetitive chapter templates.

## Initial palette candidates (provisional)

| Role | Candidate |
|---|---|
| Paper | `#F5F4EF` |
| Ink | `#202923` |
| Energy | `#D1A947` |
| Motion | `#286B83` |
| Impulse | `#C6513C` |

Colours may communicate function: energy storage, rotational motion, escapement impulses,
structural components, interaction states.

## Typography candidates (to verify in W02)

IBM Plex Sans · Source Serif 4 · IBM Plex Mono. Investigate alternatives for a more distinctive
identity; verify licence, readability and suitability.

## W02 art-direction comparison (at least three meaningfully different directions)

- **A — The Watchmaker's Notebook**: precision technical illustrations, tactile editorial
  composition, warm paper, careful annotations.
- **B — The Museum of a Second**: contemporary science museum, isolated mechanical objects,
  spacious layouts, precise explanations.
- **C — Mechanical Playground**: more playful geometric forms, expressive functional colours,
  approachable experimentation.

Compare directions with the same content and interaction, using browser-rendered prototypes.
Oil UI coordinates comparison; Taste and UI References research and supply references. Neither
may silently replace an approved direction. Record the chosen direction and its tokens here after
W02 approval.

## Educational constraints on design (W01)

These are requirements, not style preferences:

- Functional colour semantics from the research pack must be honoured and never used alone:
  energy (warm) · transmission/motion (neutral/brass) · oscillator (blue) · escapement
  contact/impulse (red) · structure (grey). Always pair colour with name or shape.
- Visitor copy is short (30–70 words around an experiment), large-type readable for teens, with
  one new term at a time; Level A engineering detail (equations, part numbers, modules, torque
  curves) never appears in the default path.
- Every diagram/canvas needs a readable text alternative and must not rely on hover-only labels.
- Motion must serve explanation: no decorative loops, no forced scroll-jacking. Pause and
  reduced-motion behaviours are required for all moving illustrations.
- Winding, dragging and circular gestures always have button/keyboard equivalents with visible
  focus.
- Schematic mechanical contact must be visibly labelled as schematic where exact geometry is
  unknown; do not present simplified artwork as dimensioned CAD.
- Avoid repetitive chapter templates ("seven identical slider cards"); each chapter should be
  visually shaped by its mechanism.

## Accessibility in design

Contrast, focus visibility, reduced-motion, readable type scale and clear interactive
affordance are design requirements, not afterthoughts. Accessibility takes precedence over
decorative effects.
