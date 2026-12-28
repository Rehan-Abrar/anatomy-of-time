# W08–W09 visual, journey and independent design review

Date: 2026-12-28
Branch: `phase/w08-w09-final-polish` (stacked on `phase/w07-repair-workshop`, `3e4aa1c`)

## Method

1. A first-visit journey review walked the site from the top at 1440×900 and 390×844, plus a
   narrow 360×780 pass, checking what a visitor sees, what they can act on, and whether the
   mechanical story is clear without reading the docs.
2. `tools/w08-shots.mjs` captured chapters 1–9 at six viewports (1920×1080, 1440×900,
   1280×800, 768×1024, 390×844, 360×780), checked horizontal overflow and verified that the
   active chapter link is on screen. Result: **0 console errors, 0 horizontal overflow at
   every viewport**; full report in `screenshots/capture-report.json`.
3. An independent anti-slop critique reviewed the finished screenshots, first for generic
   AI-looking visual choices and then for concrete usability defects. Severity definitions:
   **Critical** blocks use or breaks meaning; **High** visibly hurts comprehension or trust;
   **Medium** is a noticeable polish issue; **Low** is optional.

## First-time visitor journey

| Chapter | What the visitor meets | Review result |
|---|---|---|
| 01 Watch | A large, closed watch and the question "Why doesn't a wound-up watch use all its energy at once?" | Clear entry point. The watch is fully visible on first load at 390 px; the earlier cropped mobile evidence was a capture artefact fixed in the capture tool. |
| 02 Wind | The open movement, winding the crown, stored energy readout | Action and reading agree; "give the spring some energy" remains a clear prompt when empty. |
| 03 Gears | Turning wheels and a selectable gear train | The ratio readout is formatted with thousands separators; the touching-wheel reversal rule is in plain words. |
| 04 Gate | Escape wheel, pallet fork and balance planting the beat | The corrected wording matches the visible motion (wheel steps 12° on average, fork pushes, balance swings). |
| 05 Rhythm | Draggable balance, rim weights, reference rhythm card | The "1 step per beat" reference now reads as a paper swatch, and the empty-spring action is a primary button; "no measurable drift" is consistent with the tolerance. |
| 06 Keep going | Watch kept running over a day/month readouts | Calibration feedback and the "minute or two a day" claim now agree with ±0.1%. |
| 07 Time | Time-setting, hands and running seconds | Non-hacking behaviour is stated once and shown by the small seconds continuing. |
| 08 Fix | Four benches, each with one controlled fault | Heading names the bench, each case starts with its own symptoms, success titles describe the repaired state and append "· repaired". |
| 09 Finale | The complete movement with selectable parts and the energy path | Now visibly a complete movement: barrel and mainspring, three wheel-and-pinion stages, escape wheel and pallet fork, balance with hairspring, bridges, screws, dial, hands and crown. The intro explains this is a separate complete movement, not one of the four cases. |

Mobile navigation: chapter links scroll horizontally and the active link is scrolled into view
by `revealNavLink()`; a right-edge fade signals more links. Measured link bounds at chapter 08
are inside the viewport at all six widths. Chapter and finale bodies are full width at 390 px
and there is no horizontal scrolling. At 360 px the workshop plate keeps its full width; labels
remain legible though tight (see accepted minor items).

## W07 mandatory findings — closure

| W07 finding | Status | Evidence |
|---|---|---|
| Workshop heading was inaccurate | Fixed | "Four watches on the bench. None of them works quite right." in `index.html`; asserted in `tests/e2e/chapters.spec.ts`. |
| Escapement "half a tooth" wording | Fixed | Replaced with "half the distance from one tooth to the next" in all visitor-facing copy; 12° average preserved. |
| Finale continuity | Fixed | New heading, explanatory lead and separate complete-movement framing; finale engine remains state-isolated from the repair cases. |
| Calibration feedback inconsistency | Fixed | `RHYTHM_TOLERANCE = 0.001`; unit test guards the ≤90 s/day claim; screen shows "Keeps time to within a minute or two a day." |
| Repaired-state status | Fixed | Four `solvedTitle` values, "· repaired" label, updated readouts and repair card actions. |
| Finale visual quality | Fixed | Rebuilt from the W04 assembled-movement illustration library; animated barrel, train, escapement, balance and hands; labels moved inboard and styled for the dark stage. |
| Mobile navigation and workshop layout | Fixed | Nav reveal + edge fade + scroll padding; full workshop plate retained with scaled labels; no overflow. |
| Friction wording | Fixed | Now "simplified model of energy loss" and lists lubrication, wear and temperature. |
| Timing-sensitive browser tests | Fixed | Per-file 90 s timeout for the simulated workshop; scroll/state polling in `chapters.spec.ts`; visible-state assertions in `w06.spec.ts`; render work is gated to sections near the viewport. Full suite passes. |
| Screenshot-count discrepancy | Fixed | Deterministic capture set: 88 PNG files + 1 report in `screenshots/` (89 files), listed in `capture-report.json`. |

## Independent anti-slop critique

| Severity | Finding | Resolution |
|---|---|---|
| Critical | None. | — |
| High | Finale part labels over dark stage had low contrast; the balance label crossed off the paper plate. | Moved the balance label inboard to (944, 440); added `.hw-label--on-dark` for "hands" (paper ink); labels are hidden below 720 px where the part buttons already name every part. |
| High | Finale fine-print caption was ~11.5 px and low contrast on the dark panel. | Raised to 0.78 rem / 1.55 line-height and 0.68 opacity paper ink in `.finale__fine`. |
| High | "escapement" label was reported as a typo in the low-resolution review. | Verified against the source and a 3× crop: the rendered word is `escapement`, spelled correctly; no code change needed. |
| High | Mobile chapter 01 evidence showed the watch cut off at the top. | Reproduced at scroll 0: the watch is fully visible. The crop came from the capture script scrolling chapter 1 under the sticky header; the tool now captures the true scroll-0 first view. |
| Medium | The "1 step per beat" escape-wheel preview sat on an unstyled default-black circle while the reference rhythm card was on paper. | Styled `.mi-preview-ring` with paper fill and hairline stroke; both swatches now share the same plate language. |
| Medium | "Give the spring some energy" looked like a disabled form field in the rhythm chapter. | Promoted to the motion/primary button style, matching the action it performs. |
| Medium | At 360 px the workshop "balance" label touches the plate edge and the reference label is tight. | Kept the full plate and scaled labels so the diagram stays readable and no horizontal overflow appears. Accepted as a minor compromise at the narrowest width; wider mobile and tablet layouts are clear. |
| Low | Finale labels were removed on mobile, leaving the artwork less annotated. | Intentional: the part buttons and notes carry the same names in larger type; in-SVG labels at 390 px would be smaller than 8 px. |
| Low | Bridges in the finale extend slightly past the paper plate edge. | Accepted: these are the rear layer of the paper assembly and read as depth behind the plate. |

No generic AI-slop patterns remain in the reviewed screens (no violet gradients, glassmorphism,
three-card feature grids, pill-shaped CTAs, or marketing hype copy). The visual language stays
on the Watchmaker's Notebook palette (paper, ink, teal structure, ochre energy, red impulse).

## Evidence index

- `screenshots/capture-report.json` — six viewports, console error list and nav bounds.
- `screenshots/` — 88 PNG captures covering chapters 01–09, workshop cases, finale states and
  full-page desktop/mobile views.
- `before-after/01-workshop-start.png` … `05-mobile-finale.png` — side-by-side W07/W08–W09
  comparisons; original pairs are under `before-after/before/` and referenced in the completion
  report.
- `logs/e2e-final.log` — final Playwright run.
