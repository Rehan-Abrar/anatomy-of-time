import { chromium } from '@playwright/test';
import fs from 'node:fs';

const url = process.argv[2] ?? 'http://localhost:5180/';
const out = process.argv[3] ?? 'docs/verification/w07/performance.json';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

await page.goto(`${url}#repair`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

async function sampleFps(seconds) {
  return page.evaluate(
    (ms) =>
      new Promise((resolve) => {
        let frames = 0;
        const start = performance.now();
        const tick = (now) => {
          frames += 1;
          if (now - start < ms) requestAnimationFrame(tick);
          else resolve(Number(((frames / (now - start)) * 1000).toFixed(1)));
        };
        requestAnimationFrame(tick);
      }),
    seconds * 1000,
  );
}

// Workshop: case 01 repaired and running, case 04 running with the slow balance.
await page.locator('#repair').scrollIntoViewIfNeeded();
await page.click('#ws-wind-turn');
await page.click('#ws-wind-turn');
await page.click('#ws-start');
await page.waitForTimeout(400);
const workshopRunningFps = await sampleFps(3);

const samples = [];
for (let i = 0; i < 5; i += 1) {
  await page.click('.ws-tab[data-scenario="rhythm"]');
  await page.waitForTimeout(500);
  const before = Number(await page.locator('#ws-beats').textContent());
  await page.waitForTimeout(1000);
  const after = Number(await page.locator('#ws-beats').textContent());
  samples.push(after - before);
  await page.click('.ws-tab[data-scenario="energy"]');
}

// Finale: running watch with the energy path playing.
await page.locator('#finale').scrollIntoViewIfNeeded();
await page.click('#finale-path-btn');
await page.waitForTimeout(300);
const finaleRunningFps = await sampleFps(3);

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
  workshopRunning: { framesPerSecond: workshopRunningFps, samplingSeconds: 3 },
  finaleRunning: { framesPerSecond: finaleRunningFps, samplingSeconds: 3 },
  rhythmBeatsPerSecondSamples: samples,
  note: 'Beats counted over five one-second windows on the running fast-rhythm case; wall-clock beats, about five a second when the balance is quick enough.',
  pageMetrics: metrics,
  consoleErrors: errors,
  measurementLimits:
    'Frame rate sampled for 3 s per scene on one desktop machine through the headless Chrome channel; not a field measurement, and no mobile hardware was profiled.',
};
fs.writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
console.log(JSON.stringify(report, null, 1));
await browser.close();
