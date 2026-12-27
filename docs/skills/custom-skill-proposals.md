# Proposed Project-Specific Skills

These specifications describe skills the external library cannot provide. Only `skill-router`
is active in W00 (see `.agents/skills/skill-router/SKILL.md`). The rest are proposals to be
developed and validated in the cited work packages, once the underlying research exists.

| Skill | Status | First needed | Owner workspace |
|---|---|---|---|
| `skill-router` | Active | W00 | `.agents/skills/skill-router/` |
| `explorable-pedagogy` | Proposed | W01 / W06 | W01 research → project skill |
| `horology` | Proposed | W01 / W03 | W01 research → project skill |
| `simulation-engineering` | Proposed | W03 | W03 |
| `mechanical-illustration` | Proposed | W04 | W04 |
| `asset-pipeline` | Proposed | W04 | W04 |
| `visual-qa` | Proposed | W08 / W10 | W08 |
| `project-quality-and-provenance` | Proposed | W12 | W12 |

## explorable-pedagogy

- **Responsibilities**: prediction before experimentation, learning through manipulation,
  immediate visual feedback, progressive complexity, meaningful consequences, reader agency,
  educational assessment, discoverability, cognitive-load management, no decorative interactions.
- **Learning cycle**:

  ```text
  Encounter a problem → Form a prediction → Manipulate the mechanism
        → Observe the result → Understand why → Apply the knowledge
  ```

- **Not rigid**: chapters may use the cycle loosely, but every interaction must support learning.
- **Verification**: each chapter's interactions answer the interactivity evaluation questions in
  `docs/provenance/quality-requirements.md`.

## horology

- **Responsibilities**: verified terminology, mainspring behaviour, winding mechanisms, gear-train
  relationships, Swiss lever escapement, balance wheel, hairspring, energy transmission, timing
  error, explicit modelling assumptions, source-backed technical claims.
- **Rule**: not authoritative until its content has been researched and reviewed against reliable
  references (see `docs/research/references.md`).
- **Activation**: any task that makes a mechanical claim, sets component dimensions or tunes the
  simulation.

## simulation-engineering

- **Responsibilities**: deterministic simulation, fixed timestep, analytical relationships,
  event-driven escapement modelling, frame-rate independence, invariants, numerical stability,
  reproducible tests, separation of simulation and rendering, consistent physical units, state
  serialisation, fault modelling.
- **Activation**: W03 onward, any change to `src/simulation/`.

## mechanical-illustration

- **Responsibilities**: orthographic/isometric/exploded/sectional views, accurate mechanical
  relationships, component colour semantics, legible annotations, consistent pivots, layer
  visibility, simplification without scientific distortion, verification against references.
- **Activation**: SVG diagrams, procedural geometry, annotations, exploded views.

## asset-pipeline

- **Responsibilities**: Blender project organisation, procedural generation, mechanical geometry,
  mesh optimisation, naming, transform conventions, pivots, materials, GLB/glTF export,
  compression, production verification, licensing and provenance.
- **Activation**: `assets/blender/`, `assets/models/`, any exported GLB.

## visual-qa

- **Responsibilities**: actual browser screenshot inspection, responsive composition, typography,
  hierarchy, spacing, alignment, illustration consistency, affordance, empty states, visual
  regression, independent critique, detecting generic patterns.
- **Activation**: after a rendered prototype exists (W08, W10).

## project-quality-and-provenance

- **Responsibilities**: scientific accuracy, asset provenance, third-party licensing, attribution,
  public source availability, documentation quality, originality, performance, accessibility,
  truthful representation, release readiness.
- **Activation**: W12 and any public release decision.
