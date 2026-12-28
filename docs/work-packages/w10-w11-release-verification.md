# W10–W11 — Final scientific verification, accessibility, performance and release readiness

Branch: `phase/w10-w11-release-verification` (based on `phase/w08-w09-final-polish`, `f08d59c`).

## Purpose

The final quality-assurance gate before public release. The site is feature-complete; this
package verifies it rather than extending it.

## Scope

| In scope | Out of scope |
|---|---|
| Scientific and educational verification against the W01 specifications | New experiments, chapters or complications |
| Accessibility audit (automated, keyboard, accessibility tree) | Another art-direction pass |
| Cross-browser and responsive verification | Reference research |
| Production performance and lifecycle measurement | Manufacturing-grade geometry |
| Production-build and static-hosting verification | Public deployment (W12) |
| Dependency, licence and provenance review | Merging stacked pull requests |

## Inputs

- `docs/research/horology/00-START-HERE.md` and the W01 specifications
- `reference-data/` (calibre, verification cases, measurement table, ETA crosswalk)
- `docs/verification/w07/interaction-coverage.md`
- `docs/verification/w08-w09/` (completion report, editorial audit, visual review, log)

## Authorised changes

Scientific corrections, functional bug fixes, accessibility improvements, cross-browser
compatibility, performance improvements, test stability, editorial corrections, necessary
responsive refinements and release-blocking usability problems.

## Requirements

1. Every claim in the scientific matrix is traced to a source, an implementation site, a test
   and an observation.
2. Accessibility is measured, not asserted: automated scan, keyboard-only completion of
   representative tasks, and an accessibility-tree review with its limits stated.
3. Cross-browser results are reported per engine, with unavailable engines marked NOT TESTED.
4. Performance is measured on the production build with the method and throttling stated.
5. The production build is verified through `vite preview` at the repository-relative base path.
6. All genuine P0 and P1 findings are fixed; P2 findings are fixed where the benefit justifies
   the work; P3 findings are recorded and not allowed to block release.
7. No claim of perfect scientific, accessibility or performance certification.

## Acceptance criteria

- `npm run typecheck`, `lint`, `format:check`, `test`, `build` and `test:e2e` all pass after the
  last material change.
- The findings register records every material issue with severity, evidence and disposition.
- The completion report classifies the release as PASS, CONDITIONAL PASS or FAIL with evidence.
- W12 public deployment can proceed (or the blockers are named).

## Verification commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm run test:e2e
npx playwright test -c playwright.cross-browser.config.ts
node tools/w10-shots.mjs
node tools/w10-perf.mjs
node tools/w10-a11y-tree.mjs
```

## Deliverables

`docs/verification/w10-w11/` — scientific-verification, learning-evaluation,
user-testing-protocol, accessibility-audit, keyboard-review, cross-browser-results,
performance.json, production-verification, findings-register, completion-report, screenshots
and logs.
