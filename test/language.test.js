import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../public/language.js', import.meta.url), 'utf8');

function run(languages) {
  const document = { documentElement: { lang: 'ja' }, title: 'このアプリについて', querySelector: () => ({ dataset: { en: 'About' } }) };
  runInNewContext(script, { navigator: { languages }, document });
  return [document.documentElement.lang, document.title];
}

test('優先順で最初に一致する日本語か英語を選び、なければ英語にする', () => {
  const japanese = ['ja', 'このアプリについて'];
  const english = ['en', 'About'];
  assert.deepEqual(run(['ja']), japanese);
  assert.deepEqual(run(['JA-jp', 'en-US']), japanese);
  assert.deepEqual(run(['fr-FR', 'ja-JP', 'en']), japanese);
  assert.deepEqual(run(['en-GB', 'ja']), english);
  assert.deepEqual(run(['fr', 'zh-CN']), english);
  assert.deepEqual(run(['jav']), english);
  assert.deepEqual(run([]), english);
});
