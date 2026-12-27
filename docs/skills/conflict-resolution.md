# Skill Conflict Resolution

## Precedence

When skills disagree, follow this order (the same order as `AGENTS.md`):

1. Explicit project owner requirements
2. Security, licensing, scientific correctness, accessibility
3. Approved architecture and `AGENTS.md`
4. Approved `DESIGN.md` and product requirements
5. Current work-package specification
6. Project-specific technical specifications
7. Assigned lead skill
8. Selected supporting skills
9. Default agent preferences

If a skill conflicts with a higher-level requirement, follow the higher-level requirement and
record the conflict in the work-package report.

## Known overlaps and resolutions

| Overlap | Resolution |
|---|---|
| Many design skills (oil-ui, taste, unslop, impeccable, frontend-design, ui-ux-pro-max) | One lead per task via `routing-matrix.md`. UI References/taste/ui-ux-pro-max/UI research → design; oil-ui coordinates W02 comparison; frontend-design implements approved direction; unslop audits (W09); impeccable refines after findings (W08). |
| Taste ships multiple art-direction variants | Activate at most one variant for the current approved direction. |
| Motion runtime vs GSAP | Motion stays inactive; GSAP is the presentation runtime. Never control the same properties with two libraries. |
| GSAP vs simulation | Simulation owns mechanical motion; GSAP only presentation/narrative motion. GSAP never sets oscillation frequency, gear ratios or timing. |
| Three.js skills vs horology | Three.js skills govern renderer/geometry/optimisation; horology governs mechanical correctness. |
| Blender skill vs art direction | Blender creates/validates assets to documented dimensions; it does not set visual identity or scientific claims. |
| Impeccable vs unslop | Unslop reports findings; impeccable performs targeted refinement. Neither performs unrestricted redesign. |
| Emil vs motion-design | Motion-design owns overall narrative choreography; Emil skills own individual interaction behaviour, gesture quality and animation craft. |
| Explorable-pedagogy vs humanizer | Explorable-pedagogy owns audience fit, required explanation and scientific qualifiers; humanizer owns how the prose reads. Humanizer must never cut a qualifier the pedagogy skill requires. If they disagree on clarity vs. audience vocabulary, pedagogy wins and humanizer rewrites around it. |
| Humanizer vs frontend-design / other copy producers | The producing skill sets the content; humanizer is the final pass on style. It doesn't rewrite UI structure or labels it cannot change safely. |
| React/Expo/R3F/WebXR skills | Unsuitable by default; require an ADR to activate. |

## Escalation

Stop and ask the owner before changing: product direction, approved art direction, architecture
stack, or scope. Reversible implementation details consistent with approved specs may be decided
autonomously and logged in the development log.
