/**
 * W10–W11 responsive verification against the **production preview** build.
 *
 * Walks the complete journey at seven viewports, records console errors,
 * horizontal overflow, undersized pointer targets and clipped visible text,
 * and writes screenshots into docs/verification/w10-w11/screenshots/.
 *
 * Usage: node tools/w10-shots.mjs [baseUrl] [outDir]
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4180/anatomy-of-time/';
const out = process.argv[3] ?? 'docs/verification/w10-w11/screenshots';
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

/** Interactive controls smaller than the WCAG 2.2 AA 24-px minimum. */
async function smallTargets(page) {
  return page.evaluate(() => {
    const found = [];
    const nodes = document.querySelectorAll(
      'button, a[href], input, [role="slider"], [role="button"], [tabindex="0"]',
    );
    for (const el of nodes) {
      if (el.closest('.is-hidden, [hidden]')) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const style = getComputedStyle(el);
      if (style.visibility === 'hidden' || style.display === 'none') continue;
      if (r.width < 24 || r.height < 24) {
        found.push({
          el: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}`,
          w: Math.round(r.width),
          h: Math.round(r.height),
        });
      }
    }
    return found.slice(0, 15);
  });
}

/** Visible text that is horizontally clipped by its own box. */
async function clippedText(page) {
  return page.evaluate(() => {
    const found = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent || node.textContent.trim().length < 3) continue;
      const el = node.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      if (el.closest('.is-hidden, [hidden], svg')) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (style.overflow === 'visible' && style.textOverflow !== 'ellipsis') continue;
      if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
        found.push({
          el: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}`,
          text: (node.textContent ?? '').trim().slice(0, 40),
          scroll: el.scrollWidth,
          client: el.clientWidth,
        });
      }
    }
    return found.slice(0, 15);
  });
}

async function captureViewport(vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    hasTouch: vp.touch === true,
    isMobile: vp.touch === true,
  });
  const page = await context.newPage();
  page.on('console', (m) => m.type() === 'error' && errors.push(`${vp.tag}: ${m.text()}`));
  page.on('pageerror', (e) => errors.push(`${vp.tag}: ${e}`));
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);

  const shot = async (name) => {
    await page.waitForTimeout(220);
    await page.screenshot({ path: `${out}/${vp.tag}-${name}.png` });
  };

  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(CHAPTERS[0].tag);
  for (const chapter of CHAPTERS.slice(1)) {
    await page.locator(`#${chapter.id}`).scrollIntoViewIfNeeded();
    await shot(chapter.tag);
  }

  await page.locator('#repair').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  await shot('08-workshop-start');

  await page.locator('.ws-tab[data-scenario="rhythm"]').click();
  await page.waitForTimeout(400);
  await shot('08-workshop-rhythm');
  for (let i = 0; i < 4; i += 1) await page.locator('#ws-weight-in').click();
  await page.waitForTimeout(1400);
  await shot('08-workshop-repaired');

  await page.locator('#finale').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot('09-finale-running');
  await page.locator('.finale__part[data-part="escapement"]').click();
  await shot('09-finale-escapement');
  await page.locator('#finale-crown').click();
  await page.locator('#finale-set-fwd').click();
  await page.waitForTimeout(200);
  await shot('09-finale-crown-out');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  const result = {
    viewport: `${vp.width}x${vp.height}`,
    tag: vp.tag,
    touch: vp.touch === true,
    horizontalOverflow: overflow,
    smallTargets: await smallTargets(page),
    clippedText: await clippedText(page),
  };
  await context.close();
  return result;
}

for (const vp of [
  { width: 1920, height: 1080, tag: 'wide' },
  { width: 1440, height: 900, tag: 'desktop' },
  { width: 1280, height: 800, tag: 'laptop' },
  { width: 768, height: 1024, tag: 'tablet' },
  { width: 390, height: 844, tag: 'mobile', touch: true },
  { width: 360, height: 780, tag: 'narrow', touch: true },
  { width: 320, height: 640, tag: 'tiny', touch: true },
]) {
  report.push(await captureViewport(vp));
}

// 200 % browser zoom is equivalent to a 720x450 CSS-pixel viewport at 1440x900.
const zoom = await browser.newContext({
  viewport: { width: 720, height: 450 },
  deviceScaleFactor: 2,
});
const zoomPage = await zoom.newPage();
zoomPage.on('pageerror', (e) => errors.push(`zoom200: ${e}`));
await zoomPage.goto(base, { waitUntil: 'networkidle' });
await zoomPage.waitForTimeout(400);
await zoomPage.evaluate(() => window.scrollTo(0, 0));
await zoomPage.screenshot({ path: `${out}/zoom-200-opening.png` });
await zoomPage.locator('#repair').scrollIntoViewIfNeeded();
await zoomPage.waitForTimeout(300);
await zoomPage.screenshot({ path: `${out}/zoom-200-workshop.png` });
const zoomOverflow = await zoomPage.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
await zoom.close();

await browser.close();

const summary = {
  capturedAt: new Date().toISOString(),
  base,
  errors,
  viewports: report,
  zoom200: { cssViewport: '720x450 @2x', horizontalOverflow: zoomOverflow },
};
fs.writeFileSync(`${out}/capture-report.json`, JSON.stringify(summary, null, 2));
console.log(
  JSON.stringify(
    {
      errors,
      viewports: report.map((r) => ({
        viewport: r.viewport,
        overflow: r.horizontalOverflow,
        smallTargets: r.smallTargets.length,
        clippedText: r.clippedText.length,
      })),
      zoom200: summary.zoom200,
    },
    null,
    2,
  ),
);
