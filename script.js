const heart = document.getElementById('heart');
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
const words = ['I LOVE YOU', 'YOU ARE MY STAR', 'ALWAYS', 'FOREVER', '♡', 'YOU + ME', 'MY UNIVERSE'];

function heartPoint(t) {
  // Parametric heart outline, then fill toward its centre.
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
  return { x, y };
}
function buildHeart() {
  heart.innerHTML = '';
  const count = window.innerWidth < 520 ? 190 : 300;
  for (let i = 0; i < count; i++) {
    const t = Math.random() * Math.PI * 2;
    const p = heartPoint(t);
    const fill = Math.sqrt(Math.random());
    const x = p.x * fill;
    const y = p.y * fill;
    const z = (Math.random() - .5) * 100;
    const el = document.createElement('span');
    el.className = 'word';
    el.textContent = words[Math.floor(Math.random() * words.length)];
    el.style.setProperty('--x', `${x * 11}px`);
    el.style.setProperty('--y', `${-y * 11}px`);
    el.style.setProperty('--z', `${z}px`);
    el.style.setProperty('--hue', `${195 + Math.random() * 35}`);
    el.style.setProperty('--light', `${62 + Math.random() * 25}%`);
    el.style.setProperty('--opacity', `${.35 + Math.random() * .65}`);
    heart.appendChild(el);
  }
}
let stars = [];
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.min(150, Math.floor(innerWidth / 7))}, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .25, a: Math.random() * .7 + .15,
    speed: Math.random() * .25 + .04
  }));
  buildHeart();
}
function drawStars() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const s of stars) {
    s.y += s.speed;
    if (s.y > innerHeight) { s.y = 0; s.x = Math.random() * innerWidth; }
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(155, 204, 255, ${s.a})`; ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
function moveHeart(x, y) {
  const rx = (y / innerHeight - .5) * -16;
  const ry = (x / innerWidth - .5) * 22;
  heart.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
}
window.addEventListener('pointermove', e => moveHeart(e.clientX, e.clientY));
window.addEventListener('pointerleave', () => heart.style.transform = '');
window.addEventListener('resize', resize);
resize();
drawStars();
