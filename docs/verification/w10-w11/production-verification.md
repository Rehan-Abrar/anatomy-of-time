# W10 production-build and static-hosting verification

This is the release-readiness gate for the built site. W08–W09 screenshot evidence used the
development server; everything below was re-checked against `vite preview`.

## Build

```
npm run build   →  pass (includes `tsc --noEmit`)
vite build      →  413 ms
```

Output inventory (`dist/`): `index.html`, `experience/index.html`, `prototypes/**`, `favicon.svg`,
`assets/*.js`, `assets/*.css`, `assets/*.map`.

| Bundle | Raw | Gzip |
|---|---:|---:|
| `main-*.js` (entry) | 159.39 kB | 53.67 kB |
| `main-*.css` (entry) | 28.36 kB | 6.31 kB |
| `scenes-*.js` (shared) | 28.27 kB | 8.17 kB |
| `scenes-*.css` (all illustration styles) | 37.75 kB | 7.70 kB |

`main` is unchanged in size from W08–W09 (159.36 kB); the W10 fixes are a few lines in place.

## Preview server

`vite preview` on `http://localhost:4180/anatomy-of-time/`. Log:
`logs/production-checks.log`.

| Check | Result |
|---|---|
| Production root | **200**, `text/html` |
| Base path `/anatomy-of-time/` | Correct — every asset in `index.html` resolves under it |
| Entry script MIME type | `text/javascript` |
| Entry stylesheet MIME type | `text/css` |
| Favicon | 200, `image/svg+xml` |
| Missing assets | None — the cross-browser run asserts no response ≥ 400 and no failed request |
| Development-only localhost dependency | None — no `localhost` reference in the built HTML or JS |
| Login or backend | None; the site is entirely static |
| Console errors | 0 during the full responsive capture and all cross-browser workflows |
| Direct chapter links (`/#repair`, `/#finale`) | Resolve and scroll correctly; reload keeps the fragment |
| Legacy `/experience/` | 200 with a `<meta http-equiv="refresh">` and a `location.replace('../')` to the root |
| `robots.txt` | Not present; a request falls through to the SPA fallback and returns the page as HTML. Harmless, noted for W12 |
| Source maps | Shipped (`.map` files). Devtools-only, no runtime cost; kept deliberately for a public educational project |

## What the build includes

- The root entry point is the full educational experience, not a prototype.
- `proof-of-concept` prototypes are still built as separate entries under `prototypes/` and are
  reachable at `/anatomy-of-time/prototypes/`. They are linked from the prototype index only and
  are not part of the experience. Kept because W02–W05 evidence links to them; noted for W12 as
  an optional cleanup.
- No verification screenshots or research archives are inside `dist/` (they live in `docs/`).

## Reduced-motion and audio in the built site

- `prefers-reduced-motion: reduce`: every chapter remains reachable, the gear experiment, the
  escapement stepper and the finale energy path all work, and no section is left hidden behind a
  transition (`w10-motion-audio.spec.ts`).
- Audio: 0 `AudioContext` instances before the visitor presses the sound control, 1 after;
  switching all four workshop cases with sound on produces no errors and does not change the
  visitor's choice; switching it off restores "Sound off".

## Lifecycle and state isolation

`tools/w10-perf.mjs` (`lifecycle` and `memoryProbe` in `performance.json`):

| Check | Result |
|---|---|
| 4 workshop cases × 4 reset cycles | No console or page errors |
| 6 navigation rounds across 7 chapters | No errors |
| 6 finale energy-path replays | No errors |
| Tab hidden for 3 s then restored | The frame clock is re-based on `visibilitychange`; the beat readout does not jump |
| Forced-GC heap after 3 / 6 / 9 stress cycles | 3.80 MB → 3.90 MB → 4.08 MB: the first pass is JIT growth, later passes add 100–177 kB |
| Verdict | Growth plateaus; no material retained-memory leak |

Event listeners are registered once at start-up inside the single `main.ts` module, and the
duplicate-loop risk is bounded by the one `requestAnimationFrame` chain in `frame()`.
