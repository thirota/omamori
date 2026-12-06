import { expect, test } from '@playwright/test';

test('ホームページに挨拶を表示する', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Omamori');
  await expect(page.getByRole('heading', { name: 'Hello Omamori' })).toBeVisible();
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', './favicon.svg');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', './apple-touch-icon.png');

  const iconResponse = await page.request.get('/apple-touch-icon.png');
  expect(iconResponse.ok()).toBe(true);
  expect(iconResponse.headers()['content-type']).toBe('image/png');
  const iconBody = await iconResponse.body();
  expect(iconBody.readUInt32BE(16)).toBe(180);
  expect(iconBody.readUInt32BE(20)).toBe(180);
});
