# W07 — Visual Review

Two browser-rendered refinement cycles on the workshop and the finale, using Chrome against the
dev server at 1440 × 900 with mobile, tablet, laptop and wide viewports checked alongside.
Screenshots referenced here live in `docs/verification/w07/screenshots/`.

Guidance used: the project's skill router (lead: `impeccable`, supporting `unslop` and
`emilkowalski` interaction craft), plus `mechanical-illustration` and `explorable-pedagogy` for
the scene itself.

## Cycle 1 — first complete render

| # | Finding | Where | Fix |
|---|---|---|---|
| 1 | The movement plate rendered dark against the dark surround, so the bench read as a hole rather than a watch movement on paper | `#workshop-art` scene | Gave `.hw--workshop .mi-mainplate` the paper-card fill, keeping the brass/teal/impulse colour semantics |
| 2 | The "balance" and "coupling" labels collided with the impulse lever and the escape wheel at 1440 px | `src/illustrations/scenes/w07.ts` | Moved the balance label to x 700, the coupling label below the coupling (474, 316) and the mainspring label to y 366 |
| 3 | The rhythm readout showed a number while the balance was at rest, which contradicts "nothing is running" | workshop readouts | Shows "—" until the oscillator is moving |
| 4 | Drift copy read "Would loses about 54 minutes a day" | `describeDrift` | Corrected to "Would lose about 54 minutes a day"; a small error now reads "Keeps time to within a minute or two a day." |
| 5 | The rhythm symptom read "on the reference" while the watch was stopped | workshop symptoms | Text is now state-derived: "nothing to measure" when stopped, "too slow" / "too fast" / "in step" while running |
| 6 | The whole movement on a 390 px screen was unreadable | mobile view | Each case now shows a focused viewBox crop on ≤ 720 px (energy, transmission, impulse, rhythm), and the full plate returns on wider screens |

## Cycle 2 — after the fixes, with the finale crown setting

| # | Finding | Where | Fix |
|---|---|---|---|
| 7 | In the focused mobile crops, SVG labels were magnified by the zoom (the rhythm crop's "reference" label rendered at about 45 px) while the full view left them tiny | `.hw--workshop text.hw-label` | The viewport code now derives the label font size from the crop width and the rendered width so labels stay about 11 px on screen at any zoom; the hard-coded mobile 15 px rule was removed |
| 8 | The finale's crown-out note used the watchmaking term "hack", which fails the 13-year-old reading level | finale copy | Rewritten: "…it keeps stepping, because setting the time on this movement does not stop the watch." |
| 9 | The finale still described a projected daily rate that it no longer displays | finale fine note | Rewritten: "…so its running is a model, not a promise about a real watch." |
| 10 | Finale part names appeared twice on small screens (scene labels plus buttons) | finale scene | Miniature scene labels hidden ≤ 720 px |

## Checks after cycle 2

- `tools/w07-shots.mjs` captured 5 viewports × 10 states (50 PNGs) with **0 horizontal
  overflow** at 1920, 1440, 1280, 768 and 390 and **0 console errors**.
- DOM measurement on 390 px confirmed no overlap between the stage SVG (bottom 592) and the
  readout row (top 604).
- The production build passed the same five viewports in `tools/w07-prodcheck.mjs`: HTTP 200,
  no overflow, no console errors, workshop case 01 and case 04 solved, finale seconds advancing.
- Reduced motion verified by browser test: the energy path is drawn instantly and the workshop
  repairs still work.

## Known visual limits

- The workshop scene is an idealised teaching movement, not a rendering of a specific calibre;
  the fine note says so.
- The evaluation is the reviewer's own browser inspection and automated measurements. No
  independent designer or teenage visitor has reviewed the visuals.
