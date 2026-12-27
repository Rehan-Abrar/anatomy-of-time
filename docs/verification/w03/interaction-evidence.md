# W03 Interaction and Browser Evidence

Route: `/experience/` (dev server `http://localhost:5180/experience/`).
Suite: `tests/e2e/experience.spec.ts` (9 tests) plus the existing 19 regression tests.
Log: `docs/verification/w03/logs/e2e-tests.txt` — **28 passed (26.9 s), no console errors**.
Screenshots: `docs/verification/w03/screenshots/`.

## Interactions exercised in real Chrome

| Beat | Interaction | Check executed | Result |
|---|---|---|---|
| 1 | Wind by button | `#wind-turn` → 12%, energy gauge and `aria-valuenow` update | pass |
| 1 | Wind by keyboard | focus crown, `ArrowUp` → 18% | pass |
| 1 | Circular pointer drag | mouse circles the crown → energy rises above 18% | pass |
| 1 | One-way winding | reverse/negative input ignored by engine test; UI has no unwind gesture | pass |
| 1 | Empty | `#wind-empty` clears store and resets beat 2 sandbox | verified manually |
| 2 | Release unregulated mechanism | `#wild-release` drains 12% → 0%, reports elapsed ~seconds, zero beats counted | pass |
| 2 | Rewind test | restores starter energy and re-arms lever | verified manually |
| 2 | Lever drag | pointerdown on release lever triggers the same release path | verified manually |
| 3 | Lift catch | button and drag/keyboard path call `manualAdvanceBeat()`; wheel rotates exactly 12° per lift | pass for button; drag/keyboard implemented |
| 4 | Start swing | `#balance-start` → beats advance at 2.50 swings/s, linked escape wheel rotates | pass |
| 4 | Pause | `#balance-pause` freezes beat count | pass |
| 4 | Drag balance | pointer twist then release calls `start()` | implemented; button path covered |
| 5 | Connected watch | start → beats and indicated time advance from tick count | pass |
| 5 | Pause / resume | beat count frozen then continues | pass |
| 5 | Slow motion | ¼× speed for 1.6 s adds fewer than 5 beats | pass |
| 5 | Reset | beats 0, energy 0%, empty-status shown | pass |
| 5 | Wind a turn | adds 12% while preserving current tick count | verified manually |
| 6 | Stiffness change | slider 1.04 → frequency leaves 2.50 swings/s, drift leaves 0 s/day | pass |
| 6 | Remove impulses | switch off → amplitude decays below 60%, status reports fading | pass |
| 6 | Restore | frequency returns 2.50, switch on, amplitude recovers above 20% | pass |
| Audio | Opt-in | Sound off by default (`aria-pressed=false`); toggle switches on/off; no autoplay | pass |
| Keyboard | Focus ring | `:focus-visible` rule present for controls and SVG sliders; tab order follows document | implemented |
| Reduced motion | `prefers-reduced-motion` | CSS disables transitions/hero loop; GSAP reveal skipped; simulation still runs | implemented, not automated |
| Resize | 1920/1440/1280/768/390 | live DOM `scrollWidth <= clientWidth` at all five widths | pass |

Automated screenshot capture in the responsiveness test writes:
`experience-desktop.png` (1440 full page) and `experience-mobile.png` (390 full page). Additional
captures in the same folder: `desktop-1440.png`, `mobile-390.png`, per-section review images and
`mobile-beat-5.png`.

## Performance measurement

Measured with Playwright in system Chrome (headless, dev server, this workstation) for 3 seconds
while the connected watch runs in Beat 5, 1440×900. Raw data: `docs/verification/w03/performance.json`.

| Metric | Measured |
|---|---|
| Animation frames / 3 s | 181 |
| Average frame interval | 16.67 ms (~60 fps) |
| Worst frame gap | 17.4 ms |
| Long tasks (> 50 ms) | 0 |
| DOM nodes on page | 531 |
| Build output (experience) | 107.4 kB JS (38.7 kB gzip) including GSAP and all six SVG scenes |

These are single-run desktop numbers and do not stand in for profiling on low-end phones.

## Accessibility measurements

Computed sRGB contrast ratios for the design tokens (WCAG AA normal text 4.5:1):

| Pair | Ratio |
|---|---|
| Ink on paper | 13.00 |
| Ink-soft body text on paper | 7.10 |
| Fine-note ink-mute on card | 5.25 |
| Cream on dark stage | 13.52 |
| Energy button text | 6.17 |
| Motion button text | 5.75 |
| Impulse button text (darkened from `#b64a32` to `#a33d27` during W03) | 5.39 |
| Focus ring on paper | 5.91 |

Not measured with an automated tool in W03: full screen-reader output (NVDA/VoiceOver), real
touch hardware, axe-style structural audit, and contrast on every individual transient state.
Accessible names are provided for every interactive SVG element (`role="slider"`, `aria-label`,
`aria-valuenow`), controls are native buttons/inputs, music is opt-in, and live regions announce
status changes.
