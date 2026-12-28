/**
 * W08–W09 evidence capture: walks the complete journey at the required
 * viewports, records console errors and horizontal overflow, and writes
 * screenshots into docs/verification/w08-w09/screenshots/.
 *
 * Usage: node tools/w08-shots.mjs [baseUrl] [outDir]
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:5180/';
const out = process.argv[3] ?? 'docs/verification/w08-w09/screenshots';
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const report = [];

const CHAPTERS = [
  { id: 'chapter-1', tag: '01-watch' },
  { id: 'beat-1', tag: '02-wind' },
  { id: 'beat-2', tag: '02-release' },
  { id: 'gears', tag: '03-gears' },
  { id: 'beat-3', tag: '04-gate' },
  { id: 'beat-4', tag: '05-rhythm' },
  { id: 'beat-6', tag: '06-keep-going' },
  { id: 'beat-5', tag: '07-time' },
];

async function captureViewport(vp) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  page.on('console', (m) => m.type() === 'error' && errors.push(`${vp.tag}: ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`${vp.tag}: ${e}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const shot = async (name) => {
    await page.waitForTimeout(220);
    await page.screenshot({ path: `${out}/${vp.tag}-${name}.png` });
  };

  // Capture the true first view at the top of the page before moving on.
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(CHAPTERS[0].tag);
  for (const chapter of CHAPTERS.slice(1)) {
    await page.locator(`#${chapter.id}`).scrollIntoViewIfNeeded();
    await shot(chapter.tag);
  }

  // Chapter 08 workshop and the finale.
  await page.locator('#repair').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await shot('08-workshop-start');

  // Active mobile nav link must be scrolled into view when deep in the page.
  const navActive = await page.evaluate(() => {
    const link = document.querySelector('.beats-nav a[aria-current="step"]');
    if (!link) return null;
    const r = link.getBoundingClientRect();
    return { text: link.textContent?.trim(), left: Math.round(r.left), right: Math.round(r.right) };
  });

  await page.click('.ws-tab[data-scenario="rhythm"]');
  await page.waitForTimeout(400);
  await shot('08-workshop-rhythm');

  for (let i = 0; i < 4; i += 1) await page.click('#ws-weight-in');
  await page.waitForTimeout(1400);
  await shot('08-workshop-repaired');

  await page.locator('#finale').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('09-finale-running');
  await page.click('.finale__part[data-part="escapement"]');
  await shot('09-finale-escapement');
  await page.click('#finale-crown');
  await page.click('#finale-set-fwd');
  await page.waitForTimeout(200);
  await shot('09-finale-crown-out');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await page.close();
  return {
    viewport: `${vp.width}x${vp.height}`,
    tag: vp.tag,
    horizontalOverflow: overflow,
    activeNavAtChapter08: navActive,
  };
}

for (const vp of [
  { width: 1920, height: 1080, tag: 'wide' },
  { width: 1440, height: 900, tag: 'desktop' },
  { width: 1280, height: 800, tag: 'laptop' },
  { width: 768, height: 1024, tag: 'tablet' },
  { width: 390, height: 844, tag: 'mobile' },
  { width: 360, height: 780, tag: 'narrow' },
]) {
  report.push(await captureViewport(vp));
}

// Full-page desktop and mobile captures for the before/after evidence.
for (const vp of [
  { width: 1440, height: 900, tag: 'desktop' },
  { width: 390, height: 844, tag: 'mobile' },
]) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/${vp.tag}-full-page.png`, fullPage: true });
  await page.close();
}

await browser.close();

const summary = { capturedAt: new Date().toISOString(), base, errors, viewports: report };
fs.writeFileSync(`${out}/capture-report.json`, JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
