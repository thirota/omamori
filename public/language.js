// 描画前に表示言語を確定するため、head 内で title の後に同期的に読み込む。
{
  const language = navigator.languages
    .map((tag) => tag.toLowerCase().split('-')[0])
    .find((code) => code === 'ja' || code === 'en') ?? 'en';
  document.documentElement.lang = language;
  const title = document.querySelector('title[data-en]');
  if (language === 'en' && title) document.title = title.dataset.en;
}
