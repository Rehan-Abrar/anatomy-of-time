import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

interface DirectionCase {
  slug: string;
  name: string;
  windSection: string;
  gearsSection: string;
  tickSection: string;
  selectDriven: (page: Page, teeth: number) => Promise<void>;
}

const DIRECTIONS: DirectionCase[] = [
  {
    slug: 'notebook',
    name: 'A · Notebook',
    windSection: '#wind',
    gearsSection: '#gears',
    tickSection: '#tick',
    selectDriven: async (page, teeth) => {
      await page.selectOption('[data-testid="gear-select"]', String(teeth));
    },
  },
  {
    slug: 'museum',
    name: 'B · Museum',
    windSection: '#room-02',
    gearsSection: '#room-03',
    tickSection: '#room-04',
    selectDriven: async (page, teeth) => {
      await page.click(`[data-testid="gear-opt-${teeth}"]`);
    },
  },
  {
    slug: 'playground',
    name: 'C · Playground',
    windSection: '#wind',
    gearsSection: '#gears',
    tickSection: '#tick',
    selectDriven: async (page, teeth) => {
      await page.click(`[data-testid="gear-opt-${teeth}"]`);
    },
  },
];

function evidenceDir(slug: string): string {
  const dir = path.resolve('docs/verification/w02', slug);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

for (const dir of DIRECTIONS) {
  test.describe(`${dir.name} prototype`, () => {
    let consoleErrors: string[];

    test.beforeEach(async ({ page }) => {
      consoleErrors = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (error) => consoleErrors.push(String(error)));
      await page.goto(`/prototypes/${dir.slug}/`);
    });

    test.afterEach(() => {
      expect(consoleErrors, `console errors on ${dir.slug}`).toEqual([]);
    });

    test('opens the watch and reveals the movement', async ({ page }) => {
      await expect(page.locator('h1')).toBeVisible();
      const toggle = page.locator('[data-testid="reveal-toggle"]');
      await expect(toggle).toHaveAttribute('aria-pressed', 'false');
      const before = await page.locator('[data-testid="reveal-status"]').textContent();
      await toggle.click();
      await expect(toggle).toHaveAttribute('aria-pressed', 'true');
      const after = await page.locator('[data-testid="reveal-status"]').textContent();
      expect(after).not.toBe(before);
    });

    test('winds the spring with buttons, drag and keyboard, and resets', async ({ page }) => {
      const energy = page.locator('[data-testid="wind-energy"]');
      await expect(energy).toHaveText('0%');
      await page.click('[data-testid="wind-button"]');
      await expect(energy).toHaveText('8%');
      for (let i = 0; i < 11; i += 1) {
        await page.click('[data-testid="wind-button"]');
      }
      await expect(energy).toHaveText('100%');
      await page.click('[data-testid="wind-button"]');
      await expect(energy).toHaveText('100%');
      await page.click('[data-testid="wind-reset"]');
      await expect(energy).toHaveText('0%');

      // Keyboard alternative on the crown slider.
      const crown = page.locator('[data-testid="wind-crown"]');
      await crown.focus();
      await crown.press('ArrowUp');
      await expect(energy).toHaveText('8%');
      await page.click('[data-testid="wind-reset"]');

      // Circular pointer drag on the crown adds energy. Scroll it into view first so
      // the pointer coordinates are always on screen (the earlier clicks may scroll the page).
      await crown.scrollIntoViewIfNeeded();
      await page.waitForTimeout(50);
      const box = await crown.boundingBox();
      if (!box) throw new Error('crown has no box');
      const cx = box.x + box.width / 2;
      const cy = box.y + box.height / 2;
      await page.mouse.move(cx + box.width * 0.3, cy);
      await page.mouse.down();
      for (let step = 1; step <= 8; step += 1) {
        const angle = (step / 8) * Math.PI * 2;
        await page.mouse.move(
          cx + Math.cos(angle) * box.width * 0.3,
          cy + Math.sin(angle) * box.height * 0.3,
        );
      }
      await page.mouse.up();
      await expect(energy).not.toHaveText('0%');
    });

    test('turns the gears at the inverse tooth ratio, opposite direction', async ({ page }) => {
      const driven = page.locator('[data-testid="gear-driven-turns"]');
      const driver = page.locator('[data-testid="gear-driver-turns"]');
      const direction = page.locator('[data-testid="gear-direction"]');

      // 40 teeth: one driver turn gives half a turn, opposite direction.
      await dir.selectDriven(page, 40);
      await page.click('[data-testid="gear-turn"]');
      await expect(driver).toHaveText('1.0');
      await expect(driven).toHaveText('0.50');
      await expect(driven).toHaveAttribute('data-driven-turns', '-0.5');
      await expect(direction).toContainText(/opposite/i);

      // 20 teeth: one to one.
      await page.click('[data-testid="gear-reset"]');
      await dir.selectDriven(page, 20);
      await page.click('[data-testid="gear-turn"]');
      await expect(driven).toHaveText('1.00');
      await expect(driven).toHaveAttribute('data-driven-turns', '-1');

      // 10 teeth: two turns, opposite direction.
      await page.click('[data-testid="gear-reset"]');
      await dir.selectDriven(page, 10);
      await page.click('[data-testid="gear-turn"]');
      await expect(driven).toHaveText('2.00');
      await expect(driven).toHaveAttribute('data-driven-turns', '-2');

      await page.click('[data-testid="gear-reset"]');
      await expect(driver).toHaveText('0.0');
      await expect(driven).toHaveText('0.00');
    });

    test('steps and runs the escapement, pauses, and resets', async ({ page }) => {
      const ticks = page.locator('[data-testid="esc-ticks"]');
      const angle = page.locator('[data-testid="esc-angle"]');
      const toggle = page.locator('[data-testid="esc-toggle"]');

      await expect(ticks).toHaveText('0');
      await page.click('[data-testid="esc-step"]');
      await expect(ticks).toHaveText('1');
      await expect(angle).toHaveText('12°');
      await page.click('[data-testid="esc-step"]');
      await expect(ticks).toHaveText('2');
      await expect(angle).toHaveText('24°');

      await page.click('[data-testid="esc-reset"]');
      await expect(ticks).toHaveText('0');
      await expect(angle).toHaveText('0°');

      // Run: the balance ticks at five beats per second.
      await toggle.click();
      await page.waitForTimeout(650);
      await toggle.click(); // pause
      const pausedTicks = Number(await ticks.textContent());
      expect(pausedTicks).toBeGreaterThanOrEqual(2);
      await page.waitForTimeout(300);
      await expect(ticks).toHaveText(String(pausedTicks));

      // Resuming continues without losing state.
      await toggle.click();
      await page.waitForTimeout(300);
      await toggle.click();
      expect(Number(await ticks.textContent())).toBeGreaterThan(pausedTicks);

      // Removing the catch never produces regulated ticks.
      await page.click('[data-testid="esc-reset"]');
      await page.locator('[data-testid="esc-catch"]').uncheck();
      await page.click('[data-testid="esc-step"]');
      await expect(ticks).toHaveText('0');
    });

    test('captures browser evidence at desktop and mobile widths', async ({ page }, testInfo) => {
      const outDir = evidenceDir(dir.slug);
      test.skip(testInfo.project.name !== 'chromium', 'single browser project');

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.screenshot({ path: path.join(outDir, 'desktop.png'), fullPage: true });

      // Winding state after six turns.
      for (let i = 0; i < 6; i += 1) await page.click('[data-testid="wind-button"]');
      await page.locator(dir.windSection).screenshot({ path: path.join(outDir, 'winding.png') });

      // Gear state: 40 teeth, one driver turn (rendered from scratch on reload).
      await page.reload();
      await dir.selectDriven(page, 40);
      await page.click('[data-testid="gear-turn"]');
      await page.locator(dir.gearsSection).screenshot({ path: path.join(outDir, 'gears.png') });

      // Escapement state: running briefly, then paused for a stable capture.
      await page.locator('[data-testid="esc-toggle"]').click();
      await page.waitForTimeout(500);
      await page.locator('[data-testid="esc-toggle"]').click();
      await page.locator(dir.tickSection).screenshot({ path: path.join(outDir, 'escapement.png') });

      await page.reload();
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: path.join(outDir, 'mobile.png'), fullPage: true });
    });
  });
}

test('prototype index links to all three directions', async ({ page }) => {
  await page.goto('/prototypes/');
  for (const slug of ['notebook', 'museum', 'playground']) {
    await expect(page.locator(`a[href="./${slug}/"]`)).toBeVisible();
  }
});
