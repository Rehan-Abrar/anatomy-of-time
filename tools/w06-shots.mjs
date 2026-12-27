import { chromium } from '@playwright/test';
import fs from 'node:fs';

const out = process.argv[2] ?? 'docs/verification/w06/screenshots';
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
await page.waitForTimeout(400);

const shot = async (id, name) => {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${name}.png` });
};

await shot('chapter-1', 'desktop-hero');
await shot('beat-1', 'desktop-ch02-wind');
await shot('beat-2', 'desktop-ch02-release');

await page.click('#wild-release');
await page.waitForTimeout(250);
await page.evaluate(() => document.querySelector('.compare').scrollIntoView({ block: 'center' }));
await page.waitForTimeout(200);
await page.screenshot({ path: `${out}/desktop-ch02-compare-running.png` });
await page.waitForTimeout(1800);
await page.screenshot({ path: `${out}/desktop-ch02-compare-after.png` });
await page.click('#cmp-skip');
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}/desktop-ch02-compare-skip.png` });

await page.locator('#gears').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.locator('#gear-predict').scrollIntoViewIfNeeded();
await page.click('#predict-opposite');
await page.screenshot({ path: `${out}/desktop-ch03-predict.png` });
await page.click('#gear-full-turn');
await page.waitForTimeout(200);
await page.locator('#gear-art').scrollIntoViewIfNeeded();
await page.screenshot({ path: `${out}/desktop-ch03-turned.png` });
await page.locator('#compound-shaft-art').scrollIntoViewIfNeeded();
await page.click('#compound-turn');
await page.waitForTimeout(200);
await page.screenshot({ path: `${out}/desktop-ch03-shaft.png` });

await page.locator('#beat-3').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}/desktop-ch04-catch.png` });
await page.click('#esc-next');
await page.click('#esc-next');
await page.waitForTimeout(300);
await page.screenshot({ path: `${out}/desktop-ch04-impulse.png` });

await page.click('#wind-turn');
await page.locator('#beat-4').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.click('#balance-start');
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/desktop-ch05-rhythm.png` });
await page.locator('#exp-stiffness').fill('1.04');
await page.dispatchEvent('#exp-stiffness', 'input');
await page.waitForTimeout(600);
await page.screenshot({ path: `${out}/desktop-ch05-mistuned.png` });
await page.locator('#springpair-art').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}/desktop-ch05-springs.png` });

await page.locator('#beat-6').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.click('#exp-start');
await page.waitForTimeout(2200);
await page.locator('#exp-trace').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.screenshot({ path: `${out}/desktop-ch06-trace.png` });
await page.click('#exp-impulse');
await page.waitForTimeout(1800);
await page.screenshot({ path: `${out}/desktop-ch06-decay.png` });

await page.locator('#beat-5').scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await page.click('#watch-wind');
await page.click('#watch-step5');
await page.waitForTimeout(250);
await page.evaluate(() => document.querySelector('.beat-chain').scrollIntoView({ block: 'start' }));
await page.waitForTimeout(200);
await page.screenshot({ path: `${out}/desktop-ch07-counting.png` });
await page.locator('#beat-5').scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
await page.screenshot({ path: `${out}/desktop-ch07-time.png` });

await shot('repair', 'desktop-ch08-repair');

const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
for (const id of ['beat-2', 'gears', 'beat-3', 'beat-4', 'beat-6', 'beat-5']) {
  await mobile.goto('http://localhost:5180/', { waitUntil: 'networkidle' });
  await mobile.locator(`#${id}`).scrollIntoViewIfNeeded();
  await mobile.waitForTimeout(250);
  await mobile.screenshot({ path: `${out}/mobile-${id}.png` });
}
const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);

console.log(JSON.stringify({ errors, mobileOverflow: overflow }));
await browser.close();
