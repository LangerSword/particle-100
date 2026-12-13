import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { WORLDS, TALES } from './bible.mjs';
import * as T1 from './tales/a.mjs';
import * as T2 from './tales/b.mjs';
import * as T3 from './tales/c.mjs';
import * as T4 from './tales/d.mjs';
import * as T5 from './tales/e.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE = process.env.SITE || 'https://langersword.github.io/particle-100/';
const P = (...p) => path.join(ROOT, ...p);
const CORE = await readFile(P('src/core.js'), 'utf8');
const WORLDS_SRC = (await readFile(P('src/worlds.mjs'), 'utf8'))
  .replace(/export const /g, 'const ')
  .replace(/export /g, '') + '\nwindow.__ws = [night, bone, deep, ember, glass, static_, bloom, cosmos];';
const IMPL = new Map();
for (const mod of [T1, T2, T3, T4, T5]) {
  for (const t of (mod.list || [])) IMPL.set(t.n, t);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(3, '0');
const promptFor = (tale) => tale.p ||
  `${tale.t} — ${tale.m}. Drawn in ${WORLDS[tale.w].name}: ` +
  `${WORLDS[tale.w].light ? 'paper, ink and a graticule' : 'night, atmosphere and a horizon'}. ` +
  `One gesture the viewer can disturb; the line arrives when the scene has settled.`;

const pageName = (tale) => `${pad(tale.n)}-${tale.t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 34)}.html`;

function page(tale, i) {
  const w = WORLDS[tale.w];
  const impl = IMPL.get(tale.n);
  const prev = TALES[(i - 1 + TALES.length) % TALES.length];
  const next = TALES[(i + 1) % TALES.length];
  const three = impl && impl.three;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(tale.t)} — The Hundred Tales</title>
<meta name="description" content="${esc(tale.l)}">
<link rel="stylesheet" href="../assets/fonts.css">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<style>
:root{--bg:${w.bg};--ink:${w.ink};--a1:${w.a1};--a2:${w.a2}}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
html,body{height:100%}
body{background:var(--bg);color:var(--ink);overflow:hidden;font-family:"Archivo",system-ui,sans-serif;
  -webkit-font-smoothing:antialiased;cursor:${tale.cursor || 'crosshair'};touch-action:none}
canvas{position:fixed;inset:0;display:block;width:100%;height:100%}
.frame{position:fixed;inset:clamp(10px,1.6vw,22px);border:1px solid color-mix(in srgb,var(--ink) 14%,transparent);pointer-events:none}
.no{position:fixed;left:clamp(18px,2.4vw,34px);top:clamp(16px,2.2vw,30px);font-family:"IBM Plex Mono",monospace;
  font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:color-mix(in srgb,var(--ink) 52%,transparent)}
.wm{position:fixed;right:clamp(18px,2.4vw,34px);top:clamp(16px,2.2vw,30px);font-family:"IBM Plex Mono",monospace;
  font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:var(--a1)}
.ttl{position:fixed;left:clamp(18px,4vw,64px);bottom:clamp(76px,11vh,120px);max-width:min(30ch,74vw);pointer-events:none;
  opacity:0;transform:translateY(10px);transition:opacity 1.6s cubic-bezier(.22,1,.36,1),transform 1.6s cubic-bezier(.22,1,.36,1)}
.ttl.on{opacity:1;transform:none}
.ttl h1{font-family:"Gloock",Georgia,serif;font-weight:400;font-size:clamp(30px,4.6vw,64px);line-height:.98;letter-spacing:-.02em}
.line{position:fixed;left:clamp(18px,4vw,64px);bottom:clamp(40px,6.4vh,68px);max-width:min(46ch,86vw);
  font-family:"Archivo",sans-serif;font-size:clamp(13px,1.15vw,16px);line-height:1.55;letter-spacing:.005em;
  color:color-mix(in srgb,var(--ink) 74%,transparent);opacity:0;transform:translateY(8px);
  transition:opacity 1.8s cubic-bezier(.22,1,.36,1),transform 1.8s cubic-bezier(.22,1,.36,1);pointer-events:none}
.line.on{transform:none}
.nv{position:fixed;right:clamp(18px,2.4vw,34px);bottom:clamp(14px,2.2vh,24px);display:flex;gap:10px;
  font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase}
.nv a{color:color-mix(in srgb,var(--ink) 40%,transparent);text-decoration:none;padding:4px}
.nv a:hover{color:var(--ink)}
.brief{position:fixed;left:clamp(18px,4vw,64px);top:clamp(14px,2.2vw,28px);z-index:3;
  font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.24em;text-transform:uppercase;
  background:none;border:1px solid color-mix(in srgb,var(--ink) 22%,transparent);color:color-mix(in srgb,var(--ink) 62%,transparent);
  padding:5px 10px;border-radius:2px;cursor:pointer;transition:color .4s,border-color .4s,background .4s}
.brief:hover,.brief.on{color:var(--ink);border-color:color-mix(in srgb,var(--ink) 55%,transparent);background:color-mix(in srgb,var(--ink) 6%,transparent)}
.note{position:fixed;z-index:4;left:clamp(18px,4vw,64px);top:calc(clamp(14px,2.2vw,28px) + 38px);width:min(460px,calc(100vw - 40px));
  background:color-mix(in srgb,var(--bg) 92%,var(--ink));border:1px solid color-mix(in srgb,var(--ink) 18%,transparent);
  padding:16px 18px;box-shadow:0 30px 60px -40px #000}
.note__h{display:flex;justify-content:space-between;gap:14px;font-family:"IBM Plex Mono",monospace;
  font-size:8.5px;letter-spacing:.24em;text-transform:uppercase;color:var(--a1);padding-bottom:9px;margin-bottom:11px;
  border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.note p{font-size:12.5px;line-height:1.62;color:color-mix(in srgb,var(--ink) 82%,transparent)}
.note__f{margin-top:11px;font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.08em;line-height:1.5;
  color:color-mix(in srgb,var(--ink) 42%,transparent)}
@media (max-width:640px){.wm{display:none}.ttl{bottom:86px}}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01ms!important}}
</style>
</head>
<body data-prev="${pageName(prev)}" data-next="${pageName(next)}">
<canvas id="c"></canvas>
<div class="frame"></div>
<div class="no">${pad(tale.n)} / 100</div>
<div class="wm">${esc(w.name)}</div>
<div class="ttl"><h1>${esc(tale.t)}</h1></div>
<div class="line">${esc(tale.l)}</div>
<div class="nv"><a href="${pageName(prev)}" rel="prev">‹</a><a href="../index.html" rel="index">contents</a><a href="${pageName(next)}" rel="next">›</a></div>
<button class="brief" id="briefBtn" aria-expanded="false">brief</button>
<aside class="note" id="note" hidden>
  <div class="note__h"><span>prompt &middot; plate ${pad(tale.n)}</span><span>${esc(w.name)}</span></div>
  <p>${esc(promptFor(tale))}</p>
  <div class="note__f">${esc(tale.m)}</div>
</aside>
<script>
(() => {
  const b = document.getElementById('briefBtn'), n = document.getElementById('note');
  b.addEventListener('click', () => {
    const open = n.hasAttribute('hidden');
    if (open) n.removeAttribute('hidden');
    else n.setAttribute('hidden', '');
    b.setAttribute('aria-expanded', String(open));
    b.classList.toggle('on', open);
  });
  addEventListener('keydown', (e) => { if (e.key === 'b') b.click(); });
})();
</script>
<script>window.__world = ${JSON.stringify({ bg: w.bg, ink: w.ink, a1: w.a1, a2: w.a2, light: w.light })};</script>
${three ? '<script src="../assets/three.iife.js"></script>' : ''}
<script>${WORLDS_SRC}</script>
<script>window.__widx = ${tale.w};</script>
<script>${CORE}</script>
<script>${impl ? impl.script : `function draw(){ ctx.fillStyle = '${w.bg}'; ctx.fillRect(0,0,W,H); }`}</script>
</body>
</html>
`;
}

/* ---------- contents ---------- */
function indexHTML() {
  const groups = WORLDS.map((w, wi) => {
    const rows = TALES.filter((t) => t.w === wi)
      .map((t) => `<a class="row" href="p/${pageName(t)}" style="--a:${w.a1}">
        <span class="n">${pad(t.n)}</span>
        <span class="t">${esc(t.t)}</span>
        <span class="l">${esc(t.l)}<em>${esc(promptFor(t))}</em></span>
      </a>`).join('');
    return `<section class="world" data-w="${wi}">
      <h2><span class="swatch" style="background:${w.a1}"></span>${esc(w.name)}<em>${TALES.filter((t) => t.w === wi).length} tales</em></h2>
      ${rows}
    </section>`;
  }).join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hundred — a book of small weathers</title>
<meta name="description" content="A book of small weathers. 100 plates, eight worlds, each a scene you can disturb. Press b on any plate to read the brief it was drawn from.">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hundred">
<meta property="og:title" content="Hundred">
<meta property="og:description" content="A book of small weathers. 100 plates, eight worlds, each a scene you can disturb. Press b on any plate to read the brief it was drawn from.">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${SITE}assets/og.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Hundred — a book of small weathers. One hundred plates drawn in canvas.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Hundred">
<meta name="twitter:description" content="A book of small weathers. 100 plates, eight worlds, each a scene you can disturb. Press b on any plate to read the brief it was drawn from.">
<meta name="twitter:image" content="${SITE}assets/og.jpg">
<link rel="stylesheet" href="assets/fonts.css">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<style>
:root{--bg:#0B0E13;--ink:#E8E4DA;--a1:#C9553D;--dim:color-mix(in srgb,var(--ink) 46%,transparent);--hair:color-mix(in srgb,var(--ink) 13%,transparent)}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font-family:"Archivo",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.hero{position:relative;padding:clamp(56px,10vw,128px) clamp(18px,4vw,64px) clamp(30px,5vw,56px);overflow:hidden}
.hero::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 50% at 18% 0%,rgba(201,85,61,.16),transparent 70%),radial-gradient(50% 46% at 82% 12%,rgba(108,138,166,.14),transparent 70%)}
.hero>*{position:relative}
.kicker{font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.36em;text-transform:uppercase;color:var(--a1)}
h1{font-family:"Gloock",Georgia,serif;font-weight:400;font-size:clamp(42px,9vw,128px);line-height:.9;letter-spacing:-.03em;margin-top:18px}
h1 em{font-style:normal;color:var(--a1)}
.lede{max-width:52ch;margin-top:22px;color:var(--dim);font-size:clamp(13.5px,1.1vw,16px);line-height:1.65}
.stats{display:flex;gap:clamp(18px,3vw,44px);margin-top:30px;font-family:"IBM Plex Mono",monospace;
  font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
.stats b{display:block;font-family:"Gloock",serif;font-size:clamp(20px,2.2vw,30px);color:var(--ink);letter-spacing:0;text-transform:none;margin-top:5px}
.contents{padding:0 clamp(18px,4vw,64px) clamp(60px,9vw,110px);display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:clamp(22px,3vw,44px)}
.world h2{display:flex;align-items:center;gap:10px;font-family:"IBM Plex Mono",monospace;font-size:10px;
  letter-spacing:.26em;text-transform:uppercase;color:var(--ink);margin:0 0 10px;padding-bottom:10px;border-bottom:1px solid var(--hair)}
.world h2 em{margin-left:auto;font-style:normal;color:var(--dim);letter-spacing:.14em}
.swatch{width:8px;height:8px;border-radius:50%;display:block}
.row{display:grid;grid-template-columns:34px 1fr;grid-template-areas:"n t" "n l";gap:2px 12px;
  padding:9px 8px 9px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 6%,transparent);
  transition:background .5s cubic-bezier(.22,1,.36,1),padding-left .5s cubic-bezier(.22,1,.36,1)}
.row .n{grid-area:n;font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.12em;color:var(--dim);padding-top:3px}
.row .t{grid-area:t;font-size:14.5px;letter-spacing:-.005em}
.row .l{grid-area:l;font-size:11.5px;line-height:1.45;color:var(--dim);max-height:0;overflow:hidden;opacity:0;
  transition:max-height .55s cubic-bezier(.22,1,.36,1),opacity .55s cubic-bezier(.22,1,.36,1),margin .55s cubic-bezier(.22,1,.36,1)}
.row:hover{background:color-mix(in srgb,var(--a) 9%,transparent);padding-left:8px}
.row:hover .l{max-height:120px;opacity:1;margin-top:4px}
.row .l em{display:block;font-style:normal;margin-top:5px;font-family:"IBM Plex Mono",monospace;font-size:9px;
  line-height:1.5;letter-spacing:.02em;color:color-mix(in srgb,var(--a) 80%,var(--dim))}
footer{padding:26px clamp(18px,4vw,64px) 44px;border-top:1px solid var(--hair);display:flex;justify-content:space-between;
  gap:16px;flex-wrap:wrap;font-family:"IBM Plex Mono",monospace;font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--dim)}
@media (max-width:640px){.row .l{max-height:none;opacity:1;margin-top:3px}}
</style>
</head>
<body>
<header class="hero">
  <div class="kicker">a book of small weathers</div>
  <h1>The Hundred<br><em>Tales</em></h1>
  <p class="lede">One hundred plates, eight worlds. Each is a single scene you can disturb — a door
  that recedes, a river that returns what it took, a fire that must be introduced before it burns.
  Nothing here is a dashboard. Touch them and they answer.</p>
  <div class="stats">
    <div>plates<b>100</b></div>
    <div>worlds<b>8</b></div>
    <div>rendered<b>in the browser</b></div>
  </div>
</header>
<main class="contents">${groups}</main>
<footer><span>the hundred tales</span><span>← → to turn the page</span></footer>
<script>
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') location.href = document.querySelector('.row').href;
});
</script>
</body>
</html>
`;
}

await rm(P('p'), { recursive: true, force: true });
await mkdir(P('p'), { recursive: true });
await mkdir(P('thumbs'), { recursive: true });

let built = 0;
TALES.forEach((tale, i) => {
  if (!IMPL.has(tale.n)) return;
  built++;
});
for (const [i, tale] of TALES.entries()) {
  if (!IMPL.has(tale.n)) continue;
  await writeFile(P('p', pageName(tale)), page(tale, i));
}
await writeFile(P('index.html'), indexHTML());
await writeFile(P('manifest.json'), JSON.stringify(TALES.map((t) => ({ ...t, file: pageName(t), built: IMPL.has(t.n) })), null, 1));

const missing = TALES.filter((t) => !IMPL.has(t.n)).map((t) => t.n);
console.log(`built ${built} of 100 plates`);
if (missing.length) console.log(`not written: ${missing.join(',')}`);
