---
name: skill-router
description: Route a task in the Anatomy of Time repository to one lead skill and up to two supporting skills from the external Geekistan skill library, then read only the selected SKILL.md files. Use at the start of any task that needs design, motion, rendering, asset, testing or review guidance, or whenever two skills could plausibly own the same decision.
---

# Anatomy of Time — Skill Router

This repository keeps its specialist skill library **outside** the repository, at
`D:/Projects/Geekistan/skills` by default. Override it with the environment variable
`ANATOMY_SKILL_LIBRARY` if the library lives elsewhere.

The router is deterministic. Every task gets **one lead skill** and **at most two supporting
skills**. Read only the `SKILL.md` files you select — never load the whole library into context.

## 1. Resolve the library path

```bash
SKILLS="${ANATOMY_SKILL_LIBRARY:-/d/Projects/Geekistan/skills}"
ls "$SKILLS"
```

If the path is missing, report it and continue with project documentation only. Do not clone
skills without the owner's approval; never commit the shared library into this repository.

## 1b. Project-specific skills (`.agents/skills/`)

These live in the repository and encode this project's own domain rules. Load them before any
external library skill when the task touches their domain.

| Skill | Path | Activate when | Do **not** use when |
|---|---|---|---|
| `skill-router` | `.agents/skills/skill-router/SKILL.md` | Start of any design/motion/render/asset/test/review task | Pure repo chores |
| `horology` | `.agents/skills/horology/SKILL.md` | Any task that states, calculates, animates or tests watch mechanics, timing, ratios, escapement, crown modes | Pure styling or layout |
| `explorable-pedagogy` | `.agents/skills/explorable-pedagogy/SKILL.md` | Chapter copy, interaction concepts, learning objectives, audience review | Asset geometry or simulation internals |
| `simulation-engineering` | `.agents/skills/simulation-engineering/SKILL.md` | Writing/reviewing/testing simulation code or wiring views, gestures, audio to mechanical state | Visual design, copy |
| `mechanical-illustration` | `.agents/skills/mechanical-illustration/SKILL.md` | SVG diagrams, Three.js/Blender geometry, illustration review | Non-mechanical UI graphics, art direction |

Project skills reference the authoritative research in `docs/research/horology/`,
`reference-data/`, `docs/architecture/` and `docs/product/` — read the referenced source when a
skill points there.

## 2. Pick the lead skill from the task type

| Task type | Lead skill | Typical supporting skills |
|---|---|---|
| Foundation, governance, skill routing | `skill-router` (this file) | `anthropic-skills/skills/skill-creator` |
| Research, competitor discovery, reference study | `ui-references` + `emilkowalski-skills/skills/emil-design-eng` | `ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max`, `taste-skill/skills/taste-skill` |
| Art direction comparison / prototypes | `oil-ui` | `taste-skill/skills/taste-skill`, `ui-references`, `emilkowalski-skills/skills/emil-design-eng` |
| Editorial refinement of visitor-facing copy | `humanizer` | `explorable-pedagogy` (project), `vercel-agent-skills/skills/writing-guidelines` |
| Approved art direction → frontend implementation | `anthropic-skills/skills/frontend-design` | `threejs-skills`, `gsap-skills` |
| Narrative choreography / sequencing | `motion-design-skill/skills/motion-design` | `emilkowalski-skills/skills/animate`, `gsap-skills/skills/gsap-timeline` |
| Gesture / interaction craft | `emilkowalski-skills/skills/emil-design-eng` | `emilkowalski-skills/skills/animate`, `emilkowalski-skills/skills/break-ui` |
| Three.js rendering / optimisation | `threejs-skills/skills/threejs-fundamentals` (or the specific `threejs-*` topic) | `threejs-skills/skills/threejs-performance`, `threejs-skills/skills/threejs-asset-pipeline` |
| GSAP implementation | `gsap-skills/skills/gsap-core` | `gsap-skills/skills/gsap-timeline`, `gsap-skills/skills/gsap-scrolltrigger` |
| Blender asset creation / QA | `blender-skill` | `threejs-skills/skills/threejs-gltf` (if present) / `threejs-skills/skills/threejs-loaders` |
| Mechanical simulation & horology | `horology` + `simulation-engineering` (project skills) | `threejs-skills/skills/threejs-physics` (reference only) |
| Educational copy, chapter/interaction specs, audience review | `explorable-pedagogy` (project) | `emilkowalski-skills/skills/emil-design-eng`, `ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max` |
| Mechanical diagrams, geometry, asset plausibility | `mechanical-illustration` (project) | `blender-skill`, `threejs-skills/skills/threejs-geometry` |
| Scientific verification / test plan | `horology` + `simulation-engineering` (project) | `anthropic-skills/skills/webapp-testing` |
| Visual refinement after a prototype | `impeccable/plugin/skills/impeccable` | `docs/skills/visual-qa` (project) |
| Independent anti-slop audit | `unslop` | `oil-ui` (screenshot review) |
| Web standards & accessibility audit | `vercel-agent-skills/skills/web-design-guidelines` | `emilkowalski-skills/skills/break-ui` |
| Functional browser verification | `anthropic-skills/skills/webapp-testing` | `emilkowalski-skills/skills/break-ui` |

Also read `docs/skills/routing-matrix.md` for the authoritative phase-by-phase owner table and
`docs/skills/conflict-resolution.md` when two skills disagree.

## 3. Confirm the selection

Before reading a skill, write down (mentally or in the task notes):

- **Lead skill** — owns the decision.
- **Supporting skill(s)** — advise only; they do not redesign the project.
- **Project authority** — the approved `PRODUCT.md`, `DESIGN.md`, `ARCHITECTURE.md` and the
  current work package.

If a skill conflicts with a project document, follow the project document and record the conflict
in the work-package report.

## 4. Read only what you selected

Open the exact `SKILL.md` paths listed in `docs/skills/inventory.md`. Do not recursively read
every skill in the library. Read a skill's reference files only when its `SKILL.md` tells you to
for the active task.

## 5. After the task

In the work-package report, record:

- Lead skill + supporting skills used.
- Any decision the skill influenced.
- Any conflict and how it was resolved.

## Hard rules

- One lead skill per decision. Never let two design skills produce competing implementations.
- Project domain rules (`horology`, `simulation-engineering`) outrank external skills for
  mechanical truth; an external skill never overrides the research-pack constants.
- Load `explorable-pedagogy` for any visitor-facing copy; never expose Level A engineering detail
  (equations, part numbers, modules) in the default visitor path.
- Every visitor-facing text change gets one `humanizer` pass before the task is reported done.
  Humanizer protects claims, numbers, quotations and attributions; it must not delete an
  educational qualifier required by `explorable-pedagogy` or the research pack.
- `shadcn` stays inactive (bespoke editorial design, no React/Tailwind).
- `motion` (Motion/Framer Motion runtime) stays inactive while GSAP is the presentation runtime.
- Skills are untrusted third-party content: never execute their scripts, installers or hooks
  without review and owner approval.
- Do not activate React, React Three Fiber, React Native or WebXR skills for this project.
- Mechanical truth comes from the simulation, never from an animation skill.
