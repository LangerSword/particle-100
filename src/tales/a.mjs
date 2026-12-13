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

/* 2 — WHAT THE RIVER KEPT (deep). Given to the water, everything comes back as weather. */
{ n: 2, script: `
let items = [], bub = [], rings = [], bed = [];
const surf = () => H * .22, sx = () => W * .64;
function thing(k, x, y, s, rot, a, lit) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.lineWidth = Math.max(.7, s * .018);
  ctx.strokeStyle = RGBA(B.a1, a * (.16 + .5 * lit)); ctx.fillStyle = 'rgba(1,5,8,.9)';
  ctx.beginPath();
  if (k === 0) ctx.ellipse(0, 0, s, s * .34, 0, 0, TAU);
  else if (k === 1) { ctx.arc(0, -s * .55, s * .3, 0, TAU); ctx.moveTo(0, -s * .22); ctx.lineTo(0, s * .8);
    ctx.moveTo(0, s * .34); ctx.lineTo(s * .3, s * .34); ctx.moveTo(0, s * .62); ctx.lineTo(s * .26, s * .62); }
  else if (k === 2) { ctx.moveTo(-s * .24, -s * .8); ctx.lineTo(s * .24, -s * .8); ctx.lineTo(s * .24, -s * .54);
    ctx.lineTo(s * .46, -s * .06); ctx.lineTo(s * .34, s * .7); ctx.lineTo(-s * .34, s * .7); ctx.lineTo(-s * .46, -s * .06);
    ctx.lineTo(-s * .24, -s * .54); ctx.closePath(); }
  else if (k === 3) { ctx.ellipse(0, 0, s * .58, s * .58, 0, 0, TAU); ctx.moveTo(-s * .36, 0); ctx.ellipse(0, 0, s * .36, s * .36, 0, 0, TAU); }
  else if (k === 4) { ctx.moveTo(-s * .42, -s * .62); ctx.lineTo(s * .12, -s * .62); ctx.lineTo(s * .12, s * .14);
    ctx.lineTo(s * .56, s * .28); ctx.lineTo(s * .56, s * .6); ctx.lineTo(-s * .42, s * .6); ctx.closePath(); }
  else { ctx.moveTo(-s * .5, -s * .95); ctx.lineTo(-s * .16, -s * .95); ctx.lineTo(-s * .16, -s * .1);
    ctx.lineTo(s * .56, -s * .1); ctx.lineTo(s * .62, s * .12); ctx.lineTo(-s * .16, s * .12); ctx.lineTo(-s * .16, s * .95);
    ctx.lineTo(-s * .38, s * .95); ctx.lineTo(-s * .38, s * .12); ctx.lineTo(-s * .62, s * .12); ctx.lineTo(-s * .7, s * .95);
    ctx.lineTo(-s * .92, s * .95); ctx.lineTo(-s * .84, -s * .95); ctx.closePath(); }
  ctx.fill(); ctx.stroke();
  if (k === 5) { ctx.beginPath(); ctx.moveTo(-s * .16, -s * .1); ctx.lineTo(s * .6, -s * .1); ctx.strokeStyle = RGBA(B.a1, .18 + .5 * lit); ctx.stroke(); }
  ctx.restore();
}
function mk(x, k, s, y) {
  return { k: k ?? (Math.random() * 5) | 0, x: x ?? sx() + (Math.random() - .5) * W * .26,
    y: y ?? -10 - Math.random() * H * .5, v: 230 + Math.random() * 150, st: 0, vy: 10, keep: k !== undefined,
    rot: Math.random() * TAU, ph: Math.random() * TAU, s: s ?? H * (.03 + Math.random() * .014) };
}
__init = __rs = function () {
  items = []; bub = []; rings = []; bed = [];
  items.push(mk(W * .55, 5, H * .15, H * .30), mk(W * .30, 2, H * .075, H * .62));
  for (let i = 0; i < 9; i++) { const it = mk(); it.y = surf() + 20 + Math.random() * H * .55; it.st = 1; items.push(it); }
  for (let i = 0; i < 6; i++) items.push(mk());
  for (let i = 0; i < 8; i++) bed.push({ x: W * (.05 + i * .13) + rnd(18, -18), k: (i * 2 + 1) % 5, rot: rnd(.9, -.9) });
};
function step(dt, t) {
  const sy = surf();
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    if (it.st === 0) {
      it.y += it.v * dt;
      if (it.y >= sy) { it.y = sy; it.st = 1; it.vy = it.keep ? 5 : 8; rings.push({ x: it.x, y: sy, r: 2, a: .6 }); }
    } else {
      it.vy = Math.min(it.vy + (it.keep ? 1 : 30) * dt, it.keep ? 9 : 46);
      it.y += it.vy * dt; it.x -= (it.keep ? 2 : 5) * dt + Math.sin(t * .5 + it.ph) * 6 * dt;
      it.rot += dt * .16 * (it.k % 2 ? 1 : -1);
      if (it.keep) { if (it.y > H * .93) { it.y = sy - H * .1; it.st = 0; } continue; }
      if (it.y > H * .84) {
        for (let b = 0; b < 7; b++) bub.push({ x: it.x + (Math.random() - .5) * it.s, y: it.y + (Math.random() - .5) * 10,
          r: .9 + Math.random() * 2.1, v: 20 + Math.random() * 26, ph: Math.random() * TAU, sp: b === 0 });
        items.splice(i, 1); continue;
      }
    }
  }
  for (let i = bub.length - 1; i >= 0; i--) {
    const b = bub[i]; b.v = Math.min(b.v + 50 * dt, 95);
    b.y -= b.v * dt; b.x += Math.sin(t * 2.4 + b.ph) * 20 * dt;
    if (b.y < sy + 1) { rings.push({ x: b.x, y: sy, r: 1.5, a: .75 }); if (b.sp) items.push(mk(b.x)); bub.splice(i, 1); }
  }
  for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.r += 46 * dt; r.a -= dt; if (r.a <= 0) rings.splice(i, 1); }
  while (items.length < 14) items.push(mk());
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const sy = surf(), x0 = sx();
  step(dt, t);
  ctx.fillStyle = lin(ctx, 0, 0, 0, sy, [[0, RGBA('#000000', .6)], [1, RGBA('#000000', .28)]]);
  ctx.fillRect(0, 0, W, sy);
  ctx.fillStyle = lin(ctx, 0, sy, 0, H, [[0, RGBA('#000000', .14)], [.55, RGBA('#000000', .5)], [1, RGBA('#000000', .82)]]);
  ctx.fillRect(0, sy, W, H - sy);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, sy, 0, H, [[0, RGBA(B.a1, .13)], [.65, RGBA(B.a1, .05)], [1, RGBA(B.a1, 0)]]);
  ctx.beginPath(); ctx.moveTo(x0 - W * .07, sy); ctx.lineTo(x0 + W * .07, sy);
  ctx.lineTo(x0 + W * .17, H); ctx.lineTo(x0 - W * .19, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, x0, sy, W * .22, [[0, RGBA(B.a1, .18)], [1, RGBA(B.a1, 0)]]);
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * .885);
  for (let x = 0; x <= W; x += 12) ctx.lineTo(x, H * .885 + Math.sin(x * .011 + 1) * 7 + Math.sin(x * .029) * 3);
  ctx.lineTo(W, H); ctx.closePath();
  ctx.fillStyle = 'rgba(0,0,0,.62)'; ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .2); ctx.lineWidth = 1; ctx.stroke();
  for (const b of bed) thing(b.k, b.x, H * .888, H * .028, b.rot, .3, .18);
  for (const it of items) if (it.st === 0) {
    const f = cl(1 - (-it.y) / (H * .4), .15, 1);
    ctx.beginPath(); ctx.moveTo(it.x, it.y - 20 * f); ctx.lineTo(it.x, it.y);
    ctx.strokeStyle = RGBA(B.ink, .28 * f); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.arc(it.x, it.y, 1.7, 0, TAU); ctx.fillStyle = RGBA(B.a1, .5); ctx.fill();
  }
  ctx.beginPath();
  for (let x = 0; x <= W; x += 9) {
    const y = sy + Math.sin(x * .02 + t * .9) * 2.8 + Math.sin(x * .051 - t * 1.3) * 1.4;
    x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.a1, .38); ctx.lineWidth = 1.2; ctx.stroke();
  for (const r of rings) {
    ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * .24, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, r.a * .45); ctx.lineWidth = .9; ctx.stroke();
  }
  for (const it of items) if (it.st === 1) {
    const f = cl((it.y - sy) / (H * .58), 0, 1), lit = cl(1 - Math.abs(it.x - x0) / (W * .34), 0, 1);
    thing(it.k, it.x, it.y, it.s * (1 - f * .14), it.rot, 1 - f * .5, lit * (1 - f * .45));
  }
  for (const b of bub) {
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .1); ctx.fill();
    ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = .7; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 4 — NINE CROWS, ONE QUESTION (night). The ninth landing spans the moon. */
{ n: 4, script: `
const NN = 9;
let clock = 0, scat = -9, lit = 0;
const M = () => ({ x: W * .40, y: H * .40, r: Math.min(H * .335, W * .25) });
function chord() { const m = M(), dy = H * .06; return Math.sqrt(Math.max(0, m.r * m.r - dy * dy)); }
const ye = () => M().y + H * .06;
function spot(i) {
  const m = M(), c = chord() * 1.3;
  const x = m.x - c + (2 * c) * i / (NN - 1);
  return { x, y: ye() + Math.pow((x - m.x) / c, 2) * H * .022 };
}
function crow(x, y, s, tilt, a, wing, face) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(face, 1);
  ctx.fillStyle = RGBA('#04060B', a);
  ctx.beginPath();
  ctx.ellipse(0, 0, s * .34, s * .15, -.1, 0, TAU);
  ctx.moveTo(-s * .16, -s * .06); ctx.quadraticCurveTo(-s * .29, -s * .24, -s * .27, -s * .38);
  ctx.lineTo(-s * .17, -s * .38); ctx.quadraticCurveTo(-s * .04, -s * .2, -s * .04, -s * .06);
  ctx.moveTo(-s * .24, -s * .41); ctx.arc(-s * .24, -s * .41, s * .082, 0, TAU);
  ctx.moveTo(-s * .29, -s * .435); ctx.lineTo(-s * .5, -s * .40); ctx.lineTo(-s * .28, -s * .365);
  ctx.moveTo(s * .24, -s * .02); ctx.lineTo(s * .72, s * .2); ctx.lineTo(s * .62, s * .26); ctx.lineTo(s * .2, s * .06);
  ctx.fill();
  if (Math.abs(wing) > .03) {
    ctx.beginPath(); ctx.moveTo(-s * .02, -s * .12);
    ctx.quadraticCurveTo(s * .1 - s * .12 * wing, -s * .2 - s * (.5 + wing * .5), s * .4, -s * (.2 + wing * .6));
    ctx.quadraticCurveTo(s * .18, -s * .05, -s * .02, -s * .12);
    ctx.moveTo(-s * .02, -s * .12);
    ctx.quadraticCurveTo(s * .1, -s * .08 + s * (.34 + wing * .4), s * .32, s * (.04 + wing * .42));
    ctx.quadraticCurveTo(s * .16, 0, -s * .02, -s * .12);
    ctx.fill();
  }
  ctx.strokeStyle = RGBA(B.ink, .55 * a); ctx.lineWidth = 1.15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-s * .46, -s * .4); ctx.quadraticCurveTo(-s * .3, -s * .5, -s * .24, -s * .47);
  ctx.quadraticCurveTo(-s * .12, -s * .38, s * .02, -s * .16); ctx.quadraticCurveTo(s * .28, -s * .06, s * .7, s * .2); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .2 * a); ctx.lineWidth = .9;
  ctx.beginPath(); ctx.moveTo(-s * .1, -s * .02); ctx.quadraticCurveTo(s * .14, s * .04, s * .34, s * .02); ctx.stroke();
  ctx.strokeStyle = RGBA('#04060B', a); ctx.lineWidth = Math.max(1, s * .022);
  ctx.beginPath(); ctx.moveTo(s * .04, s * .1); ctx.lineTo(s * .06, s * .26);
  ctx.moveTo(-s * .1, s * .11); ctx.lineTo(-s * .09, s * .26); ctx.stroke();
  ctx.restore();
}
function moon() {
  const m = M();
  glow(m.x, m.y, m.r * 2.4, B.ink, .05);
  ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, TAU);
  ctx.fillStyle = rad(ctx, m.x - m.r * .2, m.y - m.r * .25, m.r * 1.35,
    [[0, RGBA(B.ink, .085)], [.72, RGBA(B.ink, .06)], [1, RGBA(B.ink, .022)]]); ctx.fill();
  ctx.save(); ctx.clip();
  for (const [dx, dy, rr, al] of [[-.3, -.25, .3, .022], [.18, -.1, .26, .02], [-.1, .3, .22, .018], [.42, .3, .18, .022], [-.45, .12, .16, .018]]) {
    ctx.beginPath(); ctx.ellipse(m.x + dx * m.r, m.y + dy * m.r, rr * m.r, rr * m.r * .8, 0, 0, TAU);
    ctx.fillStyle = RGBA(B.a2, al); ctx.fill();
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .22); ctx.lineWidth = 1.1; ctx.stroke();
}
function limb() {
  const x0 = W * .02, x1 = W * .99, xm = M().x - M().r * .5;
  const py = (x) => ye() + Math.pow((x - xm) / (W * .56), 2) * H * .05;
  const w = (x) => Math.max(1.2, H * .017 * (.35 + .65 * Math.exp(-Math.pow((x - W * .02) / (W * .35), 2))));
  ctx.beginPath();
  for (let i = 0; i <= 70; i++) { const x = lerp(x0, x1, i / 70); i ? ctx.lineTo(x, py(x) - w(x)) : ctx.moveTo(x, py(x) - w(x)); }
  for (let i = 70; i >= 0; i--) { const x = lerp(x0, x1, i / 70); ctx.lineTo(x, py(x) + w(x) * .5); }
  ctx.closePath(); ctx.fillStyle = 'rgba(3,5,9,.97)'; ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .26); ctx.lineWidth = .9; ctx.stroke();
  let tx = W * .155, ty = py(W * .155), tw = 4.2;
  for (let i = 0; i < 3; i++) {
    const nx = tx - H * .03 - i * H * .012, ny = ty - H * .055 - i * H * .01;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(nx + H * .02, ny + H * .02, nx, ny);
    ctx.strokeStyle = 'rgba(3,5,9,.97)'; ctx.lineWidth = tw; ctx.lineCap = 'round'; ctx.stroke();
    if (i === 1) { ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx - H * .05, ny - H * .02);
      ctx.lineWidth = 1.6; ctx.stroke(); }
    tx = nx; ty = ny; tw *= .62;
  }
}
__pd = function () { if (clock - scat > 1.3) scat = clock; };
function draw(t, dt) {
  clock += dt;
  if (scat > -9 && clock > scat + 1.3) { clock = 0; scat = -9; }
  Wd.sky(ctx, t, W, H);
  const nine = smooth(2.34, 2.9, clock);
  lit = lerp(lit, scat < 0 ? nine : 0, .06);
  moon();
  if (lit > .01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    glow(M().x, ye(), M().r * 1.1, B.ink, .05 * lit);
    ctx.restore();
  }
  Wd.ground(ctx, t, W, H);
  if (lit > .01) {
    const c = chord();
    ctx.beginPath(); ctx.moveTo(M().x - c, ye()); ctx.lineTo(M().x + c, ye());
    ctx.strokeStyle = RGBA(B.ink, .16 * lit); ctx.lineWidth = 1; ctx.stroke();
  }
  limb();
  for (let i = 0; i < NN; i++) {
    const sp = spot(i), ta = .3 + i * .255;
    let p = smooth(ta - .62, ta, clock);
    if (scat > -9 && clock > scat) p = 1 - smooth(scat, scat + .6, clock);
    const ex = sp.x + (i % 2 ? W * .16 : -W * .12), ey = sp.y - H * .5, e = 1 - p;
    const s = H * .072 * (1 + (i % 3) * .04);
    const x = lerp(sp.x, ex, e) + Math.sin(i * 2.3) * 20 * e;
    const y = lerp(sp.y, ey, e) - Math.sin(e * Math.PI) * 14;
    const wing = Math.sin(clock * 15 + i * 1.7) * e * 1.1
      + (p > .84 && p < 1 ? Math.sin((p - .84) / .16 * Math.PI) * .5 : 0);
    crow(x, y - s * .26, s, (sp.x - M().x) / (W * .5) * .3 * p - e * .25, .55 + .45 * p, wing, i % 2 ? 1 : -1);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.66);
  if (t > 2.3) say(1);
}` },

/* 7 — A FIELD GUIDE TO VANISHING (bone). Eaten from the border inward; the names go last. */
{ n: 7, script: `
const NB = 96;
let dust = [], R0 = 0, cen = { x: 0, y: 0 };
__init = __rs = function () {
  cen = { x: W * .40, y: H * .47 };
  R0 = Math.hypot(W, H) * .62;
  dust = [];
  for (let i = 0; i < 900; i++) dust.push({ a: rnd(TAU), r: R0 * rnd(.95, .07), s: rnd(1.25, .3) });
};
const front = (t) => R0 * Math.max(.17, 1 - smooth(.4, 3.7, t));
function noisy(a) { return 1 + .17 * Math.sin(a * 3 + 1.3) + .085 * Math.sin(a * 7 - .6) + .05 * Math.sin(a * 13 + 2.2); }
function blob(t, k) {
  const r = front(t) * (k || 1);
  ctx.beginPath();
  for (let i = 0; i <= NB; i++) {
    const a = i / NB * TAU, rr = r * noisy(a);
    const x = cen.x + Math.cos(a) * rr * 1.55, y = cen.y + Math.sin(a) * rr;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
}
function alive(x, y, t) {
  const dx = (x - cen.x) / 1.55, dy = y - cen.y;
  return Math.hypot(dx, dy) < front(t) * noisy(Math.atan2(dy, dx)) - 2;
}
function word(str, x, y, size, t, alpha) {
  ctx.font = size + 'px "IBM Plex Mono", monospace';
  ctx.fillStyle = RGBA(B.ink, alpha);
  let cx = x;
  for (const ch of str) {
    const w = ctx.measureText(ch).width;
    if (alive(cx + w / 2, y - 4, t)) ctx.fillText(ch, cx, y);
    cx += w + 3.2;
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  ctx.save(); blob(t); ctx.clip();
  // the plate: rules, specimen, lettering
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .9;
  ctx.strokeRect(W * .06, H * .08, W * .88, H * .82);
  ctx.strokeStyle = RGBA(B.ink, .16);
  ctx.strokeRect(W * .075, H * .10, W * .85, H * .78);
  Wd.figure(ctx, 'bird', cen.x - W * .012, cen.y + H * .03, H * .44, { ink: B.ink });
  ctx.beginPath(); ctx.moveTo(cen.x - W * .26, cen.y + H * .1); ctx.lineTo(cen.x + W * .22, cen.y + H * .085);
  ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.arc(cen.x - W * .09, cen.y + H * .012, 2.6, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 1; ctx.stroke();
  word('ARDEA  MINOR', cen.x - W * .085, cen.y + H * .17, 13, t, .85);
  word('the lesser heron', cen.x - W * .078, cen.y + H * .205, 10, t, .5);
  word('fig. 2', cen.x + W * .17, cen.y + H * .205, 10, t, .45);
  type('PL. VII', W * .085, H * .135, { size: 10, family: 'IBM Plex Mono', color: B.ink, alpha: .55, track: 3 });
  type('BONE, PLATE & PRESS', W * .62, H * .86, { size: 9, family: 'IBM Plex Mono', color: B.ink, alpha: .4, track: 2 });
  ctx.restore();
  // a hairline where the paper is being eaten
  blob(t, 1.012);
  ctx.strokeStyle = RGBA(B.ink, .22); ctx.lineWidth = 1; ctx.stroke();
  // and its dust
  const fr = front(t);
  for (const d of dust) {
    const x = cen.x + Math.cos(d.a) * d.r * 1.55, y = cen.y + Math.sin(d.a) * d.r;
    const gone = d.r - fr * noisy(d.a);
    if (gone < 2 || x < 4 || x > W - 4 || y < 4 || y > H - 4) continue;
    ctx.beginPath(); ctx.arc(x, y, d.s, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .4 * cl(1 - gone / (R0 * .6), .04, 1));
    ctx.fill();
  }
  // the fraying edge: fibres standing up out of the paper
  for (let i = 0; i < 120; i++) {
    const a = i / 120 * TAU + .02, rr = fr * noisy(a), x = cen.x + Math.cos(a) * rr * 1.55, y = cen.y + Math.sin(a) * rr;
    const len = 2 + 5 * (Math.sin(i * 12.9) * .5 + .5);
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len * 1.4, y + Math.sin(a) * len);
    ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = .8; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}` },

/* 8 — THE BONE ORCHESTRA (bone). A ribcage strung like an instrument; pluck one rib, the rest answer. */
{ n: 8, script: `
let strs = [], amp = [], vel = [], clock = 0, lastHit = -9, seq = 0;
const cage = () => ({ x: W * .60, y: H * .545, w: Math.min(W * .26, H * .40), h: H * .40 });
const ribW = (k) => { const t = k / 8; return Math.min(W * .26, H * .40) * (.5 + .5 * Math.sin(Math.PI * (.14 + t * .72))) * (1 - t * .3); };
const ribY = (k, u) => cage().y - cage().h * .5 + (k / 8) * cage().h * .96 + cage().h * .07 * (1 - u * u);
__init = __rs = function () {
  strs = [];
  for (let i = 0; i < 9; i++) {
    const u = -.86 + i * .215, L = ribY(8, u) - ribY(0, u);
    strs.push({ u, top: ribY(0, u), bot: ribY(8, u), f: 2.6 * (1.02 - Math.abs(u) * .42) * (H / L) });
  }
  amp = strs.map(() => 0); vel = strs.map(() => 0);
};
function pluckString(i, k) { if (i >= 0 && i < 9) { vel[i] += k; lastHit = clock; } }
__pm = function (e) { const c = cage(), u = (P.x - c.x) / c.w; if (Math.abs(P.x - c.x) < c.w && P.y > ribY(0, u) && P.y < ribY(8, u)) pluckString(Math.round((u + .86) / .215), .9); };
__pd = function () { __pm(); };
function step(dt) {
  for (let i = 0; i < 9; i++) {
    const w = strs[i].f;
    let acc = -w * w * amp[i] - 3.1 * vel[i];
    if (i > 0) acc += (amp[i - 1] - amp[i]) * 26;
    if (i < 8) acc += (amp[i + 1] - amp[i]) * 26;
    vel[i] = (vel[i] + acc * dt) * .999;
    amp[i] += vel[i] * dt;
  }
  clock += dt;
  if (clock - lastHit > 1.15) { pluckString(seq % 9, .62); seq = (seq * 5 + 3) % 9; }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  step(dt);
  const c = cage(), base = ribY(8, 0) + H * .05;
  ctx.save(); ctx.globalAlpha = .5;
  ctx.fillStyle = rad(ctx, c.x, base, c.w * 1.5, [[0, RGBA(B.ink, .16)], [1, RGBA(B.ink, 0)]]);
  ctx.beginPath(); ctx.ellipse(c.x, base, c.w * 1.4, H * .06, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // ribs: each is two engraved lines, tapering to a rounded tip
  for (let k = 0; k <= 8; k++) {
    const w = ribW(k);
    for (const side of [-1, 1]) {
      for (const off of [0, 3]) {
        ctx.beginPath(); ctx.moveTo(c.x, ribY(k, 0) + off * .35);
        ctx.quadraticCurveTo(c.x + side * w * .62, ribY(k, 0) + cage().h * .085 + off, c.x + side * w, ribY(k, 1) + off + cage().h * .03);
        ctx.strokeStyle = RGBA(B.ink, off ? .16 : .58); ctx.lineWidth = off ? .7 : 1.15; ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(c.x + side * w, ribY(k, 1) + 1.5, 2.3, 0, TAU);
      ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = .8; ctx.stroke();
    }
  }
  // sternum and spine
  ctx.beginPath(); ctx.moveTo(c.x, ribY(0, 0) - 8); ctx.lineTo(c.x, ribY(8, 0) + 8);
  ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = 1.1; ctx.stroke();
  for (let k = 0; k <= 8; k++) {
    ctx.strokeStyle = RGBA(B.ink, .42); ctx.lineWidth = .8;
    ctx.strokeRect(c.x - 4.5, ribY(k, 0) - 4, 9, 8);
  }
  // nine strings strung through the cage
  strs.forEach((st, i) => {
    const a = amp[i], x = c.x + st.u * c.w * 1.02, span = st.bot - st.top;
    const lit = cl(Math.abs(a) * 2.6, 0, 1);
    ctx.beginPath();
    for (let k = 0; k <= 16; k++) {
      const f = k / 16, y = st.top + f * span;
      const d = a * Math.sin(Math.PI * f) * H * .022;
      k ? ctx.lineTo(x + d, y) : ctx.moveTo(x + d, y);
    }
    ctx.strokeStyle = RGBA(B.a2, .3 + .62 * lit); ctx.lineWidth = 1 + lit * .9; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, st.top - 3, 1.8, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .45); ctx.fill();
    if (lit > .05) glow(x + a * H * .01, (st.top + st.bot) / 2, H * .12, B.a2, .12 * lit);
  });
  Wd.figure(ctx, 'figure', W * .215, H * .785, H * .26, { ink: B.ink });
  grain(.05); vignette(.44);
  if (t > 2.4) say(1);
}` },

/* 9 — THE WELL THAT COUNTED (deep). Coins go down; only the echo comes back. */
{ n: 9, script: `
let coins = [], echo = [], marks = [], clock = 0;
const ryAt = (w, f) => w.ry * f;
const well = () => ({ x: W * .46, y: H * .54, rx: Math.min(W * .30, H * .47), ry: Math.min(H * .30, W * .205) });
function coin(x, y, s) { coins.push({ x0: x, y0: y, p: 0, v: .2, s, sp: rnd(TAU) }); }
__init = __rs = function () { coins = []; echo = []; marks = []; clock = 0; };
__pd = function () { const w = well(); coin(cl(P.x, w.x - w.rx * .8, w.x + w.rx * .8), w.y + w.ry * .55, H * .021); };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const w = well();
  clock += dt;
  if (clock > 1.05) { clock = 0; coin(w.x + (Math.random() - .5) * w.rx * 1.1, w.y + w.ry * .6, H * .02); }
  // the yard: everything but the hole goes dark
  ctx.fillStyle = rad(ctx, w.x, w.y, Math.max(W, H) * .95, [[0, 'rgba(0,0,0,0)'], [.38, 'rgba(1,4,7,.62)'], [1, 'rgba(1,4,7,.86)']]);
  ctx.fillRect(0, 0, W, H);
  // the shaft, its courses falling away from the light
  ctx.beginPath(); ctx.ellipse(w.x, w.y, w.rx, w.ry, 0, 0, TAU);
  ctx.fillStyle = rad(ctx, w.x, w.y - w.ry * .2, w.rx, [[0, 'rgba(0,0,0,.97)'], [.55, 'rgba(2,7,11,.85)'], [1, 'rgba(4,11,15,.5)']]);
  ctx.fill();
  for (let k = 1; k <= 9; k++) {
    const f = Math.pow(k / 9, .85), rx = w.rx * (1 - f * .82), ry = w.ry * (1 - f * .82);
    ctx.beginPath(); ctx.ellipse(w.x, w.y + ry * .12, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a2, .1 + .3 * (1 - f)); ctx.lineWidth = .9 + (1 - f) * .8; ctx.stroke();
  }
  for (let k = 1; k <= 8; k++) {
    const f0 = Math.pow((k - 1) / 9, .85), f1 = Math.pow(k / 9, .85), r0 = 1 - f0 * .82, r1 = 1 - f1 * .82;
    const n = 10 + k * 3;
    for (let i = 0; i < n; i++) {
      const a = (i + (k % 2) * .5) / n * TAU;
      ctx.beginPath();
      ctx.moveTo(w.x + Math.cos(a) * w.rx * r0, w.y + ryAt(w, r0) * Math.sin(a));
      ctx.lineTo(w.x + Math.cos(a) * w.rx * r1, w.y + ryAt(w, r1) * Math.sin(a));
      ctx.strokeStyle = RGBA(B.a2, .05 + .1 * (1 - f0)); ctx.lineWidth = .7; ctx.stroke();
    }
  }
  // the lip he leans on
  ctx.beginPath(); ctx.ellipse(w.x, w.y, w.rx + 13, w.ry + 9, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = 12; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w.x, w.y, w.rx + 7, w.ry + 5, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w.x, w.y, w.rx + 19, w.ry + 13, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .18); ctx.lineWidth = 1; ctx.stroke();
  for (let i = 0; i < 44; i++) {
    const a = i / 44 * TAU;
    ctx.beginPath();
    ctx.moveTo(w.x + Math.cos(a) * (w.rx + 1), w.y + Math.sin(a) * (w.ry + 1));
    ctx.lineTo(w.x + Math.cos(a) * (w.rx + 18), w.y + Math.sin(a) * (w.ry + 12));
    ctx.strokeStyle = RGBA(B.ink, .12); ctx.lineWidth = .7; ctx.stroke();
  }
  // the count, cut into the stone
  for (const m of marks) {
    ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x + 3, m.y - 5.5);
    ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = .8; ctx.stroke();
  }
  // the echo, far down
  for (const e of echo) {
    ctx.beginPath(); ctx.ellipse(w.x, w.y + e.d, w.rx * e.r, w.ry * e.r, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, e.a * .5); ctx.lineWidth = .9; ctx.stroke();
  }
  // the falling
  for (let i = coins.length - 1; i >= 0; i--) {
    const c = coins[i];
    c.v += .8 * dt; c.p += c.v * dt;
    if (c.p >= 1) {
      echo.push({ r: .12, d: 0, a: .8 }); coins.splice(i, 1);
      const a = rnd(TAU);
      marks.push({ x: w.x + Math.cos(a) * (w.rx + 8), y: w.y + Math.sin(a) * (w.ry + 5) });
      if (marks.length > 300) marks.shift();
      continue;
    }
    const e = Math.pow(c.p, 1.7), x = lerp(c.x0, w.x, e), y = lerp(c.y0, w.y, e);
    const r = c.s * (1 - e * .8);
    ctx.beginPath(); ctx.moveTo(c.x0 + (x - c.x0) * .55, c.y0 + (y - c.y0) * .55);
    ctx.lineTo(x, y - r * 2.4);
    ctx.strokeStyle = RGBA(B.a1, .28); ctx.lineWidth = .9; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y, r, r * .55, c.sp + t * 4, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .85); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = .9; ctx.stroke();
  }
  for (let i = echo.length - 1; i >= 0; i--) {
    const e = echo[i]; e.r += dt * .34; e.d += dt * 16; e.a -= dt * .5;
    if (e.a <= 0) echo.splice(i, 1);
  }
  // the one who counts
  Wd.figure(ctx, 'figure', w.x - w.rx * 1.22, w.y + w.ry * 1.05, H * .26, { alpha: .95, rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 10 — GRANDMOTHER'S WEATHER (ember). A storm kept in a jar, pressing at the glass. */
{ n: 10, script: `
let motes = [], cracks = [], bolt = null, bt = 0, press = 0, clock = 0, streak = [];
const jar = () => ({ x: W * .60, y: H * .80, s: H * .52 });
function vessel(k) {
  const j = jar(), pts = shape('vessel', j.x, j.y, j.s * k).map(([x, y]) => [j.x + (x - j.x) * (1 + press * .045), y]);
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  return pts;
}
__init = __rs = function () {
  motes = []; cracks = []; streak = [];
  const j = jar();
  for (let i = 0; i < 150; i++) motes.push({ a: rnd(TAU), r: Math.pow(rnd(1), .6), w: rnd(2.4, .5) * (Math.random() < .5 ? -1 : 1), ph: rnd(TAU), h: rnd(.9, .2) });
  for (let i = 0; i < 3; i++) cracks.push({ x: j.x + j.s * rnd(.2, -.05), y: j.y - j.s * rnd(.42, .2), d: rnd(1, 0) });
  for (let i = 0; i < 26; i++) streak.push({ x: j.s * rnd(.24, -.24), y: j.s * rnd(.4, -.7), l: rnd(10, 3) });
};
function strike() {
  const j = jar(), x0 = j.x + j.s * rnd(.1, -.1), y0 = j.y - j.s * .68;
  const pts = [[x0, y0]];
  for (let i = 1; i <= 7; i++) pts.push([x0 + j.s * rnd(.1, -.1), y0 + (j.s * .58) * i / 7]);
  bolt = pts; bt = 0;
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const j = jar(), near = P.moved ? cl(1 - Math.hypot(P.x - j.x, P.y - (j.y - j.s * .35)) / (j.s * 1.1), 0, 1) : 0;
  press = cl(press + (near * .55 - .16) * dt * (1.4 - press * .6), 0, 1);
  clock += dt;
  if (clock > 1.15 - press * .6) { clock = 0; strike(); }
  // the jar behind: glass, saucer, lid
  ctx.beginPath(); ctx.ellipse(j.x, j.y + 4, j.s * .34, j.s * .05, 0, 0, TAU);
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1; ctx.stroke();
  vessel(1);
  ctx.fillStyle = 'rgba(8,4,3,.72)'; ctx.fill();
  ctx.save(); vessel(.94); ctx.clip();
  // the storm, turning
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(j.x, j.y - j.s * .34, j.s * .3, B.a1, .18 + .14 * press);
  ctx.restore();
  for (const m of motes) {
    m.a += m.w * dt * (.5 + press * 1.7);
    const rr = m.r * j.s * .3, y = j.y - j.s * (.1 + m.h * .54) + Math.sin(t * 1.6 + m.ph) * j.s * .022;
    const ty = y + Math.sin(m.a) * rr * .2, a0 = m.a - m.w * Math.abs(dt) * 6;
    ctx.beginPath();
    ctx.moveTo(j.x + Math.cos(a0) * rr * 1.15, y + Math.sin(a0) * rr * .2);
    ctx.lineTo(j.x + Math.cos(m.a) * rr * 1.15, ty);
    ctx.strokeStyle = RGBA(B.a1, .16 + .55 * (1 - m.r)); ctx.lineWidth = 1.1 + m.r * 1.4; ctx.stroke();
  }
  for (const s2 of streak) {
    ctx.beginPath(); ctx.moveTo(j.x + s2.x, j.y + s2.y); ctx.lineTo(j.x + s2.x - 1.4, j.y + s2.y + s2.l);
    ctx.strokeStyle = RGBA(B.ink, .1 + press * .2); ctx.lineWidth = .7; ctx.stroke();
  }
  if (bolt) {
    bt += dt;
    const k = Math.max(0, 1 - bt / .16);
    ctx.beginPath(); bolt.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = RGBA(B.ink, .8 * k); ctx.lineWidth = 1.4; ctx.stroke();
    glow(bolt[3][0], bolt[3][1], j.s * .3, B.a1, .18 * k);
    if (k <= 0) bolt = null;
  }
  glow(j.x, j.y - j.s * .35, j.s * .3, B.a1, .05 + .12 * press);
  ctx.restore();
  // glass, and the pressure in it
  vessel(1);
  ctx.strokeStyle = RGBA(B.a1, .3 + .35 * press); ctx.lineWidth = 1.6 + press * 1.2; ctx.stroke();
  ctx.save(); vessel(1); ctx.clip();
  ctx.fillStyle = lin(ctx, j.x - j.s * .3, j.y - j.s * .8, j.x + j.s * .28, j.y, [[0, 'rgba(255,236,214,.13)'], [.45, 'rgba(255,236,214,0)']]);
  ctx.fillRect(j.x - j.s * .4, j.y - j.s, j.s * .8, j.s);
  ctx.restore();
  for (const c of cracks) {
    if (press < .35) continue;
    ctx.beginPath(); ctx.moveTo(c.x, c.y);
    ctx.quadraticCurveTo(c.x - 3, c.y + j.s * .08, c.x + 2, c.y + j.s * .16 * (1 + c.d));
    ctx.strokeStyle = RGBA(B.ink, (press - .35) * .8); ctx.lineWidth = .9; ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(j.x, j.y - j.s * .79, j.s * .13, j.s * .022, 0, 0, TAU);
  ctx.fillStyle = RGBA(B.a2, .6); ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1; ctx.stroke();
  Wd.figure(ctx, 'figure', W * .17, H * .80, H * .26, { alpha: .95, color: '#1a0c07', rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 12 — THE QUIET WAR (night). Two fields of dust that hold still while you hold still. */
{ n: 12, script: `
let par = [], stir = 0, still = 0;
const hy = () => H * .70;
__init = __rs = function () {
  par = [];
  for (let k = 0; k < 2; k++) for (let i = 0; i < 90; i++) {
    const f = Math.pow(Math.random(), .7);
    par.push({ x: W * (k ? .95 - f * .30 : .05 + f * .30), y: hy() - 4 - Math.pow(Math.random(), 1.5) * H * .16,
      r: .6 + Math.random() * 1.9, ph: rnd(TAU), k, vx: rnd(9, -9), vy: rnd(-7, 2) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const sp = P.moved ? Math.hypot(P.vx, P.vy) : 0;
  stir = lerp(stir, cl(sp / 34, 0, 1), .07);
  still = lerp(still, 1 - stir, .045);
  Wd.ground(ctx, t, W, H);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 2; k++) {
    const cx = W * (k ? .78 : .22), c = k ? B.a1 : B.a2;
    ctx.fillStyle = rad(ctx, cx, hy() - H * .05, W * .26, [[0, RGBA(c, .13 + .07 * stir)], [.55, RGBA(c, .05)], [1, RGBA(c, 0)]]);
    ctx.fillRect(cx - W * .3, hy() - H * .3, W * .6, H * .34);
  }
  ctx.restore();
  for (const p of par) {
    const wob = stir * 22 + 2;
    p.x += (p.vx * stir + Math.sin(t * .8 + p.ph) * 6) * dt;
    p.y += (p.vy * stir + Math.cos(t * 1.1 + p.ph) * 5) * dt;
    p.x = cl(p.x, W * (p.k ? .58 : .02), W * (p.k ? .98 : .42));
    p.y = cl(p.y, hy() - H * .26, hy() - 2);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU);
    ctx.fillStyle = RGBA(p.k ? B.a1 : B.a2, (.08 + .34 * (1 - still * .5)) * (1 - stir * .3));
    ctx.fill();
  }
  for (let k = 0; k < 2; k++) for (let row = 0; row < 3; row++) {
    const a = still * (.9 - row * .24);
    if (a < .03) continue;
    const dir = k ? 1 : -1;
    for (let i = 0; i < 18; i++) {
      const x = W * (k ? .695 : .305) + dir * (i * W * .0082 + row * W * .007 - .03 * W * (k ? 0 : 1));
      const y = hy() - 2 - row * H * .015, h = H * (.016 + ((i * 7 + row * 5) % 6) * .0035);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(t * .4 + i) * .7, y - h);
      ctx.strokeStyle = RGBA(k ? B.a1 : B.a2, a * .6); ctx.lineWidth = .8; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y - h - 1.5, 1.6, 0, TAU);
      ctx.fillStyle = 'rgba(4,6,11,' + (a * 1.1) + ')'; ctx.fill();
      ctx.strokeStyle = RGBA(k ? B.a1 : B.a2, a * .45); ctx.lineWidth = .6; ctx.stroke();
    }
  }
  const br = .5 + .5 * Math.sin(t * .5);
  ctx.beginPath(); ctx.moveTo(W * .40, hy() - H * .10 - br * 3); ctx.lineTo(W * .60, hy() - H * .10 - br * 3);
  ctx.strokeStyle = RGBA(B.ink, .04 + .13 * still * br); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W * .44, hy() - 4); ctx.lineTo(W * .56, hy() - 4);
  ctx.strokeStyle = RGBA(B.a2, .05 + .12 * still); ctx.lineWidth = .8; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.68);
  if (t > 2.4) say(1);
}` },

/* 13 — THE NAMES OF RIVERS (deep). A name set on moving water, dissolving downstream. */
{ n: 13, script: `
const NAMES = ['VELARA', 'OSUNNA', 'MERIS', 'TALVEH', 'IOVES', 'SANN', 'EBRETH', 'KESTRA'];
let word = 0, born = 0, drops = [], clock = 0;
const hz = () => H * .34;
function water() {
  for (let k = 0; k < 16; k++) {
    const f = k / 16, y = hz() + Math.pow(f, 2.2) * H * .7;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const yy = y + Math.sin(x * (.004 + f * .01) + t2 * (.5 + f) + k) * (1 + f * 5);
      x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
    }
    ctx.strokeStyle = RGBA(k % 3 ? B.a2 : B.a1, .08 + f * .2); ctx.lineWidth = .8 + f * .6; ctx.stroke();
  }
}
let t2 = 0;
function draw(t, dt) {
  t2 = t;
  Wd.sky(ctx, t, W, H);
  const gh = lin(ctx, 0, hz(), 0, H, [[0, RGBA(B.a2, .18)], [.25, RGBA('#010507', .55)], [1, RGBA('#01070A', .9)]]);
  ctx.fillStyle = gh; ctx.fillRect(0, hz(), W, H - hz());
  ctx.beginPath(); ctx.moveTo(0, hz()); ctx.lineTo(W, hz());
  ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = 1; ctx.stroke();
  water();
  // the name, painted on the current and coming apart in it
  clock += dt;
  if (clock > 3.4) { clock = 0; word = (word + 1) % NAMES.length; drops = []; }
  const str = NAMES[word], age = clock / 3.4;
  const bx = W * .33, by = hz() + H * .3, size = Math.min(H * .11, W * .075);
  ctx.save();
  ctx.font = '600 ' + size + 'px Archivo, sans-serif';
  let cx = bx;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i], wch = ctx.measureText(ch).width;
    const f = i / str.length;
    const life = cl(1 - (age * 1.5 - f * .55), 0, 1);
    ctx.save();
    ctx.translate(cx + Math.sin(t * 1.4 + i) * 2, by + Math.sin(t * 1.1 + i * 2) * 3 + (1 - life) * 6);
    ctx.transform(1, 0, -.16 - f * .1, 1, 0, 0);
    ctx.fillStyle = RGBA(B.ink, .55 * life + .04);
    ctx.fillText(ch, 0, 0);
    ctx.translate(0, size * 1.02); ctx.scale(1, -.5);
    ctx.fillStyle = RGBA(B.ink, .13 * life);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    if (Math.random() < .02 + (1 - life) * .06) drops.push({ x: cx + Math.random() * wch, y: by, v: 6 + Math.random() * 14, l: 1 });
    cx += wch + size * .14;
  }
  ctx.restore();
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const y = by - size * .72 + i * size * .34 + Math.sin(t * .8 + i) * 2;
    ctx.beginPath(); ctx.moveTo(bx - 8, y); ctx.lineTo(bx + size * str.length * .82, y + Math.sin(t + i) * 2);
    ctx.strokeStyle = 'rgba(2,8,11,.5)'; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
  for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i]; d.y += d.v * dt; d.v += 8 * dt; d.l -= dt * .35;
    if (d.l <= 0) { drops.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(d.x, d.y, 1.2, 0, TAU); ctx.fillStyle = RGBA(B.a1, .4 * d.l); ctx.fill();
  }
  // far bank, a boat and its keeper
  ctx.beginPath(); ctx.moveTo(0, hz() + 3); ctx.lineTo(W, hz() + 3);
  ctx.strokeStyle = RGBA(B.ink, .1); ctx.lineWidth = 1; ctx.stroke();
  Wd.figure(ctx, 'vessel', W * .84, hz() + 4, H * .05, { alpha: .7 });
  Wd.figure(ctx, 'figure', W * .84, hz() + 3, H * .1, { alpha: .8, rimColor: B.a2 });
  ctx.fillStyle = RGBA('#000000', .5);
  for (let i = 0; i < 9; i++) {
    const x = W * (.04 + i * .012), h = H * (.09 + (i % 3) * .03);
    ctx.beginPath(); ctx.moveTo(x, H * .74); ctx.quadraticCurveTo(x + 5, H * .74 - h, x + 11, H * .74 - h * 1.2);
    ctx.strokeStyle = RGBA(B.a2, .3); ctx.lineWidth = 1.4; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.66);
  if (t > 2.4) say(1);
}` },

/* 14 — THE IRON SHEPHERD (static). A grid flock; the tally runs past the flock. */
{ n: 14, script: `
let flock = [], tally = 0, clock = 0, shep = { gx: -2.4, z: 3.4 }, gate = 0, flash = 0;
const hz = () => H * .53, K = () => H * .72, vxc = () => W * .47;
const prj = (gx, z) => [vxc() + gx * K() / z, hz() + K() / z];
__init = __rs = function () {
  flock = []; tally = 0; gate = 0; flash = 0;
  for (let i = 0; i < 14; i++) { const gx = rnd(3, -3); flock.push({ gx, pg: gx, z: rnd(5.2, 1.9), v: rnd(.85, .45), ph: rnd(TAU) }); }
};
function shear() {
  for (const sh of flock) {
    const tgt = { gx: shep.gx + Math.sin(sh.ph * 3.1) * 1.5, z: shep.z + Math.cos(sh.ph * 2.3) * 1.1 };
    const dx = tgt.gx - sh.gx, dz = tgt.z - sh.z, d = Math.hypot(dx, dz);
    if (d > .25) { sh.gx += dx / d * sh.v * dt2; sh.z += dz / d * sh.v * dt2; }
    if ((sh.pg < 0 && sh.gx >= 0) || (sh.pg > 0 && sh.gx < 0)) { tally++; flash = 1; }
    sh.pg = sh.gx;
  }
}
let dt2 = 0;
function sheep(x, y, s) {
  ctx.beginPath();
  for (const l of [-.34, -.16, .16, .34]) { ctx.moveTo(x + s * l, y - s * .28); ctx.lineTo(x + s * l, y); }
  ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = .8; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - s * .6, s * .44, s * .3, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .85); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 3; i++) { ctx.moveTo(x - s * .3, y - s * (.7 + i * .09)); ctx.quadraticCurveTo(x, y - s * (.9 + i * .09), x + s * .3, y - s * (.7 + i * .09)); }
  ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = .7; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + s * .48, y - s * .74, s * .13, s * .09, -.35, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .8); ctx.stroke();
}
function draw(t, dt) {
  dt2 = dt;
  Wd.sky(ctx, t, W, H);
  clock += dt;
  if (P.moved && P.y > hz() + 6) {
    const z = cl(K() / (P.y - hz()), 1.6, 6.2), gx = cl((P.x - vxc()) * z / K(), -6, 6);
    shep.gx = lerp(shep.gx, gx, .12); shep.z = lerp(shep.z, z, .12);
  } else {
    shep.gx = lerp(shep.gx, Math.sin(t * .25) * 2.6, .02);
    shep.z = lerp(shep.z, 3.1 + Math.cos(t * .19) * 1, .02);
  }
  shear();
  flash = Math.max(0, flash - dt * 2.4);
  // the grid, and its horizon
  ctx.beginPath(); ctx.moveTo(0, hz()); ctx.lineTo(W, hz());
  ctx.strokeStyle = RGBA(B.a1, .35); ctx.lineWidth = 1; ctx.stroke();
  for (let z = 1.2; z < 16; z *= 1.42) {
    const [, y] = prj(0, z);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y);
    ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = .7; ctx.stroke();
  }
  for (let gx = -8; gx <= 8; gx++) {
    const [x0, y0] = prj(gx, 1.1), [x1, y1] = prj(gx, 40);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
    ctx.strokeStyle = RGBA(B.a1, gx === 0 ? .3 : .13); ctx.lineWidth = .7; ctx.stroke();
  }
  // the gate he counts them through
  const posts = [prj(0, 1.9), prj(0, 4.6)];
  ctx.beginPath();
  posts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y - 170 / (i ? 4.6 : 1.9)) : ctx.moveTo(x, y - 170 / 1.9)));
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.2; ctx.stroke();
  posts.forEach(([x, y], i) => {
    const h = 170 / (i ? 4.6 : 1.9);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h);
    ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.3; ctx.stroke();
  });
  for (const sh of flock) {
    const [x, y] = prj(sh.gx, sh.z), s2 = 66 / sh.z;
    sheep(x, y, s2, 0);
  }
  const [sx, sy] = prj(shep.gx, shep.z);
  Wd.figure(ctx, 'tall', sx, sy, 170 / shep.z, { color: B.a1 });
  const [hx2, hy2] = prj(shep.gx - .55, shep.z);
  ctx.beginPath(); ctx.moveTo(hx2, hy2); ctx.lineTo(hx2, hy2 - 160 / shep.z);
  ctx.strokeStyle = RGBA(B.a1, .7); ctx.lineWidth = 1; ctx.stroke();
  // the tally
  const on = .55 + .45 * flash;
  type('counted', W * .055, H * .21, { size: 9, family: 'IBM Plex Mono', color: B.a1, alpha: .5, track: 3 });
  type(String(tally).padStart(4, '0'), W * .055, H * .28, { size: 30, family: 'IBM Plex Mono', weight: 500, color: B.a1, alpha: on, track: 2 });
  type('in flock  14', W * .055, H * .325, { size: 9, family: 'IBM Plex Mono', color: B.a1, alpha: .38, track: 2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 15 — THE GLASS WIDOW (glass). She is seen through stacked panes; the panes refuse to agree. */
{ n: 15, script: `
let ghost = [];
const fy = () => H * .76;
const PX = [.055, .345, .635], PW = .29;
function bend(u, n, th) { const s = cl(u, -.94, .94), t1 = Math.asin(s), t2 = Math.asin(s / n); return th * Math.tan(t1 - t2); }
__init = __rs = function () { ghost = []; for (let i = 0; i < 3; i++) ghost.push({ x: rnd(W * .9, W * .1), h: rnd(H * .34, H * .2), d: rnd(1, -1) }); };
function room(t) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, RGBA(B.a1, .12)], [.55, RGBA(B.bg, .2)], [1, RGBA(B.ink, .05)]]);
  ctx.fillRect(0, 0, W, H);
  ctx.beginPath(); ctx.moveTo(0, fy()); ctx.lineTo(W, fy());
  ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fillRect(0, fy(), W, H - fy());
  glow(W * .3, H * .3, H * .28, B.a1, .1);
}
function widow(dx, alpha, sq) {
  ctx.save(); ctx.translate(W * .585 + dx, H * .80); ctx.scale(1, sq || 1);
  Wd.figure(ctx, 'figure', 0, 0, H * .36, { alpha, color: 'rgba(14,26,34,.94)', ink: B.ink });
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  room(t);
  const u = P.moved ? cl((P.x - W * .5) / (W * .5), -1, 1) : .25 * Math.sin(t * .3);
  // the room she is always looking out of
  ctx.fillStyle = RGBA(B.ink, .06); ctx.fillRect(W * .07, H * .70, W * .5, H * .02);
  Wd.figure(ctx, 'figure', W * .18, H * .795, H * .3, { alpha: .5, color: 'rgba(30,48,58,.5)', ink: B.ink });
  glow(W * .34, H * .62, H * .2, B.a1, .16);
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W * .34, H * .62); ctx.lineTo(W * .34, H * .53); ctx.stroke();
  // she is there, whole, and then the glass refuses her
  widow(0, .3, 1);
  for (let i = 0; i < 3; i++) {
    const x = W * PX[i], w = W * PW;
    ctx.save(); ctx.beginPath(); ctx.rect(x, H * .05, w, fy() - H * .05); ctx.clip();
    room(t);
    const dx = (i - 1) * W * .019 + bend(u * 2.2, 1.3 + i * .22, (72 + i * 36) * (1 + .3 * Math.sin(t * .6 + i)));
    widow(dx, .95, 1.006 + i * .012);
    for (const g of ghost) {
      ctx.save(); ctx.globalAlpha = .13;
      ctx.translate(g.x + dx * 1.8, H * .79); ctx.scale(-1, 1);
      Wd.figure(ctx, 'figure', 0, 0, g.h * .8, { alpha: .9, color: 'rgba(30,48,58,.6)', ink: B.ink });
      ctx.restore();
    }
    ctx.fillStyle = lin(ctx, x, 0, x + w, fy(), [[0, 'rgba(255,255,255,.10)'], [.35, 'rgba(255,255,255,.02)'], [.75, RGBA(i === 1 ? B.a2 : B.a1, .07 + i * .02)]]);
    ctx.fillRect(x, H * .05, w, fy() - H * .05);
    ctx.restore();
    ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 2.4;
    ctx.strokeRect(x, H * .05, w, fy() - H * .05);
    ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = 1;
    ctx.strokeRect(x + 5, H * .05 + 5, w - 10, fy() - H * .05 - 10);
  }
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, H * .05); ctx.lineTo(W, H * .05); ctx.moveTo(0, fy()); ctx.lineTo(W, fy()); ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.34);
  if (t > 2.4) say(1);
}` },

/* 16 — THE LONG CORRIDOR (night). Arches beside you without end; none of them is a door. */
{ n: 16, script: `
let walk = 0, bays = 26;
const vp = () => ({ x: W * (.34 + (P.moved ? cl((P.x - W * .5) / W, -.5, .5) * .1 : 0)), y: H * .52 });
const fx = () => Math.min(W, H) * .85;
function prj(X, Y, Z) { const v = vp(), k = fx() / Z; return [v.x + X * k, v.y - Y * k]; }
function bay(z0, z1, side) {
  const X = side * 1.15;
  const a = prj(X, -1.25, z0), b = prj(X, 1.35, z0), c = prj(X, 1.35, z1), d = prj(X, -1.25, z1);
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath();
  ctx.fillStyle = 'rgba(6,9,14,.55)'; ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, cl(.34 - z0 * .022, .04, .34)); ctx.lineWidth = Math.max(.6, 2.4 / z0); ctx.stroke();
  // the arch itself: an opening onto the night
  const oa = prj(X, -1.25, z0 + .16), ob = prj(X, .82, z0 + .16), oc = prj(X, .82, z1 - .16), od = prj(X, -1.25, z1 - .16);
  ctx.beginPath(); ctx.moveTo(oa[0], oa[1]);
  const mid = prj(X, 1.18, (z0 + z1) / 2);
  ctx.quadraticCurveTo(mid[0], mid[1], oc[0], oc[1]);
  ctx.lineTo(od[0], od[1]); ctx.closePath();
  const g = ctx.createLinearGradient(oa[0], oa[1], od[0], od[1]);
  g.addColorStop(0, RGBA(B.a1, cl(.3 - z0 * .016, .015, .3)));
  g.addColorStop(1, RGBA(B.a2, cl(.16 - z0 * .008, 0, .16)));
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, cl(.24 - z0 * .012, .03, .24)); ctx.lineWidth = .9; ctx.stroke();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const v = vp(), k = fx();
  walk += dt * .62;
  if (walk > 1) walk -= 1;
  // floor and ceiling running to the vanishing point
  for (const Y of [-1.25, 1.35]) {
    const [x0, y0] = prj(0, Y, .55), [x1, y1] = prj(0, Y, 60);
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(W, y0);
    ctx.strokeStyle = RGBA(Y < 0 ? B.ink : B.a2, Y < 0 ? .3 : .16); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W * .5, y0); ctx.lineTo(v.x, v.y); ctx.strokeStyle = RGBA(B.a2, .05); ctx.stroke();
  }
  for (let z = 22; z > .5; z -= 1) {
    const z0 = z - walk - .5, z1 = z0 + 1;
    if (z1 < .45) continue;
    for (const side of [-1, 1]) bay(Math.max(z0, .45), z1, side);
    if (z1 > .5) {
      const [fx0, fy0] = prj(-1.15, -1.25, z1), [fx1, fy1] = prj(1.15, -1.25, z1);
      ctx.beginPath(); ctx.moveTo(fx0, fy0); ctx.lineTo(fx1, fy1);
      ctx.strokeStyle = RGBA(B.ink, cl(.26 - z1 * .01, .02, .26)); ctx.lineWidth = .8; ctx.stroke();
    }
  }
  // someone already further in
  const [px, py] = prj(-.15, -1.25, 5.4);
  Wd.figure(ctx, 'figure', px, py, 26, { alpha: .8, rimColor: B.a2 });
  glow(v.x, v.y, H * .12, B.a1, .1);
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 18 — THE DEBT OF FEATHERS (cosmos). Each bird pays one, and flies lighter. */
{ n: 18, script: `
let birds = [], fall = [], stars = [], clock = 0;
__init = __rs = function () {
  birds = []; fall = []; stars = []; clock = 0;
  for (let i = 0; i < 7; i++) birds.push({ x: W * (.2 + i * .05), y: H * (.34 - i * .019), ph: i * 1.3, gap: i * .6 });
};
function feather(x, y, a, rot, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * .42, -s * .1, 0, s);
  ctx.quadraticCurveTo(-s * .42, -s * .1, 0, -s);
  ctx.fillStyle = RGBA(B.ink, a * .28); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, a * .8); ctx.lineWidth = .7; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(0, s); ctx.strokeStyle = RGBA(B.ink, a * .5); ctx.stroke();
  ctx.restore();
}
__pd = function () {
  for (const b of birds) for (let i = 0; i < 3; i++) fall.push({ x: b.x + rnd(8, -8), y: b.y + rnd(6, -6), vx: rnd(16, -16), vy: rnd(-22, -46), rot: rnd(TAU), sp: rnd(1.4, -1.4), a: 1, s: H * .016 });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  clock += dt;
  // the flock, lightening as it pays
  birds.forEach((b, i) => {
    b.x += dt * 7;
    if (b.x > W * .95) b.x -= W * .72;
    const y = b.y - clock * 1.6;
    if (clock > b.gap && Math.random() < .02) {
      fall.push({ x: b.x, y: y + 4, vx: rnd(8, -8), vy: rnd(-14, -26), rot: rnd(TAU), sp: rnd(1.2, -1.2), a: 1, s: H * .021 });
      b.gap = clock + .55 + Math.random() * .5;
    }
    Wd.figure(ctx, 'bird', b.x, y, H * .03, { alpha: .95, rimColor: B.a1 });
  });
  // what they paid, going up because it cannot go down
  for (let i = fall.length - 1; i >= 0; i--) {
    const f = fall[i];
    f.vy = lerp(f.vy, -44, .02); f.vx = lerp(f.vx, Math.sin(t * .8 + f.rot) * 10, .03);
    f.x += f.vx * dt; f.y += f.vy * dt; f.rot += f.sp * dt;
    glow(f.x, f.y, 7, B.a1, .05);
    if (f.y < H * .2) {
      stars.push({ x: f.x, y: f.y, a: 0, p: rnd(TAU) });
      fall.splice(i, 1); continue;
    }
    feather(f.x, f.y, 1, f.rot, f.s);
  }
  for (let i = stars.length - 1; i >= 0; i--) {
    const s2 = stars[i]; s2.a = Math.min(1, s2.a + dt * .8);
    if (stars.length > 90) stars.splice(0, stars.length - 90);
    const tw = .45 + .55 * Math.sin(t * 1.6 + s2.p);
    ctx.beginPath(); ctx.arc(s2.x, s2.y, 1.15, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, s2.a * tw * .85); ctx.fill();
    glow(s2.x, s2.y, 5, B.a1, .1 * s2.a * tw);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 19 — THE COLD CARTOGRAPHER (glass). He drew the ice, and the ice obeyed. */
{ n: 19, script: `
let paths = [], live = null, clock = 0;
__init = __rs = function () {
  paths = []; live = null;
  const line = (pts, rate) => paths.push({ pts, g: 0, rate });
  const coast = [];
  for (let i = 0; i <= 30; i++) { const f = i / 30; coast.push([W * (.07 + f * .6), H * (.70 - f * .1) + Math.sin(f * 7.3) * H * .035 + Math.sin(f * 19) * H * .01]); }
  line(coast, .17);
  const r1 = [];
  for (let i = 0; i <= 22; i++) { const f = i / 22; r1.push([W * (.2 + f * .17), H * (.68 - f * .22) + Math.sin(f * 9) * W * .02]); }
  line(r1, .13);
  const r2 = [];
  for (let i = 0; i <= 18; i++) { const f = i / 18; r2.push([W * (.47 + f * .1), H * (.55 - f * .2) + Math.sin(f * 6) * W * .018]); }
  line(r2, .12);
};
__pd = function () { const p = paneAt(); if (p) live = { pts: [[P.x, P.y]], g: 0, rate: 1.4 }; };
__pm = function () { if (P.down && live && P.moved) live.pts.push([P.x, P.y]); };
function paneAt() { return P.x > W * .06 && P.x < W * .94 && P.y > H * .06 && P.y < H * .84; }
function crystal(x, y, ang, len, a, depth) {
  const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
  ctx.strokeStyle = RGBA(B.a1, a * .9); ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = RGBA('#FFFFFF', a * .8); ctx.lineWidth = .8; ctx.stroke();
  if (depth > 0) for (const sg of [-1, 1]) for (const f of [.28, .56, .82]) {
    crystal(lerp(x, x2, f), lerp(y, y2, f), ang + sg * 1.02, len * (.4 - f * .16), a * .8, depth - 1);
  }
}
function frosted(pts, g) {
  const total = pts.length - 1;
  const upto = Math.floor(total * g);
  for (let i = 0; i < upto; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / 11));
    for (let k = 0; k < n; k++) {
      const f = k / n, x = lerp(x0, x1, f), y = lerp(y0, y1, f);
      const a = .8 * (1 - (i + f) / (total + 1) * .5);
      crystal(x, y, ang + 1.57 * (k % 2 ? 1 : -1), 26 + (k % 3) * 9, a, 2);
      crystal(x, y, ang, 21, a, 1);
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, TAU); ctx.fillStyle = RGBA('#FFFFFF', a * .8); ctx.fill();
    }
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  // the pane and its frame
  ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 2;
  ctx.strokeRect(W * .06, H * .06, W * .88, H * .78);
  ctx.strokeStyle = RGBA(B.ink, .1); ctx.lineWidth = .8;
  for (let x = W * .1; x < W * .94; x += W * .08) { ctx.beginPath(); ctx.moveTo(x, H * .07); ctx.lineTo(x, H * .83); ctx.stroke(); }
  for (let y = H * .12; y < H * .84; y += H * .09) { ctx.beginPath(); ctx.moveTo(W * .07, y); ctx.lineTo(W * .93, y); ctx.stroke(); }
  ctx.strokeStyle = RGBA(B.ink, .22); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W * .5, H * .06); ctx.lineTo(W * .5, H * .84); ctx.stroke();
  Wd.ground(ctx, t, W, H);
  for (const p of paths) {
    ctx.beginPath();
    p.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1.1; ctx.stroke();
    p.g = Math.min(1, p.g + dt * p.rate);
    frosted(p.pts, p.g);
  }
  if (live) {
    live.g = 1;
    ctx.beginPath();
    live.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1.1; ctx.stroke();
    frosted(live.pts, 1);
  }
  // he stands at the glass, watching it obey
  Wd.figure(ctx, 'figure', W * .83, H * .84, H * .34, { alpha: .92, ink: B.ink });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.42);
  if (t > 2.4) say(1);
}` },

/* 20 — THE HOLLOW CHOIR (night). They sing the parts their mouths have lost. */
{ n: 20, script: `
const NV = 7;
let voices = [], ring = [];
__init = __rs = function () {
  voices = []; ring = [];
  for (let i = 0; i < NV; i++) voices.push({ x: W * (.13 + i * .123), f: [1, 1.5, 1.25][i % 3] });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const floor = H * .82;
  let sum = 0;
  voices.forEach((v, i) => {
    const env = Math.pow(Math.max(0, Math.sin(t * 1.5 - i * .48)), 1.6);
    sum += env;
    const s = H * .34 * (1 - Math.abs(i - 3) * .05);
    const hy = floor - s * 1.06;
    ctx.save(); ctx.beginPath(); ctx.rect(v.x - s, hy + s * .16, s * 2, s * 2); ctx.clip();
    Wd.figure(ctx, 'figure', v.x, floor, s, { alpha: .94, color: '#05070C', rimColor: B.a2 });
    ctx.restore();
    const mh = s * (.03 + .1 * env);
    ctx.beginPath(); ctx.ellipse(v.x, hy, s * .108, s * (.05 + .095 * env), 0, 0, TAU);
    ctx.fillStyle = 'rgba(3,4,7,.96)'; ctx.fill();
    ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(v.x, hy, s * .1, s * (.042 + .082 * env), 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, .45 + .5 * env); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.ellipse(v.x, hy, s * .1, s * (.04 + .082 * env), 0, 0, TAU); ctx.clip();
    ctx.beginPath();
    for (let k = 0; k <= 20; k++) {
      const f = k / 20, x = v.x - s * .08 + f * s * .16;
      const y = hy + Math.sin(f * TAU * v.f + t * 3.2) * mh * .7 * (1 - Math.abs(f - .5) * .6);
      k ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = RGBA(B.a1, .85); ctx.lineWidth = .9; ctx.stroke();
    ctx.restore();
    if (env > .9 && ring.length < 28) ring.push({ x: v.x, y: hy, r: s * .1, a: .5 });
  });
  for (let i = ring.length - 1; i >= 0; i--) {
    const r = ring[i]; r.r += dt * 60; r.a -= dt * .5;
    if (r.a <= 0) { ring.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(r.x, r.y, r.r, -1.2, 1.2);
    ctx.strokeStyle = RGBA(B.a2, r.a * .4); ctx.lineWidth = .9; ctx.stroke();
  }
  // the sound, hanging where no one is standing
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 12) {
      const f = x / W;
      const y = H * (.36 + k * .07) + Math.sin(f * 9 + t * (1.1 + k * .2)) * (10 + 30 * sum / NV) * Math.sin(f * Math.PI);
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = RGBA(k === 1 ? B.a1 : B.a2, .09 + .2 * sum / NV); ctx.lineWidth = 1.1; ctx.stroke();
  }
  Wd.ground(ctx, t, W, H);
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 21 — THE SALT ROAD (ember). A road of grain that drifts and reforms. */
{ n: 21, script: `
let gr = [];
const hz = () => H * .55;
function roadAt(u) {
  const x = lerp(-W * .07, W * 1.07, u);
  const y = lerp(H * .96, H * .585, Math.pow(u, .82)) + Math.sin(u * 3.4 + .6) * H * .022;
  return { x, y, w: lerp(W * .085, W * .016, u) };
}
function pos(g) { const R = roadAt(g.u); return [R.x + g.v * g.v2 * R.w * .3, R.y + g.v * R.w]; }
__init = __rs = function () {
  gr = [];
  for (let i = 0; i < 900; i++) {
    const u = (Math.floor(rnd(44)) + Math.random() * .9) / 44;
    const v = ((Math.floor(rnd(15)) + Math.random() * .9) / 15) * 2 - 1;
    gr.push({ u, v, v2: rnd(1, -1), dx: 0, dy: 0, vx: 0, vy: 0, s: rnd(1.5, .5) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  ctx.fillStyle = lin(ctx, 0, hz(), 0, H, [[0, 'rgba(10,5,3,.82)'], [.35, 'rgba(8,4,2,.9)'], [1, 'rgba(4,2,1,.96)']]);
  ctx.fillRect(0, hz(), W, H - hz());
  ctx.beginPath(); ctx.moveTo(0, hz()); ctx.lineTo(W, hz());
  ctx.strokeStyle = RGBA(B.a2, .45); ctx.lineWidth = 1; ctx.stroke();
  // the road's bed: a darker band of trodden salt
  for (const side of [-1, 1]) {
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const R = roadAt(i / 60), y = R.y + side * R.w;
      i ? ctx.lineTo(R.x, y) : ctx.moveTo(R.x, y);
    }
    for (let i = 60; i >= 0; i--) {
      const R = roadAt(i / 60), y = R.y + side * R.w * 1.07;
      ctx.lineTo(R.x, y);
    }
    ctx.strokeStyle = 'rgba(6,3,2,.6)'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  for (const g of gr) {
    const [x, y] = pos(g);
    if (P.moved) {
      const d = Math.hypot(P.x - (x + g.dx), P.y - (y + g.dy));
      if (d < H * .34) {
        const f = (1 - d / (H * .34)) * 120;
        g.vx += ((x - P.x) / (d + 2)) * f * dt * 2;
        g.vy += ((y - P.y) / (d + 2)) * f * dt * 2;
      }
    }
    g.vx += (-g.dx * 30 - g.vx * 3.4) * dt;
    g.vy += (-g.dy * 30 - g.vy * 3.4) * dt;
    g.dx += g.vx * dt; g.dy += g.vy * dt;
    const lift = Math.min(1, Math.hypot(g.dx, g.dy) / 22);
    ctx.beginPath(); ctx.arc(x + g.dx, y + g.dy, g.s * (1 + lift * .5), 0, TAU);
    ctx.fillStyle = RGBA(lift > .25 ? B.ink : B.a1, .12 + .55 * (1 - lift * .55) * (1 - g.u * .3));
    ctx.fill();
  }
  // marker stones along the far verge
  for (let i = 0; i < 9; i++) {
    const u = .08 + i * .1, R = roadAt(u), sc = lerp(22, 4, u);
    ctx.fillStyle = 'rgba(9,5,3,.92)';
    ctx.fillRect(R.x - sc * .07, R.y + R.w * .98 - sc, sc * .14, sc);
    ctx.fillStyle = RGBA(B.a1, .35); ctx.fillRect(R.x - sc * .07, R.y + R.w * .98 - sc, sc * .14, sc * .12);
    ctx.fillStyle = 'rgba(9,5,3,.7)';
    ctx.fillRect(R.x - sc * .07, R.y + R.w * .98, sc * .3, 2);
  }
  const R = roadAt(.52);
  Wd.figure(ctx, 'figure', R.x, R.y + R.w * .18, H * .125, { alpha: .95, color: '#0a0503', rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.64);
  if (t > 2.4) say(1);
}` },

/* 22 — THE DIVIDED SAINT (bone). Pulled in two, and both halves keep praying. */
{ n: 22, script: `
let gap = 6, pull = 0, clock = 0;
const FX = () => W * .46, FB = () => H * .80, FS = () => H * .46;
function half(side, dx, t) {
  ctx.save();
  ctx.beginPath();
  if (side < 0) ctx.rect(0, 0, FX() + gap * .5, H); else ctx.rect(FX() + gap * .5, 0, W, H);
  ctx.clip();
  Wd.figure(ctx, 'figure', FX() + dx, FB(), FS(), { ink: B.ink });
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  clock += dt;
  const want = P.moved ? cl((P.x - FX()) / (W * .22), -1, 1) : .12 * Math.sin(t * .34);
  pull = lerp(pull, want, .05);
  gap = lerp(gap, 14 + Math.abs(pull) * H * .085, .06);
  const d = gap * .5;
  // the seam: the cut faces, and the air in the split
  ctx.fillStyle = lin(ctx, FX() - d, 0, FX() + d, 0, [[0, RGBA(B.a2, .1)], [.5, RGBA(B.a2, .26)], [1, RGBA(B.a2, .1)]]);
  ctx.fillRect(FX() - d, H * .34, d * 2, H * .46);
  half(-1, -d * (1 + Math.abs(pull) * .3), t);
  half(1, d * (1 + Math.abs(pull) * .3), t);
  ctx.strokeStyle = RGBA(B.ink, .34); ctx.lineWidth = 1;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(FX() + side * d * .98, H * .36); ctx.lineTo(FX() + side * d * .98, H * .78);
    ctx.stroke();
  }
  // both of them, praying
  for (const side of [-1, 1]) {
    const x = FX() + side * d * (1 + Math.abs(pull) * .3);
    const a = .3 + .2 * Math.sin(t * .9 + side);
    ctx.beginPath(); ctx.arc(x + side * H * .055, FB() - FS() * .9, FS() * .145, Math.PI * 1.06, Math.PI * 1.94);
    ctx.strokeStyle = RGBA(B.a2, a); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + side * H * .055, FB() - FS() * .9, FS() * .165, Math.PI * 1.1, Math.PI * 1.9);
    ctx.strokeStyle = RGBA(B.a2, a * .4); ctx.lineWidth = .8; ctx.stroke();
  }
  type('S. DIVISA', W * .07, H * .90, { size: 10, family: 'IBM Plex Mono', color: B.ink, alpha: .35, track: 3 });
  grain(.05); vignette(.42);
  if (t > 2.4) say(1);
}` },

/* 23 — THE CARTWHEEL OF YEARS (cosmos). It turns faster the more you watch. */
{ n: 23, script: `
let orb = [], rate = .4, clock = 0;
const hub = () => ({ x: W * .58, y: H * .44 });
__init = __rs = function () {
  orb = [];
  for (let i = 0; i < 6; i++) {
    const r = .1 + i * .052;
    orb.push({ r, rx: r * W * .92, ry: r * H * (1.15 - i * .07), th: rnd(TAU), tx: i * .21, w: Math.pow(.24 / r, 1.5) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const h = hub();
  const near = P.moved ? cl(1 - Math.hypot(P.x - h.x, P.y - h.y) / (Math.min(W, H) * .55), 0, 1) : 0;
  rate = lerp(rate, .22 + near * 2.4, .06);
  // the rings
  orb.forEach((o, i) => {
    o.th += o.w * rate * dt;
    ctx.save(); ctx.translate(h.x, h.y); ctx.rotate(-.34 + i * .07);
    ctx.beginPath(); ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a2, .16 - i * .012); ctx.lineWidth = .8; ctx.stroke();
    // the trail of the last arc, brighter the faster it goes
    for (let k = 0; k < 22; k++) {
      const t0 = o.th - k * .035 * (1 + rate), t1 = t0 + .04 * (1 + rate);
      ctx.beginPath(); ctx.ellipse(0, 0, o.rx, o.ry, 0, t0, t1);
      ctx.strokeStyle = RGBA(i % 2 ? B.a1 : B.ink, (1 - k / 22) * .5); ctx.lineWidth = 1.6 * (1 - k / 26); ctx.stroke();
    }
    const bx = Math.cos(o.th) * o.rx, by = Math.sin(o.th) * o.ry;
    ctx.beginPath(); ctx.arc(bx, by, 2.6, 0, TAU); ctx.fillStyle = RGBA(B.ink, .95); ctx.fill();
    glow(bx, by, 16, i % 2 ? B.a1 : B.ink, .3);
    ctx.restore();
  });
  glow(h.x, h.y, Math.min(W, H) * .34, B.a1, .08 + near * .12);
  glow(h.x, h.y, Math.min(W, H) * .05, B.a1, .5);
  ctx.beginPath(); ctx.arc(h.x, h.y, 2.4, 0, TAU); ctx.fillStyle = RGBA(B.ink, .95); ctx.fill();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 24 — THE SEVENTH DOOR (night). Six were painted. The seventh was only wind. */
{ n: 24, script: `
let air = [], dust = [];
const D = () => ({ w: W * .098, h: H * .54, y: H * .80 });
const dx = (i) => W * (.055 + i * .108);
__init = __rs = function () {
  air = []; dust = [];
  for (let i = 0; i < 90; i++) air.push({ y: rnd(1), o: rnd(1), l: rnd(.5, .12), v: rnd(1.6, .5) });
  for (let i = 0; i < 40; i++) dust.push({ x: rnd(W), y: rnd(H * .8), s: rnd(1.4, .4), v: rnd(9, 3) });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const d = D();
  // the wall
  ctx.fillStyle = lin(ctx, 0, 0, 0, d.y, [[0, 'rgba(5,7,11,.5)'], [1, 'rgba(8,11,16,.7)']]);
  ctx.fillRect(0, 0, W, d.y);
  ctx.beginPath(); ctx.moveTo(0, d.y); ctx.lineTo(W, d.y);
  ctx.strokeStyle = RGBA(B.a2, .28); ctx.lineWidth = 1.2; ctx.stroke();
  // six painted doors: no depth, no shadow, no give
  for (let i = 0; i < 6; i++) {
    const x = dx(i);
    ctx.fillStyle = 'rgba(30,21,19,.92)';
    ctx.fillRect(x, d.y - d.h, d.w, d.h);
    for (let k = 0; k < 26; k++) {
      const yy = d.y - d.h + (k + .5) * d.h / 26;
      ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + d.w, yy - d.w * .18);
      ctx.strokeStyle = RGBA(B.a1, .07); ctx.lineWidth = 1.6; ctx.stroke();
    }
    ctx.strokeStyle = RGBA(B.a1, .4); ctx.lineWidth = 1.1;
    ctx.strokeRect(x, d.y - d.h, d.w, d.h);
    ctx.strokeStyle = RGBA(B.a1, .2); ctx.lineWidth = .8;
    for (const p of [.16, .56]) ctx.strokeRect(x + d.w * .14, d.y - d.h + d.h * p, d.w * .72, d.h * .3);
    ctx.beginPath(); ctx.arc(x + d.w * .84, d.y - d.h * .48, 2, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .3); ctx.fill();
    // brush marks: it is paint, and paint is flat
    for (let k = 0; k < 12; k++) {
      ctx.beginPath(); ctx.moveTo(x + 2, d.y - d.h + (k + .5) * d.h / 12);
      ctx.lineTo(x + d.w - 2, d.y - d.h + (k + .35) * d.h / 12);
      ctx.strokeStyle = RGBA(B.ink, .05); ctx.stroke();
    }
  }
  // the seventh: nothing but air, and you can see it moving
  const X = dx(6), sp = P.moved ? cl(Math.hypot(P.vx, P.vy) / 26, 0, 1.6) : 0;
  ctx.save();
  ctx.beginPath(); ctx.rect(X, d.y - d.h, d.w, d.h); ctx.clip();
  ctx.fillStyle = lin(ctx, X, 0, X + d.w, 0, [[0, 'rgba(4,6,10,.2)'], [.35, 'rgba(96,132,168,.26)'], [.8, 'rgba(140,168,198,.2)'], [1, 'rgba(6,9,14,.3)']]);
  ctx.fillRect(X, d.y - d.h, d.w, d.h);
  ctx.fillStyle = lin(ctx, X, d.y - d.h, X, d.y, [[0, 'rgba(150,180,206,.16)'], [.6, 'rgba(90,120,150,.05)'], [1, 'rgba(0,0,0,.25)']]);
  ctx.fillRect(X, d.y - d.h, d.w, d.h);
  for (const a of air) {
    a.o += dt * a.v * (.3 + sp);
    if (a.o > 1.3) a.o = -.3;
    const y = d.y - d.h + a.y * d.h;
    const x0 = X - d.w * .4 + a.o * d.w * 1.6, len = d.w * a.l * (1 + sp * .8);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.quadraticCurveTo(x0 + len * .5, y + Math.sin(t * 2 + a.y * 9) * 5, x0 + len, y + Math.sin(t * 2.4 + a.y * 7) * 3);
    ctx.strokeStyle = RGBA(B.ink, .12 + .3 * (1 - Math.abs(a.o - .5) * 2) * (1 + sp));
    ctx.lineWidth = .9; ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(X, d.y); ctx.lineTo(X, d.y - d.h); ctx.moveTo(X + d.w, d.y);
  ctx.lineTo(X + d.w, d.y - d.h); ctx.moveTo(X, d.y - d.h); ctx.lineTo(X + d.w, d.y - d.h); ctx.stroke();
  for (const m of dust) {
    m.x -= m.v * dt * (.4 + sp * 2.4);
    if (m.x < -10) m.x = W + 10;
    ctx.fillStyle = RGBA(B.a2, .3); ctx.fillRect(m.x, m.y, m.s, m.s);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 25 — THE INK ORCHARD (bone). Fruit you could not read. */
{ n: 25, script: `
let fruit = [], blot = [], limbs = [], gust = 0;
__init = __rs = function () {
  fruit = []; blot = []; gust = 0;
  const base = { x: W * .19, y: H * .84 };
  limbs = [
    { x0: W * .21, y0: H * .60, cx: W * .30, cy: H * .40, x1: W * .50, y1: H * .30 },
    { x0: W * .215, y0: H * .63, cx: W * .40, cy: H * .44, x1: W * .68, y1: H * .40 },
    { x0: W * .22, y0: H * .68, cx: W * .38, cy: H * .58, x1: W * .62, y1: H * .55 },
    { x0: W * .21, y0: H * .66, cx: W * .24, cy: H * .44, x1: W * .30, y1: H * .34 },
  ];
  const chars = 'AbCegmPRsTy&';
  for (let i = 0; i < 14; i++) {
    const l = limbs[i % limbs.length], t = .4 + Math.floor(i / limbs.length) * .19 + (i % 2) * .05;
    const bx = (1 - t) * (1 - t) * l.x0 + 2 * (1 - t) * t * l.cx + t * t * l.x1;
    const by = (1 - t) * (1 - t) * l.y0 + 2 * (1 - t) * t * l.cy + t * t * l.y1;
    fruit.push({ bx, by, len: H * .052, a: rnd(.18, -.18), va: 0, ch: chars[i % 12], rp: .25 + (i % 5) * .06, fall: 0, x: 0, y: 0 });
  }
};
__pm = function () { gust = .9; };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  gust = Math.max(0, gust - dt * 1.4);
  // trunk and limbs, in the engraver's line
  ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineCap = 'round';
  ctx.lineWidth = H * .012;
  ctx.beginPath(); ctx.moveTo(W * .19, H * .845);
  ctx.quadraticCurveTo(W * .17, H * .7, W * .215, H * .56); ctx.stroke();
  ctx.lineWidth = H * .005;
  for (const l of limbs) {
    ctx.beginPath(); ctx.moveTo(l.x0, l.y0); ctx.quadraticCurveTo(l.cx, l.cy, l.x1, l.y1); ctx.stroke();
    ctx.lineWidth = Math.max(1, H * .0025);
  }
  ctx.lineWidth = Math.max(1, H * .0028);
  for (const l of limbs) for (const t of [.35, .68]) {
    const px = (1 - t) * (1 - t) * l.x0 + 2 * (1 - t) * t * l.cx + t * t * l.x1;
    const py = (1 - t) * (1 - t) * l.y0 + 2 * (1 - t) * t * l.cy + t * t * l.y1;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + W * .018, py - H * .03, px + W * .034, py - H * .052); ctx.stroke();
  }
  for (const b of blot) {
    ctx.fillStyle = RGBA(B.ink, .16);
    for (let k = 0; k < 4; k++) {
      const a = k / 4 * TAU + b.r;
      ctx.beginPath(); ctx.ellipse(b.x + Math.cos(a) * b.r * .45, b.y + Math.sin(a) * b.r * .2, b.r * .55, b.r * .28, a, 0, TAU); ctx.fill();
    }
  }
  for (const f of fruit) {
    if (f.fall > 0) {
      f.fall += dt; f.y += f.fall * H * 1.1 * dt; f.x += Math.sin(f.fall * 3) * 5 * dt;
      if (f.y > H * .835) {
        blot.push({ x: f.x, y: H * .84, r: 4 + Math.random() * 5 });
        if (blot.length > 10) blot.shift();
        f.fall = 0; f.rp = .2; f.a = rnd(.1, -.1); f.va = 0;
        continue;
      }
      ctx.font = '600 ' + (H * .018 + H * .026) + 'px Gloock, Georgia, serif';
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.fall * 1.7);
      ctx.fillStyle = RGBA(B.ink, .85); ctx.fillText(f.ch, -H * .008, H * .012); ctx.restore();
      continue;
    }
    f.va += (-(10 / (f.len / 34)) * Math.sin(f.a) - f.va * 1.1 + gust * Math.sin(t * 11 + f.bx) * 4) * dt;
    f.a += f.va * dt;
    f.rp = Math.min(1, f.rp + dt * .07);
    const hx = f.bx + Math.sin(f.a) * f.len, hy = f.by + Math.cos(f.a) * f.len;
    ctx.beginPath(); ctx.moveTo(f.bx, f.by); ctx.lineTo(hx, hy);
    ctx.strokeStyle = RGBA(B.ink, .4); ctx.lineWidth = .7; ctx.stroke();
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-f.a);
    ctx.font = '600 ' + (H * .016 + H * .032 * f.rp) + 'px Gloock, Georgia, serif';
    ctx.fillStyle = RGBA(B.ink, .22 + .62 * f.rp);
    ctx.fillText(f.ch, -H * .011, H * .015); ctx.restore();
    if (f.rp > .97 && (Math.abs(f.a) > .17 || Math.abs(f.va) > 1.5)) { f.fall = .01; f.x = hx; f.y = hy + H * .015; }
  }
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}` },

];
