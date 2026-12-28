# W10–W11 completion report — final verification and release readiness

Date: 2026-12-28
Branch: `phase/w10-w11-release-verification` (based on `phase/w08-w09-final-polish`, `f08d59c`)
Stacked draft PR targets `phase/w08-w09-final-polish`. Not merged. W12 was not started and no
public deployment was performed.

## Classification

**CONDITIONAL PASS** — the product is functionally release-ready, and the completed verification
supports release, with the following environments and methods untested:

- No real screen-reader software (NVDA, JAWS, VoiceOver) was available. The accessibility-tree
  inspection is not a screen-reader test.
- No real mobile-device, tablet or on-device Safari testing. Playwright WebKit is not a real
  Safari installation and mobile emulation is not mobile hardware.
- No genuine teenage user testing. Learning effectiveness remains unverified.
- Performance numbers are laboratory measurements on one machine, with no field data.

None of these is a discovered defect. The only open findings are one accepted P2 (SVG handle size
at narrow widths, with full-size equivalent controls) and four P3 notes deferred to W12.
**W12 public deployment can proceed.**

## What this package changed

Five P1 findings and one P2 were fixed. No feature was added, no chapter was added, no
architecture changed.

| Fix | Files |
|---|---|
| Calibration copy now uses the same ±0.1 % band the repair is judged against | `src/simulation/workshop.ts` |
| Chapter 06 drift copy states the modelled rate instead of "no measurable drift" | `src/experience/main.ts` |
| Five interactive SVG figures changed from `role="img"` to `role="group"` with separate label/description so nested sliders are exposed | `src/experience/illustrations.ts`, `src/illustrations/scenes/{gears,index,w07}.ts` |
| Muted text darkened and a text-safe energy accent added to clear 4.5:1 | `src/experience/experience.css`, `src/experience/w07.css` |
| Brand link raised to the 24-px minimum target size | `src/experience/experience.css` |
| Gear ratio note written only when its wording changes, so a polite live region is not rewritten every frame | `src/experience/main.ts` |

New verification assets: `tests/unit/scientific-matrix.test.ts` (11 tests),
`tests/e2e/w10-{a11y,keyboard,motion-audio,cross-browser}.spec.ts` (14 tests),
`tools/w10-{shots,perf,a11y-tree}.mjs`, `playwright.cross-browser.config.ts`.
New dev-only dependencies: `axe-core`, `@axe-core/playwright` (MPL-2.0), recorded in
`docs/provenance/third-party-attributions.md`.

## Verification results

| Check | Result |
|---|---|
| `npm run typecheck` | pass |
| `npm run lint` | pass |
| `npm run format:check` | pass |
| `npm run test` | **84/84** passed (73 baseline + 11 new) |
| `npm run build` | pass, 296 ms |
| `npm run test:e2e` | **77/77** passed, 2.4 min (63 baseline + 14 new) |
| Cross-browser suite (Chromium, Firefox, WebKit on the preview build) | **9/9** passed |
| Accessibility scan (axe-core, 14 states) | **0** violations |
| Responsive capture (7 viewports + 200 % zoom) | 0 horizontal overflow, 0 console errors, 0 clipped text |
| Stability re-runs (W06 + W07 suites × 3) | 22/22 each time, 55.2 s / 53.9 s / 49.4 s |
| Stability re-runs (W10 keyboard + motion/audio × 2) | 9/9 each time |
| Memory after forced GC over 9 stress cycles | 2.03 → 3.80 → 3.90 → 4.08 MB; plateaus |

## Scientific position

Every relationship in the W10 matrix traces to a source, an implementation site, a test and an
observed value: 2.5 osc/s, 5 beats/s, 18 000 beats/h, 52 h nominal reserve, 15-tooth escape wheel
with a 12° net step, the 4 400:1 train, the published RPM table, `f = 2.5√(k/i)`,
`dailyError = 86400(f/f₀ − 1)`, and a bounded energy model that never generates energy.

The escapement geometry remains **schematic**, the energy budget is a **normalised 0–1 quantity,
not joules**, the unregulated release is a qualitative teaching model, and the friction model is
simplified. The interface says so, and this report does not claim measurement-grade fidelity.

## Accessibility position

Automated scanning, keyboard-only completion of representative tasks, and an accessibility-tree
inspection are all clean. That is meaningful and it is not a WCAG 2.2 AA conformance
certification. The largest untested area is a real screen-reader pass.

## Evidence index

```
docs/verification/w10-w11/
├── scientific-verification.md      requirement → source → implementation → test → observation
├── learning-evaluation.md          expert walkthrough against the eight objectives
├── user-testing-protocol.md        owner-run protocol (NOT executed)
├── accessibility-audit.md          axe results, fixes, tree review, stated limits
├── keyboard-review.md              tab order, focus, tasks completed with keys only
├── cross-browser-results.md        Chromium / Firefox / WebKit on the production preview
├── performance.md + performance.json
├── production-verification.md      preview build, base path, MIME types, hosting
├── findings-register.md            F-01 … F-11 with severity and disposition
├── completion-report.md            this file
├── logs/                           checks.log, e2e-final.log, production-checks.log,
│                                   axe-report-desktop.json, axe-report-mobile.json,
│                                   a11y-tree.json
└── screenshots/                    7 viewports × 15 states + 200 % zoom + capture-report.json
```

## Open items for W12

- F-08: add a `robots.txt`.
- F-09: decide whether the `prototypes/` entries should stay in the public build.
- F-07 (accepted): SVG handle sizes at ≤390 px, covered by full-size equivalent controls.

Not started, and correctly left to W12: stacked PR integration, release branch, GitHub Pages
configuration, public deployment, README and repository presentation, release tagging.
