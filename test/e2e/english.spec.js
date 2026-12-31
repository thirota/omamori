import { expect, test } from '@playwright/test';
import { words } from '../../public/words.js';

test.use({ locale: 'en-US', viewport: { width: 320, height: 568 } });

const japanese = /[ぁ-んァ-ヶ一-龠]/;

test('全ての言葉を英語で表示し、モバイル表示を維持する', async ({ page }) => {
  await page.addInitScript((count) => {
    Math.random = () => (Number(new URLSearchParams(location.search).get('index')) + 0.5) / count;
  }, words.length);
  for (let i = 0; i < words.length; i++) {
    await page.goto(`/?index=${i}`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('blockquote h1')).toHaveText(words[i].en.text);
    await expect(page.locator('#author')).toHaveText(words[i].en.author);
    await expect(page.locator('#source')).toHaveText(words[i].en.source);
    await expect(page.locator('#source')).toHaveAttribute('href', words[i].url);
    expect(await page.locator('body').innerText()).not.toMatch(japanese);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const sourceBox = await page.locator('#source').boundingBox();
    const buttonBox = await page.getByRole('button', { name: 'Another quote' }).boundingBox();
    const mainBox = await page.locator('main').boundingBox();
    const footerBox = await page.locator('footer').boundingBox();
    expect(sourceBox.y + sourceBox.height).toBeLessThanOrEqual(buttonBox.y);
    expect(mainBox.y + mainBox.height).toBeLessThanOrEqual(footerBox.y);
  }
});

test('呼吸ガイドと「このアプリについて」を英語で利用できる', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.getByRole('button', { name: 'Take a breath' }).click();
  await expect(page.locator('#breathing-phase')).toHaveText('Breathe out');
  await expect(page.getByText('There’s no need to keep up. Breathe at your own pace.')).toBeVisible();
  await expect(page.getByText('Stop if you feel any discomfort.')).toBeVisible();
  await page.clock.fastForward(6000);
  await expect(page.locator('#breathing-phase')).toHaveText('Breathe in');
  await page.getByRole('button', { name: 'Finish' }).click();
  await page.getByRole('link', { name: 'About this app' }).click();
  await expect(page).toHaveTitle('About this app | Omamori');
  await expect(page.getByRole('link', { name: /in Japanese/ })).toHaveCount(2);
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('対応していない言語で直接アクセスすると英語になる', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'languages', { get: () => ['fr-FR'] }));
  await page.goto('/about.html');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle('About this app | Omamori');
  await expect(page.getByRole('heading', { name: 'About this app' })).toBeVisible();
  expect(await page.locator('body').innerText()).not.toMatch(japanese);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('アプリ本体のスクリプトを待たずに英語で表示する', async ({ page }) => {
  await page.route('**/app.js', (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Please don’t push yourself too hard.' })).toBeVisible();
  expect(await page.locator('body').innerText()).not.toMatch(japanese);
});
