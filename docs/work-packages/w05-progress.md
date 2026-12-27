# W05 — Working Progress Checkpoint

Live document. Update after every substantial milestone.

## Current state

| Item | Value |
|---|---|
| Branch | `phase/w05-editorial-website` |
| Base | `phase/w04-mechanical-assets` @ `d84fa71` |
| Active task | W05 delivered; awaiting review |
| Status | Complete — PASS |

## Completed requirements

- Production entry point at the repository root; `/experience/` redirects to it.
- Eight-chapter learning journey in `index.html`:
  01 Watch · 02 Wind · 03 Gears · 04 Gate · 05 Rhythm · 06 Keep going · 07 Time · 08 Fix.
- Chapter 03 gear chapter: two-gear playground (direct drag, button, keyboard, ratio switch
  10/20/40 teeth, opposite rotation, reset), compound wheel-and-pinion scene, four-stage train
  explorer, optional 4,400:1 deep dive.
- Chapter 08 repair challenge: missing-impulse fault, three checks, working diagnosis and
  restart, reset; ends in the finale.
- Chapter navigation: 8-link chapter nav with active state, reading progress bar, direct deep
  links initialise the page, next-chapter links.
- State isolation: teaching sandbox, oscillator experiment and repair scenario each own an
  engine instance and cannot disturb the main watch.
- Motion reveals stay legible (opacity never drops to 0) and respect reduced motion.
- Moved `/experience/` pages; spatial prototype retains 4 layers.

## Pending requirements

None for W05. W06 has not been started.

## Recently modified files

- `index.html`, `experience/index.html`
- `src/experience/main.ts`, `src/experience/w05.css`
- `src/illustrations/scenes/gears.ts`, `src/illustrations/scenes/index.ts`
- `tests/e2e/smoke.spec.ts`, `tests/e2e/chapters.spec.ts`
- `tools/w05-shots.mjs`
- `docs/verification/w05/`

## Implementation decisions

- Gear playground keeps tooth geometry proportional; the ratio is computed from tooth count,
  not hard-coded.
- Compound scene: input 40T → idler 30T + collar → output 10T; each wheel's own centre is kept
  by combining translate and rotate in the same transform string.
- The repair challenge uses a third `WatchEngine` instance with `missingImpulse` set, so the main
  watch state is never altered by the challenge.
- Slow motion slows the simulation clock, not the presentation layer, so dial and reference
  clock stay in step.

## Latest test results

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run test` — 54 passing
- `npm run build` — pass
- `npm run format:check` — pass
- `npm run test:e2e` — 41 passing
- `vite preview` at `/anatomy-of-time/` — assets served, no console errors
- Responsive: 0 px horizontal overflow at 1920/1440/1280/768/390; ~60 fps, no long tasks

## Known issues

- None open. Beat-6 E2E test was flaky under parallel load once; re-ran green in isolation and
  in the full run.

## Delivery

- Commits: `60548c6` (implementation), `b8e1af2` (evidence) and this checkpoint update.
- Draft PR: https://github.com/Rehan-Abrar/anatomy-of-time/pull/6 (base `phase/w04-mechanical-assets`).

## Next concrete action

Await owner review of W05. Do not begin W06 automatically.
