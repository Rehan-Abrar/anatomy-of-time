# Interaction evidence — Direction B — The Museum of a Second

Prototype route: `/prototypes/museum/` — all checks were run in real Chrome through Playwright
(`tests/e2e/prototypes.spec.ts`) against the dev server, and the states below were captured as
screenshots in this folder.

## Automated interaction coverage

| Behaviour | Check executed | Result |
|---|---|---|
| Watch opens / closes | Click `reveal-toggle`; read `reveal-status`; confirm movement labels appear | Pass |
| Winding by button | Click `wind-button` in `#room-02` until 100%, confirm clamping at 100% and energy bar state; press `wind-reset` and confirm 0% | Pass |
| Winding by keyboard | Focus the crown slider, press `ArrowUp`, confirm energy increases | Pass |
| Winding by pointer drag | Pointer drag around the circular crown, confirm energy changes | Pass |
| Gear ratio, inverse direction | Set driven gear to 40 / 20 / 10 teeth via `button#gear-opt-10 / #gear-opt-20 / #gear-opt-40`; press `gear-turn`; assert `gear-driven-turns` text 0.50 / 1.00 / 2.00 and `data-driven-turns` -0.5 / -1 / -2; check `gear-direction` says opposite | Pass |
| Escapement run and pause | Click `esc-toggle`; confirm `esc-ticks` advances and state text changes; click again and confirm it stops advancing | Pass |
| Step without catch | Uncheck `esc-catch`, press `esc-step`, confirm `esc-ticks` does **not** increase and the status explains the wheel is free | Pass |
| Step with catch | Re-check `esc-catch`, press `esc-step`, confirm beats increase by one and the catch holds the next tooth | Pass |
| Reset | Click `esc-reset`, confirm beats and energy return to the initial values | Pass |
| Console cleanliness | Every test fails on a `console.error` or page error; final suite run had none | Pass |

Evidence script also saved: `desktop.png` (1440×900 opening page), `winding.png` (fully wound),
`gears.png` (40-tooth / 0.50 driven turns, opposite direction), `escapement.png` (running state
with the catch engaged) and `mobile.png` (390 px full page).

## Responsive check (measured in Chrome, overflow measured from live DOM)

| Viewport | Horizontal overflow | Notes |
|---|---|---|
| 1920×1080 | none (`scrollWidth` = `clientWidth`) | `responsive-1920.png` |
| 1440×900 | none | `responsive-1440.png` plus scene shots |
| 1280×800 | none | `responsive-1280.png` |
| 768×1024 | none | `responsive-768.png` |
| 390×844 | none | `mobile.png` / `responsive-390.png`; drawing labels enlarged by media query |

## Not covered here (honest gaps)

- No audio or haptics are implemented in W02 prototypes, so none were tested.
- Touch input was not exercised on a physical phone; pointer drags were driven by Playwright's
  mouse pointer events (Pointer Events path is the same).
- Contrast ratios were not measured with an automated tool in this work package; no claim of
  measured WCAG conformance is made here.
