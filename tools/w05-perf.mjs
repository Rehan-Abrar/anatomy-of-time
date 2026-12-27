import { chromium } from '@playwright/test';
import fs from 'node:fs';

const BASE = 'http://localhost:4180/anatomy-of-time/';
const browser = await chromium.launch({ channel: 'chrome' });
const results = { base: BASE, viewports: [], errors: [] };

const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('console', (m) => m.type() === 'error' && results.errors.push(m.text()));
page.on('pageerror', (e) => results.errors.push(String(e)));

for (const vp of [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
]) {
  await page.setViewportSize(vp);
  await page.goto(BASE, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  const navVisible = await page.locator('.beats-nav a').first().isVisible();
  results.viewports.push({ ...vp, horizontalOverflow: overflow, navVisible });
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE, { waitUntil: 'networkidle' });
results.domNodes = await page.evaluate(() => document.querySelectorAll('*').length);

// Start the connected watch and sample frames for ~3 seconds.
await page.locator('#beat-5').scrollIntoViewIfNeeded();
await page.click('#watch-wind');
await page.click('#watch-wind');
await page.click('#watch-start');
await page.waitForTimeout(300);

const perf = await page.evaluate(async () => {
  const longTasks = [];
  let lt;
  try {
    lt = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) longTasks.push(Math.round(entry.duration));
    });
    lt.observe({ entryTypes: ['longtask'] });
  } catch {
    /* longtask unsupported */
  }
  let frames = 0;
  const start = performance.now();
  await new Promise((resolve) => {
    function tick(now) {
      frames += 1;
      if (now - start >= 3000) resolve();
      else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  if (lt) lt.disconnect();
  const elapsed = performance.now() - start;
  return {
    fps: Number((frames / (elapsed / 1000)).toFixed(1)),
    longTasksMs: longTasks,
    elapsedMs: Math.round(elapsed),
  };
});
results.watchBenchmark = perf;

const bytes = await page.evaluate(() =>
  performance
    .getEntriesByType('resource')
    .filter((r) => r.name.endsWith('.js') || r.name.endsWith('.css'))
    .reduce((sum, r) => sum + (r.encodedBodySize || 0), 0),
);
results.transferBytes = bytes;

fs.writeFileSync('docs/verification/w05/performance.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
