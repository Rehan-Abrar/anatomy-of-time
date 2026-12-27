# Project-Specific Skills

The external library cannot provide project-specific domain rules. Project skills are concise
operational instructions in `.agents/skills/` that reference authoritative research and specs;
they are not copies of the research documents.

## Status after W01

| Skill | Status | Created | Location |
|---|---|---|---|
| `skill-router` | Active | W00 | `.agents/skills/skill-router/` |
| `horology` | **Active** | W01 | `.agents/skills/horology/SKILL.md` |
| `explorable-pedagogy` | **Active** | W01 | `.agents/skills/explorable-pedagogy/SKILL.md` |
| `simulation-engineering` | **Active** | W01 | `.agents/skills/simulation-engineering/SKILL.md` |
| `mechanical-illustration` | **Active** | W01 | `.agents/skills/mechanical-illustration/SKILL.md` |
| `asset-pipeline` | Proposed | W04 | `.agents/skills/asset-pipeline/` |
| `visual-qa` | Proposed | W08 / W10 | `.agents/skills/visual-qa/` |
| `project-quality-and-provenance` | Proposed | W12 | `.agents/skills/project-quality-and-provenance/` |

Created skills reference their sources:

- `horology` → `docs/research/horology/`, `reference-data/`,
  `docs/architecture/mechanical-model-specification.md`.
- `explorable-pedagogy` → `docs/product/` specs and research docs 01 & 10.
- `simulation-engineering` → `docs/architecture/simulation-contract.md`,
  `scientific-test-plan.md`.
- `mechanical-illustration` → `docs/architecture/component-and-geometry-specification.md`,
  research docs 08 & 14.

## Remaining proposals

### asset-pipeline (W04)

- **Responsibilities**: Blender project organisation, procedural generation, mechanical geometry,
  mesh optimisation, naming, transform conventions, pivots, materials, GLB/glTF export,
  compression, production verification, licensing and provenance.
- **Activation**: `assets/blender/`, `assets/models/`, any exported GLB.

### visual-qa (W08/W10)

- **Responsibilities**: actual browser screenshot inspection, responsive composition, typography,
  hierarchy, spacing, alignment, illustration consistency, affordance, empty states, visual
  regression, independent critique, detecting generic patterns.
- **Activation**: after a rendered prototype exists.

### project-quality-and-provenance (W12)

- **Responsibilities**: scientific accuracy, asset provenance, third-party licensing, attribution,
  documentation quality, originality, performance, accessibility, truthful representation,
  release readiness.
- **Activation**: W12 and any public release decision.
