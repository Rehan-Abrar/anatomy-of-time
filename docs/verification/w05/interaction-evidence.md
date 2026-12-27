# W05 — Interaction Evidence

All interactions were exercised through Chrome (headless) against the running site. Automated
coverage lives in `tests/e2e/`; this page records what each interaction does and what evidence
supports it.

## Production entry point

| Check | Evidence |
|---|---|
| Root `/` serves the explorable | `tests/e2e/smoke.spec.ts` — hero heading, hero SVG visible, 9 chapter sections |
| Legacy `/experience/` redirects to root | `tests/e2e/smoke.spec.ts` redirect assertion |
| Built site works under `/anatomy-of-time/` | `vite preview` at `http://localhost:4180/anatomy-of-time/` returns 200 with `text/javascript` assets; `performance.json` |
| No console errors | smoke + performance runs reported `errors: []` |

## Chapters

| Chapter | Interaction | Evidence |
|---|---|---|
| 01 Watch | Open/close the case, wind the crown, stored-energy readout | `experience.spec.ts` hero + winding tests |
| 02 Wind | Wind a turn, empty it, unregulated release lever (continuous pull with threshold), reset | `experience.spec.ts` beat-1 / beat-2 tests |
| 03 Gears | Drag the 40-tooth driver (or button / arrow keys), driven gear rotates opposite and faster, switch 10/20/40 teeth, reset | `chapters.spec.ts` — ratio 4:1 → 2:1, driver +0.25 → driven −1.00, reset to 0.00 |
| 03 Gears | Compound wheel and pinion, four train pairs revealed in order | `chapters.spec.ts` — compound readout changes and resets; train reaches "All four pairs revealed" |
| 04 Gate | Lift the catch, step-by-step beat sequence | `experience.spec.ts` beat-3 tests |
| 05 Rhythm | Balance displacement drag, stiffness/inertia sliders, frequency and daily drift readouts | `experience.spec.ts` beat-4 tests |
| 06 Keep going | Toggle sustaining impulses, watch the oscillation decay, restore | `experience.spec.ts` beat-6 test |
| 07 Time | View chips (whole watch, dial, movement, energy path, escapement, balance), bridge toggle, part picker, speed 1×/¼×, hands vs reference clock | `experience.spec.ts` beat-5 tests |
| 08 Fix | Diagnose stopped watch: wind → start → restore push → ticks; reset restores the fault | `chapters.spec.ts` repair test |

## State isolation

The teaching sandbox (chapter 02), the oscillator experiment (chapters 05–06), the gear
playground (chapter 03) and the repair challenge (chapter 08) each own their own state. Only the
main `WatchEngine` drives the opening watch and the connected movement. `chapters.spec.ts`
verifies that running the unregulated release does not change the stored energy of the main
watch.

## Keyboard and reduced motion

- Skip link is the first tab stop (`smoke.spec.ts`).
- Gear driver accepts `ArrowLeft`/`ArrowRight` (`chapters.spec.ts`).
- Chapter nav links are ordinary anchors, so keyboard and screen readers get them for free.
- Reveal animation only translates (never hides text) and is skipped when
  `prefers-reduced-motion` is set; the animation rules use GSAP with `clearProps`.

## Audio

Ticking audio is opt-in from the header toggle, driven by committed simulation beat events, and
stays off across navigation. No audio starts automatically.
