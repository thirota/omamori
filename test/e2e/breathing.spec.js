import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.clock.install({ time: new Date('2026-01-01T00:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T00:00:00Z'));
  await page.addInitScript(() => { Math.random = () => 0; });
  await page.goto('/');
});

test('6周期を案内し、1分後に元の言葉へ戻る', async ({ page }) => {
  await page.getByRole('button', { name: '別の言葉' }).click();
  const word = await page.locator('blockquote h1').textContent();
  const author = await page.locator('#author').textContent();
  const source = await page.locator('#source').textContent();
  const url = await page.locator('#source').getAttribute('href');
  await page.getByRole('button', { name: '呼吸を整える' }).click();

  const phase = page.locator('#breathing-phase');
  expect(await phase.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === element;
  })).toBe(true);
  await expect(page.getByText('無理に合わせず、ご自身のペースで呼吸してください。')).toBeVisible();
  await expect(page.getByText('不快感があれば中止してください。')).toBeVisible();
  await expect(page.getByRole('button', { name: 'おわる' })).toBeFocused();
  for (let i = 0; i < 6; i++) {
    await expect(phase).toHaveText('吐いて');
    await page.clock.runFor(5999);
    await expect(phase).toHaveText('吐いて');
    await page.clock.runFor(1);
    await expect(phase).toHaveText('吸って');
    await page.clock.runFor(3999);
    await expect(phase).toHaveText('吸って');
    await page.clock.runFor(1);
  }
  await expect(page.locator('#breathing-screen')).toBeHidden();
  await expect(page.locator('blockquote h1')).toHaveText(word);
  await expect(page.locator('#author')).toHaveText(author);
  await expect(page.locator('#source')).toHaveText(source);
  await expect(page.locator('#source')).toHaveAttribute('href', url);
  await expect(page.locator('blockquote')).toHaveAttribute('cite', url);
  await expect(page.getByRole('button', { name: '呼吸を整える' })).toBeFocused();
});

test('途中終了と再開始で前のタイマーを残さない', async ({ page }) => {
  const start = page.getByRole('button', { name: '呼吸を整える' });
  const end = page.getByRole('button', { name: 'おわる' });
  const phase = page.locator('#breathing-phase');
  const word = await page.locator('blockquote h1').textContent();
  const author = await page.locator('#author').textContent();
  const source = await page.locator('#source').textContent();
  const url = await page.locator('#source').getAttribute('href');
  await start.click();
  await page.clock.runFor(6000);
  await expect(phase).toHaveText('吸って');
  await end.click();
  await expect(page.locator('blockquote h1')).toHaveText(word);
  await expect(page.locator('#author')).toHaveText(author);
  await expect(page.locator('#source')).toHaveText(source);
  await expect(page.locator('#source')).toHaveAttribute('href', url);
  await start.click();
  await expect(phase).toHaveText('吐いて');
  await page.clock.runFor(5999);
  await expect(phase).toHaveText('吐いて');
  await page.clock.runFor(1);
  await expect(phase).toHaveText('吸って');
  await page.clock.runFor(48000);
  await expect(end).toBeVisible();
  await page.clock.runFor(6000);
  await expect(page.locator('#breathing-screen')).toBeHidden();
});

test('参考資料を確認でき、動きを減らす設定にも対応する', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: '呼吸を整える' }).click();
  await expect(page.locator('.breathing-circle-shape')).toHaveCSS('animation-name', 'none');
  await page.getByRole('button', { name: 'おわる' }).click();
  await page.getByRole('link', { name: 'このアプリについて' }).click();
  await expect(page.getByRole('link', { name: '厚生労働省「腹式呼吸をくりかえす」' })).toHaveAttribute('href', 'https://www.mhlw.go.jp/kokoro/youth/stress/self/self_03.html');
  await expect(page.getByRole('link', { name: /国立成育医療研究センター/ })).toHaveAttribute('href', 'https://www.mhlw.go.jp/content/11920000/stress_coping.pdf#page=15');
});
