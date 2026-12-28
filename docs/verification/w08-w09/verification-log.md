# W08–W09 verification log

Date: 2026-12-28
Environment: Windows, Git Bash, Chrome (Playwright channel), Node 22, dev server on
`http://localhost:5180/`, preview server on `http://localhost:4180/`.

## Commands executed on the final tree

| Check | Command | Result | Evidence |
|---|---|---|---|
| Type check | `npm run typecheck` | Pass, no output | `logs/checks.log` |
| Lint | `npm run lint` | Pass, no diagnostics | `logs/checks.log` |
| Format | `npm run format:check` | Pass, all files Prettier-clean | `logs/checks.log` |
| Unit tests | `npm run test` | **73 passed** in 4 files (workshop 19, engine 34, gear train 4, prototype 16) | `logs/checks.log` |
| Production build | `npm run build` | Pass; `dist/assets/main-*.js` 159.36 kB, gzip 53.67 kB | `logs/checks.log` |
| Browser tests | `npm run test:e2e` | **63 passed** (5.1 min), exit 0 | `logs/e2e-final.log` |
| Screenshot and overflow pass | `node tools/w08-shots.mjs` | 0 console errors, 0 horizontal overflow at 6 viewports; 88 PNG captures + `capture-report.json` | `screenshots/capture-report.json` |
| Format check on report | `npx prettier --write docs/verification/w08-w09/screenshots/capture-report.json` | Pass | — |

The earlier `w07.spec.ts` case 02 failure and case 03 teardown timeout were caused by the
30 s default timeout while simulated mechanical time was sharing the machine with the rest of
the suite. `tests/e2e/w07.spec.ts` now sets a 90 s file timeout and the workshop/finale render
loops only paint when their sections are near the viewport. Each previously affected test also
passes alone (`npx playwright test tests/e2e/w07.spec.ts`: 13 passed in 43.0 s) and the full
suite passes with them in place.

## Browser checks behind the numbers

- `capture-report.json` records six viewports:
  `wide 1920×1080`, `desktop 1440×900`, `laptop 1280×800`, `tablet 768×1024`,
  `mobile 390×844`, `narrow 360×780`.
- `errors: []` for every viewport (no page or console errors collected during the run).
- `horizontalOverflow: 0` for every viewport.
- `activeNavAtChapter08` is on screen at every viewport, e.g. desktop `left 1210 / right 1271`
  within 1440 px, mobile and narrow likewise.
- A separate scroll-0 capture at 390×844 confirmed the chapter 01 watch is fully visible at first
  load, and the capture tool now takes chapter 01 at scroll 0 instead of calling
  `scrollIntoViewIfNeeded()`.
- Manual browser checks covered: workshop case switching, each of the four repairs, hint
  stepping, reset, crown-out time setting, finale pause, part selection, energy-path replay, and
  the mobile chapter navigation.

## Pre-existing working-tree state (not part of this branch's changes)

Historical screenshot edits under `docs/verification/w02` and `docs/verification/w05` and the
untracked `docs/verification/w02.zip` … `w07.zip` archives were already present before this
work began and were left untouched. The temporary `tools/tmp-finale.ts` file is also left out of
the commit.
