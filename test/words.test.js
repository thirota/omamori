import assert from 'node:assert/strict';
import test from 'node:test';
import { selectWordIndex, words } from '../public/words.js';

test('収録する言葉と出典が対応している', () => {
  assert.deepEqual(words, [
    { text: '頑張りすぎないでください。', author: '谷川浩司（将棋・十七世名人）', source: '東日本大震災の被災地へ寄せたメッセージ', url: 'https://www.kobe-np.co.jp/column/seihei/202206/0015377653.shtml' },
    { text: '私たちは現実よりも、想像の中で苦しむことのほうが多い。', author: 'セネカ（古代ローマの哲学者）', source: '『倫理書簡集』第13書簡第4節', url: 'https://www.yorku.ca/pswarney/Texts/seneca/epistula/epistula-2-13-21.htm' },
    { text: '物事には、自分の力でどうにかできるものと、できないものがある。', author: 'エピクテトス（古代ギリシャの哲学者）', source: '『提要』第1章', url: 'https://www.gutenberg.org/files/10661/10661-h/10661-h.htm' },
    { text: '人生のすべてを一度に考えて、心を乱してはならない。', author: 'マルクス・アウレリウス（ローマ皇帝・哲学者）', source: '『自省録』第8巻36節', url: 'https://en.wikisource.org/wiki/The_Meditations_of_the_Emperor_Marcus_Antoninus/Book_8' },
    { text: '昨日に戻っても仕方がないわ。あのときの私は、今とは違う私だったんだもの。', author: 'アリス（物語の主人公）', source: 'ルイス・キャロル『不思議の国のアリス』第10章', url: 'https://www.gutenberg.org/files/11/11-h/11-h.htm' },
    { text: '明日は明日の風が吹く。', author: '日本のことわざ', source: 'イミダス ことわざ辞典', url: 'https://imidas.jp/proverb/detail/X-02-C-01-3-0021.html' },
    { text: '今日の苦労だけで、今日は十分だ。', author: 'イエス・キリスト', source: '『新約聖書』マタイによる福音書6章34節', url: 'https://www.biblehub.com/text/matthew/6-34.htm' },
    { text: '進路を決めるのは、風ではなく、帆の張り方である。', author: 'エラ・ウィーラー・ウィルコックス（米国の詩人）', source: '『The Winds of Fate（運命の風）』', url: 'https://www.gutenberg.org/cache/epub/7421/pg7421-images.html' },
  ]);
});

test('初回は全件から選び、以降は現在の言葉だけを除く', () => {
  for (let i = 0; i < words.length; i++) {
    assert.equal(selectWordIndex(-1, () => (i + 0.5) / words.length), i);
    for (let j = 0; j < words.length - 1; j++) {
      const selected = selectWordIndex(i, () => (j + 0.5) / (words.length - 1));
      assert.equal(selected, j < i ? j : j + 1);
      assert.notEqual(selected, i);
    }
  }
});
