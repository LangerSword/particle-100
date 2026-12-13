/* The Hundred Tales — shared kit.
   Everything a tale needs to look like a plate from a book, not a demo. */
const cv = document.getElementById('c');
const ctx = cv.getContext('2d', { alpha: false });
const B = window.__world || { bg: '#0B0E13', ink: '#E8E4DA', a1: '#C9553D', a2: '#6C8AA6', light: false };
let W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
const Wd = (window.__ws || [])[window.__widx || 0] || null;
if (Wd && Wd.init) Wd.init();
const P = { x: -9e3, y: -9e3, px: -9e3, py: -9e3, down: false, moved: false, vx: 0, vy: 0 };
const TAU = Math.PI * 2;
const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = cl((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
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
const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgba = (h, a) => { const [r, g, b] = hex2rgb(h); return `rgba(${r},${g},${b},${a})`; };
const mixc = (h1, h2, t, a = 1) => {
  const A = hex2rgb(h1), Bc = hex2rgb(h2);
  return `rgba(${Math.round(lerp(A[0], Bc[0], t))},${Math.round(lerp(A[1], Bc[1], t))},${Math.round(lerp(A[2], Bc[2], t))},${a})`;
};

/* ---------- plate furniture: grain, vignette, engraving ---------- */
let grainTile = null;
function grainCanvas() {
  if (grainTile) return grainTile;
  const c = document.createElement('canvas'); c.width = c.height = 220;
  const g = c.getContext('2d'); const d = g.createImageData(220, 220);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = 128 + (Math.random() - .5) * 60;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255;
  }
  g.putImageData(d, 0, 0);
  return (grainTile = c);
}
function grain(alpha = 0.055) {
  const pat = ctx.createPattern(grainCanvas(), 'repeat');
  ctx.save(); ctx.globalAlpha = alpha; ctx.globalCompositeOperation = 'overlay';
  ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function vignette(strength = 0.7) {
  const g = ctx.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.2, W / 2, H * 0.46, Math.max(W, H) * 0.78);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
/* engraving-style hatching clipped to a path */
function hatch(path, angle = -0.6, gap = 5, w = 0.7, color = B.ink, alpha = 0.5) {
  ctx.save(); ctx.beginPath(); path(); ctx.clip();
  const span = Math.hypot(W, H) * 1.4;
  ctx.translate(W / 2, H / 2); ctx.rotate(angle);
  ctx.strokeStyle = rgba(color, alpha); ctx.lineWidth = w;
  for (let i = -span / 2; i < span / 2; i += gap) {
    ctx.beginPath(); ctx.moveTo(-span / 2, i); ctx.lineTo(span / 2, i); ctx.stroke();
  }
  ctx.restore();
}
function glow(x, y, r, color = B.a1, a = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, a)); g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
function type(text, x, y, o = {}) {
  const { size = 16, family = 'Archivo', weight = 400, color = B.ink, alpha = 1,
    align = 'left', track = 0, style = '' } = o;
  ctx.save();
  ctx.font = `${style} ${weight} ${size}px "${family}", serif`;
  ctx.fillStyle = rgba(color, alpha);
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  if (track) {
    const chars = [...text];
    const w = chars.reduce((s, c) => s + ctx.measureText(c).width + track, 0) - track;
    let cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    chars.forEach((c) => { ctx.fillText(c, cx, y); cx += ctx.measureText(c).width + track; });
  } else ctx.fillText(text, x, y);
  ctx.restore();
}
/* a beat of a timeline: 0 before t0, 1 after t1 */
const beat = (t, t0, t1) => smooth(t0, t1, t);
/* the story line, revealed by the tale when it decides */
let lineShown = false;
function say(opacity = 1) {
  const el = document.querySelector('.line');
  if (!el) return;
  lineShown = true;
  el.style.opacity = String(opacity);
  el.classList.add('on');
}

/* ---------- boot ---------- */
function size() {
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', () => { size(); if (window.__rs) window.__rs(); });
window.addEventListener('pointermove', (e) => {
  P.vx = e.clientX - P.x; P.vy = e.clientY - P.y;
  P.x = e.clientX; P.y = e.clientY; P.moved = true;
  if (window.__pm) window.__pm(e);
}, { passive: true });
window.addEventListener('pointerdown', () => { P.down = true; if (window.__pd) window.__pd(); }, { passive: true });
window.addEventListener('pointerup', () => { P.down = false; if (window.__pu) window.__pu(); }, { passive: true });
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') location.href = document.body.dataset.next;
  else if (e.key === 'ArrowLeft') location.href = document.body.dataset.prev;
  else if (e.key === 'Escape' || e.key === 'm') location.href = '../index.html';
  else if (window.__key) window.__key(e.key);
});
size();

let booted = false, t0 = performance.now(), prevT = t0;
function frame(now) {
  const t = (now - t0) / 1000, dt = Math.min(0.05, Math.max(0, (now - prevT) / 1000));
  prevT = now;
  if (!booted) { booted = true; if (window.__init) window.__init(); }
  if (typeof draw === 'function') draw(t, dt);
  requestAnimationFrame(frame);
}
function start() { t0 = performance.now(); prevT = t0; requestAnimationFrame(frame); }
if (document.readyState === 'complete') start();
else window.addEventListener('load', start);
