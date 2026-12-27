import { expect, test, type Page } from '@playwright/test';

const EXPERIENCE = '/experience/';

async function fresh(page: Page): Promise<void> {
  await page.goto(EXPERIENCE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(120);
}

test.describe('Flagship experience', () => {
  test('loads without console errors and shows the central question', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(String(err)));
    await fresh(page);
    await expect(page.locator('h1')).toContainText('use all its energy at once');
    expect(errors).toEqual([]);
  });

  test('beat 1 winds by button, keyboard and circular pointer drag', async ({ page }) => {
    await fresh(page);
    const percent = page.locator('#winding-percent');
    await expect(percent).toHaveText('0');
    await page.click('#wind-turn');
    await expect(percent).toHaveText('12');
    // Winding is one-way: draining then reverse interaction must not lower it further by reversing.
    await page.locator('#crown-orbit').focus();
    await page.keyboard.press('ArrowUp');
    await expect(percent).toHaveText('18');

    // Circular drag on the crown adds energy.
    const box = await page.locator('#crown-orbit .hw-crown-cap').boundingBox();
    if (!box) throw new Error('crown not visible');
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    await page.mouse.move(cx + 36, cy);
    await page.mouse.down();
    for (let i = 1; i <= 32; i += 1) {
      const a = (i / 32) * Math.PI * 2 * 1.6;
      await page.mouse.move(cx + Math.cos(a) * 36, cy + Math.sin(a) * 36);
    }
    await page.mouse.up();
    const after = Number(await percent.textContent());
    expect(after).toBeGreaterThan(18);
    await expect(page.locator('#winding-gauge')).toHaveAttribute('aria-valuenow', String(after));
  });

  test('beat 2 unregulated release drains the store and does not count beats', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-2').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(page.locator('#wild-percent')).toHaveText('12');
    await page.click('#wild-release');
    await expect(page.locator('#wild-percent')).toHaveText('0', { timeout: 6000 });
    await expect(page.locator('#wild-result')).toContainText('seconds');
    await expect(page.locator('#wild-status')).toContainText('Stopped');
    // Free release is not regulated beat counting.
    await expect(page.locator('#watch-beats')).toHaveText('0');
  });

  test('beat 3 catch advances exactly one 12 degree step per lift', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    const transformBefore = await page.locator('#catch-wheel').getAttribute('transform');
    await page.click('#catch-lift');
    await expect(page.locator('#catch-steps')).toHaveText('1');
    const transformAfter = await page.locator('#catch-wheel').getAttribute('transform');
    expect(transformBefore).toContain('rotate(0)');
    expect(transformAfter).toContain('rotate(12)');
    await page.click('#catch-lift');
    await expect(page.locator('#catch-steps')).toHaveText('2');
    await expect(page.locator('#catch-wheel')).toHaveAttribute('transform', /rotate\(24\)/);
  });

  test('beat 4 balance swings and drives the linked escape wheel', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-4').scrollIntoViewIfNeeded();
    await page.click('#balance-start');
    await expect
      .poll(async () => Number(await page.locator('#balance-beats').textContent()))
      .toBeGreaterThan(4);
    const t = await page.locator('#balance-escape').getAttribute('transform');
    expect(t).toMatch(/rotate\((-)?\d+/);
    await page.click('#balance-pause');
    const frozen = await page.locator('#balance-beats').textContent();
    await page.waitForTimeout(500);
    await expect(page.locator('#balance-beats')).toHaveText(frozen ?? '');
  });

  test('beat 5 connected watch: start, hands advance, pause, slow motion, reset', async ({
    page,
  }) => {
    await fresh(page);
    for (let i = 0; i < 4; i += 1) await page.click('#wind-turn');
    await page.locator('#beat-5').scrollIntoViewIfNeeded();
    await page.click('#watch-start');
    await expect
      .poll(async () => Number(await page.locator('#watch-beats').textContent()))
      .toBeGreaterThan(4);
    await expect(page.locator('#watch-time')).not.toHaveText('00:00:00');
    const handBefore = await page.locator('#hand-seconds').getAttribute('transform');
    expect(handBefore).not.toBeNull();

    await page.click('#watch-pause');
    const beatsAtPause = await page.locator('#watch-beats').textContent();
    await page.waitForTimeout(400);
    await expect(page.locator('#watch-beats')).toHaveText(beatsAtPause ?? '');

    await page.click('#watch-pause');
    await page.click('#speed-slow');
    await expect(page.locator('#speed-slow')).toHaveAttribute('aria-pressed', 'true');
    const slowStart = Number(await page.locator('#watch-beats').textContent());
    await page.waitForTimeout(1600);
    const slowEnd = Number(await page.locator('#watch-beats').textContent());
    expect(slowEnd - slowStart).toBeGreaterThan(0);
    expect(slowEnd - slowStart).toBeLessThan(5);

    await page.click('#watch-reset');
    await expect(page.locator('#watch-beats')).toHaveText('0');
    await expect(page.locator('#watch-energy')).toHaveText('0%');
    await expect(page.locator('#watch-status')).toContainText('spring is empty');
  });

  test('beat 6: stiffness changes rhythm, removing impulses decays the swing, restore recovers', async ({
    page,
  }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.click('#wind-turn');
    await page.locator('#beat-6').scrollIntoViewIfNeeded();
    await page.click('#exp-start');
    await page.waitForTimeout(300);
    await expect(page.locator('#exp-frequency')).toHaveText('2.50 swings/s');

    await page.locator('#exp-stiffness').fill('1.04');
    await page.dispatchEvent('#exp-stiffness', 'input');
    await expect(page.locator('#exp-frequency')).not.toHaveText('2.50 swings/s');
    await expect(page.locator('#exp-drift')).not.toHaveText('0 s per day');

    await page.click('#exp-impulse');
    await expect(page.locator('#exp-impulse')).toHaveAttribute('aria-checked', 'false');
    await expect
      .poll(async () =>
        Number((await page.locator('#exp-amplitude').textContent())?.replace('%', '')),
      )
      .toBeLessThan(60);
    await expect(page.locator('#exp-status')).toContainText('fading');

    await page.click('#exp-restore');
    await expect(page.locator('#exp-frequency')).toHaveText('2.50 swings/s');
    await expect(page.locator('#exp-impulse')).toHaveAttribute('aria-checked', 'true');
    await expect
      .poll(async () =>
        Number((await page.locator('#exp-amplitude').textContent())?.replace('%', '')),
      )
      .toBeGreaterThan(20);
  });

  test('sound is opt-in and muted by default', async ({ page }) => {
    await fresh(page);
    const toggle = page.locator('#sound-toggle');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(toggle).toContainText('Sound on');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  test('responsive: no horizontal overflow at five widths and screenshots captured', async ({
    page,
  }) => {
    const widths = [1920, 1440, 1280, 768, 390];
    for (const width of widths) {
      await page.setViewportSize({ width, height: width >= 1280 ? 900 : 844 });
      await fresh(page);
      const metrics = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
      }));
      expect(metrics.scrollW).toBeLessThanOrEqual(metrics.clientW);
      if (width === 1440 || width === 390) {
        await page.screenshot({
          path: `docs/verification/w03/screenshots/experience-${width === 1440 ? 'desktop' : 'mobile'}.png`,
          fullPage: true,
        });
      }
    }
  });
});
