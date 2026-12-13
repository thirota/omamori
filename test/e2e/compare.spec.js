import { expect, test } from '@playwright/test';

test('ロゴと単色図形を同じ高さで比較できる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/compare.html');
  const samples = await page.locator('.sample').evaluateAll(rows => rows.map(row => {
    const logo = row.querySelector('img');
    const { x, y, width, height } = logo.getBoundingClientRect();
    const square = getComputedStyle(row, '::after');
    return { x, y, width, height, loaded: logo.naturalWidth > 0,
      square: [square.width, square.height, square.backgroundColor] };
  }));
  expect(samples).toHaveLength(4);
  for (const sample of samples) {
    expect(sample).toMatchObject({ x: 163.5, width: 48, height: 48, loaded: true,
      square: ['44px', '44px', 'rgb(52, 77, 91)'] });
  }
  expect(samples[0].y).toBe(20);
  expect(samples[1].y).toBe(100);
  expect(Math.abs(samples[2].y + 24 - 667 / 2)).toBeLessThan(24);
  expect(samples[3].y).toBeGreaterThan(667 * 0.7);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(667);
});

test('通常ブラウザでもロゴを動かさず固定背景を切り替えられる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/compare.html');
  const toggle = page.getByRole('checkbox', { name: '上端の固定背景を表示' });
  const strip = page.locator('.comparison-strip');
  const logo = page.getByRole('img').first();
  const before = await logo.boundingBox();
  await expect(toggle).not.toBeChecked();
  await expect(strip).toBeHidden();
  await expect(page.locator('output')).toHaveText('固定背景：オフ');

  await toggle.check();
  await expect(page.locator('output')).toHaveText('固定背景：オン');
  await expect(strip).toHaveCSS('position', 'fixed');
  await expect(strip).toHaveCSS('background-color', 'rgb(245, 247, 246)');
  expect(await strip.boundingBox()).toEqual({ x: 0, y: 0, width: 375, height: 12 });
  expect(await logo.boundingBox()).toEqual(before);

  await toggle.uncheck();
  await expect(strip).toBeHidden();
  await expect(page.locator('output')).toHaveText('固定背景：オフ');
  expect(await logo.boundingBox()).toEqual(before);
});
