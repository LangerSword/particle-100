// 001–020 — the ground studies: falling, drifting, folding
export const list = [
{ n: 1, verb: 'fall', script: `
let drops = [];
__init = __rs = function () { drops = []; for (let i = 0; i < 240; i++) drops.push({ x: rnd(W), y: rnd(H), v: rnd(2.2, .6), l: rnd(1, .35), s: rnd(2.6, .7) }); };
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'hsl(28 84% 62%)';
  for (const d of drops) {
    d.y += d.v * dt * 90; if (d.y > H + 6) { d.y = -6; d.x = rnd(W); }
    ctx.globalAlpha = d.l;
    ctx.fillRect(d.x, d.y, d.s * .5, d.s * 6);
  }
  ctx.globalAlpha = 1;
}` },
{ n: 2, verb: 'drift', script: `
let dust = [];
__init = function () { dust = []; for (let i = 0; i < 900; i++) dust.push({ x: rnd(W), y: rnd(H), z: rnd(1, .2), p: rnd(TAU) }); };
__rs = __init;
function draw(t, dt) {
  ctx.fillStyle = 'hsl(192 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const wx = P.moved ? (P.x / W - .5) * 60 : Math.sin(t * .3) * 12;
  const wy = P.moved ? (P.y / H - .5) * 40 : Math.cos(t * .23) * 8;
  for (const d of dust) {
    d.p += dt * .4;
    d.x += (wx + Math.sin(t + d.p) * 14) * d.z * dt;
    d.y += (wy + Math.cos(t * .8 + d.p) * 10) * d.z * dt;
    if (d.x < 0) d.x += W; if (d.x > W) d.x -= W;
    if (d.y < 0) d.y += H; if (d.y > H) d.y -= H;
    ctx.fillStyle = \`hsla(192,70%,72%,\${.06 + d.z * .5})\`;
    ctx.fillRect(d.x, d.y, .8 + d.z * 1.6, .8 + d.z * 1.6);
  }
}` },
{ n: 3, verb: 'fold', script: `
let ph = 0;
function draw(t, dt) {
  ctx.fillStyle = 'hsl(320 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const seg = 46, cx = W / 2, cy = H * .52;
  ctx.beginPath(); ctx.moveTo(cx - W * .34, cy);
  let x = cx - W * .34, y = cy, a = 0;
  for (let i = 1; i <= seg; i++) {
    const f = i / seg;
    a = Math.sin(t * 1.1 + f * 5.2) * 1.15 * (1 - f * .35);
    x += Math.cos(a) * 18; y += Math.sin(a) * 18;
    ctx.lineTo(x, y);
  }
  ctx.strokeStyle = 'hsl(320 84% 68%)'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.strokeStyle = 'hsla(320,84%,68%,.14)'; ctx.lineWidth = 9; ctx.stroke();
}` },
{ n: 4, verb: 'echo', script: `
let rings = [], last = { x: 0, y: 0 }, timer = 0;
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.07)'; ctx.fillRect(0, 0, W, H);
  timer -= dt;
  const at = P.moved ? P : last;
  if (timer <= 0) { rings.push({ x: at.x, y: at.y, r: 4, a: 1 }); timer = .42; }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.r += 150 * dt; r.a -= dt * .5;
    if (r.a <= 0) { rings.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, TAU);
    ctx.strokeStyle = \`hsla(46,84%,64%,\${r.a * .8})\`; ctx.lineWidth = 1.2; ctx.stroke();
  }
}` },
{ n: 5, verb: 'bloom', script: `
let branches = [];
__init = function () {
  branches = [];
  const cx = W / 2, cy = H - 30;
  const grow = (x, y, a, len, w, d) => {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    branches.push({ x, y, x2, y2, w, d });
    if (d < 7 && len > 5) {
      grow(x2, y2, a - .28 - rnd(.18), len * .74, w * .7, d + 1);
      grow(x2, y2, a + .26 + rnd(.18), len * .72, w * .7, d + 1);
    }
  };
  grow(cx, cy, -Math.PI / 2, H * .22, 3.4, 0);
};
__rs = __init;
__pd = __init;
function draw(t, dt) {
  ctx.fillStyle = 'hsl(96 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  branches.forEach((b, i) => {
    const p = cl((t * 2.2 - i * 0.0018), 0, 1);
    if (p <= 0) return;
    ctx.beginPath(); ctx.moveTo(b.x, b.y);
    ctx.lineTo(lerp(b.x, b.x2, p), lerp(b.y, b.y2, p));
    ctx.strokeStyle = \`hsla(96,60%,\${44 + b.d * 4}%,\${.35 + p * .55})\`;
    ctx.lineWidth = b.w; ctx.lineCap = 'round'; ctx.stroke();
  });
}` },
{ n: 6, verb: 'crawl', script: `
let pos = 0;
function draw(t, dt) {
  ctx.fillStyle = 'hsl(18 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const n = 13, cx = W / 2, cy = H / 2;
  pos += dt * 1.5;
  ctx.beginPath();
  for (let i = 0; i <= 130; i++) {
    const f = i / 130;
    const x = 40 + f * (W - 80);
    const wave = Math.sin(pos * 6 - f * 9) * 34 * Math.sin(f * Math.PI);
    const y = cy + wave;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = 'hsl(18 84% 62%)'; ctx.lineWidth = 2.2; ctx.stroke();
  for (let k = 0; k <= n; k++) {
    const f = k / n, x = 40 + f * (W - 80);
    const y = cy + Math.sin(pos * 6 - f * 9) * 34 * Math.sin(f * Math.PI);
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, TAU); ctx.fillStyle = 'hsl(18 84% 74%)'; ctx.fill();
  }
}` },
{ n: 7, verb: 'shiver', script: `
let gy = 0, gx = 0, gap = 26;
__rs = function () { gap = W < 640 ? 18 : 26; };
function draw(t, dt) {
  ctx.fillStyle = 'hsl(210 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  for (let y = gap; y < H; y += gap) for (let x = gap; x < W; x += gap) {
    const d = Math.hypot(x - P.x, y - P.y);
    const near = cl(1 - d / 190, 0, 1);
    const sh = near * 7 * Math.sin(t * 30 + x * .2 + y * .13);
    ctx.fillStyle = near > .02 ? \`hsla(210,84%,70%,\${.2 + near * .8})\` : 'rgba(237,234,227,.16)';
    ctx.fillRect(x + sh, y + Math.cos(t * 26 + y * .2) * near * 4, 1.6, 1.6);
  }
}` },
{ n: 8, verb: 'weave', script: `
function draw(t, dt) {
  ctx.fillStyle = 'hsl(268 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const n = 22, gapX = W / (n + 1), gapY = H / (n + 1);
  for (let i = 0; i < n; i++) {
    const ph = t * .7 + i * .3;
    ctx.beginPath();
    for (let k = 0; k <= 60; k++) {
      const f = k / 60;
      const x = gapX * (i + 1) + Math.sin(ph + f * 3) * 10;
      const y = f * H;
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = \`hsla(268,70%,\${52 + (i % 3) * 6}%,\${.28 + (i % 2) * .35})\`;
    ctx.lineWidth = (i % 2 ? 2.4 : 1);
    ctx.stroke();
    ctx.beginPath();
    for (let k = 0; k <= 60; k++) {
      const f = k / 60;
      const y = gapY * (i + 1) + Math.cos(ph + f * 3) * 10;
      const x = f * W;
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = \`hsla(40,80%,\${56 + (i % 4) * 4}%,\${.2 + (i % 2) * .3})\`;
    ctx.stroke();
  }
}` },
{ n: 9, verb: 'dissolve', script: `
let parts = [], reset = 0;
__init = __rs = function () {
  parts = [];
  const w = W * .52, h = H * .34;
  for (let i = 0; i < 2400; i++) {
    parts.push({ hx: (W - w) / 2 + rnd(w), hy: (H - h) / 2 + rnd(h), x: (W - w) / 2 + rnd(w), y: (H - h) / 2 + rnd(h), v: rnd(38, 4) });
  }
};
function draw(t, dt) {
  reset += dt;
  if (reset > 9) { reset = 0; __init(); }
  ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(0, 0, W, H);
  for (const p of parts) {
    const d = Math.hypot(p.x - P.x, p.y - P.y);
    if (d < 130) { p.x += (p.x - P.x) / d * 34 * dt * 10; p.y += (p.y - P.y) / d * 34 * dt * 10; }
    p.x = lerp(p.x, p.hx, .012); p.y = lerp(p.y, p.hy, .012);
    const away = Math.hypot(p.x - p.hx, p.y - p.hy);
    ctx.fillStyle = \`hsla(8,\${70 - away}%,\${62 + away * .12}%,\${.5 - away * .0012})\`;
    ctx.fillRect(p.x, p.y, 2.2, 2.2);
  }
}` },
{ n: 10, verb: 'orbit', script: `
const moon = [];
__init = function () {
  moon.length = 0;
  for (let i = 0; i < 7; i++) moon.push({ r: 60 + i * 42, s: .5 - i * .045, a: rnd(TAU), z: rnd(.5, 1.4) });
};
__rs = __init;
function draw(t, dt) {
  ctx.fillStyle = 'hsl(232 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const cx = P.moved ? lerp(W / 2, P.x, .5) : W / 2, cy = P.moved ? lerp(H / 2, P.y, .5) : H / 2;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 46);
  g.addColorStop(0, 'hsla(232,86%,74%,.9)'); g.addColorStop(1, 'hsla(232,86%,74%,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 46, 0, TAU); ctx.fill();
  for (const m of moon) {
    m.a += m.s * dt;
    const x = cx + Math.cos(m.a) * m.r, y = cy + Math.sin(m.a) * m.r * .42;
    ctx.beginPath(); ctx.arc(x, y, 2.2 * m.z, 0, TAU);
    ctx.fillStyle = \`hsla(232,70%,\${70 + m.z * 12}%,.85)\`; ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.strokeStyle = 'hsla(232,70%,70%,.06)'; ctx.lineTo(x, y); ctx.stroke();
  }
}` },
{ n: 11, verb: 'smear', script: `
let trail = [];
__pm = function () { trail.push({ x: P.x, y: P.y, t: performance.now() }); if (trail.length > 260) trail.shift(); };
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 0, W, H);
  const now = performance.now();
  for (let i = 1; i < trail.length; i++) {
    const a = trail[i - 1], b = trail[i];
    const age = cl(1 - (now - b.t) / 900, 0, 1);
    const d = Math.hypot(b.x - a.x, b.y - a.y);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = \`hsla(168,80%,\${58 + (1 - age) * 20}%,\${age * .85})\`;
    ctx.lineWidth = cl(d * .55, .6, 22); ctx.lineCap = 'round'; ctx.stroke();
  }
}` },
{ n: 12, verb: 'gather', script: `
let pts = [];
__init = __rs = function () {
  pts = [];
  for (let i = 0; i < 1400; i++) pts.push({ x: rnd(W), y: rnd(H), a: rnd(TAU), s: rnd(1.6, .3) });
};
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.09)'; ctx.fillRect(0, 0, W, H);
  const tx = P.x, ty = P.y, pull = P.down ? 1 : .35;
  for (const p of pts) {
    const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy) + 1;
    p.a = lerp(p.a, Math.atan2(dy, dx), .05);
    const sp = p.s * (d < 220 ? 90 * pull : 14);
    p.x += Math.cos(p.a) * sp * dt; p.y += Math.sin(p.a) * sp * dt;
    ctx.fillStyle = \`hsla(56,84%,\${60 + p.s * 10}%,\${.25 + p.s * .3})\`;
    ctx.fillRect(p.x, p.y, 1.6, 1.6);
  }
}` },
{ n: 13, verb: 'mirror', script: `
let seam = .5;
function draw(t, dt) {
  seam = P.moved ? cl(P.x / W, .12, .88) : .5 + Math.sin(t * .5) * .28;
  ctx.fillStyle = 'hsl(186 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const n = 12;
  for (let i = 0; i < n; i++) {
    const y = H * (i + 1) / (n + 1);
    const h = 10 + Math.sin(t * 1.2 + i * .7) * 8;
    ctx.fillStyle = \`hsla(186,80%,\${58 + i * 2}%,\${.5 - i * .02})\`;
    ctx.fillRect(W * seam + 10, y - h / 2, (W * (1 - seam)) - 20, h);
    ctx.fillStyle = \`hsla(186,80%,\${58 + i * 2}%,.22)\`;
    ctx.fillRect(20, y - h / 2, (W * seam) - 30, h);
  }
  ctx.fillStyle = 'hsl(186 84% 70%)';
  ctx.fillRect(W * seam - .6, 0, 1.2, H);
}` },
{ n: 14, verb: 'pulse', script: `
function draw(t, dt) {
  ctx.fillStyle = 'hsl(348 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const cx = P.moved ? P.x : W / 2, cy = P.moved ? P.y : H / 2;
  const beat = Math.pow(cl(Math.sin(t * 2.2), 0, 1), 6);
  for (let i = 0; i < 7; i++) {
    const r = 22 + i * 26 + beat * 40;
    ctx.beginPath();
    for (let k = 0; k <= 90; k++) {
      const a = (k / 90) * TAU;
      const wob = 1 + Math.sin(a * 5 + t * 2 - i * .6) * .06 * (1 + beat);
      const x = cx + Math.cos(a) * r * wob, y = cy + Math.sin(a) * r * wob;
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = \`hsla(348,84%,66%,\${(.5 - i * .055) * (1 + beat * .6)})\`;
    ctx.lineWidth = 1.1 + beat * 1.4; ctx.stroke();
  }
}` },
{ n: 15, verb: 'graze', script: `
let blades = [];
__init = __rs = function () {
  blades = [];
  const n = Math.floor(W / 9);
  for (let i = 0; i < n; i++) blades.push({ x: i * 9 + rnd(4), h: rnd(1, .35), w: rnd(.9, .4) });
};
function draw(t, dt) {
  ctx.fillStyle = 'hsl(140 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  for (const b of blades) {
    const d = Math.abs(b.x - P.x);
    const bend = cl(1 - d / 150, 0, 1) * (P.y > H * .4 ? 1 : .4);
    const h = H * .3 * b.h;
    const tipX = b.x + bend * 46 * (P.x < b.x ? -1 : 1) + Math.sin(t * 1.3 + b.x * .02) * 3;
    const tipY = H - h + bend * 10;
    ctx.beginPath(); ctx.moveTo(b.x, H);
    ctx.quadraticCurveTo(b.x + (tipX - b.x) * .3, H - h * .55, tipX, tipY);
    ctx.strokeStyle = \`hsla(140,66%,\${44 + bend * 22}%,\${.35 + bend * .6})\`;
    ctx.lineWidth = b.w; ctx.lineCap = 'round'; ctx.stroke();
  }
}` },
{ n: 16, verb: 'thread', script: `
const pts = [];
__pm = function () { pts.push({ x: P.x, y: P.y }); if (pts.length > 46) pts.shift(); };
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(0, 0, W, H);
  if (pts.length < 3) return;
  const N = 90;
  ctx.beginPath();
  let prev = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const cur = pts[i];
    for (let k = 1; k <= 6; k++) {
      const f = k / 6;
      const sag = Math.sin(f * Math.PI) * 14;
      ctx.lineTo(lerp(prev.x, cur.x, f), lerp(prev.y, cur.y, f) + sag);
    }
    prev = cur;
  }
  ctx.strokeStyle = 'hsl(30 84% 66%)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.stroke();
}` },
{ n: 17, verb: 'burst', script: `
let sparks = [];
__pd = function () {
  for (let i = 0; i < 130; i++) {
    const a = rnd(TAU), s = rnd(9, 1.2);
    sparks.push({ x: P.x, y: P.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, h: rnd(60, 10) });
  }
};
function draw(t, dt) {
  ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(0, 0, W, H);
  if (!P.moved && sparks.length < 4) __pd();
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.vy += 26 * dt; s.vx *= .985; s.vy *= .985;
    s.x += s.vx * 60 * dt; s.y += s.vy * 60 * dt; s.l -= dt * .7;
    if (s.l <= 0) { sparks.splice(i, 1); continue; }
    ctx.fillStyle = \`hsla(\${s.h},90%,\${58 + s.l * 30}%,\${s.l})\`;
    ctx.fillRect(s.x, s.y, 2.4, 2.4);
  }
}` },
{ n: 18, verb: 'hinge', script: `
let open = 0;
function draw(t, dt) {
  const want = P.down ? 1 : (P.moved ? cl(Math.abs(P.x - W / 2) / (W / 2), 0, 1) : .5 + Math.sin(t * .6) * .4);
  open = lerp(open, want, .06);
  ctx.fillStyle = 'hsl(46 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2, n = 6;
  for (let i = 0; i < n; i++) {
    const a = -.9 + i * .3 + open * .9;
    const w = W * .38, h = 46;
    ctx.save(); ctx.translate(cx, cy - (n / 2) * 52 + i * 52); ctx.rotate(a * .5);
    ctx.fillStyle = \`hsla(46,80%,\${52 + i * 3}%,.10)\`;
    ctx.strokeStyle = \`hsla(46,80%,\${62 + i * 2}%,.55)\`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = 'hsl(46 84% 70%)';
  ctx.fillRect(cx - 1, cy - (n / 2) * 52 - 22, 2, (n - 1) * 52 + 44);
}` },
{ n: 19, verb: 'settle', script: `
const S = 5;
let gw = 0, gh = 0, h = null;
__init = __rs = function () {
  gw = Math.floor(W / S); gh = Math.floor(H / S);
  h = new Float32Array(gw);
  for (let x = 0; x < gw; x++) h[x] = gh * .45 + Math.sin(x * .06) * 26;
};
function draw(t, dt) {
  if (P.moved && P.down) {
    const x = Math.floor(P.x / S);
    for (let k = -14; k <= 14; k++) { const i = x + k; if (i >= 0 && i < gw) h[i] = Math.min(gh - 4, h[i] + (14 - Math.abs(k)) * .5); }
  }
  // angle of repose: any cell taller than its neighbour by 1 slides
  for (let pass = 0; pass < 22; pass++) for (let x = 1; x < gw - 1; x++) {
    const l = h[x - 1], r = h[x + 1], c = h[x];
    if (c - l > 1) { h[x] -= .5; h[x - 1] += .5; }
    if (c - r > 1) { h[x] -= .5; h[x + 1] += .5; }
  }
  ctx.fillStyle = 'hsl(22 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'hsl(22 80% 60%)';
  for (let x = 0; x < gw; x++) {
    const top = H - (h[x] - gh * .4) * S;
    ctx.fillRect(x * S, top, S - 1, H - top);
  }
}` },
{ n: 20, verb: 'seep', script: `
const S = 4;
let gw = 0, gh = 0, ink = null;
__init = __rs = function () {
  gw = Math.floor(W / S); gh = Math.floor(H / S);
  ink = new Float32Array(gw * gh);
};
__pd = function () {
  const cx = Math.floor(P.x / S), cy = Math.floor(P.y / S);
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) {
    const x = cx + i, y = cy + j;
    if (x >= 0 && y >= 0 && x < gw && y < gh) ink[y * gw + x] = 1;
  }
};
function draw(t, dt) {
  const next = new Float32Array(ink);
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
    const i = y * gw + x, v = ink[i];
    const spread = (ink[i - 1] + ink[i + 1] + ink[i - gw] + ink[i + gw]) * .25;
    next[i] = v * .972 + spread * .03;
  }
  ink = next;
  ctx.fillStyle = 'hsl(212 24% 5.5%)'; ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const v = ink[y * gw + x];
    if (v < .02) continue;
    ctx.fillStyle = \`hsla(212,70%,\${40 + v * 40}%,\${Math.min(1, v * 1.5)})\`;
    ctx.fillRect(x * S, y * S, S, S);
  }
}` },
];
