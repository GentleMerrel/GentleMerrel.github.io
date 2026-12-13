// Gamified about page: collect every star in the constellation to unlock my story
const facts = [
  { x: 14, y: 28, t: 'Handball', d: 'Before code there was handball. I played for SKA Minsk while I was at school.' },
  { x: 36, y: 68, t: 'Speed', d: 'On my street I am a legend for running fast in Merrell hiking shoes. That is where my username, GentleMerrel, comes from.' },
  { x: 58, y: 30, t: 'Teaching', d: 'At Baku European Lyceum I helped prepare teaching materials and gave a speech about algorithms.' },
  { x: 78, y: 70, t: 'The breadboard lab', d: 'In our second lab, Platon and I ran into breadboard problems four times and ran out of time for the other tasks.' },
  { x: 90, y: 24, t: 'Next mission', d: 'Backend developer like my friend and classmate who is already a senior Go engineer, or working close to AI. One day I want to build one myself.' }
];
const map = document.getElementById('map'), fact = document.getElementById('fact'), score = document.getElementById('score');
const found = new Set();
map.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${facts.slice(1).map((s, i) =>
  `<line x1="${facts[i].x}" y1="${facts[i].y}" x2="${s.x}" y2="${s.y}"/>`).join('')}</svg>`);
facts.forEach((s, i) => {
  const b = document.createElement('button');
  b.className = 'star'; b.textContent = '\u2605';
  b.style.left = s.x + '%'; b.style.top = s.y + '%';
  b.setAttribute('aria-label', 'Star ' + (i + 1));
  b.onclick = () => {
    b.classList.add('on'); found.add(i);
    fact.innerHTML = `<h3>${s.t}</h3><p>${s.d}</p>`;
    score.textContent = `Stars collected: ${found.size}/${facts.length}`;
    if (found.size === facts.length) fact.innerHTML += '<p class="done">Mission complete. Rank unlocked: Space Cadet Galenda.</p>';
  };
  map.append(b);
});