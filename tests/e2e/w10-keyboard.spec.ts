/**
 * W10–W11 keyboard review.
 *
 * Reachability is measured from the top of the document with Tab alone, and
 * operability is measured by activating controls with Enter / Space / arrow
 * keys only. Together they show the experience can be driven without a pointer.
 */
import { expect, test, type Page } from '@playwright/test';

async function fresh(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
}

/** Walk the real Tab order from the top of the document. */
async function tabOrder(page: Page, presses = 160): Promise<string[]> {
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    window.scrollTo(0, 0);
  });
  const order: string[] = [];
  for (let i = 0; i < presses; i += 1) {
    await page.keyboard.press('Tab');
    const key = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return '';
      return (
        el.id || el.getAttribute('data-scenario') || el.className.toString().split(/\s+/)[0] || '?'
      );
    });
    if (key) order.push(key);
  }
  return order;
}

async function press(page: Page, selector: string, key = 'Enter'): Promise<void> {
  await page.locator(selector).focus();
  await page.keyboard.press(key);
}

test.describe('W10 keyboard review', () => {
  test.setTimeout(120_000);

  test('the skip link is first and every essential control is in the Tab order', async ({
    page,
  }) => {
    await fresh(page);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();

    const order = await tabOrder(page);
    const required = [
      'sound-toggle',
      'hero-open',
      'hero-wind',
      'wind-turn',
      'wild-release',
      'gear-driver',
      'gear-turn',
      'predict-opposite',
      'esc-next',
      'catch-lift',
      'balance-hit',
      'balance-weight-a',
      'exp-stiffness',
      'exp-inertia',
      'balance-start',
      'exp-impulse',
      'exp-start',
      'view-movement',
      'watch-start',
      'speed-slow',
      'watch-step',
      'ws-wind-turn',
      'ws-start',
      'ws-hint',
      'ws-reset',
      'finale-pause',
      'finale-crown',
      'finale-path-btn',
    ];
    const missing = required.filter((id) => !order.includes(id));
    expect(missing, `not reachable with Tab: ${missing.join(', ')}`).toEqual([]);
    expect(order.length).toBeGreaterThan(40);
  });

  test('a focused control is never hidden behind the sticky header', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await fresh(page);
    const headerBox = await page.locator('#top').boundingBox();
    const headerBottom = (headerBox?.y ?? 0) + (headerBox?.height ?? 0);

    for (let i = 0; i < 45; i += 1) {
      await page.keyboard.press('Tab');
      // Let the 150 ms skip-link reveal and scroll-into-view settle before measuring.
      await page.waitForTimeout(200);
      const covered = await page.evaluate((bottom) => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        // Controls that live inside the sticky bar are expected to sit over it.
        if (el.closest('#top')) return null;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return null;
        if (r.top >= bottom) return false;
        const hit = document.elementFromPoint(
          Math.min(window.innerWidth - 1, r.left + Math.max(1, r.width / 2)),
          Math.min(window.innerHeight - 1, Math.max(1, r.top + r.height / 2)),
        );
        return !(hit && (hit === el || el.contains(hit) || hit.contains(el)));
      }, headerBottom);
      if (covered !== null) expect(covered, `focus obscured after Tab ${i + 1}`).toBe(false);
    }
  });

  test('the balance sliders and start button work from the keyboard', async ({ page }) => {
    await fresh(page);
    await page.locator('#beat-4').scrollIntoViewIfNeeded();
    await page.locator('#exp-inertia').focus();
    const before = await page.locator('#exp-inertia').inputValue();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    expect(await page.locator('#exp-inertia').inputValue()).not.toBe(before);
    await expect(page.locator('#exp-frequency')).not.toHaveText('2.50 osc/s');

    for (let i = 0; i < 2; i += 1) await page.keyboard.press('ArrowLeft');
    await expect(page.locator('#exp-frequency')).toHaveText('2.50 osc/s');

    // The balance cannot run on an empty spring, so wind first from the keyboard.
    await press(page, '#balance-wind');
    await press(page, '#balance-start');
    await expect
      .poll(async () => Number(await page.locator('#balance-beats').textContent()), {
        timeout: 12_000,
      })
      .toBeGreaterThan(1);
  });

  test('the gear playground can be predicted and turned from the keyboard', async ({ page }) => {
    await fresh(page);
    await page.locator('#gears').scrollIntoViewIfNeeded();
    await press(page, '#predict-opposite');
    await expect(page.locator('#predict-opposite')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('#gear-driver').focus();
    for (let i = 0; i < 8; i += 1) await page.keyboard.press('ArrowRight');
    await expect(page.locator('#gear-driver-turns')).not.toHaveText('0.00');
    await expect(page.locator('#gear-driven-turns')).not.toHaveText('0.00');
  });

  test('repair cases 01 and 04 can be completed with keyboard activation only', async ({
    page,
  }) => {
    await fresh(page);
    await page.locator('#repair').scrollIntoViewIfNeeded();

    await press(page, '#ws-wind-turn');
    await expect(page.locator('#ws-energy')).not.toHaveText('0%');
    await press(page, '#ws-start');
    await expect(page.locator('#ws-success')).toBeVisible({ timeout: 25_000 });

    await press(page, '.ws-tab[data-scenario="rhythm"]');
    await page.waitForTimeout(300);
    await page.locator('#ws-weight-in').focus();
    // Read the rhythm back after each press, the way a visitor would.
    for (let i = 0; i < 12; i += 1) {
      if ((await page.locator('#ws-rhythm').textContent())?.trim() === '2.50 /s') break;
      await page.keyboard.press('Enter');
      await page.waitForTimeout(60);
    }
    await expect(page.locator('#ws-rhythm')).toHaveText('2.50 /s');
    await expect(page.locator('#ws-success')).toBeVisible({ timeout: 30_000 });
  });

  test('the finale is operable from the keyboard', async ({ page }) => {
    await fresh(page);
    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    await press(page, '#finale-pause');
    await expect(page.locator('#finale-pause')).toHaveAttribute('aria-pressed', 'true');
    await press(page, '#finale-pause');
    await expect(page.locator('#finale-pause')).toHaveAttribute('aria-pressed', 'false');

    await press(page, '#finale-crown');
    await expect(page.locator('#finale-crown')).toHaveAttribute('aria-pressed', 'true');

    await press(page, '#finale-path-btn');
    await page.waitForTimeout(400);
    await expect(page.locator('#finale-note')).not.toBeEmpty();
  });

  test('audio is opt-in and the mute toggle works from the keyboard', async ({ page }) => {
    await fresh(page);
    await press(page, '#sound-toggle');
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'true');
    await press(page, '#sound-toggle');
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'false');
  });
});
