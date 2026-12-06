import { expect, test } from '@playwright/test';

test('スマートフォンに固定の言葉と出典を表示する', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');

  await expect(page).toHaveTitle('Omamori');
  await expect(page.getByRole('heading', { name: '頑張りすぎないでください。' })).toBeVisible();
  await expect(page.getByText('谷川浩司（将棋・十七世名人）')).toBeVisible();
  const source = page.getByRole('link', { name: '東日本大震災の被災地へ寄せたメッセージ' });
  await expect(source).toBeVisible();
  await expect(source).toHaveAttribute('href', 'https://www.kobe-np.co.jp/column/seihei/202206/0015377653.shtml');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  const main = await page.locator('main').boundingBox();
  expect(main.y).toBeGreaterThanOrEqual(0);
  expect(main.y + main.height).toBeLessThanOrEqual(568);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', './favicon.svg');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', './apple-touch-icon.png');

  const faviconResponse = await page.request.get('/favicon.svg');
  expect(faviconResponse.ok()).toBe(true);
  expect(faviconResponse.headers()['content-type']).toBe('image/svg+xml');
  expect(await faviconResponse.text()).toContain('stroke="#F3E9D4"');

  const iconResponse = await page.request.get('/apple-touch-icon.png');
  expect(iconResponse.ok()).toBe(true);
  expect(iconResponse.headers()['content-type']).toBe('image/png');
  const iconBody = await iconResponse.body();
  expect(iconBody.readUInt32BE(16)).toBe(180);
  expect(iconBody.readUInt32BE(20)).toBe(180);
});
