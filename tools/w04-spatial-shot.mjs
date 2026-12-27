import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto('http://localhost:5180/prototypes/spatial/', { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.screenshot({ path: 'docs/verification/w04/screenshots/spatial-desktop.png' });
const stage = await page.locator('#spatial-stage').boundingBox();
if (stage) {
  await page.mouse.move(stage.x + 200, stage.y + 200);
  await page.mouse.down();
  await page.mouse.move(stage.x + 280, stage.y + 170, { steps: 8 });
  await page.mouse.up();
}
await page.waitForTimeout(250);
await page.screenshot({ path: 'docs/verification/w04/screenshots/spatial-tilted.png' });
await page.setViewportSize({ width: 390, height: 844 });
await page.waitForTimeout(300);
await page.screenshot({ path: 'docs/verification/w04/screenshots/spatial-mobile.png' });
console.log(JSON.stringify({ errors }));
await browser.close();
