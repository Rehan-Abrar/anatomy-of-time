# ADR 0001 — Foundation architecture

- **Status**: Accepted (W00)
- **Date**: 2026-12-27

## Context

W00 must establish a verified engineering foundation for an interactive, mechanically accurate
educational website, without presupposing the final art direction or simulation.

## Decision

1. **Vite 8 + vanilla TypeScript (strict)** as the build and language layer.
2. **Three.js** for spatial exploration, **native SVG** for instructional diagrams, **GSAP** for
   presentation motion, **Web Audio** for mechanical feedback.
3. **Vitest** for unit tests and **Playwright** (system Chrome) for browser tests.
4. **GitHub Pages** deployment with repository-relative base path `/anatomy-of-time/`.
5. **Dev server port 5180** and preview port 4180 — 5173 is reserved on shared machines.
6. **Simulation layer pure and renderer-independent** in `src/simulation/`; W00 ships only a
   pure gear-ratio helper to prove the boundary, not a mechanical engine.
7. **Skill router** in `.agents/skills/skill-router/SKILL.md`, referencing an external,
   configurable skill library (`ANATOMY_SKILL_LIBRARY`, default `D:/Projects/Geekistan/skills`).

## Rejected alternatives

- React / React Three Fiber / Next.js / Tailwind / shadcn — unnecessary weight for a static,
  bespoke editorial experience.
- Motion runtime alongside GSAP — two runtimes controlling the same properties is disallowed.
- Downloading Playwright Chromium — system Chrome is present and avoids a multi-hundred-MB
  download; CI runners provide Chrome.

## Consequences

- Contributors need Node 22+ and (for browser tests) Chrome, or run `npx playwright install chromium`.
- All asset URLs must respect Vite's `base` so GitHub Pages subpath hosting works.
- Art direction and simulation remain open until W01–W04.
