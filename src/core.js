/* particle-100 — the shared 1.4 KB core every study runs on.
   Exposes: cv ctx W H dpr P rnd cl lerp rgba TAU hsl
   Then the study defines draw(t, dt) and optionally __init / __rs / __pm / __pd / __key. */
const cv = document.getElementById('c');
const ctx = cv.getContext('2d', { alpha: false });
let W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
const P = { x: -9e3, y: -9e3, down: false, moved: false };
const TAU = Math.PI * 2;
const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const hsl = (h, s, l, a = 1) => `hsla(${h % 360},${s}%,${l}%,${a})`;
const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};
const rnd = (function () {
  const q = new URLSearchParams(location.search).get('seed');
  let s = q ? ((parseInt(q, 36) >>> 0) || 1) : ((Math.random() * 4294967295) >>> 0);
  const start = s;
  const f = (a = 1, b = 0) => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return b + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (a - b);
  };
  f.seed = () => start;
  return f;
})();

/* ---- the particle: the only thing that follows you across all hundred ---- */
const KEY = 'p100.seen';
const N = Number(document.body.dataset.n || 0);
const HUE = Number(document.body.dataset.hue || 0);
const seen = (() => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } })();
if (N && !seen.includes(N)) { seen.push(N); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {} }
const COUNT = seen.length;

function drawParticle(t) {
  const x = W - 26, y = H - 26, r = 2.6 + Math.min(2.4, COUNT * 0.02);
  ctx.beginPath(); ctx.arc(x, y, r * 3.4, 0, TAU);
  ctx.fillStyle = hsl(HUE, 90, 62, 0.10); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = hsl(HUE, 90, 66, 0.92); ctx.fill();
  // a hairline tick per visited page, fanning around the dot
  ctx.strokeStyle = hsl(HUE, 70, 70, 0.35); ctx.lineWidth = 0.7;
  for (let i = 0; i < Math.min(COUNT, 100); i++) {
    const a = (i / 100) * TAU - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4));
    ctx.lineTo(x + Math.cos(a) * (r + 7 + (i % 3)), y + Math.sin(a) * (r + 7 + (i % 3)));
    ctx.stroke();
  }
}

/* ---- the title is shy: it appears only after you stop moving for a while ---- */
let idle = 0, shown = false;
const title = document.querySelector('.t');

function size() {
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', () => { size(); if (window.__rs) window.__rs(); });
window.addEventListener('pointermove', (e) => { P.x = e.clientX; P.y = e.clientY; P.moved = true; idle = 0; if (window.__pm) window.__pm(e); }, { passive: true });
window.addEventListener('pointerdown', (e) => { P.x = e.clientX; P.y = e.clientY; P.down = true; idle = 0; if (window.__pd) window.__pd(e); }, { passive: true });
window.addEventListener('pointerup', () => { P.down = false; });
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') location.href = document.body.dataset.next;
  else if (e.key === 'ArrowLeft') location.href = document.body.dataset.prev;
  else if (e.key === 'm' || e.key === 'Escape') location.href = '../index.html';
  else if (e.key === 'h') { shown = !shown; title && title.classList.toggle('on', shown); }
  else if (window.__key) window.__key(e.key);
});
size();

let t0 = performance.now(), prevT = t0;
let booted = false;
function frame(now) {
  const t = (now - t0) / 1000, dt = Math.min(0.05, (now - prevT) / 1000);
  prevT = now;
  if (!booted) { booted = true; if (window.__init) window.__init(); }
  if (typeof draw === 'function') draw(t, dt);
  drawParticle(t);
  idle += dt;
  if (title && !shown && idle > 7) { shown = true; title.classList.add('on'); }
  if (title && shown && idle < 0.35) { shown = false; title.classList.remove('on'); }
  /* start only once every script in the document has run: a study defines draw() in the next tag */
if (document.readyState === 'complete') requestAnimationFrame(frame);
else window.addEventListener('load', () => requestAnimationFrame(frame));
}
/* start only once every script in the document has run: a study defines draw() in the next tag */
if (document.readyState === 'complete') requestAnimationFrame(frame);
else window.addEventListener('load', () => requestAnimationFrame(frame));
