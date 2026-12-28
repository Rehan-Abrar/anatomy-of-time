/**
 * W10–W11 accessibility-tree review.
 *
 * This inspects the browser accessibility tree — it is **not** a screen-reader
 * test. It records landmarks, heading structure, live regions, named controls
 * and the role/value of the interactive SVG handles.
 *
 * Usage: node tools/w10-a11y-tree.mjs [baseUrl] [outFile]
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4180/anatomy-of-time/';
const outFile = process.argv[3] ?? 'docs/verification/w10-w11/logs/a11y-tree.json';

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);

const structure = await page.evaluate(() => {
  const landmarks = [
    ...document.querySelectorAll('header, nav, main, footer, section[aria-labelledby], [role]'),
  ]
    .slice(0, 60)
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      role: el.getAttribute('role') ?? '',
      label:
        el.getAttribute('aria-label') ??
        (el.getAttribute('aria-labelledby')
          ? (document.getElementById(el.getAttribute('aria-labelledby'))?.textContent?.trim() ?? '')
          : ''),
    }));

  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => ({
    level: Number(h.tagName[1]),
    text: (h.textContent ?? '').trim().slice(0, 80),
  }));

  const liveRegions = [...document.querySelectorAll('[aria-live]')].map((el) => ({
    id: el.id,
    live: el.getAttribute('aria-live'),
    role: el.getAttribute('role') ?? '',
    text: (el.textContent ?? '').trim().slice(0, 60),
  }));

  const namedControls = [
    ...document.querySelectorAll(
      'button, a[href], input, [role="slider"], [role="button"], [tabindex="0"]',
    ),
  ].map((el) => {
    const explicitLabel = el.id
      ? document.querySelector(`label[for="${el.id}"]`)?.textContent?.trim()
      : null;
    const name =
      el.getAttribute('aria-label') ??
      (el.getAttribute('aria-labelledby')
        ? document.getElementById(el.getAttribute('aria-labelledby'))?.textContent?.trim()
        : (explicitLabel ?? (el.textContent ?? '').trim()));
    return {
      tag: el.tagName.toLowerCase(),
      id: el.id,
      role: el.getAttribute('role') ?? '',
      name: (name ?? '').slice(0, 60),
      value: el.getAttribute('aria-valuenow') ?? el.getAttribute('aria-pressed') ?? '',
    };
  });
  const unnamed = namedControls.filter((c) => !c.name);

  const svgs = [...document.querySelectorAll('svg')].map((s) => ({
    cls: s.getAttribute('class') ?? '',
    role: s.getAttribute('role') ?? '',
    hidden: s.getAttribute('aria-hidden') ?? '',
    hasTitle: Boolean(s.querySelector('title')),
  }));

  const decorative = svgs.filter((s) => s.role === 'presentation' || s.hidden === 'true').length;

  return {
    landmarks,
    headingOutline: headings,
    headingLevelsJump: headings.some((h, i) => i > 0 && h.level > headings[i - 1].level + 1),
    liveRegions,
    controls: namedControls.length,
    unnamedControls: unnamed,
    svgCount: svgs.length,
    svgRoles: svgs.map(
      (s) =>
        `${s.cls || '(no class)'}:${s.role || s.hidden || 'none'}${s.hasTitle ? '+title' : ''}`,
    ),
    decorativeSvgs: decorative,
  };
});

// Accessibility snapshot of the key regions, from the browser's own tree.
const snapshots = {};
for (const [name, selector] of [
  ['opening', '#chapter-1'],
  ['workshop', '#workshop'],
  ['finale', '#finale'],
]) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  snapshots[name] = await page.locator(selector).ariaSnapshot();
}

await browser.close();

fs.mkdirSync('docs/verification/w10-w11/logs', { recursive: true });
fs.writeFileSync(
  outFile,
  JSON.stringify({ capturedAt: new Date().toISOString(), base, structure, snapshots }, null, 2),
);
console.log(
  JSON.stringify(
    {
      landmarks: structure.landmarks.length,
      headings: structure.headingOutline.length,
      headingLevelsJump: structure.headingLevelsJump,
      liveRegions: structure.liveRegions.length,
      controls: structure.controls,
      unnamedControls: structure.unnamedControls,
      svgCount: structure.svgCount,
      svgRoleSummary: [...new Set(structure.svgRoles)],
    },
    null,
    1,
  ),
);
