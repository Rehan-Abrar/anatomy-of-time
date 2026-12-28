# The Anatomy of Time

An interactive watchmaker's workshop that answers one question: why doesn't a fully wound
mechanical watch release all its energy at once?

**Live site:** https://rehan-abrar.github.io/anatomy-of-time/

![The Anatomy of Time, Mechanical Playground version](docs/media/playground.png)

## What you can do

- Wind a watch by dragging its crown, and hear the ratchet click tooth by tooth.
- Release a bare spring beside a regulated movement and watch the same charge go two very
  different ways.
- Turn a gear train by hand, including the compound pinions that step the speed up.
- Lift the pallet fork and watch the escape wheel move exactly one tooth.
- Twist a balance wheel, change its hairspring stiffness and see the rhythm drift.
- Take the watch apart into four layers, tilt the stack, and see where each part lives.
- Repair four stopped watches in the workshop, then watch the finished movement run.

Built as a deterministic simulation in `src/simulation/` with a separate presentation layer
(Three.js, SVG, GSAP, Web Audio). The numbers come from the reference calibre derived from the
ETA/Unitas 6498-1, documented in `docs/research/horology/` and
`docs/architecture/mechanical-model-specification.md`.

## Development

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # typecheck + production build (base /anatomy-of-time/)
npm run preview    # http://localhost:4180
npm run typecheck
npm run test       # unit tests (Vitest)
npm run test:e2e   # browser tests (Playwright, uses installed Chrome)
npm run lint
npm run format:check
```

## How this was built

Work packages W00 to W11 are documented in `docs/work-packages/`, with verification evidence
in `docs/verification/`. The final visual direction, Mechanical Playground, lives in
`src/experience/playground.css` and its layers on top of the documented engineering base. The
previous editorial version is preserved on the branch `backup/original-notebook-v1`.

## Licence

MIT. See `LICENSE`.
