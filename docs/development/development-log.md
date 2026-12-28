# Development Log

## 2026-12-27 — W00 foundation

- Reused existing checkout at `D:/Projects/Explorable` (valid remote, on `main`), created branch
  `phase/w00-foundation`.
- Environment verified: Node v24.12.0, npm 11.6.2, git 2.52.0, gh 2.89.0 authenticated, Python
  3.14.2, Blender 5.3.1 at `D:/Program Files/blender.exe`, Chrome installed.
- Inventoried 12 existing Geekistan skill collections; acquired threejs-skills, gsap-skills,
  blender-skill (shallow clones) with recorded revision SHAs and MIT licences.
- Scaffolded Vite 8 vanilla-ts in a temp directory and integrated infrastructure, preserving the
  existing README, MIT licence and `.gitignore`.
- Installed three, gsap, and dev tooling; configured strict TypeScript, ESLint, Prettier, Vitest,
  Playwright (system Chrome).
- Set dev port 5180 / preview 4180; production base `/anatomy-of-time/`.
- Authored governance and skill docs; created `skill-router` project skill and custom-skill
  proposals.
- Added smoke-test page with a pure gear-ratio simulation helper and unit/browser tests.
- Added GitHub Actions Pages deploy workflow.

## 2026-12-27 — W01 research integration and scientific specification

- Reused W00 foundation `a0c0ba8`; created branch `phase/w01-scientific-discovery` (no PR #1
  merge).
- Extracted `anatomy-of-time-research-v2.zip` to a temp directory outside the repo; verified 20
  files (16 MD + 4 JSON), no empty/executable files, all JSON valid.
- Integrated research verbatim into `docs/research/horology/` (with `PACK-README.md`) and
  `reference-data/`; ignored the ZIP in `.gitignore`, added both research directories to
  `.prettierignore`.
- Read all 16 Markdown documents and 4 datasets; independently recomputed gear ratios, speeds,
  frequency, budget and all fixture cases (all PASS).
- Documented conflicts (46/52 h reserve, "second wheel" naming, 2014 vs 2025 position numbers,
  non-mesh-compatible modules, blank manual pages) and 14 unresolved evidence gaps.
- Authored product specs: audience profile, learning objectives, visitor journey, 8 chapter
  specifications, 21 interaction contracts, scope priorities.
- Authored architecture specs: mechanical model, simulation contract, component & geometry
  specification (42-part register, 18 measurement rows), scientific test plan (planned tests marked).
- Created project skills `horology`, `explorable-pedagogy`, `simulation-engineering`,
  `mechanical-illustration`; updated router, inventory, routing matrix and skill proposals.
- Updated AGENTS.md, PRODUCT.md, ARCHITECTURE.md, DESIGN.md and added research provenance.
- No simulation code, assets, art direction or chapter UI produced; W02 not started.

## W02 — Art direction, editorial voice and playable prototypes

- Branch `phase/w02-art-direction` from `phase/w01-scientific-discovery`.
- Integrated the `humanizer` external skill (MIT, `772ddef05eac`) as the primary editorial pass;
  wrote `docs/product/editorial-voice.md`.
- Built three browser-rendered directions (notebook, museum, playground) on one shared prototype
  simulation layer, each with five comparable scenes and a dev-only index.
- Two documented refinement cycles per direction with real screenshots; 19 e2e tests and 20 unit
  tests pass; no horizontal overflow at 1920/1440/1280/768/390 px.
- `DESIGN.md` left provisional pending the owner's direction choice. W03 not started.

## W03 — Production mechanical engine and flagship experience

- Branch `phase/w03-mechanical-engine` from `phase/w02-art-direction` (`479f54b`).
- Replaced prototype-only simulation with `src/simulation/` engine; 34 engine tests (54 unit
  tests total) mapped to the W01 scientific test plan.
- Built flagship experience at `/experience/` with six connected beats, procedural SVG
  illustrations, direct manipulation, optional Web Audio ticks and GSAP editorial reveals only.
- Adopted refined Notebook direction in `DESIGN.md`; archived rejected directions.
- 28 browser tests pass, no console errors, no overflow at 1920/1440/1280/768/390.
- Measured ~60 fps, zero long tasks while running. No participants in W03 — expert walkthrough
  and evaluation protocol recorded; real user testing remains.

## W04 — Mechanical illustration, asset production and visual craftsmanship

- Branch `phase/w04-mechanical-assets` from `phase/w03-mechanical-engine` (`27c1707`).
- Built reusable procedural SVG geometry, component and scene library under `src/illustrations/`.
- Replaced the opening graphic with an interactive watch: wind the crown, open the case, inspect
  the barrel and movement.
- Rebuilt winding (barrel, ratchet, click, deforming spring), release wheel, escapement with
  5-step sequence, breathing balance/hairspring and connected movement.
- Added inspection controls to the complete movement and focused mobile views.
- Added continuous-pull release lever with threshold, cancellation and keyboard alternative.
- Added bounded 2.5D layered SVG spatial prototype at `/prototypes/spatial/`; retained as a
  prototype pending user testing, not promoted into the flagship route.
- Corrected terminology (oscillation vs beat, 2.50 osc/s, 12° average step) and updated
  visitor-facing status copy.
- Two screenshot-driven refinement cycles recorded in `docs/verification/w04/asset-review.md`.
- Verification and completion evidence in `docs/verification/w04/`; W05 not started.

## W05 — Production website, complete learning journey and editorial experience

- Branch `phase/w05-editorial-website` from `phase/w04-mechanical-assets` (`d84fa71`).
- Recovered an interrupted session: the production root, gear chapter, repair challenge,
  navigation and W05 stylesheet already existed uncommitted. Preserved and finished them.
- Root `index.html` is now the full eight-chapter publication; `/experience/` redirects to it.
- Added chapter 03 gear chapter: draggable gear playground with switchable driven sizes and live
  ratio, compound wheel-and-pinion scene, four-stage train explorer, optional 4,400:1 disclosure.
- Added chapter 08 diagnostic repair challenge and the finale panel.
- Added chapter navigation with active state, reading progress, deep links and next-chapter links.
- Fixed the compound gear transform bug (wheels rendered at the SVG origin), re-seated the meshing
  geometry, tightened the gear stage viewBox, and moved the dial "small seconds" label clear of
  the tick ring.
- Fixed the production build: removed the directory canonical link and taught `vite preview` the
  GitHub Pages base.
- Verification: typecheck, lint, format, 54 unit tests, 41 browser tests, build and the
  `/anatomy-of-time/` preview all pass; no horizontal overflow at 1920/1440/1280/768/390;
  ~60 fps with no long tasks.
- Evidence in `docs/verification/w05/`. See `docs/work-packages/w05-progress.md` for the checkpoint.
- W06 not started.

## W07 — The watchmaker's workshop and the running finale

- Branch `phase/w07-repair-workshop` from `phase/w06-interactive-experiments` (`a8fff2d`).
- Replaced the single chapter 08 diagnostic with four isolated fault cases on separate
  `WatchEngine` sessions: out of energy, broken link (coupling out of mesh), missing push
  (impulse lever lifted) and racing the clock (rim weights set too wide, slow balance).
- Each case is diagnosed from live readings, state-derived symptoms, projected daily drift and
  the movement itself; success comes only from engine state held for a sustained simulated
  window, not from the click that made the change.
- Direct manipulation with pointer capture and button or arrow-key equivalents for the crown,
  the coupling, the impulse lever and the rim weights; three-level optional hints; reset and
  case switching keep each session isolated.
- New finale: the restored watch running with selectable parts, a GSAP energy path, pause and a
  non-hacking crown setting control that keeps the small seconds stepping.
- New original SVG scenes in `src/illustrations/scenes/w07.ts` and styles in
  `src/experience/w07.css` on the existing Watchmaker's Notebook tokens; focused mobile
  viewBox per case with label sizing that holds on-screen size at any zoom.
- Humanizer-style editorial pass on all new copy; two recorded visual refinement cycles in
  `docs/verification/w07/visual-review.md`.
- Stabilised the flaky prototype crown-drag test by scrolling the control into view before
  measuring it (`--repeat-each=10`: 30/30).
- Verification: typecheck, lint, format, 72 unit tests, 63 browser tests, build and the
  `/anatomy-of-time/` production preview all pass; no overflow or console errors at
  1920/1440/1280/768/390; 60.1–60.2 fps in the workshop and the finale.
- Evidence in `docs/verification/w07/`; checkpoint in `docs/work-packages/w07-progress.md`.
- W08 not started.

## W08–W09 — Final integration, polish and independent audit

- Branch `phase/w08-w09-final-polish` from `phase/w07-repair-workshop` (`3e4aa1c`).
- Closed the mandatory W07 findings: corrected the workshop heading; replaced "half a tooth"
  with "half the distance from one tooth to the next"; rebuilt the finale on the W04
  assembled-movement illustration library with a new complete-movement framing; aligned the
  calibration tolerance with the "minute or two a day" feedback; added repaired titles and
  labels; fixed the friction wording; improved mobile nav and workshop layout.
- Full editorial pass across visitor-facing copy (jargon reduced, true escapement causality and
  mechanical claims preserved); recorded in `docs/verification/w08-w09/editorial-audit.md`.
- Independent anti-slop review completed; high findings (finale label contrast and fine-print
  size) fixed, medium findings (escape-wheel preview disc, empty-spring button style) fixed.
- Render work for the workshop and finale is gated to sections near the viewport; deep links
  realign after illustration injection; browser tests made state-based with a 90 s timeout for
  the simulated workshop.
- Verification: typecheck, lint, format, 73 unit tests, 63 browser tests, build and six-viewport
  capture pass; 0 console errors and 0 horizontal overflow; 88 screenshots plus report.
- Evidence and before/after comparisons in `docs/verification/w08-w09/`.
- W10–W11 not started.
