import { expect, test } from '@playwright/test';

test('ロゴと単色図形を同じ高さで比較できる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/compare.html');
  await expect(page.getByRole('checkbox')).toBeDisabled();
  await expect(page.locator('.status-bar-background')).toBeHidden();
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
