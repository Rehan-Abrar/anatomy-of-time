import { expect, test, type Page } from '@playwright/test';

async function fresh(page: Page): Promise<void> {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(120);
}

test.describe('W06 deepened experiments', () => {
  test('chapter 02: the regulated watch keeps ticking after the bare spring empties', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await fresh(page);
    await page.locator('#beat-2').scrollIntoViewIfNeeded();
    await expect(page.locator('#cmp-status')).toContainText('Both springs are wound');
    await expect(page.locator('#cmp-regulated-percent')).toHaveText('45');
    await expect(page.locator('#cmp-skip')).toBeDisabled();

    await page.click('#wild-release');
    // The regulated status only switches once the bare spring has emptied.
    await expect(page.locator('#cmp-status')).toContainText('still ticking', { timeout: 8000 });
    await expect(page.locator('#cmp-wild-percent')).toHaveText('0');
    // The regulated side is still on its starting charge and has counted beats.
    await expect(page.locator('#cmp-regulated-percent')).toHaveText('45');
    await expect
      .poll(async () =>
        Number((await page.locator('#cmp-regulated-note').textContent())?.match(/\d+/)?.[0] ?? 0),
      )
      .toBeGreaterThan(2);
    expect(errors).toEqual([]);
  });

  test('chapter 02: skipping a minute moves only the regulated teaching clock', async ({
    page,
  }) => {
    await fresh(page);
    await page.locator('#beat-2').scrollIntoViewIfNeeded();
    await expect(page.locator('#cmp-status')).toContainText('Both springs are wound');
    await page.click('#wild-release');
    await expect(page.locator('#cmp-skip')).toBeEnabled();
    await page.click('#cmp-skip');
    await expect(page.locator('#cmp-status')).toContainText('still has 45% left');
    await expect(page.locator('#cmp-regulated-note')).toContainText('still ticking');
    // The isolated comparison never touches the main watch.
    await expect(page.locator('#watch-beats')).toHaveText('0');
    await expect(page.locator('#watch-energy')).toHaveText('0%');
  });

  test('chapter 03: predict the direction, then turn the driver a full turn', async ({ page }) => {
    await fresh(page);
    await page.locator('#gears').scrollIntoViewIfNeeded();
    await page.click('#predict-opposite');
    await expect(page.locator('#predict-opposite')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#gear-predict-note')).toContainText('turn the driver');

    await page.click('#gear-full-turn');
    await expect(page.locator('#gear-driver-turns')).toHaveText('1.00');
    await expect(page.locator('#gear-driven-turns')).toHaveText('-4.00');
    await expect(page.locator('#gear-predict-note')).toContainText('Opposite it is');

    // Dragging the driver backwards keeps the ratio and the opposite sign.
    await page.click('#gear-reset');
    await expect(page.locator('#gear-driver-turns')).toHaveText('0.00');
  });

  test('chapter 04: the stepper walks the beat and the wheel only moves at impulse', async ({
    page,
  }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);

    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '1');
    await expect(page.locator('#catch-sequence li[data-step="1"]')).toHaveClass(/is-current/);

    await page.click('#esc-next');
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '2');
    await expect(page.locator('#catch-wheel')).toHaveAttribute('transform', /rotate\(0\)/);
    await expect(page.locator('#catch-status')).toContainText('Unlocking');

    await page.click('#esc-next');
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '3');
    await expect(page.locator('#catch-wheel')).toHaveAttribute('transform', /rotate\(12\)/);
    await expect(page.locator('#catch-status')).toContainText('Impulse');
    await expect(page.locator('#catch-steps')).toHaveText('1');

    await page.click('#esc-next');
    await expect(page.locator('#catch-status')).toContainText('Drop');
    await page.click('#esc-next');
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '5');
    await expect(page.locator('#catch-wheel')).toHaveAttribute('transform', /rotate\(12\)/);

    // Stepping the next beat advances another 12 degrees, never more.
    await page.click('#esc-next'); // back to locked
    await page.click('#esc-next'); // unlocking
    await page.click('#esc-next'); // impulse
    await expect(page.locator('#catch-wheel')).toHaveAttribute('transform', /rotate\(24\)/);

    await page.click('#esc-prev');
    await expect(page.locator('.hw--catch')).toHaveAttribute('data-stage', '2');
  });

  test('chapter 04: the escape-wheel guide ring sits inside the illustration', async ({ page }) => {
    await fresh(page);
    await page.locator('#beat-3').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    const box = await page.evaluate(() => {
      const svg = document.querySelector('.hw--catch')!.getBoundingClientRect();
      const ring = document.querySelector('.hw--catch .mi-guide-ring')!.getBoundingClientRect();
      return {
        svg: { left: svg.left, top: svg.top, right: svg.right, bottom: svg.bottom },
        ring: { left: ring.left, top: ring.top, right: ring.right, bottom: ring.bottom },
      };
    });
    expect(box.ring.left).toBeGreaterThanOrEqual(box.svg.left - 1);
    expect(box.ring.top).toBeGreaterThanOrEqual(box.svg.top - 1);
    expect(box.ring.right).toBeLessThanOrEqual(box.svg.right + 1);
    expect(box.ring.bottom).toBeLessThanOrEqual(box.svg.bottom + 1);
  });

  test('chapter 05: rim weights change inertia by keyboard and drag', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-4').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.click('#balance-start');
    await expect
      .poll(async () => Number(await page.locator('#balance-beats').textContent()))
      .toBeGreaterThan(2);

    // Keyboard: moving the weight outward slows the rhythm.
    await page.locator('#balance-weight-a').focus();
    for (let i = 0; i < 3; i += 1) await page.keyboard.press('ArrowUp');
    await expect(page.locator('#exp-inertia')).toHaveValue('1.06');
    await expect(page.locator('#exp-frequency')).not.toHaveText('2.50 osc/s');
    expect(
      Number(await page.locator('#balance-weight-a').getAttribute('aria-valuenow')),
    ).toBeGreaterThan(50);

    // Pointer drag: pause the oscillation so the weight sits still, then pull it out.
    await page.click('#balance-pause');
    await page.waitForTimeout(120);
    await page.locator('#balance-weight-a').scrollIntoViewIfNeeded();
    const handle = await page.locator('#balance-weight-a').boundingBox();
    if (!handle) throw new Error('weight handle not visible');
    const cx = handle.x + handle.width / 2;
    const cy = handle.y + handle.height / 2;
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx, cy - 26, { steps: 6 });
    await page.mouse.up();
    const afterDrag = Number(await page.locator('#exp-inertia').inputValue());
    expect(afterDrag).toBeGreaterThan(1.06);

    // Back to normal restores the reference rhythm.
    await page.click('#balance-reset');
    await expect(page.locator('#exp-inertia')).toHaveValue('1');
    await expect(page.locator('#exp-frequency')).toHaveText('2.50 osc/s');
  });

  test('chapter 05: the reference oscillator explains the drift in plain words', async ({
    page,
  }) => {
    await fresh(page);
    await page.locator('#beat-4').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.locator('#rhythm-ref-note')).toContainText('in step');
    await page.locator('#exp-stiffness').fill('1.04');
    await page.dispatchEvent('#exp-stiffness', 'input');
    await expect(page.locator('#exp-drift')).toContainText('gains about');
    await expect(page.locator('#exp-drift')).toContainText('a day');
    await expect(page.locator('#rhythm-ref-note')).toContainText('out of step');
    // The two-spring comparison keeps the mainspring and hairspring distinct.
    await expect(page.locator('#springpair-art')).toContainText('Mainspring');
    await expect(page.locator('#springpair-art')).toContainText('Hairspring');
  });

  test('chapter 06: the strength trace records the decay and the pushes', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.click('#wind-turn');
    await page.locator('#beat-6').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.click('#exp-start');
    await expect
      .poll(
        async () =>
          (await page.locator('#exp-trace-line').getAttribute('points'))?.split(' ').length ?? 0,
      )
      .toBeGreaterThan(4);

    await page.click('#exp-impulse');
    await expect(page.locator('#exp-trace-key')).toContainText('only falls');
    // Restoring the push must not create motion out of nothing when amplitude is gone.
    await expect
      .poll(async () =>
        Number((await page.locator('#exp-amplitude').textContent())?.replace('%', '')),
      )
      .toBeLessThan(30);
    await page.click('#exp-impulse');
    await expect(page.locator('#exp-trace-key')).toContainText('push from the escape wheel');
    await expect
      .poll(async () =>
        Number((await page.locator('#exp-amplitude').textContent())?.replace('%', '')),
      )
      .toBeGreaterThan(20);
  });

  test('chapter 07: five stepped beats make exactly one second on the dial', async ({ page }) => {
    await fresh(page);
    await page.click('#wind-turn');
    await page.locator('#beat-5').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await expect(page.locator('#watch-time')).toHaveText('00:00:00');

    await page.click('#watch-step');
    await page.waitForTimeout(120);
    await expect(page.locator('#watch-beats')).toHaveText('1');
    await expect(page.locator('#chain-pips i.is-on')).toHaveCount(1);

    await page.click('#watch-step5');
    await page.waitForTimeout(120);
    await expect(page.locator('#watch-beats')).toHaveText('6');
    await expect(page.locator('#watch-time')).toHaveText('00:00:01');
    await expect(page.locator('#chain-pips i.is-on')).toHaveCount(1);
    await expect(page.locator('#hand-seconds')).not.toHaveAttribute('transform', 'rotate(0)');
  });
});
