# W05 — Session Recovery

Date: 2026-02-13 (recovery session)

## Branch and HEAD at takeover

| Item | Value |
|---|---|
| Branch | `phase/w05-editorial-website` |
| HEAD | `d84fa71` (W04 completion; W05 work was uncommitted) |
| Base | `phase/w04-mechanical-assets` @ `d84fa71` |

## Working tree found

Uncommitted modifications:

- `index.html` — replaced foundation smoke page with the complete W05 production experience
  (872 lines, 8 chapters).
- `experience/index.html` — reduced to a redirect page pointing at the production root.
- `src/experience/main.ts` — extended with the gear chapter, repair challenge, navigation,
  reveal motion and progress indicator (+437 lines).
- `prototypes/spatial/index.html`, `src/prototypes/spatial/main.ts` — minor refinements.

New untracked files:

- `src/experience/w05.css` — chapter 03 gears, chapter 08 repair, finale, navigation, progress.
- `src/illustrations/scenes/gears.ts` — gear playground, compound wheel, train explorer, repair scene.
- `tools/w05-shots.mjs` — evidence capture helper.
- `docs/verification/w05/screenshots/*` — earlier capture attempt.

Pre-existing untracked archives preserved: `docs/verification/w02.zip`, `w03.zip`, `w04.zip`.

## State found at takeover

- Production root already presented the full eight-chapter experience.
- Navigation, chapter 03 gears, chapter 08 repair and finale were implemented.
- Scientific/engine layer untouched (54 unit tests passing).
- `npm run typecheck`, `npm run lint`, `npm run test` passed.
- `npm run build` failed: `experience/index.html` had `<link rel="canonical" href="../">` which
  Vite tried to resolve as an asset (EISDIR).
- E2E: 31 passing, 2 failing — the obsolete W00 foundation smoke test and one flaky beat-6 test.
- No W05 work-package document, verification evidence or progress notes existed yet.

## Work completed in this recovery session

1. Removed the offending canonical link; production build passes.
2. Rewrote `tests/e2e/smoke.spec.ts` for the production root (root hero, chapters present,
   keyboard skip link, `/experience/` redirect, responsive screenshots).
3. Added `tests/e2e/chapters.spec.ts` — navigation, deep links, gear direction/ratio/reset,
   wheel-and-pinion compound, train reveal, keyboard gear control, repair challenge, state
   isolation between the teaching sandbox and the main watch.
4. Fixed a real gear-chapter bug: `setTransform()` on the compound wheel groups replaced their
   `translate()`, so the wheels rendered around the SVG origin and overlapped the panel text.
5. Re-seated the compound scene geometry so the three wheels mesh, tightened its viewBox, and
   tightened the gear-playground viewBox (removed a large empty band).
6. Moved the "small seconds" dial label off the hour-tick ring.
7. Fixed the screenshot tool import (`@playwright/test`) and recaptured desktop and mobile
   evidence.
8. Wrote the W05 progress checkpoint and this recovery note.

## Remaining work

See `docs/work-packages/w05-progress.md`. At takeover the remaining items were the W05
verification evidence set, the completion report, and final commit/push/PR.
