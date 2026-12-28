# W10 accessibility audit

Target: WCAG 2.2 AA where applicable. This is an audit report, **not** a claim of conformance.

## Method

| Layer | Tool | Notes |
|---|---|---|
| Automated scan | axe-core 4.14.1 via `@axe-core/playwright` | Development-only dependency. Tags: wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice |
| Keyboard | Playwright keyboard events only | See `keyboard-review.md` |
| Accessibility tree | Browser ARIA snapshot via `tools/w10-a11y-tree.mjs` | **Not a screen-reader test** — no real assistive software was available |
| Visual | Screenshots at seven viewports and 200 % zoom | See `screenshots/` and `capture-report.json` |

Test file: `tests/e2e/w10-a11y.spec.ts`. Raw output:
`docs/verification/w10-w11/logs/axe-report-desktop.json` and `axe-report-mobile.json`.

## States scanned

Desktop 1440 × 900: opening, winding (wound), unregulated vs regulated (after skipping a
minute), gear playground (turned), escapement step, balance experiment, sustaining impulses,
connected movement, workshop initial, workshop repaired, finale.

Mobile 390 × 844: opening, workshop, finale.

**Result: 0 violations** in all 14 states after the fixes below.

## Findings and resolutions

| # | Severity | Finding | Evidence | Resolution |
|---|---|---|---|---|
| A1 | P1 | `nested-interactive` × 5 — five interactive SVG figures declared `role="img"` while containing focusable `role="slider"` handles. `role="img"` is a leaf, so the handles were tabbable but had no announced role, name or value. | axe reported the five `role="img"` SVGs (`.hw--winding`, `.hw--gears`, `.hw--catch`, `.hw--balance`, `#ws-svg`) as nested interactive | Changed those five figures to `role="group"` with a separate `aria-labelledby` (title) and `aria-describedby` (description) so the illustration is still described and the handles keep their own roles, names and live values |
| A2 | P1 | `color-contrast` — muted body text 4.35:1 and the energy accent 4.12:1 on paper surfaces, below the 4.5:1 minimum for normal-size text | axe reported `#5d6a62` on `#e9e1cf` = 4.35 and `#a16d1c` on `#faf6ec` = 4.12 | `--ink-mute` darkened to `#586259` (4.88–5.89:1); a text-safe `--energy-ink: #885a12` (4.59–5.53:1) applied to the two text uses, leaving the graphic accent colour unchanged |
| A3 | P2 | Brand wordmark link measured 146 × 20 px, below the WCAG 2.2 SC 2.5.8 minimum of 24 × 24 | `tools/w10-shots.mjs` small-target report at every viewport | `.brand` given `min-height: 24px` |
| A4 | P1 | `#gear-note`, a `aria-live="polite"` region, was rewritten on every animation frame (180 DOM mutations in 3 s), which floods assistive technology | Mutation-observer probe over all 16 live regions while the gear wheel turned | The note is now written through the guarded `setText()` helper, so the DOM changes only when the wording changes. Re-probe: 0 mutations while the wheel turns |
| A5 | P2 | SVG drag handles shrink below 24 px at ≤390 px width (`#ws-coupling`, `#ws-weight-a/b`, `#catch-lever`, `#balance-weight-a/b` → 14–25 px) | `capture-report.json` small-target report | Accepted with justification: WCAG 2.5.8 has an equivalent-control exception and every handle has a full-size on-page equivalent (`#ws-connect`, `#ws-weight-in/out`, `#catch-lift`, `#exp-inertia`/`#exp-stiffness`, plus arrow-key support). Enlarging the hit areas at 320 px would make them overlap |

## Accessibility-tree review

`tools/w10-a11y-tree.mjs` → `logs/a11y-tree.json`.

| Check | Result |
|---|---|
| Landmarks and labelled regions | 52 region/landmark nodes, all named |
| Heading outline | 15 headings, no level skipped (`h1` → `h2` → `h3`) |
| Named interactive controls | 111 controls, **0 unnamed** |
| Live regions | 16, all `aria-live="polite"` except one container deliberately `aria-live="off"` |
| Live-region stability | 0 mutations in any live region while the movement animates; only genuine state changes announce |
| Decorative illustrations | Non-interactive SVG figures keep `role="img"` with `<title>` (and `<desc>` where used) |
| Interactive figures | The five figures with handles are `role="group"` with title + description |

**Limitation.** This is an accessibility-tree inspection in Chromium. It is **not** a screen-reader
test. No NVDA, JAWS or VoiceOver session was run, because no licensed assistive software was
available in this environment. A real screen-reader pass remains the single largest untested area
of accessibility and should be the first thing checked if a machine with a screen reader becomes
available.

## Other accessibility properties verified

| Property | How | Result |
|---|---|---|
| Skip link is the first tab stop | `w10-keyboard.spec.ts` | PASS |
| Focus never obscured by the sticky header | 45 Tab presses, hit-tested with `elementFromPoint` | PASS |
| Focus never trapped | 80 Tab presses, distinct focus stops > 6 | PASS |
| Information not conveyed by colour alone | Symptoms use text ("connected" / "not connected") as well as colour; success uses text and a card | PASS |
| Essential information not dependent on animation | Reduced-motion run through every chapter | PASS |
| Reduced motion | `prefers-reduced-motion: reduce` run | Content visible, navigation and all experiments functional, no element left hidden behind a transition |
| Audio is opt-in | `AudioContext` construction is counted from page load | 0 contexts before the toggle is pressed, 1 after |
| Range inputs have accessible names | `<label for>` association resolved | PASS |

## Text enlargement and reflow

| Condition | Result |
|---|---|
| 200 % zoom (720 × 450 CSS px at 2× device pixel ratio) | 0 horizontal overflow; screenshots `zoom-200-opening.png`, `zoom-200-workshop.png` |
| 320 CSS px reflow | 0 horizontal overflow |
| Text spacing | No fixed-height text containers collapse; `clippedText` report is 0 at every viewport |

## Not claimed

- Not a WCAG 2.2 AA conformance certification.
- No real screen-reader testing.
- No real mobile-device or switch-access testing.
- Automated scans cover only the 14 states listed above; they cannot judge whether the copy is
  understandable.
