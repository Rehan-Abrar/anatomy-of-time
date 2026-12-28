# W10 cross-browser results

Config: `playwright.cross-browser.config.ts`. Spec: `tests/e2e/w10-cross-browser.spec.ts`.

All three engines were run against the **production preview** at
`http://localhost:4180/anatomy-of-time/`, so the base path, the built assets and the real bundle
are what was tested — not the dev server.

## Engines actually tested

| Engine | Version | Status |
|---|---|---|
| Chromium (Chrome, headless) | Chrome 141 (system channel) | Tested — 3/3 pass |
| Firefox | Firefox 162.0.1 (Playwright build) | Tested — 3/3 pass |
| WebKit | WebKit 27.2 (Playwright build) | Tested — 3/3 pass |

**9 of 9 passed** (44.8 s total).

**Limitations.** Playwright's WebKit is not a real Safari installation, and Firefox in Playwright
is not a consumer Firefox profile with extensions or hardware acceleration. Nothing here was run
on a physical phone or tablet.

## Workflow verified in each engine

1. **Open** the production root, `/anatomy-of-time/`. No failed requests, no response ≥ 400, no
   console errors, and the hero illustration renders.
2. **Navigate** by chapter link; the target chapter comes into view.
3. **Wind** the watch twice; the energy readout leaves 0 %.
4. **Gear playground**: predict opposite rotation, then turn the driver a full turn — the
   readouts read 1.00 and −4.00.
5. **Escapement**: the stepper walks from stage 1 to stage 3 and the beat counter reaches 1.
6. **Balance**: start it from the keyboard and the beat counter passes 1.
7. **Repair**: wind and start case 01; the success card appears from real simulation state.
8. **Finale**: pause and resume; pull the crown; the setting buttons appear and the small-seconds
   hand keeps turning (non-hacking).

## Browser-specific behaviour observed

| Area | Observation | Verdict |
|---|---|---|
| SVG rendering | The tooth rings, guide rings and hairspring paths render correctly in all three engines; no missing arcs or transforms | OK |
| CSS transforms | `rotate()` on SVG groups behaves identically | OK |
| Focus behaviour | The skip link and focus rings behave the same in all three | OK |
| Sticky navigation | The 48–56 px top bar stays put through the journey in all three | OK |
| Pointer capture | Drag handling is only exercised in the Chromium suite; the cross-browser workflow uses the button and keyboard paths | Partially covered |
| Audio | Not exercised in the cross-browser run (headless audio device). Covered in Chromium by `w10-motion-audio.spec.ts` | Not tested outside Chromium |
| Animation timing | The state-based assertions in the run do not depend on frame rate, so no differences surfaced | OK |
| Font rendering | Georgia / Consolas fall back as expected; no metric-dependent overflow in the screenshots | OK |

## No browser-specific defects found

No compatibility fix was required. The one behaviour difference that surfaced while building the
test was a test-side assumption, not a product defect: `#balance-wind` is hidden once the spring
has energy, so the check now reads its visibility first.

## Not tested

| Engine | Status |
|---|---|
| Real Safari on macOS or iOS | NOT TESTED — no macOS hardware |
| Chrome on Android | NOT TESTED — no device |
| Safari on iOS | NOT TESTED — no device |
| Mobile Firefox | NOT TESTED — desktop engine only |
