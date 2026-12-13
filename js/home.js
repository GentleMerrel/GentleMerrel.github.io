// Typing effect for the home page tagline
const el = document.getElementById('typed');
const words = ['backend developer in training', 'future AI builder', 'ex-handball player', 'fast runner in hiking shoes'];
let i = 0, j = 0, del = false;
(function type() {
  const w = words[i];
  el.textContent = w.slice(0, j);
  if (!del && j === w.length) { del = true; return setTimeout(type, 1400); }
  if (del && j === 0) { del = false; i = (i + 1) % words.length; }
  j += del ? -1 : 1;
  setTimeout(type, del ? 35 : 70);
})();