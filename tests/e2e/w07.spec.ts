import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

// These tests wait on simulated mechanical time (a beat every 200 ms plus decay
// and tolerance checks). Under a loaded CI machine that takes longer than the
// default 30 s allowance, so give the suite room without weakening any timing
// assertion.
test.describe.configure({ timeout: 90_000 });

async function openWorkshop(page: Page, scenario?: string): Promise<void> {
  await page.goto('/#repair', { waitUntil: 'networkidle' });
  await page.locator('#repair').scrollIntoViewIfNeeded();
  if (scenario) await page.click(`.ws-tab[data-scenario="${scenario}"]`);
  await page.locator('#workshop-art').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
}

async function dragBy(
  page: Page,
  selector: string,
  dx: number,
  dy: number,
  steps = 6,
): Promise<void> {
  const box = await page.locator(selector).boundingBox();
  if (!box) throw new Error(`no box for ${selector}`);
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  for (let i = 1; i <= steps; i += 1) {
    await page.mouse.move(cx + (dx * i) / steps, cy + (dy * i) / steps);
  }
  await page.mouse.up();
}

async function beats(page: Page): Promise<number> {
  return Number((await page.locator('#ws-beats').textContent()) ?? '0');
}

test.describe('W07 workshop — four repair cases', () => {
  test('each case starts with its own fault and switching does not leak state', async ({
    page,
  }) => {
    await openWorkshop(page);
    await expect(page.locator('#ws-energy')).toHaveText('0%');
    await expect(page.locator('#ws-beats')).toHaveText('0');
    await expect(page.locator('#workshop')).toHaveAttribute('data-scenario', 'energy');

    await page.click('.ws-tab[data-scenario="transmission"]');
    await expect(page.locator('#ws-energy')).toHaveText('86%');
    await expect(page.locator('#ws-sym-transmission')).toContainText('stops at the coupling');

    await page.click('.ws-tab[data-scenario="impulse"]');
    await expect(page.locator('#ws-energy')).toHaveText('90%');
    await expect(page.locator('#ws-sym-transmission')).toContainText('connected, wheels still');

    await page.click('.ws-tab[data-scenario="rhythm"]');
    await expect(page.locator('#ws-rhythm')).not.toHaveText('2.50 /s');
    await expect(page.locator('#ws-drift')).toContainText('lose about 54 minutes a day');

    // Back to the first case: it is still exactly as it was left.
    await page.click('.ws-tab[data-scenario="energy"]');
    await expect(page.locator('#ws-energy')).toHaveText('0%');
    await expect(page.locator('#ws-beats')).toHaveText('0');
  });

  test('case 01: winding alone does not repair it; the balance has to run', async ({ page }) => {
    await openWorkshop(page);
    await page.click('#ws-start');
    await page.waitForTimeout(600);
    await expect(page.locator('#ws-beats')).toHaveText('0');

    await page.click('#ws-wind-turn');
    await page.click('#ws-wind-turn');
    await page.click('#ws-wind-turn');
    await expect(page.locator('#ws-energy')).not.toHaveText('0%');
    await expect(page.locator('#ws-sym-energy')).toContainText('stored');
    await page.waitForTimeout(700);
    await expect(page.locator('#ws-beats')).toHaveText('0');
    await expect(page.locator('#ws-success')).toBeHidden();

    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(3);
    await expect(page.locator('#ws-success')).toBeVisible();
    await expect(page.locator('#workshop')).toHaveClass(/is-solved/);
    await expect(page.locator('.ws-tab[data-scenario="energy"]')).toHaveClass(/is-solved/);
    await expect(page.locator('#ws-case-title')).toHaveText('Wound and running');
    await expect(page.locator('#ws-case-label')).toContainText('repaired');

    await page.click('#ws-reset');
    await expect(page.locator('#ws-energy')).toHaveText('0%');
    await expect(page.locator('#ws-beats')).toHaveText('0');
    await expect(page.locator('#ws-success')).toBeHidden();
  });

  test('case 02: dragging the coupling into contact restores the drive', async ({ page }) => {
    await openWorkshop(page, 'transmission');
    await page.click('#ws-start');
    await page.waitForTimeout(500);
    await expect(page.locator('#ws-beats')).toHaveText('0');

    // A short, interrupted drag springs back out.
    await dragBy(page, '#ws-coupling', 8, -6, 3);
    await expect(page.locator('#ws-sym-transmission')).toContainText('stops at the coupling');

    // A full drag seats the coupling, but a stopped balance still needs a start.
    await dragBy(page, '#ws-coupling', 46, -36, 8);
    await expect(page.locator('#ws-sym-transmission')).toContainText('connected, wheels still');
    await page.waitForTimeout(500);
    await expect(page.locator('#ws-beats')).toHaveText('0');

    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(3);
    await expect(page.locator('#ws-success')).toBeVisible();
    await expect(page.locator('#ws-case-title')).toHaveText('The drive gets through');
  });

  test('case 03: the swing fades, and seating the pallet fork makes it hold', async ({ page }) => {
    await openWorkshop(page, 'impulse');
    await page.click('#ws-start');
    await page.waitForTimeout(900);
    const early = Number((await page.locator('#ws-amplitude').textContent())?.replace('%', ''));
    await page.waitForTimeout(1800);
    const later = Number((await page.locator('#ws-amplitude').textContent())?.replace('%', ''));
    expect(early).toBeGreaterThan(0);
    expect(later).toBeLessThan(early);
    await expect(page.locator('#ws-beats')).toHaveText('0');
    await expect(page.locator('#ws-success')).toBeHidden();

    // Let the swing fall below the level the escapement needs before restoring the push.
    await expect
      .poll(
        async () =>
          Number((await page.locator('#ws-amplitude').textContent())?.replace('%', '') ?? '100'),
        { timeout: 12_000 },
      )
      .toBeLessThan(15);

    // Restoring the push alone does not restart a dead balance.
    await page.click('#ws-restore-impulse');
    await page.waitForTimeout(700);
    await expect(page.locator('#ws-beats')).toHaveText('0');
    await expect(page.locator('#ws-success')).toBeHidden();

    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(4);
    await expect(page.locator('#ws-success')).toBeVisible();
    await expect(page.locator('#ws-case-title')).toHaveText('The swing holds');
  });

  test('case 03: the pallet fork can also be dragged down into place', async ({ page }) => {
    await openWorkshop(page, 'impulse');
    await dragBy(page, '#ws-impulse-lever .ws-knob', 0, 40, 8);
    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(4);
    await expect(page.locator('#ws-success')).toBeVisible();
  });

  test('case 04: weights move the rhythm and the repair needs the tolerance', async ({ page }) => {
    await openWorkshop(page, 'rhythm');
    await expect(page.locator('#ws-drift')).toBeVisible();
    await expect(page.locator('#ws-success')).toBeHidden();

    // One notch in is still too slow.
    await page.click('#ws-weight-in');
    await page.waitForTimeout(500);
    await expect(page.locator('#ws-rhythm')).toHaveText('2.43 /s');
    await expect(page.locator('#ws-success')).toBeHidden();

    for (let i = 0; i < 3; i += 1) await page.click('#ws-weight-in');
    await expect(page.locator('#ws-rhythm')).toHaveText('2.50 /s');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(3);
    await expect(page.locator('#ws-success')).toBeVisible();
    await expect(page.locator('#ws-case-title')).toHaveText('In step with the reference');
    await expect(page.locator('#ws-drift')).toContainText('within a minute or two a day');
  });

  test('dragging the crown winds the spring', async ({ page }) => {
    await openWorkshop(page);
    const box = await page.locator('#ws-crown-orbit').boundingBox();
    if (!box) throw new Error('no crown');
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    const r = box.width * 0.25;
    await page.mouse.move(cx + r, cy);
    await page.mouse.down();
    await page.mouse.move(cx, cy + r, { steps: 4 });
    await page.mouse.move(cx - r, cy, { steps: 4 });
    await page.mouse.up();
    await expect(page.locator('#ws-energy')).not.toHaveText('0%');
  });

  test('hints advance one at a time and reset when the case changes', async ({ page }) => {
    await openWorkshop(page);
    const list = page.locator('#ws-hint-list li');
    await expect(list).toHaveCount(0);

    await page.click('#ws-hint');
    await expect(list).toHaveCount(1);
    await page.click('#ws-hint');
    await expect(list).toHaveCount(2);
    await expect(page.locator('#ws-hint')).toBeEnabled();
    await page.click('#ws-hint');
    await expect(list).toHaveCount(3);
    await expect(page.locator('#ws-hint')).toBeDisabled();

    await page.click('.ws-tab[data-scenario="impulse"]');
    await expect(list).toHaveCount(0);
    await expect(page.locator('#ws-hint')).toBeEnabled();
  });

  test('keyboard alternatives reach every direct-manipulation action', async ({ page }) => {
    await openWorkshop(page);
    await page.locator('#ws-crown-orbit').focus();
    await page.keyboard.press('ArrowUp');
    await expect(page.locator('#ws-energy')).not.toHaveText('0%');

    await page.click('.ws-tab[data-scenario="transmission"]');
    await page.locator('#ws-coupling').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#ws-sym-transmission')).toContainText('connected');
    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(3);

    await page.click('.ws-tab[data-scenario="impulse"]');
    await page.locator('#ws-impulse-lever').focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.locator('#ws-impulse-lever')).toHaveAttribute('transform', /rotate\(0\.00\)/);

    await page.click('.ws-tab[data-scenario="rhythm"]');
    await page.locator('#ws-weight-a').focus();
    const before = await page.locator('#ws-weight-a').getAttribute('aria-valuenow');
    await page.keyboard.press('ArrowDown');
    const after = await page.locator('#ws-weight-a').getAttribute('aria-valuenow');
    expect(Number(after)).toBeLessThan(Number(before));
  });
});

test.describe('W07 finale', () => {
  test('the finished watch runs, explains its parts and pauses', async ({ page }) => {
    await page.goto('/#repair', { waitUntil: 'networkidle' });
    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    const seconds = page.locator('#fin-seconds');
    const first = await seconds.getAttribute('transform');
    await page.waitForTimeout(500);
    const second = await seconds.getAttribute('transform');
    expect(second).not.toBe(first);

    await page.click('.finale__part[data-part="escapement"]');
    await expect(page.locator('#finale-note')).toContainText('15 teeth');
    await expect(page.locator('.finale__part[data-part="escapement"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await page.click('.finale__part[data-part="balance"]');
    await expect(page.locator('#finale-note')).toContainText('2.5 times a second');

    await page.click('.finale__part[data-part="gears"]');
    await expect(page.locator('#finale-note')).toContainText('pass the turn along');

    // Pause stops the hands; resume starts them again.
    await page.click('#finale-pause');
    await expect(page.locator('#finale-pause')).toHaveAttribute('aria-pressed', 'true');
    await page.waitForTimeout(200);
    const paused = await seconds.getAttribute('transform');
    await page.waitForTimeout(500);
    expect(await seconds.getAttribute('transform')).toBe(paused);
    await page.click('#finale-pause');
    await page.waitForTimeout(500);
    expect(await seconds.getAttribute('transform')).not.toBe(paused);
  });

  test('pulling the crown out sets the hands without stopping the seconds', async ({ page }) => {
    await page.goto('/#repair', { waitUntil: 'networkidle' });
    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    const hour = page.locator('#fin-hour');
    const seconds = page.locator('#fin-seconds');
    const hourBefore = await hour.getAttribute('transform');
    const secBefore = await seconds.getAttribute('transform');

    await page.click('#finale-crown');
    await expect(page.locator('#finale-crown')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#finale-set-fwd')).toBeVisible();
    await page.click('#finale-set-fwd');
    expect(await hour.getAttribute('transform')).not.toBe(hourBefore);

    // Non-hacking: the small seconds never stops while the hands are being set.
    await page.waitForTimeout(500);
    expect(await seconds.getAttribute('transform')).not.toBe(secBefore);

    await page.click('#finale-crown');
    await expect(page.locator('#finale-crown')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#finale-set-fwd')).toBeHidden();
  });

  test('the energy path can be replayed', async ({ page }) => {
    await page.goto('/#repair', { waitUntil: 'networkidle' });
    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.click('#finale-path-btn');
    await expect
      .poll(
        async () =>
          page.locator('#finale-path').evaluate((el) => Number(getComputedStyle(el).opacity)),
        {
          timeout: 6000,
        },
      )
      .toBeGreaterThan(0.1);
  });
});

test.describe('W07 workshop — reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('repairs still work with reduced motion', async ({ page }) => {
    await openWorkshop(page);
    await page.click('#ws-wind-turn');
    await page.click('#ws-wind-turn');
    await page.click('#ws-start');
    await expect.poll(async () => beats(page), { timeout: 8000 }).toBeGreaterThanOrEqual(3);
    await expect(page.locator('#ws-success')).toBeVisible();

    await page.locator('#finale').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await page.click('#finale-path-btn');
    const offset = await page
      .locator('#finale-path')
      .evaluate((el) => parseFloat((el as SVGPathElement).style.strokeDashoffset));
    expect(offset).toBe(0);
  });
});
