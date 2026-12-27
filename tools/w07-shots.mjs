import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:5180/';
const out = process.argv[3] ?? 'docs/verification/w07/screenshots';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

async function captureViewport(width, height, tag) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('console', (m) => m.type() === 'error' && errors.push(`${tag}: ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`${tag}: ${e}`));
  await page.goto(`${base}#repair`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const shot = async (name) => {
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${out}/${name}.png` });
  };

  await page.locator('#repair').scrollIntoViewIfNeeded();
  await shot(`${tag}-workshop-energy-start`);

  // Case 01: wind, then start.
  await page.click('#ws-wind-turn');
  await page.click('#ws-wind-turn');
  await page.click('#ws-wind-turn');
  await page.click('#ws-start');
  await page.waitForTimeout(1400);
  await shot(`${tag}-workshop-energy-repaired`);

  // Case 02: coupling out.
  await page.click('.ws-tab[data-scenario="transmission"]');
  await page.waitForTimeout(250);
  await shot(`${tag}-workshop-transmission`);

  // Case 03: decaying swing.
  await page.click('.ws-tab[data-scenario="impulse"]');
  await page.click('#ws-start');
  await page.waitForTimeout(1600);
  await shot(`${tag}-workshop-impulse-decay`);

  // Case 04: slow watch and drift.
  await page.click('.ws-tab[data-scenario="rhythm"]');
  await page.waitForTimeout(500);
  await shot(`${tag}-workshop-rhythm-start`);
  for (let i = 0; i < 4; i += 1) await page.click('#ws-weight-in');
  await page.waitForTimeout(1500);
  await shot(`${tag}-workshop-rhythm-repaired`);

  // Finale.
  await page.locator('#finale').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await shot(`${tag}-finale-running`);
  await page.click('.finale__part[data-part="escapement"]');
  await shot(`${tag}-finale-part-escapement`);
  await page.click('#finale-crown');
  await page.click('#finale-set-fwd');
  await page.waitForTimeout(200);
  await shot(`${tag}-finale-crown-out`);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await page.close();
  return { width, height, horizontalOverflow: overflow };
}

const report = [];
for (const vp of [
  { width: 1440, height: 900, tag: 'desktop' },
  { width: 1920, height: 1080, tag: 'wide' },
  { width: 1280, height: 800, tag: 'laptop' },
  { width: 768, height: 1024, tag: 'tablet' },
  { width: 390, height: 844, tag: 'mobile' },
]) {
  report.push(await captureViewport(vp.width, vp.height, vp.tag));
}

fs.writeFileSync(
  `${out}/../logs/screenshots.json`,
  `${JSON.stringify({ report, errors }, null, 2)}\n`,
);
console.log(JSON.stringify({ report, errors }, null, 2));
await browser.close();
