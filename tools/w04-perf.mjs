import { chromium } from 'playwright';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:5180/experience/', { waitUntil: 'networkidle' });
await page.locator('#beat-5').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.click('#watch-wind');
await page.click('#watch-start');
await page.waitForTimeout(400);
const perf = await page.evaluate(async () => {
  const longTasks = [];
  try {
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) longTasks.push(Math.round(entry.duration));
    }).observe({ entryTypes: ['longtask'] });
  } catch {
    /* longtask unsupported */
  }
  const gaps = [];
  let last = performance.now();
  await new Promise((resolve) => {
    const start = last;
    function tick(now) {
      gaps.push(now - last);
      last = now;
      if (now - start < 3000) requestAnimationFrame(tick);
      else resolve(undefined);
    }
    requestAnimationFrame(tick);
  });
  const beats = document.querySelector('#watch-beats')?.textContent ?? '';
  return {
    frames: gaps.length,
    avgFrameMs: gaps.reduce((a, b) => a + b, 0) / gaps.length,
    maxFrameGapMs: Math.max(...gaps),
    longTasks,
    beatsAfter: beats,
    domNodes: document.querySelectorAll('*').length,
  };
});
const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
await mobile.goto('http://localhost:5180/experience/', { waitUntil: 'networkidle' });
const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);
console.log(JSON.stringify({ perf, mobileOverflow: overflow }, null, 2));
await browser.close();
