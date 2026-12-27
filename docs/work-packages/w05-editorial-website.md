# W05 — Production Website, Complete Learning Journey and Editorial Experience

## Objective

Turn the W04 flagship into the complete production educational website: eight connected
chapters, a playable gear-transmission chapter, natural writing, clear navigation and a
satisfying conclusion, served from the repository root.

## Scope delivered

- Production root (`index.html`) now holds the whole explorable; `/experience/` redirects to it.
- Eight chapters: 01 Watch · 02 Wind · 03 Gears · 04 Gate · 05 Rhythm · 06 Keep going ·
  07 Time · 08 Fix.
- Chapter 03 gear chapter: draggable two-gear playground (arrow keys and buttons too), driven
  wheel sizes 10/20/40 teeth with live ratio, compound wheel-and-pinion scene, four-stage train
  explorer, optional 4,400:1 disclosure.
- Chapter 08 repair challenge: missing-impulse fault, three checks, working diagnosis and
  restart, reset; ends in the finale panel.
- Chapter navigation with active state, reading progress bar, deep-link support, next-chapter
  links.
- Motion reveals that never hide text and respect reduced motion; presentation motion only.
- Isolated teaching experiments, each with their own state, that cannot disturb the main watch.
- Humanizer editorial pass over the new chapter copy.

## Out of scope

W06 experiments, the full W07 repair workshop, W08+ integration, critique and release.

## Deliverables and evidence

- `index.html`, `experience/index.html`, `src/experience/main.ts`, `src/experience/w05.css`
- `src/illustrations/scenes/gears.ts`, `src/illustrations/scenes/index.ts`
- `tests/e2e/smoke.spec.ts`, `tests/e2e/chapters.spec.ts`
- `tools/w05-shots.mjs`, `tools/w05-perf.mjs`
- `docs/verification/w05/` (session recovery, interaction evidence, visual review, performance,
  logs, completion report, screenshots)

## Completion class

PASS — see `docs/verification/w05/completion-report.md` for results and limitations.
