export const words = [
  {
    url: 'https://www.kobe-np.co.jp/column/seihei/202206/0015377653.shtml',
    ja: {
      text: '頑張りすぎないでください。',
      author: '谷川浩司（将棋・十七世名人）',
      source: '東日本大震災の被災地へ寄せたメッセージ',
    },
    en: {
      text: 'Please don’t push yourself too hard.',
      author: 'Koji Tanigawa (shogi player, 17th Lifetime Meijin)',
      source: 'Message to areas hit by the Great East Japan Earthquake (in Japanese)',
    },
  },
  {
    url: 'https://www.yorku.ca/pswarney/Texts/seneca/epistula/epistula-2-13-21.htm',
    ja: {
      text: '私たちは現実よりも、想像の中で苦しむことのほうが多い。',
      author: 'セネカ（古代ローマの哲学者）',
      source: '『倫理書簡集』第13書簡第4節',
    },
    en: {
      text: 'We often suffer more in our imagination than in reality.',
      author: 'Seneca (ancient Roman philosopher)',
      source: 'Moral Letters to Lucilius, Letter 13, section 4',
    },
  },
  {
    url: 'https://www.gutenberg.org/files/10661/10661-h/10661-h.htm',
    ja: {
      text: '物事には、自分の力でどうにかできるものと、できないものがある。',
      author: 'エピクテトス（古代ギリシャの哲学者）',
      source: '『提要』第1章',
    },
    en: {
      text: 'Some things are within our power, and some are not.',
      author: 'Epictetus (ancient Greek philosopher)',
      source: 'Enchiridion, Chapter 1',
    },
  },
  {
    url: 'https://en.wikisource.org/wiki/The_Meditations_of_the_Emperor_Marcus_Antoninus/Book_8',
    ja: {
      text: '人生のすべてを一度に考えて、心を乱してはならない。',
      author: 'マルクス・アウレリウス（ローマ皇帝・哲学者）',
      source: '『自省録』第8巻36節',
    },
    en: {
      text: 'Don’t unsettle your mind by thinking about your whole life at once.',
      author: 'Marcus Aurelius (Roman emperor and philosopher)',
      source: 'Meditations, Book 8, section 36',
    },
  },
  {
    url: 'https://www.gutenberg.org/files/11/11-h/11-h.htm',
    ja: {
      text: '昨日に戻っても仕方がないわ。あのときの私は、今とは違う私だったんだもの。',
      author: 'アリス（物語の主人公）',
      source: 'ルイス・キャロル『不思議の国のアリス』第10章',
    },
    en: {
      text: 'It’s no use going back to yesterday, because I was a different person then.',
      author: 'Alice (the story’s heroine)',
      source: 'Lewis Carroll, Alice’s Adventures in Wonderland, Chapter 10',
    },
  },
  {
    url: 'https://imidas.jp/proverb/detail/X-02-C-01-3-0021.html',
    ja: {
      text: '明日は明日の風が吹く。',
      author: '日本のことわざ',
      source: 'イミダス ことわざ辞典',
    },
    en: {
      text: 'Tomorrow will bring its own winds.',
      author: 'Japanese proverb',
      source: 'Imidas proverb dictionary (in Japanese)',
    },
  },
  {
    url: 'https://www.biblehub.com/text/matthew/6-34.htm',
    ja: {
      text: '今日の苦労だけで、今日は十分だ。',
      author: 'イエス・キリスト',
      source: '『新約聖書』マタイによる福音書6章34節',
    },
    en: {
      text: 'Today’s troubles are enough for today.',
      author: 'Jesus Christ',
      source: 'New Testament, Matthew 6:34',
    },
  },
  {
    url: 'https://www.gutenberg.org/cache/epub/7421/pg7421-images.html',
    ja: {
      text: '進路を決めるのは、風ではなく、帆の張り方である。',
      author: 'エラ・ウィーラー・ウィルコックス（米国の詩人）',
      source: '『The Winds of Fate（運命の風）』',
    },
    en: {
      text: '’Tis the set of the sails and not the gales that tell them the way to go.',
      author: 'Ella Wheeler Wilcox (American poet)',
      source: '“The Winds of Fate”',
    },
  },
  {
    url: 'https://www.biblehub.com/text/matthew/6-34.htm',
    ja: {
      text: '明日のことを思い煩うな。',
      author: 'イエス・キリスト',
      source: '『新約聖書』マタイによる福音書6章34節',
    },
    en: {
      text: 'Do not worry about tomorrow.',
      author: 'Jesus Christ',
      source: 'New Testament, Matthew 6:34',
    },
  },
];

export function selectWordIndex(currentIndex = -1, random = Math.random) {
  const excludingCurrent = currentIndex >= 0 && currentIndex < words.length;
  const index = Math.floor(random() * (words.length - Number(excludingCurrent)));
  return excludingCurrent && index >= currentIndex ? index + 1 : index;
}
