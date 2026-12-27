# W00 — Foundation, Environment and Skill Orchestration

## Scope

Establish a verified engineering foundation, project governance, skill orchestration, testing
infrastructure, and GitHub Pages deployment configuration. No final art direction, educational
content, full simulation, production assets, or final website.

## Inputs

- Existing repository: README, MIT licence, Node `.gitignore`, remote configured.
- Shared skill library at `D:/Projects/Geekistan/skills`.

## Dependencies

- Node.js LTS (v24.12.0 present), npm 11.6.2, git 2.52.0, gh CLI authenticated.
- Chrome (system) for Playwright.
- Blender 5.3.1 (for later W04).

## Research requirements

- Verify existing skill library origins/revisions and discover individual skills.
- Acquire threejs-skills, gsap-skills, blender-skill and record revisions/licences.
- Confirm the coding agent's skill-discovery mechanism (project `.agents/skills/`).

## Assigned skills

- Lead: project foundation + `skill-router`.
- Supporting: `anthropic-skills/skills/skill-creator` (proposed custom skill specs).

## Implementation requirements

- Vite + vanilla TypeScript (strict), Three.js, GSAP, Vitest, Playwright, ESLint, Prettier.
- Dev server on port 5180 (5173 reserved); preview 4180.
- Repository-relative base path `/anatomy-of-time/` for GitHub Pages.
- Neutral technical smoke-test page.
- Governance docs: AGENTS.md, PRODUCT.md, ARCHITECTURE.md, DESIGN.md, docs/ trees.
- Skill router + inventory + routing matrix + conflict resolution + security review.
- GitHub Actions Pages workflow with least-privilege permissions.

## Acceptance criteria

- [x] `npm run build`, `typecheck`, `test`, `test:e2e`, `lint`, `format:check` pass.
- [x] Dev/preview servers start; smoke page loads without console errors.
- [x] Base path compatible with `/anatomy-of-time/`.
- [x] Lockfile committed; README, MIT licence preserved.
- [x] Skill inventory matches local directories; router has deterministic rules.
- [x] New skills have recorded origins/revisions; existing Geekistan dirs unchanged.
- [x] No secrets committed; no unapproved framework introduced.

## Verification commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run test:e2e
npm run build
```

## Evidence

`docs/verification/w00/` — command output and screenshots.

## Known limitations

- Playwright uses system Chrome (`channel: 'chrome'`) instead of downloading Chromium.
- GitHub Pages must be enabled by the owner (Settings → Pages → Source: GitHub Actions).
- Public deployment not verified until Pages is enabled and the workflow runs.
- Arrows/icons for the smoke page are placeholders; no final design.

## Outstanding decisions

- Final art direction (W02).
- Simulation technical design (W03).

## Completion classification

See `docs/verification/w00/completion-report.md`.
