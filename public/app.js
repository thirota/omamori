import { selectWordIndex, words } from './words.js';

const quote = document.querySelector('blockquote');
const text = quote.querySelector('h1');
const author = document.querySelector('#author');
const source = document.querySelector('#source');
const button = document.querySelector('#next-word');
let currentIndex = -1;

function showNextWord() {
  currentIndex = selectWordIndex(currentIndex);
  const word = words[currentIndex];
  text.textContent = word.text;
  author.textContent = word.author;
  source.textContent = word.source;
  source.href = word.url;
  quote.cite = word.url;
}

button.addEventListener('click', showNextWord);
showNextWord();
button.hidden = false;
