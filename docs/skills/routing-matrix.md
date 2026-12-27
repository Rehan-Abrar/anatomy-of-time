# Skill Routing Matrix

Authoritative ownership table. Every task has exactly one lead skill; supporting skills advise
only. See `.agents/skills/skill-router/SKILL.md` for the operational selection procedure.

## Phase owners

| Phase | Responsibility | Lead authority | Supporting skills |
|---|---|---|---|
| W00 | Foundation, environment, skill orchestration | Project foundation + `skill-router` | `anthropic-skills/skills/skill-creator` |
| W01 | Research integration, scientific + educational specification | supplied horology research + `horology` / `simulation-engineering` / `explorable-pedagogy` (project) | `emil-design-eng`, `ui-ux-pro-max`, `skill-creator` |
| W02 | Art direction, editorial voice and playable prototypes | `oil-ui` + `humanizer` (editorial) | `taste-skill`, `ui-references`, `emil-design-eng`, `frontend-design`, `mechanical-illustration` (project), `explorable-pedagogy` (project) |
| W03 | Simulation specification and implementation | `simulation-engineering` + `horology` (project) | `threejs-physics` reference only |
| W04 | Mechanical assets and illustration pipeline | `blender-skill` + `asset-pipeline` (project) | `threejs-geometry`, `threejs-asset-pipeline`, `mechanical-illustration` (project) |
| W05 | Editorial website foundation | `anthropic-skills/skills/frontend-design` | Approved `DESIGN.md` |
| W06 | Interactive experiments | `emil-design-eng` | `threejs-interaction`, `gsap-core`, `explorable-pedagogy` (project) |
| W07 | Watchmaker workshop and narrative choreography | `motion-design` | `emilkowalski animate`, `gsap-timeline` |
| W08 | Experience integration and visual refinement | `impeccable` | Approved design system, `visual-qa` (project) |
| W09 | Independent anti-slop review | `unslop` | `oil-ui` (screenshot review) |
| W10 | Functional and scientific verification | `anthropic-skills/skills/webapp-testing` | `emil break-ui`, `simulation-engineering` |
| W11 | Accessibility, performance, responsive verification | `vercel web-design-guidelines` | `emil animation-performance`, `threejs-performance` |
| W12 | Release, documentation and deployment review | `project-quality-and-provenance` (project) | `vercel writing-guidelines` |

## Task-level lead table (quick reference)

| Task | Lead | Support (≤2) |
|---|---|---|
| Research a reference site / competitor | `ui-references` | `ui-ux-pro-max`, `taste-skill` |
| Editorial refinement of visitor-facing copy | `humanizer` | `explorable-pedagogy` (project), `vercel writing-guidelines` |
| Explore alternative visual directions | `oil-ui` | `taste-skill`, `ui-references` |
| Implement approved UI in HTML/CSS/TS | `frontend-design` | `gsap-core`, `humanizer` (copy before commit) |
| Design narrative sequencing | `motion-design` | `animate`, `gsap-timeline` |
| Build a gesture (crown, drag, scrub) | `emil-design-eng` | `animate`, `threejs-interaction` |
| Build a Three.js scene | `threejs-fundamentals` | topic skill (geometry/materials/loaders) |
| Optimise Three.js/WebGL | `threejs-performance` | `gsap-performance` |
| Build a GSAP timeline | `gsap-core` | `gsap-timeline` |
| Create/validate a Blender asset | `blender-skill` | `threejs-asset-pipeline` |
| Write/verify a physical relationship | `horology` | `simulation-engineering` |
| Refine a rendered prototype | `impeccable` | `visual-qa` |
| Independent visual audit | `unslop` | `oil-ui` |
| Accessibility / standards audit | `vercel web-design-guidelines` | `emil break-ui` |
| Browser functional verification | `anthropic webapp-testing` | `emil break-ui` |

## Activation rules

1. Activate the **lead** skill first and read its `SKILL.md` completely.
2. Add at most two **supporting** skills whose responsibilities are distinct.
3. The lead cannot silently change the project architecture or approved design.
4. A reviewer skill reports; it does not perform unrestricted redesign.
5. Only one art-direction skill may be active for a given task.
6. `humanizer` is a post-draft editorial pass, not an art-direction skill; every visitor-facing text change gets one pass with it before the task is reported done.
7. `shadcn` and `motion` stay inactive.
