# Quality Requirements and Evaluation Framework

Internal framework (not an official competition rubric).

| Category | Weight |
|---|---:|
| Meaningful interactivity | 25% |
| Educational depth | 20% |
| Visual design and art direction | 20% |
| Mechanical accuracy | 15% |
| Originality | 10% |
| Accessibility and usability | 5% |
| Performance and engineering quality | 5% |

## Design evaluation (for every major rendered page)

First impression · visual hierarchy · typography · spacing · composition · illustration quality ·
colour consistency · interaction discoverability · responsive layout · relationship between
explanation and simulation · distinctiveness · unnecessary decoration.

## Interactivity evaluation (for each major interaction)

What does the visitor manipulate? · What changes in the simulation? · Why does it change? · What
does the visitor learn? · Is feedback immediate? · Is the result understandable? · Can it be
interrupted and repeated? · Is it accessible? · Does it contribute to the narrative?

An interaction with no meaningful answer must be redesigned or removed.

## Scientific evaluation (for each mechanical claim)

Record: claim · supporting reference · formula/mechanism · modelling assumptions · verification
method · known limitations.

## Performance targets

LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 · smooth animation on ordinary hardware · zero unresolved
console errors · WebGL-failure functional fallback · prioritised initial load · lazy-load
non-essential assets. These are targets, not claims.

## Accessibility strategy

WCAG 2.2 AA target: semantic HTML, keyboard navigation, visible focus, accessible names, contrast,
non-drag alternatives, screen-reader-compatible explanations, reduced-motion support, pause and
audio controls, text scaling, responsive layout.

## Anti-slop evaluation

Not done merely because it compiles, loads or looks polished. A visually polished but
educationally shallow site fails; a scientifically accurate but confusing site fails. Both must
be satisfied.

## Known project risks

- **Mechanical accuracy vs visual clarity**: simplified illustrations may mislead if they distort
  mechanics. Mitigation: disclose assumptions, verify against references.
- **Scope**: eight chapters + 3D + simulation is large. Mitigation: work-package boundaries,
  validated core model first.
- **Performance on ordinary laptops**: Three.js + SVG + audio may strain low-end hardware.
  Mitigation: hybrid rendering, lazy loading, profiling.
- **Skill conflicts**: overlapping design skills. Mitigation: deterministic router.
- **Accessibility of direct manipulation**: gestures need keyboard/numeric alternatives.
