import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import * as A from './studies/a.mjs';
import * as B from './studies/b.mjs';
import * as C from './studies/c.mjs';
import * as D from './studies/d.mjs';
import * as E from './studies/e.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const P = (...p) => path.join(ROOT, ...p);
const CORE = await readFile(P('src/core.js'), 'utf8');
const ALL = [...A.list, ...B.list, ...C.list, ...D.list, ...E.list].sort((a, b) => a.n - b.n);

/* one continuous spectrum: consecutive pages land a golden angle apart */
const hueOf = (n) => Math.round((n * 137.508 + 18) % 360);
const isLight = (n) => n % 7 === 0 || n % 13 === 0;
const palette = (n) => {
  const h = hueOf(n), l = isLight(n);
  return {
    bg: l ? `hsl(${h} 20% 94%)` : `hsl(${h} 24% 5.5%)`,
    fg: l ? `hsl(${h} 32% 11%)` : `hsl(${h} 16% 92%)`,
    a1: `hsl(${h} 84% ${l ? 38 : 62}%)`,
    a2: `hsl(${(h + 152) % 360} 72% ${l ? 34 : 58}%)`,
    hue: h, light: l,
  };
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(e, i) {
  const p = palette(e.n);
  const prev = ALL[(i - 1 + ALL.length) % ALL.length];
  const next = ALL[(i + 1) % ALL.length];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(e.verb)} — particle 100</title>
<meta name="description" content="${esc(e.verb)}: one of a hundred studies in motion.">
<link rel="stylesheet" href="../assets/fonts.css">
<style>
:root{--bg:${p.bg};--fg:${p.fg};--a:${p.a1};--b:${p.a2}}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%}
body{background:var(--bg);color:var(--fg);overflow:hidden;font-family:"Space Grotesk",system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;cursor:crosshair;touch-action:none}
canvas{position:fixed;inset:0;display:block;width:100%;height:100%}
.t{position:fixed;left:clamp(18px,3vw,38px);bottom:clamp(16px,3vw,34px);pointer-events:none;
  opacity:0;transform:translateY(6px);transition:opacity 1.4s cubic-bezier(.22,1,.36,1),transform 1.4s cubic-bezier(.22,1,.36,1)}
.t.on{opacity:1;transform:none}
.t .n{font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.32em;color:var(--a);display:block;margin-bottom:8px}
.t h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(26px,4.4vw,52px);line-height:.95;letter-spacing:-.02em}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
</head>
<body data-n="${e.n}" data-hue="${p.hue}" data-prev="${String(prev.n).padStart(3, '0')}-${prev.verb}.html" data-next="${String(next.n).padStart(3, '0')}-${next.verb}.html">
<canvas id="c"></canvas>
<div class="t"><span class="n">${String(e.n).padStart(3, '0')}</span><h1>${esc(e.verb)}</h1></div>
<script>${CORE}</script>
<script>${e.script}</script>
</body>
</html>
`;
}

function indexHTML() {
  const data = ALL.map((e) => {
    const p = palette(e.n);
    return { n: e.n, verb: e.verb, hue: p.hue, light: p.light, href: `p/${String(e.n).padStart(3, '0')}-${e.verb}.html` };
  });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>particle 100 — a hundred studies in motion</title>
<meta name="description" content="One hundred small studies, one per verb. A particle follows you and remembers where you have been.">
<link rel="stylesheet" href="assets/fonts.css">
<style>
:root{--bg:#070809;--fg:#EDEAE3;--dim:rgba(237,234,227,.44);--hair:rgba(237,234,227,.12)}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%}
body{background:var(--bg);color:var(--fg);font-family:"Space Grotesk",system-ui,sans-serif;overflow:hidden;-webkit-font-smoothing:antialiased}
canvas{position:fixed;inset:0;display:block;width:100%;height:100%;cursor:pointer}
.chrome{position:fixed;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;
  padding:clamp(18px,3vw,40px)}
.head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:clamp(26px,3.4vw,44px);line-height:.98;letter-spacing:-.02em}
h1 em{font-style:italic;color:#F0A24B}
.head p{max-width:30ch;color:var(--dim);font-size:12.5px;line-height:1.6;margin-top:10px}
.meta{text-align:right;font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.meta b{display:block;font-family:"Space Grotesk",sans-serif;font-size:22px;letter-spacing:-.01em;color:var(--fg);text-transform:none;margin-top:4px}
.foot{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;
  font-family:"JetBrains Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
a{color:inherit}
.tip{position:fixed;pointer-events:none;font-family:"JetBrains Mono",monospace;font-size:10px;letter-spacing:.16em;
  text-transform:uppercase;color:#070809;background:#EDEAE3;padding:4px 8px;border-radius:4px;opacity:0;transform:translate(-50%,-140%);
  transition:opacity .25s cubic-bezier(.22,1,.36,1);white-space:nowrap}
.tip.on{opacity:1}
</style>
</head>
<body>
<canvas id="c"></canvas>
<div class="chrome">
  <div class="head">
    <div>
      <h1>One hundred<br><em>studies</em> in motion.</h1>
      <p>One verb per page, one gesture per verb, no interface at all. A particle follows you and
      remembers the ones you have seen.</p>
    </div>
    <div class="meta">seen<b id="seen">0</b></div>
  </div>
  <div class="foot">
    <span id="last">click a point &middot; \u2190 \u2192 to walk &middot; m for this map</span>
    <span>particle 100</span>
  </div>
</div>
<div class="tip" id="tip"></div>
<script>
const DATA = ${JSON.stringify(data)};
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let W = 0, H = 0, dpr = Math.min(2, devicePixelRatio || 1);
const P = { x: -9e3, y: -9e3 };
const TAU = Math.PI * 2;
const KEY = 'p100.seen';
let seen = [];
try { seen = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { seen = []; }
document.getElementById('seen').textContent = seen.length;

const GOLD = Math.PI * (3 - Math.sqrt(5));
let nodes = [];
function layout() {
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.floor(W * dpr); cv.height = Math.floor(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const wide = W > 900;
  const cx = wide ? W * 0.64 : W * 0.5, cy = wide ? H * 0.54 : H * 0.62;
  const R = Math.min(wide ? W * 0.31 : W * 0.42, wide ? H * 0.42 : H * 0.3);
  nodes = DATA.map((d, i) => {
    const a = i * GOLD;
    const r = R * Math.sqrt((i + 1) / DATA.length);
    return { ...d, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, a };
  });
}
window.addEventListener('resize', layout);
layout();

let hover = null;
cv.addEventListener('pointermove', (e) => {
  const r = cv.getBoundingClientRect();
  P.x = e.clientX - r.left; P.y = e.clientY - r.top;
  let best = null, bd = 1e9;
  for (const n of nodes) { const d = Math.hypot(n.x - P.x, n.y - P.y); if (d < bd) { bd = d; best = n; } }
  hover = bd < 16 ? best : null;
  const tip = document.getElementById('tip');
  if (hover) {
    tip.textContent = String(hover.n).padStart(3, '0') + '  ' + hover.verb;
    tip.style.left = hover.x + 'px'; tip.style.top = hover.y + 'px';
    tip.classList.add('on');
    cv.style.cursor = 'pointer';
  } else { tip.classList.remove('on'); cv.style.cursor = 'crosshair'; }
});
cv.addEventListener('click', () => {
  if (hover) location.href = hover.href;
  else {
    const next = DATA.find((d) => !seen.includes(d.n)) || DATA[0];
    location.href = next.href;
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { const nx = DATA.find((d) => !seen.includes(d.n)) || DATA[0]; location.href = nx.href; }
  if (e.key === 'ArrowLeft') location.href = DATA[0].href;
});

function frame(t) {
  ctx.fillStyle = '#070809'; ctx.fillRect(0, 0, W, H);
  // the thread of your walk, in the order you took it
  const path = seen.map((n) => nodes.find((d) => d.n === n)).filter(Boolean);
  if (path.length > 1) {
    ctx.beginPath();
    path.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.strokeStyle = 'rgba(237,234,227,0.10)'; ctx.lineWidth = 0.8; ctx.stroke();
  }
  for (const n of nodes) {
    const on = seen.includes(n.n);
    const isHover = hover && hover.n === n.n;
    const r = (on ? 3.4 : 2.2) + (isHover ? 2.6 : 0) + (on ? Math.sin(t * 2 + n.a) * 0.4 : 0);
    if (on || isHover) {
      ctx.beginPath(); ctx.arc(n.x, n.y, r * 3.6, 0, TAU);
      ctx.fillStyle = \`hsla(\${n.hue},85%,62%,0.12)\`; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, TAU);
    ctx.fillStyle = on ? \`hsl(\${n.hue},84%,62%)\` : 'rgba(237,234,227,0.32)';
    ctx.fill();
  }
  // the particle itself, where your pointer is
  if (P.x > -9000) {
    const g = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 46);
    g.addColorStop(0, 'rgba(237,234,227,0.14)'); g.addColorStop(1, 'rgba(237,234,227,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, 46, 0, TAU); ctx.fill();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
</script>
</body>
</html>
`;
}

await rm(P('p'), { recursive: true, force: true });
await mkdir(P('p'), { recursive: true });
await mkdir(P('thumbs'), { recursive: true });

const seen = new Set();
for (const e of ALL) {
  if (seen.has(e.n)) throw new Error('duplicate ' + e.n);
  seen.add(e.n);
  await writeFile(P('p', `${String(e.n).padStart(3, '0')}-${e.verb}.html`), page(e, e.n - 1));
}
await writeFile(P('index.html'), indexHTML());
await writeFile(P('manifest.json'), JSON.stringify(ALL.map((e) => ({ n: e.n, verb: e.verb, hue: hueOf(e.n), light: isLight(e.n) })), null, 1));

const missing = [];
for (let i = 1; i <= 100; i++) if (!seen.has(i)) missing.push(i);
console.log(`built ${ALL.length} studies`);
if (missing.length) console.log(`missing: ${missing.join(',')}`);
