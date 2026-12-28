# W10–W11 progress checkpoint

**Branch:** `phase/w10-w11-release-verification`
**Base:** `phase/w08-w09-final-polish` @ `f08d59c`
**Node:** v24.12.0 · **npm:** 11.6.2

## Status

| Milestone | State |
|---|---|
| 1. Baseline established | done |
| 2. Scientific verification | done |
| 3. Accessibility audit (axe) | done |
| 4. Keyboard review | done |
| 5. Accessibility-tree review | done |
| 6. Reduced motion and audio | done |
| 7. Cross-browser (Chromium/Firefox/WebKit, production preview) | done |
| 8. Responsive verification (7 viewports + 200% zoom) | done |
| 9. Performance and lifecycle measurement | done |
| 10. Production-build / static-hosting verification | done |
| 11. Dependency, licence and provenance review | done |
| 12. Findings register and completion report | done |
| 13. Final full-suite run and push | done |

## Baseline results (before any change)

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run format:check` — pass
- `npm run test` — 73/73 passed
- `npm run build` — pass (main JS 159.36 kB / 53.67 kB gzip)
- `npm run test:e2e` — 63/63 passed (1.9 min)

## Fixes applied in this package

| # | Change | Files |
|---|---|---|
| 1 | `describeDrift` "keeps time" band now uses the same ±0.1 % tolerance the repair is judged against | `src/simulation/workshop.ts` |
| 2 | Chapter 05 drift copy no longer claims "no measurable drift" — it states the modelled rate | `src/experience/main.ts` |
| 3 | Five interactive SVG figures changed from `role="img"` to `role="group"` with separate label/description so their nested sliders are exposed to assistive technology | `src/experience/illustrations.ts`, `src/illustrations/scenes/{gears,index,w07}.ts` |
| 4 | `--ink-mute` darkened and a text-safe `--energy-ink` added to clear 4.5:1 on paper surfaces | `src/experience/experience.css`, `src/experience/w07.css` |
| 5 | Brand link given a 24-px minimum height (WCAG 2.2 SC 2.5.8) | `src/experience/experience.css` |
| 6 | Gear ratio note is written only when its wording changes, so a polite live region is not mutated every frame | `src/experience/main.ts` |
| 7 | New verification tests: scientific matrix, accessibility, keyboard, motion/audio, cross-browser | `tests/unit/scientific-matrix.test.ts`, `tests/e2e/w10-*.spec.ts` |
| 8 | New verification tooling | `tools/w10-shots.mjs`, `tools/w10-perf.mjs`, `tools/w10-a11y-tree.mjs`, `playwright.cross-browser.config.ts` |
| 9 | Attribution table updated for the two new dev-only dependencies | `docs/provenance/third-party-attributions.md` |

## Latest results (final, after the last material change)

- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm run format:check` — pass
- `npm run build` — pass, 296 ms
- Unit tests: 84/84 passed (73 baseline + 11 new)
- Browser tests: 77/77 passed in 2.4 min (`logs/e2e-final.log`)
- axe-core: 0 violations across 14 representative states
- Cross-browser: 9/9 passed on Chromium, Firefox and WebKit against the production preview
- Responsive: 0 horizontal overflow at 1920/1440/1280/768/390/360/320 and at 200 % zoom
- Performance: LCP 544 ms, CLS 0, median frame 16.7 ms, no material memory leak

## Known limitations

- No real-device mobile testing; no real screen-reader software; no genuine teenage user testing.
- SVG drag handles fall below 24 px at ≤390 px width; equivalent full-size buttons exist.

## Delivery

- Commits: `a000805` (fix), `e48a580` (test harness), `ea2d12a` (evidence)
- Draft PR: https://github.com/Rehan-Abrar/anatomy-of-time/pull/10 — targets
  `phase/w08-w09-final-polish`, not merged
- Working tree: clean apart from the owner's pre-existing untracked ZIP archives and the
  pre-existing modified W02/W05 screenshots, both preserved untouched

## Next action

None in this package. W12 handles stacked PR integration, the release branch, GitHub Pages,
public deployment, README and release tagging. W12 was not started.
