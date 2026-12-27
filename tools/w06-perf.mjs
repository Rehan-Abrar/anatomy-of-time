import { chromium } from '@playwright/test';
import fs from 'node:fs';

const url = process.argv[2] ?? 'http://localhost:5180/';
const out = process.argv[3] ?? 'docs/verification/w06/performance.json';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

await page.click('#wind-turn');
await page.locator('#beat-5').scrollIntoViewIfNeeded();
await page.click('#watch-wind');
await page.click('#watch-run').catch(() => {});
await page.waitForTimeout(300);

const fps = await page.evaluate(
  () =>
    new Promise((resolve) => {
      let frames = 0;
      const start = performance.now();
      const tick = (now) => {
        frames += 1;
        if (now - start < 3000) requestAnimationFrame(tick);
        else resolve((frames / (now - start)) * 1000);
      };
      requestAnimationFrame(tick);
    }),
);

const metrics = await page.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0];
  const paint = performance.getEntriesByType('paint');
  const res = performance.getEntriesByType('resource');
  return {
    domContentLoadedMs: Math.round(nav?.domContentLoadedEventEnd ?? 0),
    loadMs: Math.round(nav?.loadEventEnd ?? 0),
    firstContentfulPaintMs: Math.round(
      paint.find((p) => p.name === 'first-contentful-paint')?.startTime ?? 0,
    ),
    resourceCount: res.length,
    transferKb: Math.round(res.reduce((a, r) => a + (r.transferSize || 0), 0) / 1024),
    domNodes: document.querySelectorAll('*').length,
    svgNodes: document.querySelectorAll('svg *').length,
  };
});

const report = {
  measuredAt: new Date().toISOString(),
  url,
  viewport: { width: 1440, height: 900 },
  chapter07Running: {
    framesPerSecond: Number(fps.toFixed(1)),
    samplingSeconds: 3,
  },
  pageMetrics: metrics,
  consoleErrors: errors,
  buildFromLog: (() => {
    try {
      const log = fs.readFileSync('docs/verification/w06/logs/build.log', 'utf8');
      const gz = [
        ...log.matchAll(
          /dist\/assets\/(main-[\w-]+\.(?:js|css))\s+[\d.]+ kB(?:\s+│\s+gzip:\s+[\d.]+ kB)?/g,
        ),
      ];
      return { entries: gz.length };
    } catch {
      return null;
    }
  })(),
};
fs.writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 2));
await browser.close();
