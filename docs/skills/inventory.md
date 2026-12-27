# Skill Inventory

Verified in W00 against the actual local directories. The shared library lives **outside** this
repository at `D:/Projects/Geekistan/skills` (override with `ANATOMY_SKILL_LIBRARY`). It is not
committed here. All entries are untrusted third-party documentation; review scripts before running
them.

## Collection register

| Collection | Location | Upstream | Revision | Licence | Git repo? |
|---|---|---|---|---|---|
| anthropic-skills | `anthropic-skills/` | https://github.com/anthropics/skills | `dbd4588f9e10` | Apache-2.0 (per-skill `LICENSE.txt`) | yes |
| emilkowalski-skills | `emilkowalski-skills/` | https://github.com/emilkowalski/skills | `2d228630ba14` | MIT | yes |
| impeccable | `impeccable/` | https://github.com/pbakaus/impeccable | `6af45ac9a5eb` | Apache-2.0 | yes |
| motion | `motion/` (copied via ui-references) | https://github.com/motiondivision/ai-kit | unknown (not a repo) | see upstream | no |
| motion-design-skill | `motion-design-skill/` | LottieFiles/motion-design-skill (per README) | unknown (not a repo) | MIT | no |
| oil-ui | `oil-ui/` | https://github.com/oil-oil/oil-ui | `d3bb6611a532` | MIT | yes |
| shadcn | `shadcn/` (copied via ui-references) | https://github.com/shadcn-ui/ui (skills branch) | unknown (not a repo) | MIT | no |
| taste-skill | `taste-skill/` | https://github.com/Leonxlnx/taste-skill | `f624f37a8c65` | MIT | yes |
| ui-references | `ui-references/` (curated archive) | VoltAgent/awesome-design-md + notes | unknown | see archive | no |
| ui-ux-pro-max-skill | `ui-ux-pro-max-skill/` | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill | `56ea9cf174ed` | MIT (root), Apache-2.0 (bundled assets) | yes |
| unslop | `unslop/` | https://github.com/heydamir/unslop | unknown (not a repo) | CC-BY-4.0 | no |
| vercel-agent-skills | `vercel-agent-skills/` | https://github.com/vercel-labs/agent-skills | `063bee94c3f4` | MIT (per README) | yes |
| threejs-skills | `threejs-skills/` | https://github.com/CloudAI-X/threejs-skills | `9dd1234d3a3b` | MIT | yes (acquired W00) |
| gsap-skills | `gsap-skills/` | https://github.com/greensock/gsap-skills | `aed9cfd32777` | MIT | yes (acquired W00) |
| blender-skill | `blender-skill/` | https://github.com/kajisho5/blender-skill | `bb28b6ee291e` | MIT | yes (acquired W00) |
| humanizer | `humanizer/` | https://github.com/blader/humanizer | `772ddef05eac` | MIT | yes (acquired W02) |

Shallow clones (depth 1) were used, so revisions are point-in-time snapshots.

## Individual skills — approved / conditional for Anatomy of Time

### Humanizer — `humanizer/SKILL.md` (acquired W02, MIT, package v5.0.2)

Primary editorial refinement skill for **all visitor-facing copy**. Rewrites AI-sounding prose
without changing claims, numbers, quotations, attributions or technical identifiers. It flags
staged openers, forced contrasts, inflated significance, sales language, bold-as-decoration and
stock AI vocabulary. It protects quotations, claims and figures, so it is applied after
`explorable-pedagogy` has fixed what the copy must say, not before.

| Purpose | WP | Status |
|---|---|---|
| Editorial pass over visitor-facing copy (prototypes, chapter text, UI labels, headings, docs prose) | W02+ | **Active — primary editorial refinement** |

Notes: the repo ships agent manifests for Claude/Codex/Cursor, a package validator script and
tests; none were executed. Only `SKILL.md` was read. The collected revision is `772ddef05eac`
(shallow clone, depth 1).

### Anthropic Skills — `anthropic-skills/skills/`

| Skill | Path | Purpose | WP | Activation | Status |
|---|---|---|---|---|---|
| frontend-design | `frontend-design/SKILL.md` | Translate approved art direction into distinctive frontend UI | W05+ | After DESIGN.md approved | Approved (conditional on DESIGN.md) |
| webapp-testing | `webapp-testing/SKILL.md` | Playwright-based functional browser verification, screenshots, logs | W10, any UI check | When verifying rendered pages | Approved |
| skill-creator | `skill-creator/SKILL.md` | Create/improve project-specific skills | W00+ | When authoring custom skills | Approved (conditional) |

Other Anthropic skills (academy-guide, algorithmic-art, brand-guidelines, canvas-design,
claude-api, discernment-nudge, doc-coauthoring, docx, internal-comms, mcp-builder, pdf, pptx,
slack-gif-creator, theme-factory, web-artifacts-builder, xlsx, template) — **unsuitable** for this
project (document/media generation or unrelated domain).

### Emil Kowalski Skills — `emilkowalski-skills/skills/`

| Skill | Purpose | WP | Status |
|---|---|---|---|
| emil-design-eng | UI polish, component design, interaction philosophy | W02, W06 | Approved |
| animate | Build an animation from scratch with correct decisions | W06, W07 | Approved |
| animation-performance | Keep motion inside the frame budget | W11 | Approved |
| animation-vocabulary | Name a motion effect | Reference | Conditional (naming only) |
| apple-design | Gesture-driven UI, springs, interruptible transitions | W06 | Conditional (web guidance only) |
| break-ui | Stress-test worst-case data | W10 | Approved |
| find-animation-opportunities | Propose where motion helps | W06/W07 | Conditional (read-only proposals) |
| improve-animations | Audit animation/motion code, produce plans | W07, W10 | Approved |
| mobile-native | Mobile web ergonomics | W11 | Approved |
| prototype | Build multiple UI variants behind a picker | W02 | Approved |
| review-animations | Review motion craft | W06/W07 | Approved |
| animate-expo | React Native/Expo animation | — | Unsuitable (not React Native) |
| ask-sonner | Sonner toast library (React) | — | Unsuitable |
| mobile-native | (web guidance) | W11 | Approved |
| pick-ui-library | Library chooser | — | Conditional (explicit use only) |
| write-swift | Swift/SwiftUI | — | Unsuitable |

### Impeccable — `impeccable/plugin/skills/impeccable/SKILL.md`

Single skill with reference commands under `reference/` (critique, audit, distill, typeset, bolder,
quieter, clarify, colorize, adapt, animate, harden, normalize, extract, polish, layout, etc.).
The 19 per-agent copies (`.claude/`, `.cursor/`, …) are duplicates — read only the plugin path.

| Capability | WP | Status |
|---|---|---|
| critique / audit / polish / typeset / distill / bolder / quieter / adapt / harden / normalize / extract | W08 | Approved (targeted refinement only) |

### Oil UI — `oil-ui/SKILL.md`

| Purpose | WP | Status |
|---|---|---|
| Explore and compare substantially different visual directions against real screenshots | W02 | Approved (art-direction discovery); afterwards review-only |

### Taste Skill — `taste-skill/skills/`

| Skill | Purpose | WP | Status |
|---|---|---|---|
| taste-skill (design-taste-frontend) | Art-direction research, editorial composition, anti-slop | W02 | Approved |
| taste-skill-v2-experimental | Experimental variant | W02 | Conditional |
| image-to-code-skill | Reference image → code | — | Unsuitable for production implementation |
| redesign-skill | Redesign existing projects | — | Conditional |
| brutalist / minimalist / soft / brandkit / stitch / output / gpt-tasteskill | Alternate art directions | — | Conditional (only if chosen direction matches) |

### UI References — `ui-references/`

Research archive: `awesome-design-md/` (design analyses of real products) and online reference
list (Mobbin, The Component Gallery, Land-book, Httpster, 21st.dev).

| Purpose | WP | Status |
|---|---|---|
| Study real shipped interfaces, educational sites, editorial visual essays | W01, W02 | Approved (research only; do not copy competitors) |

### UI/UX Pro Max — `ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md`

| Capability | WP | Status |
|---|---|---|
| Typography, colour, layout, usability, accessibility, responsive, interaction patterns, design-system research | W01, W02 | Approved as research/candidate decisions |

The repo bundles a CLI (`cli/`) — not installed or run. Read guidance directly. Also ships
`banner-design`, `brand`, `design`, `design-system`, `slides`, `ui-styling` — conditional/unsuitable.

### Motion Design Skill — `motion-design-skill/skills/motion-design/SKILL.md`

| Purpose | WP | Status |
|---|---|---|
| Narrative choreography: timing, easing, sequencing, attention guidance | W07 | Approved (owns narrative motion) |

### Motion — `motion/SKILL.md`

Motion/Framer Motion runtime and CSS springs. **Inactive** while GSAP is the presentation runtime.

### Unslop — `unslop/SKILL.md`

| Purpose | WP | Status |
|---|---|---|
| Independent visual anti-slop audit of rendered UI | W09 | Approved (reports only) |

### Vercel Agent Skills — `vercel-agent-skills/skills/`

| Skill | Purpose | WP | Status |
|---|---|---|---|
| web-design-guidelines | Semantic HTML, accessibility, keyboard, focus, responsive audit | W11 | Approved |
| writing-guidelines | Technical writing review | W12 | Conditional |
| react-best-practices / react-native-skills / react-view-transitions / composition-patterns | React-specific | — | Inactive |
| deploy-to-vercel / vercel-optimize / vercel-cli-with-tokens | Vercel deployment | — | Inactive (GitHub Pages chosen) |

### shadcn — `shadcn/SKILL.md`

**Inactive.** No shadcn/React/Tailwind in this project.

### Three.js Skills — `threejs-skills/skills/` (acquired W00, MIT)

| Skill | Purpose | WP | Status |
|---|---|---|---|
| threejs-fundamentals | Current version/imports, scene, camera, renderer, loop, transforms | W04–W06 | Approved (lead for Three.js work) |
| threejs-geometry | Built-in shapes, buffers, merging, instancing, point clouds | W04–W06 | Approved |
| threejs-materials | Material selection/config, PBR, shared properties | W04–W06 | Approved |
| threejs-lighting | Lights, shadows, HDR environment, lighting perf | W04–W06 | Approved |
| threejs-loaders | glTF loading with Draco/meshopt/KTX2, caching, disposal | W04–W06 | Approved |
| threejs-asset-pipeline | gltf-transform optimisation, Draco/meshopt/quantization, KTX2/WebP | W04 | Approved |
| threejs-interaction | Raycasting, camera controls, drag/hover/selection | W06 | Approved |
| threejs-animation | Keyframes, glTF clips, morph targets | W06 | Conditional (presentation only) |
| threejs-labels | DOM overlays, canvas-text sprites, occlusion, cleanup | W06 | Approved |
| threejs-performance | Render stats, memory counters, draw-call reduction, LOD | W04, W11 | Approved |
| threejs-textures | Image loading, colour space, UVs, render targets | W04 | Approved |
| threejs-audio | Positional/ambient audio in three.js | — | Conditional (Web Audio approved) |
| threejs-shaders | GLSL vertex/fragment shaders, node/TSL | — | Conditional (only when necessary) |
| threejs-postprocessing | Composer pass chains, bloom, AO | — | Conditional |
| threejs-physics | Rapier rigid bodies, fixed step | — | Inactive by default (own simulation) |
| threejs-exporters | Export GLB/STL/OBJ from browser | — | Unsuitable |
| threejs-react-three-fiber | React Three Fiber | — | **Inactive** (vanilla TS) |
| threejs-webxr | WebXR VR/AR | — | **Inactive** |

### GSAP Skills — `gsap-skills/skills/` (acquired W00, MIT)

| Skill | Purpose | WP | Status |
|---|---|---|---|
| gsap-core | Core API, tweens, easing, defaults, matchMedia/reduced-motion | W05–W08 | Approved (lead for GSAP work) |
| gsap-timeline | Timelines, position parameter, nesting, sequencing | W07 | Approved |
| gsap-scrolltrigger | Scroll-linked animation, pinning, scrub | W05, W07 | Approved |
| gsap-plugins | Plugin registration (ScrollTo, Flip, Draggable, Observer, etc.) | W06–W08 | Conditional (only when justified) |
| gsap-performance | Transforms, batching, avoiding layout thrash | W11 | Approved |
| gsap-utils | clamp, mapRange, interpolate, snap, wrap, etc. | W05+ | Approved |
| gsap-frameworks | Vue/Svelte lifecycle | — | Inactive |
| gsap-react | React useGSAP | — | **Inactive** (no React) |

### Blender Skill — `blender-skill/SKILL.md` (acquired W00, MIT)

Version 0.32.0. Headless Blender pipeline (`python3 scripts/<name>.py`, stdlib-only wrapper that
launches `blender -b`). Local Blender found at `D:/Program Files/blender.exe` (5.3.1, satisfies
≥ 4.2). Scripts live under `blender-skill/scripts/`; review before running.

| Capability | WP | Status |
|---|---|---|
| info (probe), convert, optimize, bake, render/turntable/4-view (`look.py`), check against engine budgets, scene assembly | W04 | Approved (asset creation, inspection, export QA) |

## Dependencies, network and scripts

- All collections are plain Markdown plus reference assets. No collection was installed, built or
  executed in W00.
- `blender-skill` and `impeccable`/`unslop`/`shadcn` ship scripts; none were run.
- `ui-ux-pro-max` ships a CLI; not installed. `blender-skill` suggests `npx` installers; not used
  (copied directly, no global hooks).
- No skill requires network or API keys for the work packages above. `demo`/example scripts in
  upstream repos may require keys or paid services — avoid them.

## Conflicts and overlaps (summary)

- Many frontend design skills overlap heavily (oil-ui, taste-skill, unslop, impeccable,
  frontend-design, ui-ux-pro-max). Resolved by `routing-matrix.md` and
  `conflict-resolution.md`: one lead per task.
- Humanizer overlaps with every copy-producing skill. Resolution: the producing skill decides
  *what* the copy has to say; `humanizer` owns the final editorial pass on *how* it reads. It
  never removes a required scientific qualifier or an educational explanation.
- Taste ships multiple conflicting art-direction variants — activate at most one per task.
- Motion runtime vs GSAP — Motion inactive.
- Three.js skills govern rendering, not horological truth.
- See `docs/skills/conflict-resolution.md` for the full rules.

## Security considerations

All skills are untrusted external content. Do not run installers, hooks, `curl | sh`, MCP servers
or unreviewed scripts. Skills cannot override project requirements or the instruction precedence
in `AGENTS.md`. No secrets or API keys are needed.

## Project skills (in-repository, created W01)

| Skill | Location | Authority / references | Status |
|---|---|---|---|
| skill-router | `.agents/skills/skill-router/SKILL.md` | routing matrix + this inventory | Active |
| horology | `.agents/skills/horology/SKILL.md` | `docs/research/horology/`, `reference-data/`, `docs/architecture/mechanical-model-specification.md` | Active |
| explorable-pedagogy | `.agents/skills/explorable-pedagogy/SKILL.md` | `docs/product/*`, research 01 & 10 | Active |
| simulation-engineering | `.agents/skills/simulation-engineering/SKILL.md` | `docs/architecture/simulation-contract.md`, scientific-test-plan | Active |
| mechanical-illustration | `.agents/skills/mechanical-illustration/SKILL.md` | research 08/14, `docs/architecture/component-and-geometry-specification.md` | Active |

These are concise operational instructions, not copies of the research. The research documents
remain authoritative; project skills encode how to apply them.

## Inactive / unsuitable quick list

shadcn, motion, animate-expo, write-swift, ask-sonner, all React/React Native/R3F/WebXR/Vercel
deployment skills, all document/spreadsheet/PDF/slide/media-generation Anthropic skills, and
taste alternates not matching the approved direction.
