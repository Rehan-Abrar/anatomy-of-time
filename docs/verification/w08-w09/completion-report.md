# W08–W09 completion report — final integration, polish and independent audit

Date: 2026-12-28
Branch: `phase/w08-w09-final-polish` (based on `phase/w07-repair-workshop`, `3e4aa1c`)
Stacked draft PR: https://github.com/Rehan-Abrar/anatomy-of-time/pull/9 (targets
`phase/w07-repair-workshop`; not merged, and W10–W11 were not started).

## What this package delivers

A polished release candidate built on the W07 workshop and finale:

- **Correctness and consistency** — calibration tolerance now matches the "minute or two a day"
  feedback; the escapement step is described as half the distance from one tooth to the next;
  the friction disclaimer names real losses.
- **Finale** — rebuilt on the W04 assembled-movement illustration library with barrel and
  mainspring, three wheel-and-pinion stages, escape wheel and pallet fork, balance with
  hairspring, bridges, screws, dial, hands and crown. New framing copy explains that it is a
  complete movement separate from the four repair cases; state stays isolated from the cases.
- **Repaired states** — each case has a repaired title, a "· repaired" label, settled readouts
  and a closing card that matches the repair.
- **Workshop and mobile** — accurate heading, full-width workshop plate at narrow widths,
  vertical-specific labels scaled rather than cropped, and a chapter nav that scrolls its active
  link into view with an edge fade.
- **Editorial** — full Humanizer/Explorable Pedagogy pass across visitor-facing copy, recorded in
  `editorial-audit.md`.
- **Independent review** — anti-slop critique with resolutions by severity, recorded in
  `visual-review.md`.
- **Test stability** — timing-sensitive browser tests made state-based and given a realistic
  timeout for simulated mechanical time; the full suite is green.

## Mandatory W07 findings

| Finding | Status |
|---|---|
| Inaccurate workshop heading | Closed — "Four watches on the bench. None of them works quite right." |
| "Half a tooth" escapement wording | Closed — "half the distance from one tooth to the next" (12° average step retained) |
| Finale continuity | Closed — complete-movement framing; engine remains isolated from repair cases |
| Calibration feedback consistency | Closed — tolerance 0.001; unit test guards ≤90 s/day; screen copy agrees |
| Repaired-state status | Closed — four solved titles, "· repaired" label, settled readouts |
| Finale visual quality | Closed — full assembled movement with animated train, escapement, balance and hands |
| Mobile navigation and workshop layout | Closed — nav reveal, edge fade, no overflow, full plate kept |
| Friction wording | Closed — simplified energy-loss model with lubrication, wear and temperature named |
| Timing-sensitive tests | Closed — 63/63 browser tests pass; w07 file timeout 90 s |
| Screenshot-count discrepancy | Closed — 88 PNGs + report in `screenshots/`, generated deterministically by `tools/w08-shots.mjs` |

## Verification

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run format:check` — pass
- `npm run test` — 73/73 passed
- `npm run build` — pass
- `npm run test:e2e` — 63/63 passed (5.1 min, full suite)
- `node tools/w08-shots.mjs` — 0 console errors, 0 horizontal overflow at six viewports,
  active chapter nav on screen at chapter 08 everywhere
- Evidence logs: `logs/checks.log`, `logs/e2e-final.log`,
  `screenshots/capture-report.json`

## Independent critique outcome

No critical findings. The high findings that remained after the first review were the finale's
low-contrast labels and its ~11.5 px fine print, both fixed, plus two items that proved to be
artefacts of the evidence capture (the "escapement" typo claim and the cropped mobile hero).
Medium findings fixed: the unstyled black disc behind "1 step per beat" and the weak styling of
"Give the spring some energy". Remaining low/medium notes are recorded in `visual-review.md`
(360 px label tightness, mobile finale labels intentionally hidden below 720 px, bridge depth
layer). No AI-slop visual patterns were found.

## Before and after

Side-by-side comparisons are in `before-after/`:

- `01-workshop-start.png`
- `02-workshop-repaired.png`
- `03-finale.png`
- `04-mobile-workshop.png`
- `05-mobile-finale.png`

The original W07 half of each pair is preserved in `before-after/before/`.

## Files changed

- `index.html` — headings, copy, status text, primary action style for the empty-spring button
- `src/experience/main.ts` — W07 copy, repaired titles, escapement wording, nav reveal, render
  gating, deep-link realignment, ratio formatting
- `src/experience/w05.css` — nav scroll padding and edge fade
- `src/experience/w06.css` — paper treatment for the escape-wheel preview ring
- `src/experience/w07.css` — finale layout, labels, fine print
- `src/illustrations/scenes/index.ts` — escapement and hero captions
- `src/illustrations/scenes/w07.ts` — upgraded finale scene and labels
- `src/simulation/constants.ts` — comment corrected to 24° tooth pitch
- `src/simulation/workshop.ts` — calibration tolerance and drift feedback
- `tests/unit/workshop.test.ts` — tolerance claim test
- `tests/e2e/chapters.spec.ts` — heading and deep-link settling
- `tests/e2e/w06.spec.ts` — state-based assertions
- `tests/e2e/w07.spec.ts` — repaired-state assertions, 90 s timeout
- `tools/w08-shots.mjs` — deterministic screenshot and overflow evidence tool
- `docs/verification/w08-w09/` — audit, review, logs, screenshots and this report
- `docs/development/development-log.md` — W08–W09 entry

## Limitations and hand-off

- The finale and workshop deliberately remain an educational model, not a real calibre
  predictor; this is stated in the interface.
- At 360 px the workshop plate stays full-width, so the longest labels are tight against the
  plate edge. It is readable and overflow-free; no narrower target is in scope.
- The browser suite takes ~5 minutes on this machine because the workshop repairs run simulated
  mechanical time under parallel workers.
- W10–W11 are untouched. The draft PR is stacked on W07 and should be merged after W07.
