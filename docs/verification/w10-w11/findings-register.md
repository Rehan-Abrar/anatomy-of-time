# W10–W11 release-readiness findings register

Severity: **P0** release-blocking scientific error, broken core functionality, security issue or
unusable essential experience · **P1** significant accessibility, compatibility, usability or
reliability problem · **P2** noticeable issue with a reasonable workaround · **P3** minor optional
polish.

## Summary

| Severity | Found | Fixed | Open |
|---|---:|---:|---:|
| P0 | 0 | 0 | 0 |
| P1 | 5 | 5 | 0 |
| P2 | 2 | 1 | 1 |
| P3 | 4 | 0 | 4 |

## P1 findings — all resolved

### F-01 Calibration copy promised more accuracy than the repair accepted

- **Severity:** P1 · **Area:** scientific / editorial consistency
- **Reproduce:** Set the chapter 06 rhythm to a frequency 88 s/day fast, where the workshop
  tolerance is 86.4 s/day.
- **Expected:** the plain-language description and the challenge criterion agree.
- **Actual:** `describeDrift()` treated everything within 90 s/day as "Keeps time to within a
  minute or two a day", while `RHYTHM_TOLERANCE` accepts only ±86.4 s/day.
- **Evidence:** `src/simulation/workshop.ts`, `describeDrift`.
- **Fix:** the band now uses `RHYTHM_TOLERANCE * 86400`. A new sweep test over 0.9–1.1 inertia
  fails if the word "keeps time" ever applies outside the tolerance.
- **Verification:** `tests/unit/scientific-matrix.test.ts` → "never describes an out-of-tolerance
  rhythm as keeping time" passes.
- **Status:** closed

### F-02 "No measurable drift" overclaimed a modelled value

- **Severity:** P1 · **Area:** scientific accuracy of visitor copy
- **Reproduce:** Chapter 06 with both factors at nominal.
- **Expected:** copy distinguishes a rounded-to-zero projection from a measured rate.
- **Actual:** the readout said "no measurable drift", which reads as a measurement claim about a
  real watch.
- **Evidence:** `src/experience/main.ts`, chapter 06 drift readout.
- **Fix:** the copy now says "keeps the reference rate", stating the modelled rate instead of an
  absence of drift.
- **Verification:** grep for "measurable drift" returns nothing; the drift readout is asserted in
  the W06 browser tests.
- **Status:** closed

### F-03 Interactive SVG figures hid their own controls from assistive technology

- **Severity:** P1 · **Area:** accessibility
- **Reproduce:** Tab to the winding crown, the catch lever, the balance wheel, the gear driver or
  the workshop weights with a screen reader running.
- **Expected:** the handle announces its role, name and value.
- **Actual:** five figures were declared `role="img"`, which is a leaf role, while containing
  focusable `role="slider"` handles.
- **Evidence:** axe-core `nested-interactive`, 5 nodes per scanned state.
- **Fix:** those five figures changed to `role="group"` with a separate `aria-labelledby` (title)
  and `aria-describedby` (description), so the illustration is still described and the handles
  keep their own roles and live values.
- **Verification:** axe-core reports 0 violations in 14 states; the accessibility tree shows the
  handles with names and values.
- **Status:** closed

### F-04 Small muted text failed contrast

- **Severity:** P1 · **Area:** visual accessibility
- **Reproduce:** Any muted panel label on the paper-card background.
- **Expected:** at least 4.5:1 for normal-size text.
- **Actual:** `#5d6a62` on `#e9e1cf` = 4.35:1 and `#a16d1c` on `#faf6ec` = 4.12:1.
- **Evidence:** axe-core `color-contrast`, 5 nodes per scanned state.
- **Fix:** `--ink-mute` darkened to `#586259` (4.88–5.89:1) and a text-safe `--energy-ink`
  `#885a12` (4.59–5.53:1) added for the two text uses, leaving the graphic accent unchanged.
- **Verification:** axe-core reports 0 violations in 14 states.
- **Status:** closed

### F-05 A polite live region was rewritten every animation frame

- **Severity:** P1 · **Area:** assistive technology
- **Reproduce:** Turn the gear playground. Observe `#gear-note` with a `MutationObserver`.
- **Expected:** the `aria-live="polite"` note announces only when its wording changes.
- **Actual:** 180 DOM mutations in 3 s — a screen reader would re-announce it continuously.
- **Evidence:** mutation-observer probe over all 16 live regions.
- **Fix:** the note and the ratio note are written through the guarded `setText()` helper.
- **Verification:** re-probe while the wheel turns → 0 mutations in every live region.
- **Status:** closed

## P2 findings

### F-06 Brand link below the 24-px minimum target size

- **Severity:** P2 · **Area:** accessibility (WCAG 2.2 SC 2.5.8)
- **Reproduce:** Measure the header wordmark link.
- **Actual:** 146 × 20 px at every viewport.
- **Fix:** `.brand { min-height: 24px }`.
- **Verification:** `tools/w10-shots.mjs` small-target report no longer lists it.
- **Status:** closed

### F-07 SVG drag handles shrink below 24 px on narrow screens

- **Severity:** P2 · **Area:** touch accessibility
- **Reproduce:** Open the workshop at 320–390 px width and measure `#ws-coupling`,
  `#ws-weight-a/b`, `#catch-lever`, `#balance-weight-a/b`. They measure 14–25 px.
- **Expected:** 24 × 24 px pointer targets.
- **Actual:** the whole figure scales down with the viewport.
- **Assessment:** WCAG 2.2 SC 2.5.8 has an exception where the function is available through a
  different control on the same page, and every handle has one: the "Connect", "in"/"out" and
  "Lift the catch" buttons, the HTML range inputs for the balance, plus arrow-key support.
  Enlarging the hit areas at 320 px would make neighbouring handles overlap.
- **Resolution:** accepted with the equivalent-control justification; the buttons are full size
  at every viewport.
- **Status:** open — accepted

## P3 findings — recorded, not blocking

| ID | Finding | Disposition |
|---|---|---|
| F-08 | No `robots.txt`; a request falls through to the SPA fallback and returns the page as HTML with status 200 | Deferred to W12 with the rest of the repository presentation |
| F-09 | `prototypes/` entries are still built and reachable at `/anatomy-of-time/prototypes/` | Kept for the W02–W05 evidence trail; optional cleanup in W12 |
| F-10 | Source maps are shipped in `dist/` | Deliberate: devtools-only, useful for a public educational project |
| F-11 | `snapshot().referenceTime` advances identically to `simTime` | Retained as a documented convention; no visitor-facing effect |

## Areas explicitly checked with no finding

| Area | Method | Result |
|---|---|---|
| Gear-train arithmetic, tooth counts, 4 400:1, RPM table | `scientific-matrix.test.ts` | No discrepancy |
| Oscillator law, sustaining impulses, restart | engine tests + W10 | No discrepancy |
| Energy bounds and no generation | `scientific-matrix.test.ts` | No discrepancy |
| Time semantics (slow motion, skip, manual steps, tab switch) | unit + browser | No discrepancy |
| Four workshop scenarios, resets, hints, state isolation | W07 suite, re-run | No discrepancy |
| Finale: parts, pause, crown, non-hacking, replay | W07 suite, cross-browser run | No discrepancy |
| Horizontal overflow at 1920/1440/1280/768/390/360/320 and 200 % zoom | `w10-shots.mjs` | 0 px at every width |
| Cross-browser workflow | Chromium, Firefox, WebKit on the preview build | 9/9 pass |
| Dependency vulnerabilities | `npm audit` | 0 |
| Licence attribution | `license-checker` + `third-party-attributions.md` | Complete, two dev-only additions recorded |
