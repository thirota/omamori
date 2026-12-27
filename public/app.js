import { selectWordIndex, words } from './words.js';

const quote = document.querySelector('blockquote');
const text = quote.querySelector('h1');
const author = document.querySelector('#author');
const source = document.querySelector('#source');
const button = document.querySelector('#next-word');
const wordScreen = document.querySelector('#word-screen');
const breathingScreen = document.querySelector('#breathing-screen');
const startBreathing = document.querySelector('#start-breathing');
const endBreathing = document.querySelector('#end-breathing');
const breathingPhase = document.querySelector('#breathing-phase');
const footer = document.querySelector('footer');
const language = document.documentElement.lang;
const [exhale, inhale] = language === 'ja' ? ['吐いて', '吸って'] : ['Breathe out', 'Breathe in'];
let currentIndex = -1;
let breathingTimer;

function showNextWord() {
  currentIndex = selectWordIndex(currentIndex);
  const { url, [language]: word } = words[currentIndex];
  text.textContent = word.text;
  author.textContent = word.author;
  source.textContent = word.source;
  source.href = url;
  quote.cite = url;
}

button.addEventListener('click', showNextWord);

function finishBreathing() {
  clearTimeout(breathingTimer);
  breathingScreen.hidden = true;
  wordScreen.hidden = false;
  footer.hidden = false;
  startBreathing.focus();
}

startBreathing.addEventListener('click', () => {
  const startedAt = performance.now();
  wordScreen.hidden = true;
  footer.hidden = true;
  breathingPhase.textContent = exhale;
  breathingScreen.hidden = false;
  endBreathing.focus();

  function updateBreathing() {
    const elapsed = performance.now() - startedAt;
    if (elapsed >= 60000) {
      finishBreathing();
      return;
    }
    const cycleElapsed = elapsed % 10000;
    breathingPhase.textContent = cycleElapsed < 6000 ? exhale : inhale;
    const nextPhase = cycleElapsed < 6000 ? 6000 : 10000;
    breathingTimer = setTimeout(updateBreathing, nextPhase - cycleElapsed);
  }

  breathingTimer = setTimeout(updateBreathing, 6000);
});
endBreathing.addEventListener('click', finishBreathing);

showNextWord();
button.hidden = false;
startBreathing.hidden = false;
