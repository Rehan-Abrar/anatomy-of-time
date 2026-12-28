/**
 * W10–W11 cross-browser workflow check, run against the production preview.
 *
 * One representative end-to-end run per engine: open, navigate, wind, use the
 * gear playground, step the escapement, adjust the balance, complete a repair,
 * and operate the finale — including a keyboard path.
 */
import { expect, test, type Page } from '@playwright/test';

async function collectErrors(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
}

test.describe('W10 cross-browser workflow (production preview)', () => {
  test('opens the production root and loads its assets', async ({ page }) => {
    const errors = await collectErrors(page);
    const failed: string[] = [];
    page.on('requestfailed', (r) => failed.push(`${r.url()} ${r.failure()?.errorText ?? ''}`));
    const bad: string[] = [];
    page.on('response', (r) => {
      if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
    });

    await page.goto('', { waitUntil: 'networkidle' });
    await expect(page.locator('#hero-title')).toBeVisible();
    await expect(page.locator('#hero-art svg')).toBeVisible();
    expect(bad, `failed responses: ${bad.join(', ')}`).toEqual([]);
    expect(failed, `failed requests: ${failed.join(', ')}`).toEqual([]);
    expect(errors, `console errors: ${errors.join(' | ')}`).toEqual([]);
  });

  test('navigates, winds, turns gears, steps the escapement and runs the balance', async ({
    page,
  }) => {
    const errors = await collectErrors(page);
    await page.goto('', { waitUntil: 'networkidle' });

    // Chapter navigation.
    await page.locator('.beats-nav a[data-chapter-nav="1"]').first().click();
    await expect(page.locator('#chapter-1')).toBeInViewport();

    // Winding.
    await page.locator('#beat-1').scrollIntoViewIfNeeded();
    await page.locator('#wind-turn').click();
    await page.locator('#wind-turn').click();
    await expect(page.locator('#winding-percent')).not.toHaveText('0');

    // Gear playground: predict, then turn the driver.
    await page.locator('#gears').scrollIntoViewIfNeeded();
    await page.locator('#predict-opposite').click();
    await expect(page.locator('#predict-opposite')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#gear-full-turn').click();
    await expect(page.locator('#gear-driver-turns')).toHaveText('1.00');
    await expect(page.locator('#gear-driven-turns')).toHaveText('-4.00');

    // Escapement stepper: two steps of the half-beat walk reach the first beat.
    await page.locator('#beat-3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '1');
    await page.locator('#esc-next').click();
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '2');
    await page.locator('#esc-next').click();
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '3');
    await expect(page.locator('#catch-steps')).toHaveText('1');

    // Balance experiment through the keyboard.
    await page.locator('#beat-4').scrollIntoViewIfNeeded();
    // The spring is already wound from chapter 01, so the empty-spring hint may be hidden.
    if (await page.locator('#balance-wind').isVisible()) {
      await page.locator('#balance-wind').click();
    }
    await page.locator('#balance-start').focus();
    await page.keyboard.press('Enter');
    await expect
      .poll(async () => Number(await page.locator('#balance-beats').textContent()), {
        timeout: 15_000,
      })
      .toBeGreaterThan(1);

    // Manual catch steps leave the console clean.
    expect(errors, `console errors: ${errors.join(' | ')}`).toEqual([]);
  });

  test('completes a repair and operates the finale', async ({ page }) => {
    const errors = await collectErrors(page);
    await page.goto('#repair', { waitUntil: 'networkidle' });
    await page.locator('#workshop-art').scrollIntoViewIfNeeded();

    await page.locator('#ws-wind-turn').click();
    await expect(page.locator('#ws-energy')).not.toHaveText('0%');
    await page.locator('#ws-start').click();
    await expect(page.locator('#ws-success')).toBeVisible({ timeout: 30_000 });

    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.locator('#finale-pause').click();
    await expect(page.locator('#finale-pause')).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#finale-pause').click();
    await expect(page.locator('#finale-pause')).toHaveAttribute('aria-pressed', 'false');

    // Non-hacking: the small seconds keep running while the crown is out.
    const seconds = page.locator('#fin-seconds');
    const secBefore = await seconds.getAttribute('transform');
    await page.locator('#finale-crown').click();
    await expect(page.locator('#finale-crown')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#finale-set-fwd')).toBeVisible();
    await page.waitForTimeout(700);
    expect(await seconds.getAttribute('transform')).not.toBe(secBefore);

    expect(errors, `console errors: ${errors.join(' | ')}`).toEqual([]);
  });
});
