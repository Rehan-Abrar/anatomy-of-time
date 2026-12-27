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
