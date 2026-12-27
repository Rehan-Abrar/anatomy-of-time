import { chromium } from '@playwright/test';
import fs from 'node:fs';

const out = 'docs/verification/w05/screenshots';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/desktop-hero.png` });

for (const id of ['beat-1', 'beat-2', 'gears', 'beat-3', 'beat-4', 'beat-6', 'beat-5', 'repair']) {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${out}/desktop-${id}.png` });
}
await page.screenshot({ path: `${out}/desktop-full.png`, fullPage: true });

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
mobile.on('console', (m) => m.type() === 'error' && errors.push('mobile: ' + m.text()));
mobile.on('pageerror', (e) => errors.push('mobile: ' + String(e)));
await mobile.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
await mobile.waitForTimeout(300);

const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
await mobile.screenshot({ path: `${out}/mobile-hero.png` });
for (const id of ['gears', 'beat-4', 'beat-5', 'repair']) {
  await mobile.locator(`#${id}`).scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(250);
  await mobile.screenshot({ path: `${out}/mobile-${id}.png` });
}

console.log(JSON.stringify({ errors, mobileOverflow: overflow }));
await browser.close();
