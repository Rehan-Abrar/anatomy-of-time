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

  // Production smoke of the workshop and the finale on every viewport.
  await page.locator('#repair').scrollIntoViewIfNeeded();
  await page.click('#ws-wind-turn');
  await page.click('#ws-wind-turn');
  await page.click('#ws-start');
  await page.waitForTimeout(1400);
  const beats = Number(await page.locator('#ws-beats').textContent());
  const solved = await page
    .locator('#workshop')
    .evaluate((el) => el.classList.contains('is-solved'));
  results[results.length - 1].workshopRunningBeats = beats;
  results[results.length - 1].workshopSolved = solved;

  await page.click('.ws-tab[data-scenario="rhythm"]');
  await page.click('#ws-weight-in');
  await page.click('#ws-weight-in');
  await page.click('#ws-weight-in');
  await page.click('#ws-weight-in');
  await page.waitForTimeout(1200);
  results[results.length - 1].rhythmSolved = await page
    .locator('#workshop')
    .evaluate((el) => el.classList.contains('is-solved'));

  await page.locator('#finale').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const secBefore = await page.locator('#fin-seconds').getAttribute('transform');
  await page.waitForTimeout(700);
  const secAfter = await page.locator('#fin-seconds').getAttribute('transform');
  results[results.length - 1].finaleSecondsAdvancing = secBefore !== secAfter;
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

const perf = JSON.parse(fs.readFileSync('docs/verification/w07/performance.json', 'utf8'));
perf.base = base;
perf.productionViewports = results;
perf.productionPayload = {
  note: 'decoded byte sizes of the built assets requested by the production root',
  assets: sizes.sort((a, b) => b.bytes - a.bytes),
  totalKb: Math.round(sizes.reduce((a, b) => a + b.bytes, 0) / 1024),
};
perf.consoleErrors = [...new Set([...(perf.consoleErrors ?? []), ...errors])];
fs.writeFileSync('docs/verification/w07/performance.json', `${JSON.stringify(perf, null, 2)}\n`);
console.log(JSON.stringify({ results, totalKb: perf.productionPayload.totalKb, errors }, null, 1));
await browser.close();
