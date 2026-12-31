import { expect, test } from '@playwright/test';
import { words } from '../../public/words.js';

test('通常表示でもロゴの上余白にページと同色の背景を固定する', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');

  const strip = page.locator('.status-bar-background');
  const background = await page.locator('html').evaluate(element => getComputedStyle(element).backgroundColor);
  await expect(strip).toHaveCSS('background-color', background);
  await expect(strip).toHaveCSS('position', 'fixed');
  await expect(strip).toHaveCSS('pointer-events', 'none');
  await expect(strip).toHaveAttribute('aria-hidden', 'true');
  expect(await strip.boundingBox()).toEqual({ x: 0, y: 0, width: 375, height: 12 });
  expect((await page.locator('.brand img').boundingBox()).y).toBe(20);
});

test('スマートフォンに言葉と出典を表示する', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => { Math.random = () => 0; });
  await page.goto('/');

  await expect(page).toHaveTitle('Omamori');
  const brand = page.locator('header.brand');
  const logo = brand.locator('img');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', './favicon.svg');
  await expect(logo).toHaveAttribute('alt', '');
  await expect(logo).toHaveAttribute('aria-hidden', 'true');
  await expect(brand.getByText('Omamori')).toBeVisible();
  const brandBox = await brand.boundingBox();
  const logoBox = await logo.boundingBox();
  const mainBox = await page.locator('main').boundingBox();
  const footerBox = await page.locator('footer').boundingBox();
  expect(logoBox.width).toBe(48);
  expect(logoBox.height).toBe(48);
  expect(logoBox.x + logoBox.width / 2).toBeCloseTo(160, 0);
  expect(brandBox.y + brandBox.height).toBeLessThanOrEqual(mainBox.y);
  expect(mainBox.y + mainBox.height).toBeLessThanOrEqual(footerBox.y);
  await expect(page.getByRole('heading', { name: '頑張りすぎないでください。' })).toBeVisible();
  await expect(page.getByText('谷川浩司（将棋・十七世名人）')).toBeVisible();
  const source = page.getByRole('link', { name: '東日本大震災の被災地へ寄せたメッセージ' });
  await expect(source).toBeVisible();
  await expect(source).toHaveAttribute('href', 'https://www.kobe-np.co.jp/column/seihei/202206/0015377653.shtml');
  const aboutLink = page.getByRole('link', { name: 'このアプリについて' });
  await expect(aboutLink).toBeVisible();
  const aboutLinkBox = await aboutLink.boundingBox();
  expect(aboutLinkBox.height).toBeGreaterThanOrEqual(44);
  expect(aboutLinkBox.y + aboutLinkBox.height).toBeLessThanOrEqual(568);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  expect(mainBox.y).toBeGreaterThanOrEqual(0);
  expect(mainBox.y + mainBox.height).toBeLessThanOrEqual(568);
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

test('このアプリについてを表示し、トップページに戻れる', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => { Math.random = () => 0; });
  await page.goto('/');
  await page.getByRole('link', { name: 'このアプリについて' }).click();

  await expect(page).toHaveURL(/\/about\.html$/);
  await expect(page).toHaveTitle('このアプリについて | Omamori');
  await expect(page.getByRole('heading', { name: 'このアプリについて' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Omamori' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'ご利用にあたって' })).toBeVisible();
  const translationSection = page.locator('section').filter({ has: page.getByRole('heading', { name: '言葉の出典と翻訳' }) });
  await expect(translationSection.getByText('言葉の出典は、それぞれの言葉とともに表示しています。')).toBeVisible();
  await expect(translationSection.getByText('外国語作品の日本語は、Omamoriによる独自の翻訳・意訳です。')).toBeVisible();
  await expect(page.locator('main section h2:visible')).toHaveText([
    'Omamori',
    'ご利用にあたって',
    '言葉の出典と翻訳',
    '呼吸ガイドの参考資料',
    'プライバシー',
    'オープンソース',
  ]);
  await expect(page.getByRole('link', { name: '厚生労働省「腹式呼吸をくりかえす」' })).toHaveAttribute('href', 'https://www.mhlw.go.jp/kokoro/youth/stress/self/self_03.html');
  await expect(page.getByRole('link', { name: /国立成育医療研究センター/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'プライバシー' })).toBeVisible();
  await expect(page.getByText('本アプリの配信にはCloudflareを利用しています。')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'オープンソース' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'GitHubリポジトリ' })).toHaveAttribute('href', 'https://github.com/thirota/omamori');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  await page.getByRole('link', { name: 'トップページへ戻る' }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { name: '頑張りすぎないでください。' })).toBeVisible();
});

test('全ての言葉を切り替え、出典とモバイル表示を維持する', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => { Math.random = () => 0; });
  await page.goto('/');

  const button = page.getByRole('button', { name: '別の言葉' });
  for (let i = 0; i < words.length; i++) {
    if (i > 0) {
      await page.evaluate((random) => { Math.random = () => random; }, (i - 0.5) / (words.length - 1));
      await button.click();
    }
    const word = words[i];
    await expect(page.locator('blockquote h1')).toHaveText(word.ja.text);
    await expect(page.locator('#author')).toHaveText(word.ja.author);
    await expect(page.locator('#source')).toHaveText(word.ja.source);
    await expect(page.locator('#source')).toHaveAttribute('href', word.url);
    await expect(page.locator('blockquote')).toHaveAttribute('cite', word.url);
    await expect(button).toBeVisible();
    await page.locator('#source').click({ trial: true });
    const sourceBox = await page.locator('#source').boundingBox();
    const buttonBox = await button.boundingBox();
    const mainBox = await page.locator('main').boundingBox();
    const footerBox = await page.locator('footer').boundingBox();
    expect(buttonBox.height).toBeGreaterThanOrEqual(44);
    expect(sourceBox.y + sourceBox.height).toBeLessThanOrEqual(buttonBox.y);
    expect(mainBox.y + mainBox.height).toBeLessThanOrEqual(footerBox.y);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});

test('起動時に全ての言葉を選択できる', async ({ page }) => {
  await page.addInitScript((count) => {
    Math.random = () => (Number(new URLSearchParams(location.search).get('index')) + 0.5) / count;
  }, words.length);
  for (let i = 0; i < words.length; i++) {
    await page.goto(`/?index=${i}`);
    await expect(page.locator('blockquote h1')).toHaveText(words[i].ja.text);
    await expect(page.locator('#author')).toHaveText(words[i].ja.author);
    await expect(page.locator('#source')).toHaveText(words[i].ja.source);
    await expect(page.locator('#source')).toHaveAttribute('href', words[i].url);
    await expect(page.locator('blockquote')).toHaveAttribute('cite', words[i].url);
  }
});
