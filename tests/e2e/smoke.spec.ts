import { expect, test } from '@playwright/test';

test.describe('Production root smoke test', () => {
  test('renders the explorable at the root without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      "Why doesn't a wound-up watch use all its energy at once?",
    );
    await expect(page.locator('#hero-art svg')).toBeVisible();
    // All eight chapters are present in the production document.
    await expect(page.locator('[data-chapter]')).toHaveCount(9);
    expect(errors).toEqual([]);
  });

  test('is usable with keyboard focus', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
  });

  test('the legacy /experience/ route redirects to the production root', async ({ page }) => {
    await page.goto('/experience/');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('#hero-art svg')).toBeVisible();
  });

  test('captures production screenshots at desktop and mobile widths', async ({
    page,
  }, testInfo) => {
    const viewports = [
      { name: 'desktop-1440', width: 1440, height: 900 },
      { name: 'laptop-1280', width: 1280, height: 800 },
      { name: 'tablet-768', width: 768, height: 1024 },
      { name: 'mobile-390', width: 390, height: 844 },
    ];

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const screenshot = await page.screenshot({
        fullPage: true,
        path: testInfo.outputPath(`${viewport.name}.png`),
      });
      expect(screenshot.byteLength).toBeGreaterThan(0);
    }
  });
});
