# W03 Completion Report

**Classification: PASS**

## Repository

- Branch: `phase/w03-mechanical-engine` (stacked on `phase/w02-art-direction`, commit `479f54b`).
- Working tree: clean after final commit (details in final hand-off).
- Draft PR opened against `phase/w02-art-direction`; no auto-merge, no force-push.
- All original W00/W01/W02 tests preserved: 54 unit tests, 28 browser tests.

## Mechanical engine

Implemented in `src/simulation/` as a pure deterministic event-driven model:

- **Winding and energy:** one-way `wind(delta)` clamped to [0,1]; `mode = 'wind' | 'set'`;
  `emptySpring()`, reset, depleted state. Energy is a normalised share of a full wind, never
  labelled joules.
- **Going train:** exact 6498 tooth counts (88/12 · 80/10 · 60/8 · 70/7 = 4400:1), alternating
  mesh signs in the rear view, coaxial wheel/pinion angles derived from beat count.
- **Oscillator:** frequency `2.5·sqrt(stiffness/inertia)` Hz; angular phase and amplitude
  envelope; displacement and velocity in snapshots; exponential decay with 4 s time constant at
  baseline; additive sustain impulse at each committed beat; restart nudge; phase preserved on
  parameter change.
- **Escapement:** events at oscillator half-swing crossings; 12° net advancement per beat, 30
  beats per revolution; side toggles; jam, disconnected-train and missing-impulse faults; manual
  `manualAdvanceBeat()`; unregulated teaching mode when the catch is removed (free spin, fast
  energy drain, no beat count).
- **Time indication:** small seconds, minutes and hours derived from tick count; setting offset
  affects hour/minute hands only; non-hacking crown confirmed; hands never read the system clock.
- **Faults:** disconnectedTrain, missingImpulse, jammedEscapement, increasedLoss, plus stiffness
  and inertia factors.
- **Stepping:** `advance(seconds)` processes events chronologically, handles large deltas,
  data-independent of frame rate; pause/resume freezes simulated time; invalid input throws
  without state change; snapshots are fresh plain objects.

Known limitations (documented in `docs/verification/w03/scientific-tests.md`): envelope oscillator
rather than full spring-mass dynamics, schematic escapement without contact geometry or recoil,
qualitative unregulated release, and no experimental validation against a physical movement.

## Flagship experience

Route: `/experience/` (dev: `http://localhost:5180/experience/`).

Six connected beats on one persistent engine:

1. **Wind something** — large barrel/mainspring drawing; drag the crown in a circle or use
   keyboard/buttons; spring coils visibly tighten; live energy share and status.
2. **Let it go** — dark stage with a bare teaching wheel and pull lever; releasing drains the
   energy in about two seconds and reports the elapsed time; explicitly not how a real watch
   behaves.
3. **Introduce a catch** — escape wheel and two-stone pallet fork; the visitor drags/keys/clicks
   the catch; wheel steps exactly 12° per lift with a step counter.
4. **Find the rhythm** — drag or start the balance wheel; it swings at 2.5 swings/s while a
   linked escape wheel steps once per swing.
5. **Make it tick** — connected watch: dial with hour, minute and small-seconds hands derived
   from ticks, cutaway train, balance and escapement; start, pause, reset, slow ¼×, wind;
   live beats, dial time and energy readouts.
6. **Experiment** — hairspring stiffness and balance weight sliders change rhythm and show
   arithmetic drift; removing the push decays and stops the swing; restore recovers it.

Interactions are direct where the mechanism allows (crown orbit, release lever, catch lever,
balance wheel) with buttons and keyboard alternatives. GSAP is used only for section reveals,
with reduced-motion support. Optional Web Audio ticking is off by default, toggled in the header,
and driven by committed beat events. State is shared across beats: winding in Beat 1 feeds the
energy used later, Beat 2 syncs its teaching sandbox from the real spring, and the watch keeps its
ticks across the later sections.

Screenshots: `docs/verification/w03/screenshots/` (desktop full page, mobile full page, section
captures). Interaction evidence: `docs/verification/w03/interaction-evidence.md`.

## Scientific verification

- `npm run test`: **54 passed** across 3 files, including 34 engine tests aligned to the W01 test
  plan IDs (T-N01..N14, T-K01..K06, T-S01..S13 where applicable, T-O01..O09, T-E01..E03,
  T-C01..C04, T-F01..F05).
- Verification fixtures checked: nominal beat table, drift 3.456 s/day, stiffness 1.04 →
  2.54951 Hz.
- Full 52 h wind verified: 936,000 beats, budget ends at 0 and stops.
- Browser: `npm run test:e2e`: **28 passed**, zero console errors. Frame-rate independence and
  pause/resume also exercised in browser tests.
- Exact numerical checks are distinguished from educational-model checks in
  `docs/verification/w03/scientific-tests.md`.

## Educational quality

- Five target concepts are each tied to a manipulation and a visible consequence.
- Language stays conversational; no watchmaking term appears without a nearby drawing or gloss;
  no algebra, formulas or professional terminology in the visitor path.
- Writing examples: "Turning the crown winds the mainspring tighter around its arbor. A ratchet
  wheel and a click let it turn one way only"; "With nothing in the way, the whole spring goes at
  once"; "The fork drops into the next tooth and stops it again".
- No teenagers participated in W03. The structured expert walkthrough, protocol and honest gaps
  are in `docs/verification/w03/learning-evaluation.md`.

## Design quality

- Direction: refined Notebook with Museum role colours and dark escapement/release stages,
  Playground directness and touch sizing. Recorded in `DESIGN.md`; rejected directions archived.
- Two real screenshot-driven refinement cycles fixed incorrect SVG fills, detached catch geometry,
  label collisions, hidden headings under the sticky bar, a contradictory watch status, stale
  sandbox energy and low-contrast impulse buttons. Full table in `visual-review.md`.
- Remaining weaknesses: dense cutaway on phones; schematic rather than traced pallet contact;
  release lever lacks continuous drag-stroke feel.

## Accessibility and performance

- All controls have accessible names; interactive SVG elements use slider roles, labels and
  value attributes; status changes use polite live regions; focus-visible ring is explicit.
- Measured contrast ratios (tokens): 13.00 ink/paper, 7.10 body/paper, 5.39 impulse button,
  5.91 focus ring. Details in `interaction-evidence.md`.
- Measured performance while running (desktop Chrome, dev build, 3 s): 181 frames,
  16.67 ms average interval, worst gap 17.4 ms, zero long tasks, 531 DOM nodes,
  experience bundle 107.4 kB JS / 38.7 kB gzip.
- Not tested: screen reader software end-to-end, physical touch devices, low-end hardware, full
  automated a11y audit. No unsupported claims are made.

## Gate decision

**PASS.** A reusable production engine exists and is verified; the flagship is a single connected
playable experience with real interactions; it visibly exceeds the W02 notebook prototype; all
automated checks pass. Limitations are documented above and in the verification files. W04 has
not been started.
