import assert from 'node:assert/strict';
import test from 'node:test';
import { selectWordIndex, words } from '../public/words.js';

test('ランダム切り替えに必要な件数があり、各言葉の日英項目と出典URLが整っている', () => {
  assert.ok(Array.isArray(words), 'words は配列である必要がある');
  assert.ok(words.length >= 2, '別の言葉へ切り替えるため 2 件以上必要');

  words.forEach((word, index) => {
    assert.ok(word && typeof word === 'object', `words[${index}] はオブジェクトである必要がある`);
    assert.deepEqual(Object.keys(word).sort(), ['en', 'ja', 'url'], `words[${index}] のキー構成`);

    assert.equal(typeof word.url, 'string', `words[${index}].url は文字列である必要がある`);
    assert.ok(word.url.trim().length > 0, `words[${index}].url が空です`);
    const parsedUrl = new URL(word.url);
    assert.ok(
      parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:',
      `words[${index}].url は HTTP(S) URL である必要がある`,
    );

    for (const locale of ['ja', 'en']) {
      const entry = word[locale];
      assert.ok(entry && typeof entry === 'object', `words[${index}].${locale} はオブジェクトである必要がある`);
      assert.deepEqual(
        Object.keys(entry).sort(),
        ['author', 'source', 'text'],
        `words[${index}].${locale} のキー構成`,
      );
      for (const field of ['text', 'author', 'source']) {
        assert.equal(typeof entry[field], 'string', `words[${index}].${locale}.${field} は文字列である必要がある`);
        assert.ok(entry[field].trim().length > 0, `words[${index}].${locale}.${field} が空です`);
      }
    }
  });

  assert.equal(new Set(words.map(word => word.ja.text)).size, words.length, '日本語の言葉が重複していないこと');
  assert.equal(new Set(words.map(word => word.en.text)).size, words.length, '英語の言葉が重複していないこと');
});

test('初回は全件から選び、以降は現在の言葉だけを除く', () => {
  assert.equal(selectWordIndex(words.length, () => 0), 0);
  for (let i = 0; i < words.length; i++) {
    assert.equal(selectWordIndex(-1, () => (i + 0.5) / words.length), i);
    for (let j = 0; j < words.length - 1; j++) {
      const selected = selectWordIndex(i, () => (j + 0.5) / (words.length - 1));
      assert.equal(selected, j < i ? j : j + 1);
      assert.notEqual(selected, i);
    }
  }
});
