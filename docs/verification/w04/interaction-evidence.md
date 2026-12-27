# W04 — Interaction evidence

All checks below were exercised in Chrome through Playwright against the running dev server
(`http://localhost:5180`). Exact automated results are recorded in
`docs/verification/w04/logs/`.

## Opening watch

- `#hero-open` is a toggle (`aria-pressed`); opening adds `.is-open` to the wrapper and swaps
  dial for movement.
- `#hero-wind` calls the same engine `wind(0.12)` path as the experiments; `#hero-energy` reads
  the snapshot budget (verified as `12` after one wind).
- The opening caption changes with state and names the barrel visible inside.
- Pointer tilt is disabled for touch and reduced-motion; it only changes CSS rotation on the
  illustration and never mechanical state.

Verified by: `opening watch can be opened and its crown wound`.

## Winding (Beat 1)

- Button, ArrowUp on the focused crown, and circular pointer drag all wind the same engine.
- Winding is one-way; freeing the mainspring lowers the store and cannot be reversed.
- The crown rotation, barrel spring spiral and energy gauge derive from the snapshot budget.
- Ratchet and click are rendered with a short visual nudge when winding is requested.

Verified by: `beat 1 winds by button, keyboard and circular pointer drag`.

## Release lever (Beat 2)

- The release lever is now a continuous pull gesture. `pointerdown` on the lever group starts a
  drag; pointer movement is projected onto a travel vector; the lever follows the pointer up to
  its limit.
- Releasing before the threshold returns the lever to rest and leaves the energy untouched.
  The browser test pulls a short distance, waits, and asserts the store is still `12` and the
  status still says the wheel is held.
- Pulling past the threshold releases the catch; the store drains to `0` through the engine's
  unregulated path and the result reports seconds without counting beats.
- Pointer capture handles interruption (`pointercancel`) and the keyboard Enter/Space path remains
  available on the lever knob.

Verified by: `beat 2 release lever follows the pointer and cancels before the catch` and
`beat 2 unregulated release drains the store and does not count beats`.

## Catch and beat sequence (Beat 3)

- Each lift advances the authoritative catch state by one 12° step, with the fork moving between
  locking positions.
- The five-step list highlights the current stage in order; the final stage returns the wheel to a
  held state.
- Lift control remains a normal button.

Verified by: `beat 3 catch advances exactly one 12 degree step per lift`.

## Balance and rhythm (Beat 4)

- Dragging the balance displaces the engine oscillator; the escape wheel and fork follow the
  simulation snapshot instead of running an independent loop.
- The hairspring path is regenerated each frame from oscillator displacement, so it visibly
  tightens and relaxes.
- Pause freezes the snapshot; reset restores rest.

Verified by: `beat 4 balance swings and drives the linked escape wheel` (renamed in test file to
reflect the behaviour; the assertions are unchanged in substance).

## Connected movement (Beat 5)

- Inspection chips (`#view-overview`, `#view-dial`, `#view-movement`, `#view-energy`,
  `#view-escapement`, `#view-balance`, `#view-reset`) set `data-view`, a per-view SVG viewBox and
  an explanatory note. They are toggle buttons with `aria-pressed`.
- `#toggle-bridges` hides/shows the bridge layer and updates its label and pressed state.
- Every visible rotating part (barrel, centre, third, fourth, escape, fork, balance) and the hands
  are updated from one `engine.snapshot()` per frame.
- Slow motion and pause scale the visual update only; simulation time and beat counts stay
  authoritative.
- Reset returns the watch, hands, view and controls to the initial overview state.

Verified by: `beat 5 connected watch: start, hands advance, pause, slow motion, reset` and
`beat 5 inspection controls switch views and hide bridges`.

## Oscillator experiment (Beat 6)

- Stiffness, inertia and impulse controls alter the engine oscillator; the frequency readout and
  drift calculation come from the model.
- Removing impulses lets amplitude decay; restoring recovers the reference rhythm.
- Labels now report `2.50 osc/s`.

Verified by: `beat 6: stiffness changes rhythm, removing impulses decays the swing, restore
recovers` (unchanged assertions, terminology updated in the interface).

## Spatial inspection prototype

- `/prototypes/spatial/` presents four stacked SVG layers: movement/mainplate, bridges, dial, and
  case/glass.
- Drag tilts the stack; the layer-separation slider moves layers along Z; checkboxes hide
  individual layers; `Assemble flat` returns to a front-on zero-separation view; `Reset view`
  restores the default tilt and separation.
- Keyboard: focus the stage and use Arrow keys to tilt, Home to assemble flat. This path is
  covered by the browser test (ArrowRight changes the rig transform) and focus is visible.
- Reduced motion reduces the initial separation but leaves all controls functional.

Verified by: `spatial inspection prototype tilts, separates and toggles layers`.

## Accessibility and responsiveness

- `prefers-reduced-motion` keeps headings visible (`opacity > 0.9`) and winding functional;
  verified by `reduced motion keeps text visible and controls functional`.
- The full page has no horizontal overflow at 1920, 1440, 1280, 768 and 390 px, and the spatial
  prototype was additionally captured at 1280 and 390 px.
- Touch emulation at 390 px produced no horizontal overflow; real touch-hardware testing was not
  performed and is not claimed.
