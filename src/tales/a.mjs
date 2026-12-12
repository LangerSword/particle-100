// Six plates, composed inside their worlds. These are the model for the rest.
export const list = [

/* 1 — THE THIRD SISTER (night). A corridor of arches; the door keeps its distance. */
{ n: 1, script: `
let walk = 0, vel = .5;
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.weather(ctx, t, dt, W, H);
  const hx = W * .5, hy = H * .72;
  Wd.ground(ctx, t, W, H);
  vel = lerp(vel, 1.05, .012);
  walk += vel * dt;
  if (walk > 9) { walk = 0; vel = .35; }
  // the corridor: arches receding in perspective, the last one is the door
  const depth = 13;
  for (let i = depth; i >= 0; i--) {
    const z = i - walk;
    if (z <= .35) continue;
    const s = 1 / (z * .34 + .42);
    const y = hy - s * H * .30;
    const w = s * W * .38;
    if (i === 0) {
      // the door: an arch of light with a dark leaf
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(hx - w * .5, y + s * H * .30);
      ctx.lineTo(hx - w * .5, y + w * .32);
      ctx.arc(hx, y + w * .32, w * .5, Math.PI, 0);
      ctx.lineTo(hx + w * .5, y + s * H * .30);
      ctx.closePath();
      ctx.fillStyle = RGBA(B.bg, .94); ctx.fill();
      ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = Math.max(1, 2.2 * s); ctx.stroke();
      ctx.restore();
      glow(hx, y + w * .3, w * 1.5, B.a1, .05);
      continue;
    }
    ctx.beginPath();
    ctx.moveTo(hx - w * .5, y + s * H * .30);
    ctx.lineTo(hx - w * .5, y + w * .32);
    ctx.arc(hx, y + w * .32, w * .5, Math.PI, 0);
    ctx.lineTo(hx + w * .5, y + s * H * .30);
    ctx.strokeStyle = RGBA(B.a2, cl(.55 - i * .03, .05, .55)); ctx.lineWidth = Math.max(.7, 1.5 * s); ctx.stroke();
  }
  // her, at the near left, small against the corridor
  Wd.figure(ctx, 'figure', W * .16, hy + 6, H * .26, { alpha: .9, rimColor: B.a2 });
  grain(.06); vignette(.72);
  if (t > 2.6) say(1);
}` },

/* 3 — THE CARTOGRAPHER OF SLEEP (bone). A chart drawn ahead of its own coastline. */
{ n: 3, script: `
let coast = [], pen = 0, phase = 0;
function makeCoast(seed) {
  const r = (() => { let s = seed || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const pts = [], n = 210;
  for (let i = 0; i < n; i++) {
    const f = i / n;
    const y = -H * .05 + f * H * 1.1;
    const x = W * .46 + Math.sin(f * 5.2 + (seed % 7)) * W * .18 + Math.sin(f * 19 + (seed % 5)) * W * .04 + (r() - .5) * 12;
    pts.push({ x, y });
  }
  return pts;
}
__init = __rs = function () { coast = makeCoast(97); };
function sea() {
  ctx.beginPath(); ctx.moveTo(-40, -40);
  coast.forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.lineTo(W + 40, H + 40); ctx.lineTo(W + 40, -40); ctx.closePath();
}
function draw(t, dt) {
  phase += dt;
  if (phase > 9) { phase = 0; coast = makeCoast(Math.floor(Date.now() / 97) % 99991); pen = 0; }
  Wd.sky(ctx, t, W, H);
  hatch(sea, -.7, 4.2, .55, B.ink, .42);
  hatch(sea, -.7, 17, .9, B.a1, .18);
  ctx.save(); sea(); ctx.fillStyle = RGBA(B.ink, .05); ctx.fill(); ctx.restore();
  ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = 1;
  for (let k = 1; k <= 6; k++) {
    ctx.beginPath();
    coast.forEach((p, i) => { const x = p.x - k * 34 - Math.sin(i * .04 + k * 1.7) * 14; i ? ctx.lineTo(x, p.y) : ctx.moveTo(x, p.y); });
    ctx.stroke();
  }
  ctx.beginPath();
  coast.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
  ctx.strokeStyle = RGBA(B.ink, .92); ctx.lineWidth = 1.7; ctx.stroke();
  pen = Math.min(coast.length, pen + dt * 70);
  if (pen < coast.length - 1) {
    const p = coast[Math.floor(pen)];
    ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, TAU); ctx.fillStyle = B.a2; ctx.fill();
    ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, TAU); ctx.strokeStyle = RGBA(B.a2, .3); ctx.stroke();
  }
  Wd.figure(ctx, 'figure', W * .8, H * .74, H * .2, { ink: B.ink });
  type('terra incognita', coast[70].x - 150, coast[70].y - 22, { size: 11, family: 'IBM Plex Mono', color: B.ink, alpha: .5, track: 3 });
  if (t > 3.2) type('the country moved again', coast[150].x - 40, coast[150].y + 40, { size: 11, family: 'IBM Plex Mono', color: B.a1, alpha: .8, track: 2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.42);
  if (t > 2.4) say(1);
}` },

/* 5 — SALT WIFE (ember). Salt that pays back in years: shards from three seeds. */
{ n: 5, script: `
let shards = [], seeds = [];
__init = __rs = function () {
  seeds = [{ x: W * .32, y: H * .62 }, { x: W * .52, y: H * .68 }, { x: W * .68, y: H * .58 }];
  shards = [];
  for (let i = 0; i < 220; i++) {
    const s = seeds[i % 3];
    const a = rnd(TAU), len = rnd(H * .16, H * .04);
    shards.push({ x: s.x, y: s.y, a, len, w: rnd(6, 1.6), grow: rnd(1.4, .4), d: rnd(1, 0) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  for (const s of shards) {
    const p = cl((t - .3) * s.grow * .5 - s.d, 0, 1);
    if (p <= 0) continue;
    const L = s.len * p;
    const tipX = s.x + Math.cos(s.a) * L, tipY = s.y + Math.sin(s.a) * L;
    const nx = Math.cos(s.a + Math.PI / 2) * s.w * p, ny = Math.sin(s.a + Math.PI / 2) * s.w * p;
    ctx.beginPath();
    ctx.moveTo(s.x + nx, s.y + ny);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(s.x - nx, s.y - ny);
    ctx.closePath();
    ctx.fillStyle = RGBA(B.a1, .16 + .2 * p);
    ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = .9; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tipX, tipY);
    ctx.strokeStyle = RGBA('#FFFFFF', .22 * p); ctx.stroke();
  }
  for (const s of seeds) glow(s.x, s.y, H * .2, B.a1, .10);
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.55);
  if (t > 2) say(1);
}` },

/* 6 — THE LANTERN THIEF (deep). Light escaping a cracked vessel, and the one taking it. */
{ n: 6, script: `
let motes = [], rim = [];
__init = __rs = function () {
  motes = []; rim = [];
  const cx = W * .42, cy = H * .58, R = Math.min(W, H) * .16;
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * TAU; rim.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * .88 }); }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.weather(ctx, t, dt, W, H);
  Wd.ground(ctx, t, W, H);
  const cx = W * .42, cy = H * .58, R = Math.min(W, H) * .16;
  const crack = { x: cx + R * .64, y: cy - R * .32 };
  ctx.beginPath();
  rim.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
  ctx.closePath();
  ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 1.3; ctx.stroke();
  ctx.strokeStyle = RGBA(B.a2, .2); ctx.lineWidth = 7; ctx.stroke();
  glow(cx, cy + R * .1, R * 1.6, B.a1, .05);
  glow(crack.x, crack.y, 44, B.a1, .5);
  if (Math.random() < .55) motes.push({ x: crack.x + (Math.random() - .5) * 6, y: crack.y + (Math.random() - .5) * 6,
    vx: 14 + (Math.random() - .5) * 22, vy: -16 - Math.random() * 30, l: 1, r: .8 + Math.random() * 1.8 });
  for (let i = motes.length - 1; i >= 0; i--) {
    const m = motes[i];
    m.vy += 8 * dt; m.vx += Math.sin(t * 2 + m.y * .02) * 5 * dt;
    m.x += m.vx * dt; m.y += m.vy * dt; m.l -= dt * .11;
    if (m.l <= 0 || m.y < -20 || m.x > W + 20) { motes.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, TAU); ctx.fillStyle = RGBA(B.a1, .55 * m.l); ctx.fill();
    glow(m.x, m.y, m.r * 10, B.a1, .13 * m.l);
  }
  // the thief, at the edge of the light
  Wd.figure(ctx, 'figure', W * .84 + Math.sin(t * .4) * 6, H * .74, H * .22, { alpha: .96, rimColor: B.a2 });
  grain(.06); vignette(.7);
  if (t > 2.6) say(1);
}` },

/* 11 — THE PAPER ORCHARD (glass). Promises, folded, on a ground of frost. */
{ n: 11, script: `
let trees = [];
__init = __rs = function () {
  trees = [];
  for (let i = 0; i < 5; i++) trees.push({ x: W * (.12 + i * .19) + rnd(18, -18), h: rnd(H * .5, H * .3), open: 0 });
};
function fold(cx, baseY, h, open, t) {
  const seg = 6;
  for (let i = 0; i < seg; i++) {
    const f = i / seg, y = baseY - h * f;
    const w = h * .3 * (1 - f * .6);
    const a = open * 1.5 + t * .18;
    ctx.beginPath();
    ctx.moveTo(cx - w * Math.cos(a), y);
    ctx.lineTo(cx, y - w * .5);
    ctx.lineTo(cx + w * Math.cos(a), y);
    ctx.lineTo(cx, y + w * .3);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? RGBA(B.a1, .22 + f * .3) : RGBA(B.ink, .10 + f * .16);
    ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = .85; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(cx - 2.4, baseY); ctx.lineTo(cx, baseY - h); ctx.lineTo(cx + 2.4, baseY);
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1.1; ctx.stroke();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .84;
  ctx.fillStyle = RGBA(B.ink, .04); ctx.fillRect(0, hy, W, H - hy);
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1; ctx.stroke();
  trees.forEach((tr, i) => {
    const p = beat(t, .3 + i * .3, 1.8 + i * .3);
    tr.open = lerp(.1, 1, p) * (1 + .03 * Math.sin(t * 1.1 + i));
    ctx.beginPath(); ctx.ellipse(tr.x, hy + 3, tr.h * .24, 8, 0, 0, TAU); ctx.fillStyle = RGBA(B.ink, .10); ctx.fill();
    fold(tr.x, hy, tr.h * p, tr.open, t);
  });
  for (let i = 0; i < 14; i++) {
    const x = ((i * 149 + t * 8) % (W + 40)) - 20, y = hy + 12 + (i % 4) * 9;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t + i) * .3);
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(0, -5); ctx.lineTo(6, 0); ctx.lineTo(0, 4); ctx.closePath();
    ctx.fillStyle = RGBA(B.a2, .35); ctx.fill(); ctx.restore();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}` },

/* 17 — WHAT THE MOSS KNOWS (bloom). A network searching toward the answer. */
{ n: 17, script: `
let N = 0, px = null, py = null, pa = null, tw = 0, th = 0, off = null, oc = null, img = null;
__init = __rs = function () {
  tw = Math.max(160, Math.floor(W / 2.4)); th = Math.max(110, Math.floor(H / 2.4));
  off = document.createElement('canvas'); off.width = tw; off.height = th;
  oc = off.getContext('2d'); img = oc.createImageData(tw, th);
  for (let i = 0; i < img.data.length; i += 4) { img.data[i] = 16; img.data[i + 1] = 19; img.data[i + 2] = 12; img.data[i + 3] = 255; }
  oc.putImageData(img, 0, 0);
  N = 9000; px = new Float32Array(N); py = new Float32Array(N); pa = new Float32Array(N);
  for (let i = 0; i < N; i++) { px[i] = rnd(tw); py[i] = rnd(th); pa[i] = rnd(TAU); }
};
const smp = (x, y) => {
  const ix = x | 0, iy = y | 0;
  if (ix < 0 || iy < 0 || ix >= tw || iy >= th) return 0;
  return img.data[(iy * tw + ix) * 4 + 1];
};
function draw(t, dt) {
  if (!img) return;
  const ang = .55, sense = 11, step = 1.25;
  for (let i = 0; i < N; i++) {
    let a = pa[i];
    const L = smp(px[i] + Math.cos(a - ang) * sense, py[i] + Math.sin(a - ang) * sense);
    const C = smp(px[i] + Math.cos(a) * sense, py[i] + Math.sin(a) * sense);
    const R = smp(px[i] + Math.cos(a + ang) * sense, py[i] + Math.sin(a + ang) * sense);
    if (!(C > L && C > R)) a += (L > R ? -1 : 1) * ang * (.6 + Math.random() * .8);
    if (P.moved) {
      const dx = P.x / 2.4 - px[i], dy = P.y / 2.4 - py[i], d = Math.hypot(dx, dy);
      if (d < 26) a = lerp(a, Math.atan2(dy, dx) + Math.PI, .18);
    }
    pa[i] = a;
    px[i] = (px[i] + Math.cos(a) * step + tw) % tw;
    py[i] = (py[i] + Math.sin(a) * step + th) % th;
    const k = ((py[i] | 0) * tw + (px[i] | 0)) * 4;
    img.data[k] = Math.min(255, img.data[k] + 6);
    img.data[k + 1] = Math.min(255, img.data[k + 1] + 11);
    img.data[k + 2] = Math.min(255, img.data[k + 2] + 4);
  }
  for (let i = 0; i < img.data.length; i += 4) { img.data[i] *= .994; img.data[i + 1] *= .994; img.data[i + 2] *= .994; }
  oc.putImageData(img, 0, 0);
  Wd.sky(ctx, t, W, H);
  ctx.globalAlpha = .93; ctx.drawImage(off, 0, 0, W, H); ctx.globalAlpha = 1;
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66);
  if (t > 2.2) say(1);
}` },
];
