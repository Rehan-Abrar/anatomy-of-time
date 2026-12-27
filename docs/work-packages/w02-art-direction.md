# W02 — Art Direction, Editorial Voice and Playable Website Prototypes

Status: **complete, awaiting owner direction choice**. Branch `phase/w02-art-direction`
(stacked on `phase/w01-scientific-discovery`). No production chapter has been built and
`DESIGN.md` has not been finalised.

## Objective

Turn the approved W01 scientific and educational foundation into three genuinely different,
browser-rendered prototype directions for The Anatomy of Time, so the owner can choose a visual
and interaction identity on the evidence of working pages rather than mood boards — while
establishing the editorial voice for all future visitor-facing copy.

## Scope

| # | Task | Deliverable |
|---|---|---|
| A | Editorial voice | `docs/product/editorial-voice.md`; Humanizer skill integrated (revision `772ddef05eac`, MIT) |
| B | Skill orchestration | Humanizer register/routing/conflict records, router and `AGENTS.md` updates |
| C | Shared simulation layer | `src/prototypes/shared/model.ts`, `ui.ts`, `svg.ts`, `proto-bar.css` |
| D | Direction A prototype | `/prototypes/notebook/` — five scenes |
| E | Direction B prototype | `/prototypes/museum/` — five scenes |
| F | Direction C prototype | `/prototypes/playground/` — five scenes |
| G | Dev-only index | `/prototypes/index.html` linking the three directions |
| H | Design review and refinement | Two documented cycles per direction with real screenshots |
| I | Responsive, interaction and copy verification | Playwright e2e, five-width overflow measurement, evidence images and logs |
| J | Comparison and recommendation | `docs/verification/w02/comparison.md`, per-direction design docs, this report |

## Direction requirements (all met)

Each direction renders in a real browser, is built from the shared simulation layer, and covers
the same five comparable scenes:

1. **Opening, stopped watch** — dial at 10:08; a control opens the movement.
2. **Wind the spring** — crown drag, keyboard stepping, incremental winding, clamping at 100%,
   reset.
3. **Gear-ratio experiment** — driver 20 teeth, driven 10 / 20 / 40 teeth, driven turns
   `-20/teeth`, opposite direction.
4. **Escapement and rhythm** — run/pause, step one beat, reset, push toggle, catch toggle;
   catch removed → no tick and free-spin message.
5. **Continuation preview** — specified but unbuilt chapters, explicitly marked as not built.

## Hard constraints honoured

- Vanilla TypeScript + Vite 8, strict mode, semantic HTML, custom CSS, native SVG, Pointer Events.
- No React, Tailwind, shadcn, additional animation runtime, backend or database.
- Simulation is authoritative; rendering, CSS and motion read from model state.
- No fabricated mechanical geometry or physical constants; the shared model carries a single
  nominal summary and discloses its approximations.
- Colour is always paired with a label or shape in all three directions.
- Skills never committed; the external library stays outside the repository.

## Deliberate prototype-only simplifications

- **Energy scaling:** the prototype winding model uses a scaled beat cost of `1/600` energy units
  per beat **for demonstration only**, not the production `1/936000`-of-typical-52 h work-per-beat
  figure, so a visitor can watch energy drain within a few seconds of running. The production
  simulation contract remains unchanged.
- **Escapement stepping:** equal 12° net half-steps (24° per oscillation, 30 beats per escape-wheel
  revolution). Recoil is omitted. This matches the W01 educational approximation.
- **Drawings:** schematic per-mesh gear geometry, not a mesh-compatible module; labels and
  arrows are illustrative, not scale CAD.
- **Continuation scenes:** specified later chapters are represented by copy and cards only.

## Verification gates

- `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`,
  `npm run test:e2e` — all pass (logs in `docs/verification/w02/logs/`).
- Visual review with real browser screenshots at 1440×900 and 390×844 per direction, plus five
  viewport widths measured for horizontal overflow.
- Copy reviewed with the Humanizer pass and recorded in `docs/verification/w02/completion-report.md`.

## Out of scope

- Finalising `DESIGN.md` (owner decision pending).
- Building the production chapters, repair workshop, audio design or 3D/model pipeline (W03+).
- Expanding the research pack.

## Risks

- Three parallel directions create maintenance surface until one is chosen; prototypes are isolated
  under `src/prototypes/` and `prototypes/` so the chosen direction can be promoted and the rest
  archived.
- Stacked branch depends on `phase/w01-scientific-discovery`; merge order must be W01 then W02.

## Follow-up action

Owner selects a direction (recommendation: Direction A with two borrowings from B). W03 must not
start until a direction is confirmed.
