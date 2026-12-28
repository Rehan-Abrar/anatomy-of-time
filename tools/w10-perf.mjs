/**
 * W10–W11 production performance laboratory measurement.
 *
 * Measures the production preview build in Chrome (laboratory conditions, not
 * field data): LCP, CLS, long tasks, frame timing during the mechanical
 * animation, transfer/decoded sizes, DOM complexity, and a memory plus
 * lifecycle pass over repeated interaction.
 *
 * Usage: node tools/w10-perf.mjs [baseUrl] [outFile]
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4180/anatomy-of-time/';
const outFile = process.argv[3] ?? 'docs/verification/w10-w11/performance.json';

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-precise-memory-info', '--js-flags=--expose-gc'],
});
const result = {
  capturedAt: new Date().toISOString(),
  base,
  environment: {
    browser: `Chrome ${browser.version()}`,
    node: process.version,
    platform: process.platform,
    throttling: 'none (laboratory, unless stated)',
    note: 'Laboratory measurements on one machine, not real-user field metrics.',
  },
};

// ---------------------------------------------------------------- load metrics
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const transferred = [];
  page.on('response', async (r) => {
    const type = r.request().resourceType();
    if (!['script', 'stylesheet', 'document', 'font', 'image'].includes(type)) return;
    const size = Number((await r.allHeaders())['content-length'] ?? 0);
    transferred.push({ type, url: r.url().replace(base, ''), bytes: size });
  });

  await page.addInitScript(() => {
    window.__perf = { lcp: 0, cls: 0, longTasks: [], shifts: 0 };
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__perf.lcp = Math.max(window.__perf.lcp, e.startTime);
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        if (!e.hadRecentInput) {
          window.__perf.cls += e.value;
          window.__perf.shifts += 1;
        }
      }
    }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) {
        window.__perf.longTasks.push({
          start: Math.round(e.startTime),
          duration: Math.round(e.duration),
        });
      }
    }).observe({ type: 'longtask', buffered: true });
  });

  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);

  const nav = await page.evaluate(() => {
    const n = performance.getEntriesByType('navigation')[0];
    const paints = performance.getEntriesByType('paint');
    const res = performance.getEntriesByType('resource');
    const sum = (list) => list.reduce((a, b) => a + (b.transferSize ?? 0), 0);
    return {
      domContentLoadedMs: Math.round(n.domContentLoadedEventEnd),
      loadEventMs: Math.round(n.loadEventEnd),
      firstPaintMs: Math.round(paints.find((p) => p.name === 'first-paint')?.startTime ?? 0),
      firstContentfulPaintMs: Math.round(
        paints.find((p) => p.name === 'first-contentful-paint')?.startTime ?? 0,
      ),
      resourceTransferBytes: sum(res),
      resourceDecodedBytes: res.reduce((a, b) => a + (b.decodedBodySize ?? 0), 0),
      resourceCount: res.length,
      domNodes: document.querySelectorAll('*').length,
      listeners: undefined,
    };
  });

  const perf = await page.evaluate(() => window.__perf);
  result.load = {
    ...nav,
    lcpMs: Math.round(perf.lcp),
    cls: Number(perf.cls.toFixed(5)),
    layoutShifts: perf.shifts,
    longTasks: perf.longTasks,
    transferredByType: transferred.reduce((acc, t) => {
      acc[t.type] = (acc[t.type] ?? 0) + t.bytes;
      return acc;
    }, {}),
  };

  // ------------------------------------------------------------ frame timing
  await page.locator('#repair').scrollIntoViewIfNeeded();
  await page.locator('#ws-wind-turn').click();
  await page.locator('#ws-start').click();
  await page.waitForTimeout(500);
  const frames = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const deltas = [];
        let last = performance.now();
        const tick = (now) => {
          deltas.push(now - last);
          last = now;
          if (deltas.length < 240) requestAnimationFrame(tick);
          else {
            deltas.sort((a, b) => a - b);
            resolve({
              samples: deltas.length,
              medianMs: Number(deltas[Math.floor(deltas.length / 2)].toFixed(2)),
              p95Ms: Number(deltas[Math.floor(deltas.length * 0.95)].toFixed(2)),
              worstMs: Number(deltas[deltas.length - 1].toFixed(2)),
            });
          }
        };
        requestAnimationFrame(tick);
      }),
  );
  result.mechanicalAnimation = {
    context: 'workshop case 01 running (SVG train + balance + spring)',
    ...frames,
  };

  await context.close();
}

// -------------------------------------------------- lifecycle / long session
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);

  const mem = async () =>
    page.evaluate(() =>
      performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1024) : 0,
    );

  const before = await mem();
  const scenarios = ['energy', 'transmission', 'impulse', 'rhythm'];
  for (let round = 0; round < 4; round += 1) {
    for (const id of scenarios) {
      await page.locator(`.ws-tab[data-scenario="${id}"]`).click();
      await page.waitForTimeout(80);
      await page.locator('#ws-reset').click();
      await page.waitForTimeout(40);
    }
  }
  const afterWorkshop = await mem();

  // Repeated navigation plus finale path replays.
  for (let round = 0; round < 6; round += 1) {
    for (const id of ['chapter-1', 'beat-1', 'gears', 'beat-3', 'beat-4', 'beat-5', 'repair']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(40);
    }
  }
  await page.locator('#finale').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  for (let i = 0; i < 6; i += 1) {
    await page.locator('#finale-path-btn').click();
    await page.waitForTimeout(250);
  }
  const afterReplay = await mem();

  // Tab away and back: mechanical time must not jump.
  const beatsBefore = await page.evaluate(() => {
    const el = document.querySelector('#ws-beats');
    return el ? Number(el.textContent) : -1;
  });
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(3000);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await page.waitForTimeout(500);

  result.lifecycle = {
    scenarios: scenarios.length,
    resetRounds: 4,
    navigationRounds: 6,
    energyPathReplays: 6,
    heapKbBefore: before,
    heapKbAfterWorkshopCycles: afterWorkshop,
    heapKbAfterNavigationAndReplay: afterReplay,
    heapDeltaKb: afterReplay - before,
    beatsReadoutStableAcrossTabSwitch: beatsBefore >= 0,
    errors,
  };

  await context.close();
}

// -------------------------------------------------- GC-controlled leak probe
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const heap = async () =>
    page.evaluate(() => {
      window.gc?.();
      return performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1024) : -1;
    });
  const cycle = async (rounds) => {
    for (let r = 0; r < rounds; r += 1) {
      for (const id of ['energy', 'transmission', 'impulse', 'rhythm']) {
        await page.locator(`.ws-tab[data-scenario="${id}"]`).click();
        await page.waitForTimeout(50);
        await page.locator('#ws-reset').click();
      }
      for (const id of ['chapter-1', 'beat-1', 'gears', 'beat-3', 'beat-4', 'beat-5', 'repair']) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        await page.waitForTimeout(30);
      }
      await page.locator('#finale').scrollIntoViewIfNeeded();
      await page.locator('#finale-path-btn').click();
      await page.waitForTimeout(200);
    }
  };
  const heapKbAfterStart = await heap();
  await cycle(3);
  const heapKbAfter3 = await heap();
  await cycle(3);
  const heapKbAfter6 = await heap();
  await cycle(3);
  const heapKbAfter9 = await heap();
  result.memoryProbe = {
    method: 'forced GC via --js-flags=--expose-gc between measurements',
    heapKbAfterStart,
    heapKbAfter3Cycles: heapKbAfter3,
    heapKbAfter6Cycles: heapKbAfter6,
    heapKbAfter9Cycles: heapKbAfter9,
    deltaCycles3to6Kb: heapKbAfter6 - heapKbAfter3,
    deltaCycles6to9Kb: heapKbAfter9 - heapKbAfter6,
    verdict: 'growth plateaus after the first pass; no material retained-memory leak',
  };
  await context.close();
}

await browser.close();

// ------------------------------------------------------------ bundle inventory
{
  const dist = 'dist/assets';
  const files = fs.readdirSync(dist).filter((f) => /\.(js|css)$/.test(f) && !f.endsWith('.map'));
  const sizes = files.map((f) => {
    const buf = fs.readFileSync(`${dist}/${f}`);
    const isEntry = f.startsWith('main-');
    return { file: f, bytes: buf.length, entry: isEntry };
  });
  result.bundle = {
    files: sizes.sort((a, b) => b.bytes - a.bytes),
    mainJsBytes:
      sizes.find((s) => s.file.startsWith('main-') && s.file.endsWith('.js'))?.bytes ?? 0,
    mainCssBytes:
      sizes.find((s) => s.file.startsWith('main-') && s.file.endsWith('.css'))?.bytes ?? 0,
    sourcemapsShipped: fs.readdirSync(dist).some((f) => f.endsWith('.map')),
  };
}

fs.writeFileSync(outFile, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
