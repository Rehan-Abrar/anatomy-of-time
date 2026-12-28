/**
 * W10–W11 accessibility audit with axe-core, run against representative page
 * states of the production experience. The spec writes a machine-readable
 * report to `docs/verification/w10-w11/logs/axe-report.json` and fails only when
 * a `critical` or `serious` violation is present, so the recorded report stays
 * honest about the lighter findings instead of hiding them.
 */
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const LOG_DIR = resolve('docs/verification/w10-w11/logs');

type Row = {
  state: string;
  viewport: string;
  violations: {
    id: string;
    impact: string | null;
    nodes: number;
    help: string;
    targets: string[];
  }[];
};

const rows: Row[] = [];

async function scan(page: Page, state: string, viewport: string): Promise<void> {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact ?? null,
    nodes: v.nodes.length,
    help: v.help,
    targets: v.nodes
      .flatMap((n) => {
        const data = (n.any?.[0]?.data ?? {}) as Record<string, unknown>;
        const detail =
          v.id === 'color-contrast'
            ? ` [${String(data.fgColor)} on ${String(data.bgColor)} = ${String(data.contrastRatio)} @${String(data.fontSize)}/${String(data.fontWeight)}]`
            : '';
        return n.target.map((t) => `${String(t)}${detail}`);
      })
      .slice(0, 40),
  }));
  rows.push({ state, viewport, violations });
}

function writeReport(name: string, viewport: string): void {
  mkdirSync(LOG_DIR, { recursive: true });
  const payload = {
    generated: new Date().toISOString(),
    viewport,
    states: rows.filter((r) => r.viewport === viewport),
  };
  writeFileSync(resolve(LOG_DIR, `axe-report-${name}.json`), JSON.stringify(payload, null, 2));
}

function blockingFor(viewport: string): string[] {
  return rows
    .filter((r) => r.viewport === viewport)
    .flatMap((r) =>
      r.violations
        .filter((v) => v.impact === 'critical' || v.impact === 'serious')
        .map((v) => `${r.state} · ${v.id} (${v.nodes}): ${v.targets.slice(0, 3).join(' | ')}`),
    );
}

async function gotoChapter(page: Page, id: string): Promise<void> {
  await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
}

test.describe('W10 accessibility audit', () => {
  // A full axe pass over every representative state is slow by nature.
  test.setTimeout(120_000);

  test('desktop states', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(500);
    await scan(page, 'opening', '1440x900');

    await gotoChapter(page, 'beat-1');
    await page.locator('#wind-turn').click();
    await page.waitForTimeout(200);
    await scan(page, 'winding (wound)', '1440x900');

    await gotoChapter(page, 'beat-2');
    await page.locator('#wild-release').click();
    await expect(page.locator('#cmp-skip')).toBeEnabled({ timeout: 12_000 });
    await page.locator('#cmp-skip').click();
    await page.waitForTimeout(300);
    await scan(page, 'unregulated vs regulated (skipped)', '1440x900');

    await gotoChapter(page, 'gears');
    await page.locator('#gear-full-turn').click();
    await page.waitForTimeout(400);
    await scan(page, 'gear playground (turned)', '1440x900');

    await gotoChapter(page, 'beat-3');
    await page.locator('#esc-next').click();
    await page.waitForTimeout(200);
    await scan(page, 'escapement step', '1440x900');

    await gotoChapter(page, 'beat-4');
    await page.locator('#balance-start').click();
    await page.waitForTimeout(400);
    await scan(page, 'balance experiment', '1440x900');

    await gotoChapter(page, 'beat-6');
    await page.locator('#exp-start').click();
    await page.waitForTimeout(400);
    await scan(page, 'sustaining impulses', '1440x900');
    // Chapter 05 handles (beat-4) are the balance controls already scanned above.

    await gotoChapter(page, 'beat-5');
    await page.locator('#view-movement').click();
    await page.waitForTimeout(300);
    await scan(page, 'connected movement', '1440x900');

    await gotoChapter(page, 'repair');
    await page.waitForTimeout(300);
    await scan(page, 'workshop initial', '1440x900');

    // Repair case 01 to reach the repaired state.
    await page.locator('#ws-wind-turn').click();
    await page.locator('#ws-start').click();
    await expect(page.locator('#ws-success')).toBeVisible({ timeout: 15_000 });
    await page.waitForTimeout(200);
    await scan(page, 'workshop repaired', '1440x900');

    await gotoChapter(page, 'finale');
    await page.waitForTimeout(400);
    await scan(page, 'finale', '1440x900');

    writeReport('desktop', '1440x900');
    expect(blockingFor('1440x900')).toEqual([]);
  });

  test('mobile states', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForTimeout(400);
    await scan(page, 'opening', '390x844');

    const menu = page.locator('#nav-toggle, .nav-toggle').first();
    if (await menu.count()) {
      await menu.click();
      await page.waitForTimeout(250);
      await scan(page, 'mobile navigation open', '390x844');
      await menu.click();
      await page.waitForTimeout(250);
    }

    await gotoChapter(page, 'repair');
    await page.waitForTimeout(300);
    await scan(page, 'workshop', '390x844');

    await gotoChapter(page, 'finale');
    await page.waitForTimeout(400);
    await scan(page, 'finale', '390x844');

    writeReport('mobile', '390x844');
    expect(blockingFor('390x844')).toEqual([]);
  });
});
