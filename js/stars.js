// Animated starfield: twinkling stars, pointer parallax, shooting stars
(() => {
  const c = document.createElement('canvas'); c.id = 'stars'; document.body.prepend(c);
  const g = document.createElement('div'); g.id = 'glow'; document.body.prepend(g);
  const x = c.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, stars = [], shots = [], mx = 0, my = 0;

  function size() {
    w = c.width = innerWidth; h = c.height = innerHeight;
    stars = Array.from({ length: Math.min(220, w * h / 6000) }, () => ({
      x: Math.random() * w, y: Math.random() * h, z: Math.random() * 2 + 0.3, t: Math.random() * 6
    }));
  }
  addEventListener('resize', size); size();

  function move(e) {
    const p = e.touches ? e.touches[0] : e;
    mx = p.clientX / w - 0.5; my = p.clientY / h - 0.5;
    g.style.left = p.clientX + 'px'; g.style.top = p.clientY + 'px';
  }
  addEventListener('pointermove', move);
  addEventListener('touchmove', move, { passive: true });

  function shoot() {
    shots.push({ x: Math.random() * w, y: Math.random() * h * 0.4, vx: 9 + Math.random() * 5, vy: 4 + Math.random() * 3, life: 1 });
    setTimeout(shoot, 2500 + Math.random() * 4000);
  }
  if (!calm) setTimeout(shoot, 2000);

  (function draw(now = 0) {
    x.clearRect(0, 0, w, h);
    for (const s of stars) {
      const a = 0.5 + 0.5 * Math.sin(now / 700 + s.t);
      const px = (s.x - mx * s.z * 30 + w) % w;
      const py = (s.y - my * s.z * 30 + h) % h;
      x.fillStyle = `rgba(${s.z > 1.6 ? '255,200,240' : '200,230,255'},${0.35 + 0.65 * a})`;
      x.beginPath(); x.arc(px, py, s.z * 0.7, 0, 6.3); x.fill();
      if (!calm) s.y += s.z * 0.03;
    }
    shots = shots.filter(s => s.life > 0);
    for (const s of shots) {
      const gr = x.createLinearGradient(s.x, s.y, s.x - s.vx * 8, s.y - s.vy * 8);
      gr.addColorStop(0, `rgba(125,249,255,${s.life})`); gr.addColorStop(1, 'transparent');
      x.strokeStyle = gr; x.lineWidth = 2;
      x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x - s.vx * 8, s.y - s.vy * 8); x.stroke();
      s.x += s.vx; s.y += s.vy; s.life -= 0.015;
    }
    requestAnimationFrame(draw);
  })();
})();