import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = 'http://localhost:4180/anatomy-of-time/';
const browser = await chromium.launch({ channel: 'chrome' });
const viewports = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];
const results = [];
const errors = [];
for (const vp of viewports) {
  const page = await browser.newPage({ viewport: vp });
  page.on('pageerror', (e) => errors.push(`${vp.width}: ${e}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${vp.width}: ${m.text()}`));
  const res = await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  const navVisible = await page.locator('.beats-nav a').first().isVisible();
  results.push({ ...vp, status: res?.status(), horizontalOverflow: overflow, navVisible });
  await page.close();
}

// measured production payload from the built assets actually requested
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const sizes = [];
page.on('response', async (r) => {
  const url = r.url();
  if (!/\/assets\//.test(url)) return;
  try {
    const buf = await r.body();
    sizes.push({ url: url.split('/').pop(), bytes: buf.length });
  } catch {
    // response body unavailable
  }
});
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(300);

const perf = JSON.parse(fs.readFileSync('docs/verification/w06/performance.json', 'utf8'));
perf.base = base;
perf.productionViewports = results;
perf.productionPayload = {
  note: 'decoded byte sizes of the built assets requested by the production root',
  assets: sizes.sort((a, b) => b.bytes - a.bytes),
  totalKb: Math.round(sizes.reduce((a, b) => a + b.bytes, 0) / 1024),
};
perf.consoleErrors = [...new Set([...(perf.consoleErrors ?? []), ...errors])];
perf.measurementLimits =
  'Frame rate sampled for 3 s on one desktop machine through the headless Chrome channel; not a field measurement.';
fs.writeFileSync('docs/verification/w06/performance.json', `${JSON.stringify(perf, null, 2)}\n`);
console.log(JSON.stringify({ results, totalKb: perf.productionPayload.totalKb, errors }, null, 1));
await browser.close();
