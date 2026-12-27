# W01 Completion Report

## A. Repository

- **Local path**: `D:/Projects/Explorable`
- **Branch**: `phase/w01-scientific-discovery` (created from W00 foundation `a0c0ba8`; PR #1 not merged)
- **Foundation verified**: commit `a0c0ba8` present at branch point
- **HEAD**: see `git log` after commits
- **Working tree**: clean (archive ignored, not committed)
- **Commits**: research integration, specifications, project skills, verification evidence
- **Draft PR**: created after push (base `main`, do not auto-merge)

## B. Research integration

- Extracted **20 files** (16 Markdown = 15 numbered docs + README, 4 JSON) to a temp dir outside
  the repo; verified no empty files, no executables, no filename conflicts.
- **All 16 Markdown and 4 JSON read completely.**
- JSON datasets validated: `calibre-6498-1.json`, `verification-cases.json`,
  `measurement-table-6498-1.json` (18 rows), `eta-part-crosswalk.json` (42 parts).
- Integrated verbatim to `docs/research/horology/` (with `PACK-README.md`) and `reference-data/`;
  project `README.md` preserved; ZIP ignored via `.gitignore`; research dirs excluded from Prettier.
- Missing files: none from the expected archive.
- Conflicts identified and resolved/documented: 46 h min vs 52 h typical; "second wheel" naming;
  2014 vs 2025 position numbering; non-mesh-compatible module estimates; blank manual pages and
  unsupplied hand-fitting drawing; README file-count convention. No unsupported silent choice.
- Provenance recorded in `docs/provenance/research-provenance.md`; evidence review in
  `docs/verification/w01/research-integration-report.md`.

## C. Scientific understanding (own words)

- **Energy source:** the visitor winds the crown. Through the stem, winding pinion/sliding pinion
  clutch, crown wheel (35 T) and ratchet wheel (56 T), the **barrel arbor** is rotated relative to
  the **barrel drum**, tightening the mainspring strip inside the barrel. The click is a one-way
  catch that holds the arbor so the wound spring cannot turn it back. Pulling the crown swaps the
  sliding pinion into the setting wheels, so the same crown sets the hands instead — without
  stopping the balance, train or seconds (non-hacking).
- **Energy path to the escapement:** the spring drives the barrel drum's 88 teeth into the centre
  pinion (12 T). The centre wheel (80 T) drives the third pinion (10 T), the third wheel (60 T) the
  fourth pinion (8 T), and the fourth wheel (70 T) the escape pinion (7 T). Each wheel and its
  pinion share a shaft and angle; four external meshes reverse direction alternately, giving 4400:1
  overall barrel-to-escape speed multiplication: barrel 1/440 rpm, centre 1/60 rpm (1 rev/h),
  third 2/15 rpm, fourth 1 rpm, escape 10 rpm average.
- **How the oscillator controls release:** the escape wheel has 15 teeth (24° pitch) and is held
  locked by one of two pallet stones on the pallet fork. The balance wheel + hairspring is a
  separate oscillator whose frequency is set by stiffness and inertia (2.5 Hz = 5 beats/s). Twice
  per oscillation a roller jewel on the balance staff engages the fork: unlock, impulse, drop, and
  relock on the opposite pallet. So the wheel advances 12° net per beat (24° per full oscillation,
  30 beats per revolution) — it steps instead of spinning, and the rhythm determines when.
- **How the escapement maintains oscillation:** on each release the driving torque pushes the
  pallet fork, which pushes the roller jewel near the balance centre, giving the balance a small
  impulse that replaces the energy lost to damping. Without impulses the amplitude decays and the
  train stops; the escapement does not create energy, it returns a little of the train's energy
  to the oscillator.
- **Hands:** the fourth-wheel shaft carries the small-seconds hand (offset at 6 o'clock). On the
  centre shaft, a friction-coupled cannon pinion (12 T) drives the minute wheel (36 T) and its
  coaxial pinion (10 T) into the hour wheel (40 T): (36/12)(40/10) = 12:1, so the hour hand turns
  once per twelve minute-hand turns. Each beat adds 0.2 s; five beats per second step the seconds
  hand five times per second, and the displayed time comes from counted events, not the clock.

## D. Scientific verification

**Verified in W01 (recomputed independently from the fixtures; all PASS):**

- Train ratios 88/12, 8, 7.5, 10 → overall **4400:1**; centre→fourth 60; centre→escape 600.
- Speeds: escape 10 rpm, fourth 1 rpm, third 2/15 rpm, centre 1/60 rpm, barrel 1/440 rpm.
- 2.5 Hz → 5 beats/s → 18,000 vph; 0.4 s cycle, 0.2 s beat; escape 12° per beat average,
  30 beats per revolution; motion works 12:1.
- Budget 52 h = **936,000 beats**; work per beat 1.0683760683760685e-6; full-budget revolutions
  (escape 31,200, fourth 3,120, centre 52, barrel 7.090909).
- Oscillator κ/I = (5π)² = 246.74011002723395 s⁻²; stiffness 1.04 → 2.5495097568 Hz;
  2.5001 Hz → +3.456 s/day.
- All 6 nominal fixture cases (1 s … 187,200 s) matched within relative tolerance 1e-9.
- Measurement table: 16/16 reported module rows internally consistent (≤0.0005 mm); 42 crosswalk
  entries with unique IDs and verified key mappings.

**Not verified (planned simulation tests, not executed):** all state, kinematics, oscillator,
escapement, crown-mode, fault and browser integration tests T-K*/T-S*/T-O*/T-E*/T-C*/T-F*/T-B* in
`docs/architecture/scientific-test-plan.md`. No full simulation exists yet. See
`docs/verification/w01/calculation-verification.md`.

## E. Educational experience

- **Audience:** teenagers 13–18, no watchmaking vocabulary, no assumed algebra; 13-year-old can
  finish, 18-year-old still curious via optional detail.
- **Learning objectives:** 8 visitor objectives L1–L8 (winding storage, free spring limits, gear
  transmission, escapement control, balance rhythm, hairspring vs mainspring, rhythm → hands,
  diagnosing stop/rate faults).
- **Chapter sequence:** 8 chapters confirmed from the storyboard — stopped watch (35 s),
  wind it up (75 s), tiny turns bigger (65 s), the gate (90 s), find the rhythm (80 s), keep it
  going (65 s), fix the watch (95 s), it ticks (45 s).
- **Engagement estimate:** 550 s ≈ 9 min 10 s default; 10–15 min with optional depth (estimate,
  not measured).
- **Core interactions:** 21 contracts (CH01-01 … CH08-03) each with all required fields; default
  journey includes winding, uncontrolled release, click, gear pair, real train, hands, escapement
  stepper, unlocked sandbox, stiffness, inertia, compare, impulse feedback, restart, energy fault,
  rate fault, free exploration, clock comparison, optional non-hacking crown demo.
- **Optional advanced content:** formula panel, drift projection, detailed labels, layer/exploded
  inspection, measurement table; never required for progress.
- **Complexity removed/deferred:** recoil and safety-roller/draw detail from default, real
  servicing, torque curves, beat-error diagnostics, extra fault variants, automatic bridle,
  photorealistic timegrapher. Scope classified in `docs/product/scope-priorities.md`.

## F. Custom skills

- **Created (active):** `horology`, `explorable-pedagogy`, `simulation-engineering`,
  `mechanical-illustration` under `.agents/skills/`.
- **Reading requirements:** each skill points to authoritative research/specs; concise operational
  rules, not research copies.
- **Activation conditions:**
  - `horology` — any mechanical claim/calculation/animation/test; not pure styling.
  - `explorable-pedagogy` — chapter copy, interactions, learning objectives, audience review;
    not asset geometry/simulation internals.
  - `simulation-engineering` — simulation code and view/audio wiring; not visual design.
  - `mechanical-illustration` — SVG/Three.js/Blender geometry and illustration review; not
    non-mechanical UI.
- **Router changes:** `.agents/skills/skill-router/SKILL.md` now has a project-skills section
  with activate/do-not-activate rules, new task-type rows (educational, illustration, scientific
  verification), and precedence rules stating project domain skills outrank external skills on
  mechanical truth. `inventory.md`, `routing-matrix.md` and `custom-skill-proposals.md` updated.

## G. Implementation readiness

- **W02 art direction:** READY — audience/colour semantics, Chapter 01/04/08 prototype anchors,
  provisional palette, constraints in DESIGN.md. No direction finalised.
- **W03 simulation:** READY — authoritative state, units, sign conventions, event algorithm,
  constants, fault semantics, API, invariants and test IDs defined. Extends `src/simulation/`.
- **W04 assets:** READY — 42-part register, 18-row dimensions, coaxial groups, 7 layers, topology,
  unknowns and approximation strategy defined. No assets produced.
- **W05 frontend:** READY — architecture, chapter specs, content depth rules, accessibility,
  device/perf targets established.
- **W06 interactive experiments:** READY — 21 detailed interaction contracts with inputs,
  feedback, alternatives, acceptance tests.

## H. Outstanding questions

All tracked in `docs/verification/w01/unresolved-questions.md` (14 items). Summary of items that
would benefit from the research assistant (all optional, non-blocking):

- Exact pivot coordinates/centre distances, axial stack/hand-fitting heights, tooth profiles
  (IS 29), escapement contact/banking geometry (only if exact CAD/close-up fidelity is pursued).
- Measured mainspring torque curve and spring turns; physical oscillator inertia/stiffness/
  damping/amplitude; original microscope files; beat-error method.
- Accepted approximations: schematic mesh geometry, equal 12° half-steps, normalised budget and
  oscillator factors, virtual winding gain. None blocks the teen educational model.

## I. Regression verification

All commands were actually run in W01 (logs in `docs/verification/w01/logs/`):

| Command | Result | Status |
|---|---|---|
| `npm run typecheck` | exit 0 | **PASS** |
| `npm run lint` | exit 0 | **PASS** |
| `npm run format:check` | all matched files formatted | **PASS** |
| `npm run test` | 4/4 passed (1 file) | **PASS** |
| `npm run build` | built (6 modules), base path intact | **PASS** |
| `npm run test:e2e` | 3/3 passed | **PASS** |
| Research verbatim diff | no differences | **PASS** |
| ZIP ignored | `git check-ignore` confirms | **PASS** |

## J. Final classification

**PASS** — the archive was integrated verbatim and fully read, all fixture arithmetic was
independently verified and matched, conflicts and 14 unresolved gaps are documented without
fabrication, product and architecture contracts are complete, custom project skills and router
are active, and the W00 regression suite passes. No final art direction, simulation code, assets
or chapter UI were produced, and W02 was not started.
