import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function fresh(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.evaluate(() => window.scrollTo(0, 0));
}

test.describe('W05 chapters and navigation', () => {
  test('chapter nav marks the active chapter and all links reach their section', async ({
    page,
  }) => {
    await fresh(page);
    const links = page.locator('.beats-nav a');
    await expect(links).toHaveCount(8);

    await page.locator('.beats-nav a[data-chapter-nav="2"]').click();
    await expect(page.locator('#beat-1')).toBeInViewport();
    await expect(page.locator('.beats-nav a[data-chapter-nav="2"]')).toHaveAttribute(
      'aria-current',
      'step',
    );

    await page.locator('.beats-nav a[data-chapter-nav="8"]').click();
    await expect(page.locator('#repair')).toBeInViewport();
    await expect(page.locator('.beats-nav a[data-chapter-nav="8"]')).toHaveAttribute(
      'aria-current',
      'step',
    );
  });

  test('deep link to a later chapter initialises the page at that chapter', async ({ page }) => {
    await page.goto('/#repair', { waitUntil: 'networkidle' });
    // The page re-aligns the fragment after the injected illustrations settle.
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
    await expect(page.locator('#repair')).toBeInViewport();
    await expect(page.locator('#repair-title')).toContainText('Four watches on the bench');
    await expect(page.locator('#repair-title')).toContainText('None of them works quite right');
    await expect(page.locator('.beats-nav a[data-chapter-nav="8"]')).toHaveAttribute(
      'aria-current',
      'step',
    );
  });

  test('chapter 03 gears: direction reverses, ratio changes, reset restores', async ({ page }) => {
    await fresh(page);
    await page.locator('#gears').scrollIntoViewIfNeeded();

    const driver = page.locator('#gear-driver');
    const driven = page.locator('#gear-driven');
    await expect(driver).toBeVisible();
    await expect(driven).toBeVisible();
    await expect(page.locator('#gear-ratio')).toHaveText('4 : 1');

    await page.click('#gear-turn');
    await expect(page.locator('#gear-driver-turns')).toHaveText('0.25');
    await expect(page.locator('#gear-driven-turns')).toHaveText('-1.00');

    // Driver turns clockwise, driven gear turns the opposite way.
    const driverRot = await driver.getAttribute('transform');
    const drivenRot = await driven.getAttribute('transform');
    const driverDeg = Number(driverRot?.match(/rotate\((-?[\d.]+)\)/)?.[1] ?? '0');
    const drivenDeg = Number(drivenRot?.match(/rotate\((-?[\d.]+)\)/)?.[1] ?? '0');
    expect(driverDeg).toBeGreaterThan(0);
    expect(drivenDeg).toBeLessThan(0);

    await page.click('#gear-size-20');
    await expect(page.locator('#gear-ratio')).toHaveText('2 : 1');
    await expect(page.locator('#gear-size-20')).toHaveAttribute('aria-pressed', 'true');
    await page.click('#gear-turn');
    await expect(page.locator('#gear-driven-turns')).toHaveText('-0.50');

    await page.click('#gear-reset');
    await expect(page.locator('#gear-driver-turns')).toHaveText('0.00');
    await expect(page.locator('#gear-driven-turns')).toHaveText('0.00');
  });

  test('chapter 03 wheel and pinion and the four train pairs reveal in order', async ({ page }) => {
    await fresh(page);
    await page.locator('#gears').scrollIntoViewIfNeeded();

    await page.click('#compound-turn');
    await expect(page.locator('#compound-readout')).not.toHaveText(
      'The output shaft follows the input, twelve times faster.',
    );
    await page.click('#compound-reset');
    await expect(page.locator('#compound-readout')).toContainText('twelve times faster');

    await page.click('#train-next');
    await expect(page.locator('#train-status')).toContainText('barrel');
    await page.click('#train-next');
    await page.click('#train-next');
    await page.click('#train-next');
    await expect(page.locator('#train-next')).toHaveText('All four pairs revealed');
    await page.click('#train-reset');
    await expect(page.locator('#train-status')).toContainText('Nothing revealed yet');
  });

  test('chapter 03 keyboard support turns the driver gear', async ({ page }) => {
    await fresh(page);
    await page.locator('#gears').scrollIntoViewIfNeeded();
    await page.locator('#gear-driver').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#gear-driver-turns')).not.toHaveText('0.00');
  });

  test('chapter 08 workshop: a stopped watch is diagnosed and restarted', async ({ page }) => {
    await fresh(page);
    await page.locator('#repair').scrollIntoViewIfNeeded();
    await expect(page.locator('#ws-energy')).toHaveText('0%');
    await expect(page.locator('#workshop')).not.toHaveClass(/is-solved/);

    // Starting with no energy does nothing.
    await page.click('#ws-start');
    await page.waitForTimeout(500);
    await expect(page.locator('#ws-status')).toContainText('spring is empty');
    await expect(page.locator('#ws-beats')).toHaveText('0');

    await page.click('#ws-wind-turn');
    await page.click('#ws-wind-turn');
    await expect(page.locator('#ws-sym-energy')).toContainText('stored');

    await page.click('#ws-start');
    await expect
      .poll(async () => Number((await page.locator('#ws-beats').textContent()) ?? '0'), {
        timeout: 10_000,
      })
      .toBeGreaterThanOrEqual(3);
    await expect(page.locator('#workshop')).toHaveClass(/is-solved/);

    await page.click('#ws-reset');
    await expect(page.locator('#workshop')).not.toHaveClass(/is-solved/);
    await expect(page.locator('#ws-beats')).toHaveText('0');
  });

  test('isolated teaching spring does not disturb the main watch state', async ({ page }) => {
    await fresh(page);

    // Wind the main watch, then run the unregulated release sandbox.
    await page.click('#wind-turn');
    await page.click('#wind-turn');
    await expect(page.locator('#winding-percent')).not.toHaveText('0');

    await page.locator('#beat-2').scrollIntoViewIfNeeded();
    await page.click('#wild-release');
    await page.waitForTimeout(600);

    await page.locator('#beat-1').scrollIntoViewIfNeeded();
    await expect(page.locator('#winding-percent')).not.toHaveText('0');

    await page.locator('#beat-5').scrollIntoViewIfNeeded();
    await expect(page.locator('#watch-energy')).not.toHaveText('0%');
  });
});
