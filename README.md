# The Anatomy of Time

An interactive exploration of mechanical timekeeping, from stored energy to regulated motion.

**Central question:** Why doesn't a fully wound mechanical watch release all its energy
immediately?

The visitor investigates a stopped mechanical watch in a watchmaker's workshop, learns how the
mainspring, gear train, escapement, balance wheel and hairspring cooperate to measure time, and
eventually makes the watch work.

> Status: **W00 foundation**. The current page is a neutral technical smoke test, not the finished
> experience.

## Development

Requires Node.js 22+ (tested on 24.12.0).

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # typecheck + production build (base /anatomy-of-time/)
npm run preview    # http://localhost:4180
npm run typecheck
npm run test       # unit tests (Vitest)
npm run test:e2e   # browser tests (Playwright; uses installed Chrome)
npm run lint
npm run format:check
```

Dev server port **5180** is used because 5173 is reserved on shared machines.

## Documentation

- [`AGENTS.md`](./AGENTS.md) — primary entry point for coding agents
- [`PRODUCT.md`](./PRODUCT.md) — experience concept and chapters
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — stack and module boundaries
- [`DESIGN.md`](./DESIGN.md) — provisional art direction (final identity chosen in W02)
- [`docs/`](./docs/) — research, skills, decisions, work packages, provenance, verification

## Deployment

GitHub Pages at https://rehan-abrar.github.io/anatomy-of-time/ via
`.github/workflows/deploy.yml`. To enable, the repository owner must set
**Settings → Pages → Source: GitHub Actions**.

## Licence

MIT — see [`LICENSE`](./LICENSE).
