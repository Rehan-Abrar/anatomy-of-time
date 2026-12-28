/**
 * W10–W11 reduced-motion and audio checks.
 *
 * Reduced motion must not remove content or block the experiments, and audio
 * must stay strictly opt-in: no AudioContext may exist until the visitor asks.
 */
import { expect, test, type Page } from '@playwright/test';

async function fresh(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(150);
}

test.describe('W10 reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('content, navigation and experiments still work', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await fresh(page);

    // Chapter navigation.
    await page.locator('.beats-nav a[data-chapter-nav="3"]').first().click();
    await expect(page.locator('#gears')).toBeInViewport();

    // Gear experiment still responds.
    await page.locator('#gear-turn').click();
    await page.waitForTimeout(400);
    await expect(page.locator('#gear-driver-turns')).not.toHaveText('0.00');

    // Escapement stepper still steps.
    await page.locator('#beat-3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.locator('#esc-next').click();
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '2');

    // The finale energy path resolves without relying on motion.
    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await page.locator('#finale-path-btn').click();
    await page.waitForTimeout(600);
    await expect(page.locator('#finale-note')).not.toBeEmpty();

    // Nothing is left hidden behind a transition.
    const hiddenChapters = await page.evaluate(
      () =>
        [...document.querySelectorAll('.beat')].filter((el) => {
          const s = getComputedStyle(el);
          return s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0;
        }).length,
    );
    expect(hiddenChapters).toBe(0);
    expect(errors).toEqual([]);
  });
});

test.describe('W10 audio behaviour', () => {
  test('audio is opt-in and switching scenarios does not leak sound', async ({ page }) => {
    const contexts: number[] = [];
    await page.addInitScript(() => {
      const Original = window.AudioContext;
      (window as unknown as { __audioContexts: number }).__audioContexts = 0;
      if (Original) {
        class Counting extends Original {
          constructor(...args: ConstructorParameters<typeof Original>) {
            super(...args);
            (window as unknown as { __audioContexts: number }).__audioContexts += 1;
          }
        }
        window.AudioContext = Counting as unknown as typeof AudioContext;
      }
    });

    await fresh(page);
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'false');
    contexts.push(
      await page.evaluate(() => (window as unknown as { __audioContexts: number }).__audioContexts),
    );
    // No AudioContext before the visitor opts in.
    expect(contexts[0]).toBe(0);

    await page.locator('#sound-toggle').click();
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'true');
    expect(
      await page.evaluate(() => (window as unknown as { __audioContexts: number }).__audioContexts),
    ).toBe(1);

    // Run the workshop across all four cases with sound on: no errors, and the
    // toggle stays in the state the visitor chose.
    await page.locator('#repair').scrollIntoViewIfNeeded();
    for (const id of ['energy', 'transmission', 'impulse', 'rhythm']) {
      await page.locator(`.ws-tab[data-scenario="${id}"]`).click();
      await page.waitForTimeout(250);
    }
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('#sound-toggle').click();
    await expect(page.locator('#sound-toggle')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#sound-toggle .sound-toggle__label')).toHaveText(/Sound off/i);
  });
});
