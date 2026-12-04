import { expect, test } from '@playwright/test';

test('ホームページに挨拶を表示する', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Omamori');
  await expect(page.getByRole('heading', { name: 'Hello Omamori' })).toBeVisible();
});
