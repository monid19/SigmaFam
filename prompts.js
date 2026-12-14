const prompts = {
 en: { school: ['What do you want to study at university?', 'Who was your most memorable teacher?', 'What is your best school memory?', 'What is the most valuable lesson you learned at school?', 'What school tradition do you miss most?'], hobbies: ['What hobby would you like to master?', 'What hobby have you always wanted to try?', 'Which hobby makes you lose track of time?', 'What hobby has taught you the most?', 'What is the most unusual hobby you have heard of?'], memories: ['What is your earliest memory?', 'What is your happiest childhood memory?', 'What memory always makes you laugh?', 'What is your most treasured family memory?', 'What small moment will you never forget?'], obstacles: ['What is the biggest challenge you have overcome?', 'What is a skill you struggled to learn?', 'What obstacle are you proud of overcoming?', 'What fear have you faced?', 'What challenge made you stronger?'] },
 nl: { school: ['Wat wil je studeren aan de universiteit?', 'Wie was je meest memorabele leraar?', 'Wat is je beste schoolherinnering?', 'Wat is de waardevolste les die je op school hebt geleerd?', 'Welke schooltraditie mis je het meest?'], hobbies: ['Welke hobby zou je graag willen beheersen?', 'Welke hobby heb je altijd al willen proberen?', 'Bij welke hobby vergeet je de tijd?', 'Welke hobby heeft je het meeste geleerd?', 'Wat is de bijzonderste hobby die je kent?'], memories: ['Wat is je vroegste herinnering?', 'Wat is je gelukkigste jeugdherinnering?', 'Welke herinnering laat je altijd lachen?', 'Wat is je dierbaarste familieherinnering?', 'Welk klein moment vergeet je nooit?'], obstacles: ['Wat is de grootste uitdaging die je hebt overwonnen?', 'Welke vaardigheid vond je moeilijk om te leren?', 'Welk obstakel heb je met trots overwonnen?', 'Welke angst heb je onder ogen gezien?', 'Welke uitdaging heeft je sterker gemaakt?'] }
};
const labels = { en: {school:'School',hobbies:'Hobbies',memories:'Memories',obstacles:'Obstacles'}, nl: {school:'School',hobbies:'Hobby’s',memories:'Herinneringen',obstacles:'Uitdagingen'} };
const track = document.getElementById('prompt-track');
const spin = document.getElementById('spin-button');
const announcement = document.getElementById('prompt-announcement');
let language = new URLSearchParams(location.search).get('lang') === 'nl' ? 'nl' : 'en';
let category = 'hobbies';
let index = 0;
let moving = false;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function card(text) {
  const el = document.createElement('article'); el.className = 'prompt-card'; el.lang = language;
  const label = document.createElement('small'); label.textContent = labels[language][category];
  const question = document.createElement('p'); question.textContent = text;
  const hint = document.createElement('span'); hint.textContent = language === 'nl' ? 'Beantwoord de vraag om de beurt.' : 'Take turns answering together.';
  el.append(label, question, hint); return el;
}
function render() {
  track.style.transition = 'none'; track.style.transform = 'translateX(0)';
  track.replaceChildren(card(prompts[language][category][index]));
  document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  document.querySelectorAll('[data-category]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.category === category)); button.textContent = labels[language][button.dataset.category]; });
  spin.textContent = language === 'nl' ? 'Een andere vraag' : 'Find another question';
  announcement.textContent = prompts[language][category][index];
}
function nextPrompt() {
  if (moving) return;
  const options = prompts[language][category];
  const offset = 1 + Math.floor(Math.random() * (options.length - 1));
  const next = (index + offset) % options.length;
  if (reducedMotion.matches) { index = next; render(); return; }
  moving = true; spin.disabled = true;
  track.append(card(options[next]));
  requestAnimationFrame(() => requestAnimationFrame(() => { track.style.transition = 'transform 550ms cubic-bezier(.22,.75,.22,1)'; track.style.transform = 'translateX(-100%)'; }));
  let timer;
  const finish = event => { if (event && event.target !== track) return; if (!moving) return; clearTimeout(timer); track.removeEventListener('transitionend', finish); moving = false; spin.disabled = false; index = next; render(); };
  track.addEventListener('transitionend', finish);
  timer = setTimeout(finish, 700);
}
document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => { if (moving) return; category = button.dataset.category; index = 0; render(); }));
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => { if (moving) return; language = button.dataset.language; render(); }));
spin.addEventListener('click', nextPrompt);
render();
