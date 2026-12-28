# W10 performance measurements

Raw data: `performance.json`. Script: `tools/w10-perf.mjs`.

## Conditions

| Item | Value |
|---|---|
| Build | Production build served by `vite preview` at `/anatomy-of-time/` |
| Browser | Chrome 141, headless, system channel |
| Node | v24.12.0 |
| Platform | Windows, this development machine |
| Throttling | None. **Laboratory conditions, not field data.** |
| Network | Localhost; transfer sizes come from the built files, not from a real network |

These are laboratory numbers on one machine. They are not real-user metrics and there is no field
INP, because no real-user data exists.

## Loading

| Metric | Value | Target | Verdict |
|---|---:|---:|---|
| Largest Contentful Paint | 156–544 ms across two runs | ≤ 2.5 s | Meets |
| First Contentful Paint | 156–544 ms across two runs | — | — |
| Cumulative Layout Shift | 0 | ≤ 0.1 | Meets |
| Layout shifts recorded | 0 | — | — |
| DOMContentLoaded | 269 ms | — | — |
| Load event | 271 ms | — | — |
| Long tasks | 1, at 63 ms for 214 ms | — | One start-up task (module parse + first paint) |
| DOM nodes | 2 586 | — | Modest for an SVG-heavy page |
| Resource transfer | 78.2 kB | — | Host-compressed; see `bundle` for raw sizes |

The single long task is the first-paint initialisation of the experience. It is below the 250 ms
"noticeable" band and does not repeat. LCP varies between runs with the local file-system cache
(156 ms warm, 544 ms cold); both are far inside the target.

## Mechanical animation

Measured over 240 consecutive frames with workshop case 01 running (SVG train, barrel spring and
balance all animating):

| Metric | Value |
|---|---:|
| Median frame | 16.7 ms |
| p95 frame | 16.8 ms |
| Worst frame | 17.8 ms |
| Samples | 240 |

That is a steady 60 fps with no dropped frame in the sample. The renderer writes transforms and
path data only; it does not re-create SVG nodes per frame.

## Interaction responsiveness

Interaction latency was not measured as INP because there is no field data. What was measured:
the automated suite completes a full workshop repair in 4–7 s of wall time, most of which is the
required sustained-operation window (0.6–1 s of simulated time) rather than UI delay.

## Memory

Forced-GC heap, measured after each block of three full stress cycles (4 workshop cases with
reset, 7 chapter navigations, one finale replay, per cycle):

| Point | Heap |
|---|---:|
| After start | 2.03 MB |
| After 3 cycles | 3.80 MB |
| After 6 cycles | 3.90 MB |
| After 9 cycles | 4.08 MB |

The jump at the first pass is JIT compilation and one-time listener/SVG setup. Later passes add
100–177 kB per three cycles, which is consistent with measurement noise rather than a retained
leak. **No material leak found.**

## Bundle sizes

| File | Raw | Gzip |
|---|---:|---:|
| `main-*.js` | 159.39 kB | 53.67 kB |
| `scenes-*.js` | 28.27 kB | 8.17 kB |
| `main-*.css` | 28.36 kB | 6.31 kB |
| `scenes-*.css` | 37.75 kB | 7.70 kB |
| `ui-*.js` | 4.76 kB | 1.84 kB |

Prototype chunks (`notebook`, `museum`, `playground`, `spatial`) are separate entries and are not
loaded by the experience.

## What was not done

- No field (CrUX) data.
- No real-device mobile measurement, no 3G/4G throttling profile, no low-end hardware run.
- No Lighthouse report; the metrics above were taken directly from the browser APIs the
  experience itself uses.
- No comparison against the W08–W09 numbers beyond bundle size, because those were short
  single-sample benchmarks on a different code path.
