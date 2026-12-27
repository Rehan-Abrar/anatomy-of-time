# W05 — Completion Report

## Classification

**PASS** for the work delivered in this session, with the caveat that no independent design-crit
tool run or real teenage user testing was performed (see "Not proven").

## What exists now

The production root `index.html` is the full interactive publication. It has eight chapters:

01 Watch · 02 Wind · 03 Gears · 04 Gate · 05 Rhythm · 06 Keep going · 07 Time · 08 Fix.

Chapter 03 is new in W05 and is the centrepiece: a draggable two-gear playground with switchable
driven-wheel sizes (10/20/40 teeth), a compound wheel-and-pinion scene, and a four-stage going
train explorer with an optional 4,400:1 disclosure. Chapter 08 is a small working repair
challenge that ends in the finale.

## Verification (actual results)

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run lint` | pass |
| `npm run format:check` | pass |
| `npm run test` | 54 passing (3 files) |
| `npm run build` | pass |
| `npm run test:e2e` | 41 passing (chromium) |
| Production preview under `/anatomy-of-time/` | 200, assets served as `text/javascript` |
| Horizontal overflow at 1920/1440/1280/768/390 | 0 px at every width |
| Console errors | none |

Logs: `docs/verification/w05/logs/verify.txt`, `e2e.txt`. Performance:
`docs/verification/w05/performance.json`.

## Performance

- ~60 fps while the connected watch runs (3 s headless sample on this machine).
- No long tasks in the same window.
- 1,696 DOM nodes for the full eight-chapter page.
- Production root payload ≈ 58.6 kB gzip (main JS 39.0, scenes JS 7.5, scenes CSS 7.5, main CSS
  2.8, ui JS 1.8).

These are single-machine headless figures, not field measurements.

## Bugs found and fixed during this session

1. Build broke because `experience/index.html` carried a `<link rel="canonical" href="../">` that
   Vite resolved as an asset. Removed.
2. `vite preview` served the wrong base (`/`), so every built asset 404'd under
   `/anatomy-of-time/`. Added `isPreview` to the base condition in `vite.config.ts`.
3. Compound gear wheels rendered around the SVG origin and overlapped panel text; fixed the
   transform composition.
4. Compound wheels did not mesh; re-seated centres and viewBox.
5. Gear stage had a large empty band; tightened the playground viewBox.
6. "small seconds" dial label collided with the hour ticks; moved.

## Not proven

- No educational effectiveness measurement. No real teenagers used the site in this session.
- No independent anti-slop review tool was run.
- Performance numbers are short headless samples.

## Outstanding for later phases

- W06: remaining interactive experiments.
- W07: full repair workshop and finale payoff.
- W08–W12: integration, critique, evaluation, accessibility/performance, release.
