import { chromium } from 'playwright';
import fs from 'node:fs';

const browser = await chromium.launch({ channel: 'chrome' });
const outDir = 'docs/verification/w04/screenshots';
fs.mkdirSync(outDir, { recursive: true });
const errors = [];

async function pageFor(width, height, opts = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...opts });
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('http://localhost:5180/experience/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  return page;
}

const desktop = await pageFor(1440, 900);
await desktop.screenshot({ path: `${outDir}/desktop-opening-closed.png` });
await desktop.click('#hero-open');
await desktop.waitForTimeout(800);
await desktop.screenshot({ path: `${outDir}/desktop-opening-open.png` });
await desktop.click('#hero-wind');

for (let i = 1; i <= 6; i += 1) {
  await desktop.locator(`#beat-${i}`).scrollIntoViewIfNeeded();
  await desktop.waitForTimeout(400);
  if (i === 1) {
    await desktop.click('#wind-turn');
    await desktop.click('#wind-turn');
    await desktop.click('#wind-turn');
    await desktop.waitForTimeout(200);
  }
  if (i === 3) {
    await desktop.click('#catch-lift');
    await desktop.waitForTimeout(150);
  }
  if (i === 5) {
    await desktop.screenshot({ path: `${outDir}/desktop-watch-overview.png` });
    await desktop.click('#view-movement');
    await desktop.waitForTimeout(250);
    await desktop.screenshot({ path: `${outDir}/desktop-watch-movement.png` });
    await desktop.click('#toggle-bridges');
    await desktop.waitForTimeout(200);
    await desktop.screenshot({ path: `${outDir}/desktop-watch-movement-nobridges.png` });
    await desktop.click('#toggle-bridges');
    await desktop.click('#view-escapement');
    await desktop.waitForTimeout(250);
    await desktop.screenshot({ path: `${outDir}/desktop-watch-escapement.png` });
    await desktop.click('#view-balance');
    await desktop.waitForTimeout(250);
    await desktop.screenshot({ path: `${outDir}/desktop-watch-balance.png` });
    await desktop.click('#view-reset');
    await desktop.waitForTimeout(250);
  }
  await desktop.screenshot({ path: `${outDir}/desktop-beat-${i}.png` });
}

const mobile = await pageFor(390, 844);
await mobile.screenshot({ path: `${outDir}/mobile-opening.png` });
for (let i = 1; i <= 6; i += 1) {
  await mobile.locator(`#beat-${i}`).scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(300);
  if (i === 1) await mobile.screenshot({ path: `${outDir}/mobile-winding.png` });
  if (i === 3) await mobile.screenshot({ path: `${outDir}/mobile-catch.png` });
  if (i === 5) {
    await mobile.screenshot({ path: `${outDir}/mobile-watch.png` });
    await mobile.click('#view-movement');
    await mobile.waitForTimeout(250);
    await mobile.screenshot({ path: `${outDir}/mobile-watch-movement.png` });
    await mobile.click('#view-escapement');
    await mobile.waitForTimeout(250);
    await mobile.screenshot({ path: `${outDir}/mobile-watch-escapement.png` });
    await mobile.click('#view-reset');
  }
  if (i === 6) await mobile.screenshot({ path: `${outDir}/mobile-experiment.png` });
}

const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
console.log(JSON.stringify({ errors, mobileOverflow: overflow }));
await browser.close();
