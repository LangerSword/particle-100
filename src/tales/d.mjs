// Plates 76–100, composed inside their worlds.
export const list = [

/* 76 — THE IRON ORCHARD (static). Wire trees that grow as the line is fed. */
{ n: 76, script: `
let trees = [], volts = .5;
const rngFor = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
__init = __rs = function () {
  trees = [];
  for (let i = 0; i < 5; i++) trees.push({ x: W * (.14 + i * .178) + rnd(8, -8), h: H * (.16 + (i * 37 % 11) / 11 * .14), seed: 41 + i * 977, near: 1 });
  for (let i = 0; i < 6; i++) trees.push({ x: W * (.06 + i * .17) + rnd(10, -10), h: H * (.07 + (i * 53 % 7) / 7 * .06), seed: 311 + i * 613, near: .42 });
};
function limb(x, y, a, len, w, d, p, R, v) {
  const L = len * cl(p * 1.35 - d * .04, 0, 1);
  if (L < 3 || d <= 0) return;
  const nx = x + Math.cos(a) * L, ny = y + Math.sin(a) * L;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny);
  ctx.strokeStyle = RGBA(B.a1, .16 + .5 * v * (1 - d * .1));
  ctx.lineWidth = Math.max(.55, w); ctx.stroke();
  const sp = .34 + R() * .3;
  limb(nx, ny, a - sp, len * .7, w * .66, d - 1, p, R, v);
  limb(nx, ny, a + sp * (.9 + R() * .3), len * .66, w * .64, d - 1, p, R, v);
  if (R() < .5) limb(nx, ny, a + (R() - .5) * .34, len * .44, w * .5, d - 1, p, R, v);
  if (d === 1) {
    ctx.beginPath(); ctx.arc(nx, ny, 1.1 + 2.2 * v, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .3 + .6 * v); ctx.fill();
    glow(nx, ny, 7 + 16 * v, B.a1, .05 + .13 * v);
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const base = H * .74, hy = base;
  volts = .5 + .32 * Math.sin(t * .5);
  // the conductor: one long rail the orchard is planted along
  ctx.strokeStyle = RGBA(B.a1, .30); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, base + 7); ctx.lineTo(W, base + 7); ctx.stroke();
  for (let i = 0; i < 22; i++) {
    const x = W * .02 + i * W * .046;
    ctx.beginPath(); ctx.moveTo(x, base + 7); ctx.lineTo(x, base + 12); ctx.stroke();
  }
  trees.forEach((tr, i) => {
    const far = tr.near < 1;
    const yb = far ? base - 26 : base;
    const near = P.moved ? cl(1 - Math.hypot(P.x - tr.x, P.y - hy) / (W * .28), 0, 1) : 0;
    const v = cl((volts + .3 * Math.sin(t * .33 + i * 1.7) + near * .6) * tr.near, .06, 1);
    ctx.strokeStyle = RGBA(B.a1, .22 * tr.near); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(tr.x, yb + 7); ctx.lineTo(tr.x, yb - 8); ctx.stroke();
    if (!far) {
      ctx.beginPath(); ctx.rect(tr.x - 8, yb - 11, 16, 11);
      ctx.fillStyle = RGBA(B.bg, .9); ctx.fill(); ctx.stroke(); ctx.stroke();
    }
    limb(tr.x, yb - 3, -Math.PI / 2, tr.h, 2.4 * tr.near + .4, 4, v, rngFor(tr.seed), v);
  });
  Wd.figure(ctx, 'figure', W * .055, base, H * .115, { color: B.a1, alpha: .55 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.78);
  if (t > 2.4) say(1);
}` },

/* 77 — THE SLOW CATASTROPHE (ember). A stone eaten grain by grain, never through. */
{ n: 77, script: `
let grains = [];
__init = __rs = function () { grains = []; };
function erode(f) {
  const b = Math.sin(f * 8.6 + .6) * .45 + Math.sin(f * 21.3 + 2.4) * .3 + Math.sin(f * 41 + 1) * .15;
  return cl((.55 + b * .55) * smooth(0, .18, f) * smooth(1, .88, f), 0, 1);
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const base = H * .795, top = H * .25, cx = W * .645, hw = H * .072;
  const amt = cl(.55 + .42 * Math.sin(t * .19 - 1), 0, 1);
  const rx = (f) => cx + hw * (1 - erode(f) * amt * .93);
  // the marker: one upstanding stone, its right shoulder going
  ctx.beginPath();
  ctx.moveTo(cx - hw * .82, top);
  ctx.quadraticCurveTo(cx, top - hw * .6, cx + hw * .82, top);
  for (let i = 1; i <= 46; i++) { const f = i / 46; ctx.lineTo(rx(f), top + (base - top) * f); }
  ctx.lineTo(cx - hw, base);
  ctx.closePath();
  ctx.fillStyle = RGBA('#070302', .97); ctx.fill();
  ctx.save(); ctx.clip();
  for (let k = 0; k < 15; k++) {
    const y = top + (base - top) * (k / 15);
    ctx.beginPath(); ctx.moveTo(cx - hw, y);
    for (let x = -hw; x <= hw; x += hw / 4) ctx.lineTo(cx + x, y + Math.sin(x * .12 + k) * 2);
    ctx.strokeStyle = RGBA(B.a2, .42); ctx.lineWidth = .8; ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(cx - hw * .82, top);
  ctx.quadraticCurveTo(cx, top - hw * .6, cx + hw * .82, top);
  for (let i = 1; i <= 46; i++) { const f = i / 46; ctx.lineTo(rx(f), top + (base - top) * f); }
  ctx.strokeStyle = RGBA(B.a1, .42); ctx.lineWidth = 1.2; ctx.stroke();
  // the fresh face, still bright where it is leaving
  ctx.beginPath();
  for (let i = 1; i <= 46; i++) {
    const f = i / 46;
    i > 1 ? ctx.lineTo(rx(f), top + (base - top) * f) : ctx.moveTo(rx(f), top + (base - top) * f);
  }
  ctx.strokeStyle = RGBA(B.a1, .28 + amt * .5); ctx.lineWidth = 1.4; ctx.stroke();
  // what has come off it, drifting east
  if (grains.length < 120 && Math.random() < .85) {
    const f = Math.random(), y = top + (base - top) * f;
    grains.push({ x: rx(f), y, vx: 6 + Math.random() * 16, vy: 3 + Math.random() * 12, l: 1, r: .5 + Math.random() * 1.5 });
  }
  for (let i = grains.length - 1; i >= 0; i--) {
    const g = grains[i];
    g.vy += 20 * dt; g.vx += Math.sin(t * .7 + g.y * .05) * 8 * dt;
    g.x += g.vx * dt; g.y += g.vy * dt; g.l -= dt * .34;
    if (g.l <= 0) { grains.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .45 * g.l); ctx.fill();
  }
  // its own talus, growing at the foot
  ctx.beginPath();
  ctx.moveTo(cx - hw * 1.5, base + 1);
  ctx.quadraticCurveTo(cx + hw * .4, base - 6 - amt * 10, cx + hw * 2.6, base + 1);
  ctx.closePath();
  ctx.fillStyle = RGBA('#050201', .9); ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .6); ctx.lineWidth = 1; ctx.stroke();
  glow(cx + hw * .4, base, H * .3, B.a1, .06);
  // the one who has been sitting here
  const fx = W * .31;
  ctx.beginPath(); ctx.ellipse(fx + 12, base, H * .05, H * .016, 0, 0, TAU);
  ctx.fillStyle = RGBA('#000000', .9); ctx.fill();
  Wd.figure(ctx, 'figure', fx, base - 4, H * .17, { alpha: .97, rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.64);
  if (t > 2.4) say(1);
}` },

/* 78 — THE LANTERN SWARM (deep). Boids of light that hold one shape. */
{ n: 78, script: `
let fish = [], lamp = null;
__init = __rs = function () {
  fish = [];
  for (let i = 0; i < 62; i++) fish.push({ x: W * .6 + rnd(90, -90), y: H * .42 + rnd(64, -64), vx: rnd(50, -50), vy: rnd(50, -50) });
  lamp = document.createElement('canvas'); lamp.width = lamp.height = 48;
  const g = lamp.getContext('2d'), rg = g.createRadialGradient(24, 24, 0, 24, 24, 24);
  rg.addColorStop(0, RGBA('#FFFFFF', .95)); rg.addColorStop(.25, RGBA(B.a1, .6)); rg.addColorStop(1, RGBA(B.a1, 0));
  g.fillStyle = rg; g.fillRect(0, 0, 48, 48);
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // kelp on the floor
  for (let i = 0; i < 7; i++) {
    const x = W * (.06 + i * .14), h = H * (.10 + (i % 3) * .05);
    ctx.beginPath(); ctx.moveTo(x, H);
    for (let k = 1; k <= 12; k++) {
      const f = k / 12;
      ctx.lineTo(x + Math.sin(f * 4 + t * .5 + i) * 9 * f, H - h * f);
    }
    ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1.2; ctx.stroke();
  }
  const cx = W * .62 + Math.sin(t * .16) * W * .05, cy = H * .43 + Math.cos(t * .21) * H * .04;
  const rx = W * .145, ry = H * .07, cs = Math.cos(.44), sn = Math.sin(.44);
  for (const b of fish) {
    let ax = 0, ay = 0, mvx = 0, mvy = 0, sx = 0, sy = 0, n = 0;
    for (const o of fish) {
      if (o === b) continue;
      const dx = o.x - b.x, dy = o.y - b.y, d2 = dx * dx + dy * dy;
      if (d2 < 2400 && d2 > 1e-3) {
        n++; mvx += o.vx; mvy += o.vy;
        if (d2 < 380) { const d = Math.sqrt(d2); sx -= dx / d * (1 - d / 19.5) * 120; sy -= dy / d * (1 - d / 19.5) * 120; }
      }
    }
    if (n) { ax += (mvx / n - b.vx) * .9; ay += (mvy / n - b.vy) * .9; }
    ax += sx * 2; ay += sy * 2;
    const lx = (b.x - cx) * cs + (b.y - cy) * sn, ly = -(b.x - cx) * sn + (b.y - cy) * cs;
    const a = Math.atan2(ly / ry, lx / rx);
    const tx = Math.cos(a) * rx, ty = Math.sin(a) * ry;
    ax += (cx + tx * cs - ty * sn - b.x) * 1.7;
    ay += (cy + tx * sn + ty * cs - b.y) * 1.7;
    ax += -(b.y - cy) * .8; ay += (b.x - cx) * .8;
    if (P.moved) {
      const dx = b.x - P.x, dy = b.y - P.y, d = Math.hypot(dx, dy);
      if (d < 130) { ax += dx / (d + 8) * 320 * (1 - d / 130); ay += dy / (d + 8) * 320 * (1 - d / 130); }
    }
    ax += (Math.random() - .5) * 130; ay += (Math.random() - .5) * 130;
    b.vx += ax * dt; b.vy += ay * dt;
    const sp = Math.hypot(b.vx, b.vy), mx = 66;
    if (sp > mx) { b.vx *= mx / sp; b.vy *= mx / sp; }
    b.vx *= .99; b.vy *= .99;
    b.x += b.vx * dt; b.y += b.vy * dt;
  }
  // the web of the one animal
  ctx.lineWidth = .6;
  for (let i = 0; i < fish.length; i++) for (let j = i + 1; j < fish.length; j++) {
    const dx = fish[i].x - fish[j].x, dy = fish[i].y - fish[j].y, d2 = dx * dx + dy * dy;
    if (d2 < 1100) {
      ctx.beginPath(); ctx.moveTo(fish[i].x, fish[i].y); ctx.lineTo(fish[j].x, fish[j].y);
      ctx.strokeStyle = RGBA(B.a1, .22 * (1 - d2 / 1100)); ctx.stroke();
    }
  }
  for (const b of fish) {
    const s = 8 + Math.abs(Math.sin(t * 1.3 + b.x * .01)) * 3;
    ctx.strokeStyle = RGBA(B.a1, .18); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(b.x - b.vx * .16, b.y - b.vy * .16); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.globalAlpha = .9; ctx.drawImage(lamp, b.x - s, b.y - s, s * 2, s * 2); ctx.globalAlpha = 1;
  }
  // the drowned bearer, holding one light of his own out to them
  Wd.figure(ctx, 'figure', W * .19, H * .93, H * .2, { alpha: .95, rimColor: B.a1 });
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(W * .21, H * .80); ctx.lineTo(W * .275, H * .70); ctx.stroke();
  Wd.figure(ctx, 'lantern', W * .275, H * .705, H * .055, { alpha: .9, rimColor: B.a1 });
  glow(W * .275, H * .695, 40, B.a1, .3);
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 79 — THE CARTOGRAPHER OF WINDOWS (bone). A wall of windows, each one a country. */
{ n: 79, script: `
let wins = [];
__init = __rs = function () {
  wins = [];
  const x0 = W * .37, y0 = H * .20, w = W * .105, h = H * .13;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
    wins.push({ x: x0 + c * (w + W * .033), y: y0 + r * (h + H * .052), w, h, i: r * 4 + c, open: 0 });
};
function wavy(x, y, w, amp, ph) {
  ctx.beginPath();
  for (let xx = 0; xx <= w; xx += 5) {
    const yy = y + Math.sin(xx * .09 + ph) * amp;
    xx ? ctx.lineTo(x + xx, yy) : ctx.moveTo(x + xx, yy);
  }
  ctx.stroke();
}
function country(x, y, w, h, k, hot) {
  const hy = y + h * (.54 + (k % 4) * .045), col = hot ? B.a1 : B.ink;
  ctx.fillStyle = RGBA(B.ink, hot ? .04 : .02); ctx.fillRect(x, y, w, h);
  const mx = x + w * (.24 + ((k * 7) % 6) * .09), my = y + h * (.14 + (k % 4) * .045);
  if (k !== 2) { ctx.beginPath(); ctx.arc(mx, my, h * (k === 1 ? .04 : .055), 0, TAU); ctx.fillStyle = RGBA(col, .45); ctx.fill(); }
  ctx.strokeStyle = RGBA(col, .5); ctx.lineWidth = .9;
  ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(x + w, hy); ctx.stroke();
  if (k === 0) { // peaks
    ctx.beginPath(); ctx.moveTo(x, hy);
    for (let i = 0; i < 4; i++) {
      const px = x + (i + .5) / 4 * w, ph = h * (.14 + ((i * 37) % 17) / 17 * .2);
      ctx.lineTo(px - w / 8, hy - ph * .35); ctx.lineTo(px, hy - ph);
      ctx.lineTo(px + w / 8, hy - ph * .3); ctx.lineTo(px + w / 4, hy);
    }
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
    ctx.fillStyle = RGBA(col, .30); ctx.fill(); ctx.stroke();
  } else if (k === 1) { // a sea, with a boat
    for (let i = 1; i <= 6; i++) wavy(x, hy + i * h * .055, w, 1.1, i);
    const bx = x + w * .58, by = hy + h * .04;
    ctx.beginPath(); ctx.moveTo(bx - 5, by); ctx.lineTo(bx + 6, by); ctx.lineTo(bx + 3, by + 2.4); ctx.lineTo(bx - 4, by + 2.4); ctx.closePath(); ctx.fillStyle = RGBA(col, .85); ctx.fill();
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 7); ctx.lineTo(bx + 5, by - 1); ctx.closePath(); ctx.fill();
  } else if (k === 2) { // forest
    for (let i = 0; i < 9; i++) {
      const tx = x + (i + .5) / 9 * w, th = h * (.10 + ((i * 13) % 7) / 7 * .12);
      ctx.beginPath(); ctx.moveTo(tx, hy + 1); ctx.lineTo(tx, hy - th);
      ctx.moveTo(tx - th * .22, hy - th * .45); ctx.lineTo(tx, hy - th); ctx.lineTo(tx + th * .22, hy - th * .45);
      ctx.strokeStyle = RGBA(col, .55); ctx.stroke();
    }
  } else { // a town on its hill
    ctx.beginPath(); ctx.moveTo(x, hy + 2);
    for (let i = 0; i <= 6; i++) {
      const bx = x + (i / 6) * w, bh = h * (.03 + ((i * 29) % 11) / 11 * .13);
      ctx.lineTo(bx, hy - bh); ctx.lineTo(Math.min(x + w, bx + w / 6), hy - bh);
    }
    ctx.lineTo(x + w, hy + 2); ctx.closePath(); ctx.fillStyle = RGBA(col, .22); ctx.fill(); ctx.stroke();
    const tx = x + w * .66;
    ctx.beginPath(); ctx.moveTo(tx, hy); ctx.lineTo(tx, hy - h * .30); ctx.lineTo(tx + 4, hy - h * .34); ctx.lineTo(tx + 4, hy); ctx.stroke();
  }
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h);
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const wallX = W * .315, wallY = H * .13, wallB = H * .78;
  const wall = () => { ctx.beginPath(); ctx.rect(wallX, wallY, W - wallX, wallB - wallY); };
  wall(); ctx.fillStyle = RGBA(B.ink, .03); ctx.fill();
  ctx.save(); wall(); ctx.clip(); ctx.lineWidth = .7;
  for (let y = wallY; y < wallB; y += 8) { ctx.strokeStyle = RGBA(B.ink, .10); ctx.beginPath(); ctx.moveTo(wallX, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = RGBA(B.ink, .07);
  for (let x = wallX; x < W; x += 54) { ctx.beginPath(); ctx.moveTo(x, wallY); ctx.lineTo(x, wallB); ctx.stroke(); }
  ctx.restore();
  wall(); ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wallX, wallY); ctx.lineTo(W, wallY - H * .014); ctx.stroke();
  ctx.strokeRect(W * .63, wallY - H * .055, W * .05, H * .055);
  ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(W * .655 + i, wallY - H * .055);
    ctx.quadraticCurveTo(W * .655 + i + 12, wallY - H * .09, W * .655 + i - 8, wallY - H * .125); ctx.stroke();
  }
  wins.forEach((q) => {
    const at = P.moved ? cl(1 - Math.hypot(P.x - (q.x + q.w / 2), P.y - (q.y + q.h / 2)) / (W * .15), 0, 1) : 0;
    q.open = lerp(q.open, at, .12);
    const k = (Math.floor(t / 6) + q.i * 5) % 4, sc = 1 + q.open * .16;
    ctx.save(); ctx.beginPath(); ctx.rect(q.x, q.y, q.w, q.h); ctx.clip();
    ctx.translate(q.x + q.w / 2, q.y + q.h / 2); ctx.scale(sc, sc); ctx.translate(-(q.x + q.w / 2), -(q.y + q.h / 2));
    country(q.x, q.y, q.w, q.h, k, q.open > .35); ctx.restore();
    if (q.open > .05) glow(q.x + q.w / 2, q.y + q.h / 2, q.w * .9, B.a1, .10 * q.open);
    ctx.strokeStyle = RGBA(B.ink, .9); ctx.lineWidth = 1.5; ctx.strokeRect(q.x - 3, q.y - 3, q.w + 6, q.h + 6);
    ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(q.x + q.w / 2, q.y - 3); ctx.lineTo(q.x + q.w / 2, q.y + q.h + 3);
    const lift = q.open * q.h * .34;
    ctx.moveTo(q.x - 3, q.y + q.h * .55 - lift); ctx.lineTo(q.x + q.w + 3, q.y + q.h * .55 - lift); ctx.stroke();
    ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 3.4; ctx.strokeRect(q.x - 6, q.y - 6, q.w + 12, q.h + 12);
  });
  Wd.figure(ctx, 'figure', W * .17, H * .775, H * .215, { ink: B.ink });
  ctx.strokeStyle = RGBA(B.ink, .75); ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(W * .19, H * .695); ctx.lineTo(W * .225, H * .685); ctx.lineTo(W * .228, H * .655); ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.44);
  if (t > 2.4) say(1);
}` },

/* 80 — THE LAST WARM ROOM (ember). Heat kept in a room by standing in the draught. */
{ n: 80, script: `
let heat = .55, frost = [];
__init = __rs = function () {
  frost = [];
  const wx = W * .66, wy = H * .27, ww = W * .17, wh = H * .28;
  for (let i = 0; i < 9; i++) {
    const side = i % 4, f = ((i * 37) % 100) / 100;
    const x = side < 2 ? wx + f * ww : (side === 2 ? wx : wx + ww);
    const y = side < 2 ? (side ? wy + wh : wy) : wy + f * wh;
    frost.push({ x, y, a: (i * 2.1) % TAU, n: 3 + (i % 3), l: 14 + (i * 13) % 26 });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const floor = H * .80;
  // the room: back wall, beams, skirting
  ctx.fillStyle = RGBA(B.bg, .55); ctx.fillRect(W * .08, H * .12, W * .84, floor - H * .12);
  ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(W * .08, H * .12); ctx.lineTo(W * .08, floor); ctx.moveTo(W * .92, H * .10); ctx.lineTo(W * .92, floor); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(W * .08, H * .12); ctx.lineTo(W * .92, H * .10); ctx.stroke();
  ctx.strokeStyle = RGBA(B.a2, .28); ctx.lineWidth = .8;
  for (let i = 1; i < 6; i++) {
    const x = W * (.08 + i * .14);
    ctx.beginPath(); ctx.moveTo(x, H * .12); ctx.lineTo(x, floor); ctx.stroke();
  }
  // floorboards
  ctx.fillStyle = RGBA('#000000', .45); ctx.fillRect(0, floor, W, H - floor);
  ctx.strokeStyle = RGBA(B.a2, .35);
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.moveTo(W * .5 + (i - 4) * W * .055, floor); ctx.lineTo(W * .5 + (i - 4) * W * .21, H); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(W * .08, floor); ctx.lineTo(W * .92, floor); ctx.stroke();
  // the window: cold, and the frost that keeps arriving
  const wx = W * .66, wy = H * .27, ww = W * .17, wh = H * .28;
  ctx.fillStyle = RGBA('#000000', .85); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = RGBA(B.ink, .5);
  for (let i = 0; i < 9; i++) ctx.fillRect(wx + (i * 31 % ww), wy + (i * 17 % (wh * .5)), 1, 1);
  ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 2; ctx.strokeRect(wx, wy, ww, wh);
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx, wy + wh * .5); ctx.lineTo(wx + ww, wy + wh * .5); ctx.stroke();
  // heat held: pointer anywhere in the room feeds the stove
  const near = P.moved ? cl(1 - Math.hypot(P.x - W * .5, P.y - H * .5) / (W * .36), 0, 1) : .2;
  heat = cl(heat + (near * .5 - .28) * dt, .06, 1);
  const cold = 1 - heat;
  ctx.strokeStyle = RGBA('#FFFFFF', .22 + cold * .4); ctx.lineWidth = .7;
  for (const f of frost) {
    for (let k = 1; k <= f.n; k++) {
      const L = f.l * cold * (k / f.n);
      const a = f.a + k * .9;
      ctx.beginPath(); ctx.moveTo(f.x, f.y);
      ctx.lineTo(f.x + Math.cos(a) * L, f.y + Math.sin(a) * L); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(f.x + Math.cos(a) * L * .6, f.y + Math.sin(a) * L * .6);
      ctx.lineTo(f.x + Math.cos(a + 1) * L * .3 + Math.cos(a) * L * .6, f.y + Math.sin(a + 1) * L * .3 + Math.sin(a) * L * .6); ctx.stroke();
    }
  }
  // the stove
  const sx = W * .19, sy = H * .52, sw = W * .1, sh = floor - sy;
  ctx.fillStyle = RGBA('#000000', .9); ctx.fillRect(sx, sy, sw, sh);
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2; ctx.strokeRect(sx, sy, sw, sh);
  ctx.beginPath(); ctx.rect(sx + sw * .22, sy + sh * .55, sw * .56, sh * .28);
  ctx.fillStyle = RGBA(B.a1, .25 + heat * .6); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx + sw * .5, sy); ctx.lineTo(sx + sw * .5, H * .16); ctx.stroke();
  glow(sx + sw * .5, sy + sh * .68, H * (.12 + heat * .5), B.a1, .10 + heat * .18);
  // the one who refuses: between window and stove, arms crossed
  const fx = W * .47;
  Wd.figure(ctx, 'figure', fx, floor + 2, H * .29, { alpha: .97, rimColor: B.a1 });
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(fx - H * .038, floor - H * .195); ctx.lineTo(fx + H * .038, floor - H * .205); ctx.stroke();
  glow(fx, floor - H * .15, H * .16, B.a1, .04 + heat * .06);
  // the chair, empty, facing the stove
  ctx.strokeStyle = RGBA(B.a2, .65); ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.rect(W * .335, H * .62, W * .055, H * .012);
  ctx.moveTo(W * .335, H * .62); ctx.lineTo(W * .325, floor); ctx.moveTo(W * .39, H * .62); ctx.lineTo(W * .40, floor);
  ctx.moveTo(W * .325, H * .60); ctx.lineTo(W * .325, H * .535); ctx.lineTo(W * .36, H * .532); ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 81 — THE CARTOGRAPHER OF TIDES (deep). A chart whose waterline moves twice a day. */
{ n: 81, script: `
let mask = null, mctx = null, mimg = null;
const LW = 122, LH = 76;
function hgt(u, v) {
  return .5 + .15 * Math.sin(u * 6.2 + .8) * Math.cos(v * 4.4) + .1 * Math.sin(v * 9.4 + u * 3.2)
    + .07 * Math.cos((u - .34) * 15 + (v - .62) * 11) + .05 * Math.sin(u * 17.5 - v * 6.1 + 1.3);
}
__init = __rs = function () {
  mask = document.createElement('canvas'); mask.width = LW; mask.height = LH;
  mctx = mask.getContext('2d'); mimg = mctx.createImageData(LW, LH);
};
function iso(L, cb) {
  const N = 40, M = 26;
  const h = (i, j) => hgt(i / N, j / M);
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    const a = h(i, j), b = h(i + 1, j), c = h(i + 1, j + 1), d = h(i, j + 1);
    const x0 = i / N, x1 = (i + 1) / N, y0 = j / M, y1 = (j + 1) / M;
    const pts = [];
    if ((a > L) !== (b > L)) pts.push([lerp(x0, x1, (L - a) / (b - a)), y0]);
    if ((b > L) !== (c > L)) pts.push([x1, lerp(y0, y1, (L - b) / (c - b))]);
    if ((d > L) !== (c > L)) pts.push([lerp(x0, x1, (L - d) / (c - d)), y1]);
    if ((a > L) !== (d > L)) pts.push([x0, lerp(y0, y1, (L - a) / (d - a))]);
    if (pts.length === 2) cb(pts[0], pts[1]);
    else if (pts.length === 4) {
      if (a > L) { cb(pts[0], pts[3]); cb(pts[1], pts[2]); }
      else { cb(pts[0], pts[1]); cb(pts[2], pts[3]); }
    }
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const x0 = W * .135, y0 = H * .335, x1 = W * .865, y1 = H * .905;
  const sx = (u) => x0 + u * (x1 - x0), sy = (v) => y0 + v * (y1 - y0);
  const L = .5 + .27 * Math.sin(t * TAU / 15 + 2.05);
  // the chart lies on a slab
  ctx.fillStyle = RGBA(B.bg, .92); ctx.fillRect(x0 - 9, y0 - 9, x1 - x0 + 18, y1 - y0 + 18);
  ctx.strokeStyle = RGBA(B.a2, .75); ctx.lineWidth = 1.2; ctx.strokeRect(x0 - 9, y0 - 9, x1 - x0 + 18, y1 - y0 + 18);
  ctx.strokeStyle = RGBA(B.a1, .12); ctx.lineWidth = .7;
  for (let i = 1; i < 10; i++) {
    ctx.beginPath(); ctx.moveTo(sx(i / 10), y0); ctx.lineTo(sx(i / 10), y1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x0, sy(i / 10)); ctx.lineTo(x1, sy(i / 10)); ctx.stroke();
  }
  // the water, as a soft field over the chart
  const d = mimg.data;
  for (let j = 0; j < LH; j++) for (let i = 0; i < LW; i++) {
    const dh = L - hgt(i / (LW - 1), j / (LH - 1)), k = (j * LW + i) * 4;
    d[k] = 60; d[k + 1] = 150; d[k + 2] = 150; d[k + 3] = dh > 0 ? Math.min(220, 10 + dh * 900) : 0;
  }
  mctx.putImageData(mimg, 0, 0);
  ctx.save(); ctx.globalAlpha = .55; ctx.imageSmoothingEnabled = true;
  ctx.drawImage(mask, x0, y0, x1 - x0, y1 - y0); ctx.restore();
  // depth contours
  for (let lv = .32; lv < .76; lv += .055) {
    ctx.beginPath();
    iso(lv, (p, q) => ctx.moveTo(sx(p[0]), sy(p[1])) || ctx.lineTo(sx(q[0]), sy(q[1])));
    ctx.strokeStyle = RGBA(B.a1, .28); ctx.lineWidth = .8; ctx.stroke();
  }
  // the waterline itself, twice a day
  ctx.beginPath();
  iso(L, (p, q) => ctx.moveTo(sx(p[0]), sy(p[1])) || ctx.lineTo(sx(q[0]), sy(q[1])));
  ctx.strokeStyle = RGBA(B.ink, .9); ctx.lineWidth = 1.5; ctx.stroke();
  // the last high-water mark, still wet on the sand
  ctx.beginPath();
  iso(L + .012, (p, q) => ctx.moveTo(sx(p[0]), sy(p[1])) || ctx.lineTo(sx(q[0]), sy(q[1])));
  ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = .8; ctx.stroke();

  // the tide staff at the west edge
  const px = sx(.045), ptop = y0 + H * .06, pbot = y1 - H * .02;
  ctx.strokeStyle = RGBA(B.a2, .9); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(px, ptop); ctx.lineTo(px, pbot); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const yy = lerp(ptop, pbot, i / 8);
    ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + (i % 4 === 0 ? 11 : 6), yy); ctx.stroke();
  }
  const lvl = lerp(ptop, pbot, (L - .2) / .66);
  ctx.beginPath(); ctx.moveTo(px - 5, lvl); ctx.lineTo(px + 5, lvl);
  ctx.strokeStyle = B.a1; ctx.lineWidth = 2.2; ctx.stroke();
  glow(px, lvl, 26, B.a1, .22);
  // a compass rose, bottom right
  const cxx = sx(.9), cyy = sy(.86);
  ctx.beginPath(); ctx.arc(cxx, cyy, 18, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cxx, cyy - 14); ctx.lineTo(cxx + 4, cyy); ctx.lineTo(cxx, cyy + 14); ctx.lineTo(cxx - 4, cyy); ctx.closePath();
  ctx.fillStyle = RGBA(B.a1, .4); ctx.fill();
  // the one who waits for the second tide
  Wd.figure(ctx, 'figure', sx(.30), sy(.06), H * .085, { alpha: .9, rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.6);
  if (t > 2.4) say(1);
}` },

/* 82 — THE HOLLOW TREE (bloom). Rings struck into a sound, and birds leaving. */
{ n: 82, script: `
let birds = [], strikeT = -9, cx = 0, cy = 0, R = 0;
__init = __rs = function () {
  birds = []; strikeT = -9;
  cx = W * .40; cy = H * .62; R = H * .215;
};
function strike(t) {
  if (t - strikeT < 1.2) return;
  strikeT = t;
  for (let i = 0; i < 4; i++)
    birds.push({ x: cx + rnd(30, -10), y: cy - R * .9 - rnd(24, 0), vx: rnd(64, 30), vy: -rnd(30, 8), l: 1 });
}
let nowT = 0;
__pd = function () { strike(nowT); };
function draw(t, dt) {
  nowT = t;
  if (t - strikeT > 3.4 && t > 1.6) strike(t);
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const base = H * .80;
  // two that still stand, off toward the light
  for (let i = 0; i < 2; i++) {
    const x = W * (.78 + i * .12), w = H * (.045 + i * .02);
    ctx.fillStyle = RGBA('#050A04', .92);
    ctx.beginPath();
    ctx.moveTo(x - w, base); ctx.lineTo(x - w * .72, -10);
    ctx.lineTo(x + w * .72, -10); ctx.lineTo(x + w, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = RGBA(B.a1, .26); ctx.lineWidth = 1; ctx.stroke();
  }
  // the stump: a cut face looking at us
  ctx.fillStyle = RGBA('#050A04', .95);
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx - R * .96, base);
  ctx.lineTo(cx + R * .96, base);
  ctx.lineTo(cx + R, cy);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, base, R * .96, R * .10, 0, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, base + 1, R * 1.35, R * .12, 0, 0, TAU);
  ctx.fillStyle = RGBA('#000000', .35); ctx.fill();
  const tau = Math.max(0, t - strikeT);
  const amp = Math.exp(-tau * 2.2) * R * .10 * Math.sin(Math.min(tau * 22, Math.PI));
  // rings, displaced like a struck membrane
  for (let k = 1; k <= 20; k++) {
    const r = k / 20;
    ctx.beginPath();
    for (let a = 0; a <= 72; a++) {
      const th = (a / 72) * TAU;
      const wob = 1 + .045 * Math.sin(th * 3 + r * 9) + .022 * Math.sin(th * 7 - r * 4);
      const disp = amp * Math.sin(th * 2 + r * 7) * r;
      const rr = r * R * wob + disp;
      const X = cx + Math.cos(th) * rr, Y = cy + Math.sin(th) * rr * .93;
      a ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
    }
    ctx.closePath();
    ctx.strokeStyle = RGBA(B.ink, .18 + .35 * (1 - r) + (amp > 2 ? .25 : 0));
    ctx.lineWidth = k % 5 === 0 ? 1.5 : .8;
    ctx.stroke();
  }
  // rings of a trunk that is not there in the middle
  for (let i = 0; i < 26; i++) {
    const th = i / 26 * TAU;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * R * .16, cy + Math.sin(th) * R * .15);
    ctx.lineTo(cx + Math.cos(th) * R * .97, cy + Math.sin(th) * R * .9);
    ctx.strokeStyle = RGBA(B.ink, .10); ctx.lineWidth = .6; ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(cx - R * .03, cy + R * .02, R * .19, R * .17, .3, 0, TAU);
  ctx.fillStyle = RGBA('#020402', .96); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .35); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const th = i * 1.7 + .4;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * R * .12, cy + Math.sin(th) * R * .11);
    ctx.lineTo(cx + Math.cos(th + .1) * R * .5, cy + Math.sin(th + .1) * R * .46);
    ctx.lineTo(cx + Math.cos(th - .06) * R * .96, cy + Math.sin(th - .06) * R * .90); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(cx, cy, R, R * .93, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 3; ctx.stroke();
  glow(cx, cy + R * .1, R * 1.7, B.a1, .05 + (amp > 2 ? .08 : 0));
  // and the answer, going up
  for (let i = birds.length - 1; i >= 0; i--) {
    const b = birds[i];
    b.vx += Math.sin(t * 3 + i) * 30 * dt; b.vy -= 6 * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt * .16;
    if (b.l <= 0) { birds.splice(i, 1); continue; }
    Wd.figure(ctx, 'bird', b.x, b.y, H * .05, { alpha: .85 * b.l, rimColor: B.a1 });
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.68);
  if (t > 2.4) say(1);
}` },

/* 83 — THE WIDOW'S ALPHABET (bone). Each letter sets a shape she has lost. */
{ n: 83, script: `
let glyphs = [], readI = -1;
const KINDS = ['figure', 'tall', 'vessel', 'lantern', 'arch', 'tree', 'bird', 'mountain'];
__init = __rs = function () {
  glyphs = [];
  const cols = 7, rows = 4, x0 = W * .28, y0 = H * .40, cw = W * .083, ch = H * .135;
  for (let i = 0; i < 28; i++) {
    glyphs.push({ x: x0 + (i % cols) * cw, y: y0 + ((i / cols) | 0) * ch, k: KINDS[i % 8], h: 30 + (i * 17) % 9, grow: 0 });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the frame of the portrait that was never made
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.ellipse(W * .60, H * .20, W * .105, H * .125, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .22); ctx.lineWidth = .7;
  ctx.beginPath(); ctx.ellipse(W * .60, H * .20, W * .093, H * .111, 0, 0, TAU); ctx.stroke();
  const near = P.moved ? glyphs.reduce((best, g, i) => {
    const d = Math.hypot(P.x - (g.x + 12), P.y - (g.y - 14));
    return d < best.d ? { d, i } : best;
  }, { d: 46, i: -1 }).i : -1;
  const auto = Math.floor(t / 1.5) % 28;
  glyphs.forEach((g, i) => {
    const want = i === near || i === auto ? 1 : 0;
    g.grow = lerp(g.grow, want, .09);
    const s = g.h * (1 + .1 * g.grow);
    ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = .7;
    ctx.beginPath(); ctx.moveTo(g.x - 6, g.y + 4); ctx.lineTo(g.x + 40, g.y + 4); ctx.stroke();
    Wd.figure(ctx, g.k, g.x + 16, g.y + 2, s, { ink: B.ink, alpha: .35 + .65 * g.grow });
    if (g.grow > .35) glow(g.x + 16, g.y - s * .5, s * 1.4, B.a2, .05 * g.grow);
  });
  // the letter she is reading just now, and the leader back to the empty oval
  const cur = glyphs[near >= 0 ? near : auto];
  if (cur) {
    ctx.strokeStyle = RGBA(B.a2, .6); ctx.lineWidth = .9;
    ctx.beginPath(); ctx.moveTo(cur.x + 16, cur.y - 40); ctx.lineTo(W * .60, H * .33); ctx.stroke();
    ctx.beginPath(); ctx.arc(cur.x + 16, cur.y - 40, 2.4, 0, TAU); ctx.fillStyle = RGBA(B.a2, .7); ctx.fill();
  }
  // her, at the margin, reading left to right
  Wd.figure(ctx, 'figure', W * .135, H * .80, H * .26, { ink: B.ink });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}` },

/* 84 — THE EMBER CARTOGRAPHER (ember). Fire that follows the line, and answers it. */
{ n: 84, script: `
let route = [], back = [], trail = [], sparks = [], head = 0, ret = 0;
__init = __rs = function () {
  route = []; back = []; sparks = []; trail = [];
  for (let i = 0; i <= 90; i++) {
    const f = i / 90, x = W * (.04 + f * .92);
    route.push({ x, y: hillY(x) - 2 });
  }
  for (let i = 0; i <= 48; i++) {
    const f = i / 48, x = W * (.96 - f * .86);
    back.push({ x, y: hillY(x) - 4 - Math.sin(f * 11) * 6 });
  }
};
function hillY(x) {
  const u = x / W;
  return H * (.80 - .17 * smooth(.02, .30, u) - .09 * Math.sin(u * 5.1) - .05 * Math.sin(u * 11.3 + 1) + .10 * smooth(.72, 1, u));
}
__pm = function () { trail.push({ x: P.x, y: P.y, l: 1 }); if (trail.length > 90) trail.shift(); };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the valley he is drawing on
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, hillY(x));
  ctx.lineTo(W, H); ctx.closePath();
  ctx.fillStyle = RGBA(B.a2, .22); ctx.fill();
  ctx.fillStyle = RGBA('#000000', .45); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.2; ctx.stroke();
  const adv = cl((t - .5) * .20, 0, 1);
  head = adv * (route.length - 1);
  ret = cl((t - 2.9) * .34, 0, 1) * (back.length - 1);
  // the line as it was drawn, before the fire
  ctx.beginPath();
  route.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = 1; ctx.stroke();
  // the burned line
  ctx.beginPath();
  for (let i = 0; i < Math.floor(head); i++) i ? ctx.lineTo(route[i].x, route[i].y) : ctx.moveTo(route[i].x, route[i].y);
  ctx.strokeStyle = RGBA(B.a2, .9); ctx.lineWidth = 3.4; ctx.stroke();
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1; ctx.stroke();
  // the return, drawn in fire
  if (ret > 1) {
    ctx.beginPath();
    for (let i = 0; i < Math.floor(ret); i++) i ? ctx.lineTo(back[i].x, back[i].y) : ctx.moveTo(back[i].x, back[i].y);
    ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.6; ctx.stroke();
  }
  // the burned stretch keeps a low flame
  for (let i = 2; i < Math.floor(head); i += 5) {
    const p = route[i], fl = .5 + .5 * Math.sin(t * 7 + i * 1.7);
    ctx.beginPath();
    ctx.moveTo(p.x - 2.4, p.y);
    ctx.quadraticCurveTo(p.x - 1, p.y - 5 - fl * 7, p.x + .4, p.y - 11 - fl * 9);
    ctx.quadraticCurveTo(p.x + 1.6, p.y - 5, p.x + 2.4, p.y);
    ctx.fillStyle = RGBA(B.a1, .22 + .25 * fl); ctx.fill();
  }
  const h = route[Math.min(route.length - 1, Math.floor(head))];
  glow(h.x, h.y, 48, B.a1, .5);
  glow(h.x, h.y, 130, B.a1, .06);
  if (Math.random() < .8) sparks.push({ x: h.x + rnd(6, -6), y: h.y, vx: rnd(26, -8), vy: -rnd(34, 8), l: 1, r: .6 + Math.random() * 1.6 });
  const rh = back[Math.min(back.length - 1, Math.floor(ret))];
  if (ret > 1) glow(rh.x, rh.y, 30, B.a1, .4);
  // her trail, still alight
  for (let i = trail.length - 1; i >= 0; i--) {
    const q = trail[i]; q.l -= dt * .45;
    if (q.l <= 0) { trail.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(q.x, q.y, 1.6 * q.l + .4, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .5 * q.l); ctx.fill();
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.vy -= 12 * dt; s.vx += Math.sin(t * 2 + s.y * .03) * 14 * dt;
    s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt * .55;
    if (s.l <= 0) { sparks.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r * s.l, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .7 * s.l); ctx.fill();
  }
  // the cartographer, small, at the end of what he drew
  Wd.figure(ctx, 'figure', W * .16, H * .795, H * .19, { alpha: .96, rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.66);
  if (t > 2.4) say(1);
}` },

/* 85 — THE QUARRY OF CLOUDS (glass). Weather cut into blocks and carried off. */
{ n: 85, script: `
let cut = [], lifted = [], nextT = 0, order = [];
__init = __rs = function () {
  cut = []; lifted = []; nextT = 0; order = [];
  for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) order.push({ i, j, k, t: -1 });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const ox = W * .34, oy = H * .60, u = H * .115, uz = H * .085;
  const P3 = (i, j, k) => [ox + (i - j) * u, oy + (i + j) * u * .52 - k * uz];
  const gone = (i, j, k) => order.find((b) => b.i === i && b.j === j && b.k === k).t;
  // the bench it is cut from
  ctx.fillStyle = RGBA(B.ink, .06); ctx.fillRect(0, H * .80, W, H * .2);
  ctx.strokeStyle = RGBA(B.ink, .25); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H * .80); ctx.lineTo(W, H * .80); ctx.stroke();
  if (t > nextT && order.some((b) => b.t < 0)) {
    const pick = order.find((b) => b.t < 0);
    pick.t = t; nextT = t + 1.15;
    lifted.push({ i: pick.i, j: pick.j, k: pick.k, t0: t });
  }
  if (!order.some((b) => b.t < 0) && t - nextT > 6) {
    order.forEach((b) => (b.t = -1));
  }
  // blocks, far to near
  const blocks = order.filter((b) => b.t < 0).sort((a, b) => (a.i + a.j + a.k) - (b.i + b.j + b.k));
  for (const b of blocks) {
    const near = P.moved ? Math.hypot(P.x - (P3(b.i, b.j, b.k)[0]), P.y - (P3(b.i, b.j, b.k)[1])) : 999;
    const hot = near < u * .9;
    const [x, y] = P3(b.i, b.j, b.k);
    ctx.beginPath();
    ctx.moveTo(x, y - uz); // top face
    ctx.lineTo(x + u, y + u * .52 - uz); ctx.lineTo(x, y + u * 1.04 - uz); ctx.lineTo(x - u, y + u * .52 - uz);
    ctx.closePath();
    ctx.fillStyle = RGBA('#FFFFFF', hot ? .98 : .9); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, hot ? .7 : .34); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - u, y + u * .52 - uz); ctx.lineTo(x - u, y + u * .52); ctx.lineTo(x, y + u * 1.04); ctx.lineTo(x, y + u * 1.04 - uz); ctx.closePath();
    ctx.fillStyle = RGBA(B.ink, .2); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + u, y + u * .52 - uz); ctx.lineTo(x + u, y + u * .52); ctx.lineTo(x, y + u * 1.04); ctx.closePath();
    ctx.fillStyle = RGBA(B.a1, .07); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .24); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    glow(x, y + u * .1 - uz, u * .9, '#FFFFFF', .30); ctx.restore();
  }
  // lifted blocks, drifting off toward the open sky
  for (let i = lifted.length - 1; i >= 0; i--) {
    const b = lifted[i], age = t - b.t0;
    if (age > 5) { lifted.splice(i, 1); continue; }
    const [bx, by] = P3(b.i, b.j, b.k);
    const x = bx + age * W * .085, y = by - age * H * .125 - age * age * H * .012;
    const a = 1 - age / 5;
    ctx.beginPath();
    ctx.moveTo(x, y - uz); ctx.lineTo(x + u, y + u * .52 - uz); ctx.lineTo(x, y + u * 1.04 - uz); ctx.lineTo(x - u, y + u * .52 - uz);
    ctx.closePath();
    ctx.fillStyle = RGBA('#FFFFFF', .8 * a); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .3 * a); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - u, y + u * .52 - uz); ctx.lineTo(x - u, y + u * .52); ctx.lineTo(x, y + u * 1.04); ctx.closePath();
    ctx.fillStyle = RGBA(B.ink, .1 * a); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - uz - (H * .12)); ctx.lineTo(x, y - uz - 6);
    ctx.strokeStyle = RGBA(B.ink, .25 * a); ctx.lineWidth = .8; ctx.stroke();
    ctx.beginPath(); ctx.arc(x + u, y + u * .52 - uz * .5, 1.6, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .5 * a); ctx.fill();
  }
  // empty sockets on the bench where blocks have gone
  for (const b of order) if (b.t > 0) {
    const [x, y] = P3(b.i, b.j, b.k);
    ctx.beginPath();
    ctx.moveTo(x, y - uz); ctx.lineTo(x + u, y + u * .52 - uz); ctx.lineTo(x, y + u * 1.04 - uz); ctx.lineTo(x - u, y + u * .52 - uz);
    ctx.closePath(); ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = .7; ctx.stroke();
  }
  // the quarryman, at the cut
  Wd.figure(ctx, 'figure', W * .83, H * .80, H * .17, { ink: B.ink });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.5);
  if (t > 2.4) say(1);
}` },

/* 86 — THE CARTOGRAPHER OF ABSENCE (night). A hole in the stars, surveyed before the figure. */
{ n: 86, script: `
let voidF = null, dust = [];
__init = __rs = function () {
  voidF = { x: W * .58, y: H * .30, s: H * .34, rev: 0, born: 0 };
  dust = [];
  for (let i = 0; i < 460; i++) dust.push({ x: rnd(W), y: rnd(H * .70), r: .3 + rnd(1.1), p: rnd(TAU) });
};
function inside(pts, x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const v = voidF;
  let tx = W * .58 + Math.sin(t * .13) * W * .13, ty = H * .32 + Math.cos(t * .1) * H * .07;
  if (P.moved) { tx = lerp(tx, P.x, .35); ty = lerp(ty, P.y - v.s * .4, .35); }
  v.x = lerp(v.x, tx, .03); v.y = lerp(v.y, ty, .03);
  v.rev = cl((t - v.born) / 4, 0, 1);
  const pts = shape('figure', v.x, v.y + v.s * .62, v.s);
  // the absence: a person-shaped hole with no stars in it
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = RGBA(B.bg, .995); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = RGBA(B.bg, .6); ctx.fillRect(v.x - v.s, v.y - v.s, v.s * 2, v.s * 1.8);
  ctx.restore();
  // the sky's grain, everywhere she has not already drawn it
  for (const d of dust) {
    if (inside(pts, d.x, d.y)) continue;
    const a = .12 + .3 * (Math.sin(t * .9 + d.p) * .5 + .5);
    ctx.fillStyle = RGBA(B.ink, a); ctx.fillRect(d.x, d.y, d.r, d.r);
  }
  // the survey that came first
  ctx.strokeStyle = RGBA(B.a2, .12 + .34 * v.rev); ctx.lineWidth = 1;
  ctx.stroke();
  ctx.strokeStyle = RGBA(B.a2, .3 * v.rev); ctx.lineWidth = .7;
  const bx = v.x - v.s * .3, by = v.y - v.s * .02;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
    const x = v.x + sx * v.s * .26, y = v.y + v.s * .28 + sy * v.s * .40;
    ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
    ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
  });
  for (let k = 1; k < 6; k++) {
    const y = v.y + v.s * .62 - (v.s * .5) * (k / 6);
    ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx + v.s * .58, y);
    ctx.strokeStyle = RGBA(B.a2, .09 * v.rev); ctx.stroke();
  }
  // a hairline of the thing that will stand here
  if (v.rev > .55) {
    ctx.beginPath();
    for (let i = 0; i <= 8; i++) {
      const path = pts.slice(0, 1 + Math.floor(pts.length * cl((v.rev - .55) / .45, 0, 1) * (i / 8)));
      if (path.length < 2) continue;
      ctx.moveTo(path[0][0], path[0][1]);
      path.slice(1).forEach(([x, y]) => ctx.lineTo(x, y));
    }
    ctx.strokeStyle = RGBA(B.ink, .34 * v.rev); ctx.lineWidth = 1.1; ctx.stroke();
  }
  glow(v.x, v.y + v.s * .3, v.s * .9, B.a2, .05);
  // the one who surveys, tiny, at the shore
  Wd.figure(ctx, 'figure', W * .20, H * .72, H * .13, { alpha: .9, rimColor: B.a2 });
  glow(W * .20, H * .72 - H * .09, 18, B.a1, .14);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.8);
  if (t > 2.4) say(1);
}` },

/* 87 — THE TIN SEA (static). A metal plane that ripples only when it must. */
{ n: 87, script: `
let gw = 44, gh = 18, hg = null, vg = null, dropT = 0, rings = [];
__init = __rs = function () {
  gw = 44; gh = 18;
  hg = new Float32Array(gw * gh); vg = new Float32Array(gw * gh); dropT = 0; rings = [];
};
function drop(i, j, k) {
  for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
    const ii = i + di, jj = j + dj;
    if (ii < 0 || jj < 0 || ii >= gw || jj >= gh) continue;
    vg[jj * gw + ii] -= k * (di === 0 && dj === 0 ? 1 : .45);
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const hy = H * .575, yb = H * 1.06, step = Math.min(dt, .03);
  // the sheet, laid from the horizon to our feet
  ctx.fillStyle = RGBA(B.bg, .86); ctx.fillRect(0, hy, W, H - hy);
  ctx.fillStyle = RGBA('#000000', .28); ctx.fillRect(0, H * .82, W, H * .18);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    const k = j * gw + i;
    const l = hg[i > 0 ? k - 1 : k], r = hg[i < gw - 1 ? k + 1 : k];
    const u = hg[j > 0 ? k - gw : k], d = hg[j < gh - 1 ? k + gw : k];
    vg[k] += ((l + r + u + d - 4 * hg[k]) * 46 - vg[k] * 7.5) * step;
  }
  for (let k = 0; k < hg.length; k++) hg[k] += vg[k] * step;
  if (t - dropT > .42) { // something falls on it, and the tin remembers
    dropT = t;
    drop(3 + Math.floor(Math.random() * (gw - 6)), 5 + Math.floor(Math.random() * 11), 30);
  }
  if (P.moved) {
    const i = cl(Math.round((P.x / W) * (gw - 1)), 0, gw - 1);
    const j = cl(Math.round(Math.pow(cl((P.y - hy) / (yb - hy), 0, 1), .6) * (gh - 1)), 0, gh - 1);
    drop(i, j, Math.min(9, 1.5 + Math.hypot(P.vx, P.vy) * .08));
  }
  const sx = (i, j) => W * .5 + (i / (gw - 1) - .5) * W * (.55 + 1.25 * Math.pow(j / (gh - 1), 1.5));
  const sy = (j) => lerp(hy, yb, Math.pow(j / (gh - 1), 1.75));
  const lift = (i, j) => hg[j * gw + i] * H * .55;
  // a post at the verge, and a line out to the boat
  const px = W * .13, pTop = H * .52;
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(px, H * .88); ctx.lineTo(px, pTop); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(px, pTop + 6);
  ctx.quadraticCurveTo(W * .45, H * .55, W * .72, hy + 3); ctx.stroke();
  // the far edge, joint and all
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  Wd.figure(ctx, 'vessel', W * .72, hy + 2, H * .085, { color: B.a1, alpha: .55 });
  // rows, then the wires that cross them
  for (let j = 0; j < gh; j++) {
    ctx.beginPath();
    for (let i = 0; i < gw; i++) {
      const x = sx(i, j), y = sy(j) - lift(i, j);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    const hb = Math.abs(hg[j * gw + 14]);
    ctx.strokeStyle = RGBA(B.a1, .16 + Math.min(.6, hb * .22));
    ctx.lineWidth = j > 12 ? 1 : .7; ctx.stroke();
  }
  for (let i = 0; i < gw; i++) {
    ctx.beginPath();
    for (let j = 0; j < gh; j++) {
      const x = sx(i, j), y = sy(j) - lift(i, j);
      j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = RGBA(B.a1, .12); ctx.lineWidth = .65; ctx.stroke();
  }
  // the crests catch the phosphor
  for (let j = 1; j < gh - 1; j++) for (let i = 1; i < gw - 1; i++) {
    const h = hg[j * gw + i];
    if (h > 1) {
      ctx.beginPath();
      ctx.arc(sx(i, j), sy(j) - h * H * .55, 1 + h * .45, 0, TAU);
      ctx.fillStyle = RGBA(B.a1, Math.min(.75, h * .22)); ctx.fill();
    }
  }
  // a boy on the post, watching the water think
  Wd.figure(ctx, 'figure', px + 12, H * .88, H * .13, { color: B.a1, alpha: .55 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 88 — THE NINTH LANTERN (cosmos). Eight go out; the last becomes a sun. */
{ n: 88, script: `
let lamps = [], sunT = 3.0;
function limbY(x) {
  const cy = H * 1.32, r = H * .78, dx = x - W * .5;
  return cy - Math.sqrt(Math.max(1, r * r - dx * dx));
}
__init = __rs = function () {
  lamps = [];
  for (let i = 0; i < 8; i++) {
    const x = W * (.14 + i * .088);
    lamps.push({ x, y: limbY(x) + 2, die: .9 + i * .3 });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const nx = W * .855, ny = limbY(nx);
  // the last one, coming up
  const ig = smooth(sunT, sunT + 2.6, t), grow = smooth(sunT + 1, sunT + 9, t);
  const R = H * (.035 + .08 * grow) * (ig > 0 ? 1 : 0);
  if (ig > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    glow(nx, ny - H * .16, H * (.2 + .9 * grow), B.a1, .12 + .16 * grow);
    glow(nx, ny - H * .16, R * 3.2, B.a1, .30);
    ctx.restore();
    ctx.beginPath(); ctx.arc(nx, ny - H * .16, R, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .45 + .5 * ig); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .5 * ig); ctx.lineWidth = 1; ctx.stroke();
    // and its light lying on the plain
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.beginPath(); ctx.ellipse(nx, ny + H * .02, R * 4.5, R * 1.1, 0, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .07 * ig); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = RGBA(B.a1, .5 * ig); ctx.lineWidth = 1;
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * TAU, r0 = R * 1.3, r1 = R * (1.7 + .4 * Math.sin(t * 1.4 + i));
      ctx.beginPath(); ctx.moveTo(nx + Math.cos(a) * r0, ny - H * .16 + Math.sin(a) * r0);
      ctx.lineTo(nx + Math.cos(a) * r1, ny - H * .16 + Math.sin(a) * r1); ctx.stroke();
    }
  }
  // the eight, going out one after the other
  lamps.forEach((L, i) => {
    const near = P.moved ? cl(1 - Math.hypot(P.x - L.x, P.y - L.y) / (W * .09), 0, 1) : 0;
    const lit = (t < L.die || near > .5) ? 1 : cl(1 - (t - L.die) * 1.6, 0, 1);
    ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L.x, L.y); ctx.lineTo(L.x, L.y - H * .085); ctx.stroke();
    if (lit > .05) {
      glow(L.x, L.y - H * .095, H * .085, B.a1, .3 * lit);
      Wd.figure(ctx, 'lantern', L.x, L.y - H * .075, H * .05, { alpha: .55 + .45 * lit, rimColor: B.a1 });
    } else {
      ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(L.x - 1, L.y - H * .09);
      ctx.quadraticCurveTo(L.x - 6, L.y - H * .13, L.x + 2, L.y - H * .17); ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(L.x, L.y + 1, H * .035, H * .007, 0, 0, TAU);
    ctx.fillStyle = RGBA('#000000', .5); ctx.fill();
  });
  Wd.figure(ctx, 'tall', nx, ny + 2, H * .045, { color: B.a1, alpha: .5 });
  // the watcher on the limb, looking the other way
  Wd.figure(ctx, 'figure', W * .30, limbY(W * .30) + 2, H * .08, { alpha: .9, rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 89 — THE CARTOGRAPHER OF HANDS (bone). Every map is a palm, and the palm is a country. */
{ n: 89, script: `
let rivers = [], boat = 0, ink = [];
function cap(x1, y1, x2, y2, r) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.arc(x1, y1, r, a + Math.PI / 2, a - Math.PI / 2);
  ctx.arc(x2, y2, r, a - Math.PI / 2, a + Math.PI / 2);
  ctx.closePath();
}
__init = __rs = function () {
  ink = [];
  const hx = W * .38, hy = H * .34, S = H * .30;
  rivers = [];
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const f = i / 40;
      pts.push({
        x: hx + S * ((k - 1) * .13 - .22 + f * .44) + Math.sin(f * 6.5 + k * 2.1) * S * .05,
        y: hy + S * (.44 - k * .17 - f * (.30 - k * .06)) + Math.cos(f * 5 + k) * S * .03,
      });
    }
    rivers.push(pts);
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const hx = W * .38, hy = H * .34, S = H * .30;
  // the sheet, ruled
  ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = .8;
  ctx.beginPath(); ctx.moveTo(W * .05, H * .90); ctx.lineTo(W * .95, H * .90); ctx.stroke();
  for (let i = 0; i <= 30; i++) {
    const x = lerp(W * .05, W * .95, i / 30);
    ctx.beginPath(); ctx.moveTo(x, H * .90); ctx.lineTo(x, H * .90 + (i % 5 ? 3 : 6)); ctx.stroke();
  }
  // the palm
  ctx.fillStyle = RGBA(B.ink, .04); ctx.strokeStyle = RGBA(B.ink, .85); ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(hx - S * .26, hy + S * .62);
  ctx.quadraticCurveTo(hx - S * .35, hy + S * .10, hx - S * .31, hy - S * .40);
  ctx.quadraticCurveTo(hx, hy - S * .52, hx + S * .30, hy - S * .40);
  ctx.quadraticCurveTo(hx + S * .35, hy + S * .10, hx + S * .26, hy + S * .62);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  const fingers = [[-.20, -1.06, .050], [-.06, -1.17, .052], [.085, -1.09, .050], [.215, -.93, .043]];
  for (const [fx, fy, r] of fingers) {
    cap(hx + fx * S * .9, hy - S * .40, hx + fx * S * 1.12, hy + fy * S, r * S);
    ctx.fill(); ctx.stroke();
    for (let k = 1; k <= 2; k++) { // knuckles
      const x = hx + fx * S * (1.05 + k * .03), y = lerp(hy - S * .44, hy + fy * S, k / 3);
      ctx.beginPath(); ctx.moveTo(x - S * .032, y); ctx.quadraticCurveTo(x, y + S * .014, x + S * .032, y); ctx.stroke();
    }
  }
  cap(hx - S * .27, hy + S * .16, hx - S * .55, hy - S * .16, S * .062);
  ctx.fill(); ctx.stroke();
  // the lines of the hand, as rivers with their deltas
  rivers.forEach((pts, k) => {
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = k === 1 ? 2.2 : 1.5; ctx.stroke();
    for (let i = 5; i < pts.length - 4; i += 7) {
      const p = pts[i], q = pts[i + 1], a = Math.atan2(q.y - p.y, q.x - p.x) + (i % 2 ? 1.1 : -1.1);
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      ctx.quadraticCurveTo(p.x + Math.cos(a) * S * .07, p.y + Math.sin(a) * S * .07,
        p.x + Math.cos(a + .3) * S * .12, p.y + Math.sin(a + .3) * S * .12);
      ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = .8; ctx.stroke();
    }
  });
  // a boat, going down the middle river
  boat = ((t * .11) % 1 + 1) % 1;
  const bp = rivers[1][cl(Math.floor(boat * 40), 0, 40)];
  ctx.beginPath(); ctx.moveTo(bp.x - 5, bp.y); ctx.lineTo(bp.x + 5, bp.y); ctx.lineTo(bp.x + 3, bp.y + 2.6); ctx.lineTo(bp.x - 3, bp.y + 2.6);
  ctx.closePath(); ctx.fillStyle = RGBA(B.ink, .9); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bp.x - 22, bp.y + 1); ctx.lineTo(bp.x - 7, bp.y + 1);
  ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = .8; ctx.stroke();
  // her river, drying into the page
  for (let i = ink.length - 1; i >= 0; i--) { ink[i].l -= dt * .16; if (ink[i].l <= 0) ink.splice(i, 1); }
  ctx.beginPath(); ink.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  ctx.strokeStyle = RGBA(B.a2, .7); ctx.lineWidth = 1.3; ctx.stroke();
  // the compass at the wrist
  const cxx = hx, cyy = hy + S * .80;
  ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cxx, cyy, S * .075, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cxx, cyy - S * .06); ctx.lineTo(cxx + 3.2, cyy + S * .02); ctx.lineTo(cxx, cyy + S * .06); ctx.lineTo(cxx - 3.2, cyy + S * .02);
  ctx.closePath(); ctx.fillStyle = RGBA(B.a2, .85); ctx.fill();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}
__pm = function () { ink.push({ x: P.x, y: P.y, l: 1 }); if (ink.length > 260) ink.shift(); };` },

/* 90 — THE HOLLOW HARVEST (bloom). A field cut to nothing, and a tally that goes up. */
{ n: 90, script: `
let field = [], cutN = 0, front = 0;
__init = __rs = function () {
  field = []; cutN = 0; front = W * .98;
  for (let i = 0; i < 420; i++) {
    const y = H * (.775 + Math.pow(rnd(), .7) * .185);
    field.push({ x: rnd(W * 1.04, -W * .02), y, h: H * (.07 + rnd(.15)) * (.7 + (y - H * .775) * 1.6), lean: rnd(.4, -.4), cut: 0 });
  }
  field.sort((a, b) => a.y - b.y);
};
function cut(x, r) {
  for (const s of field) if (!s.cut && Math.abs(s.x - x) < r) { s.cut = 1; cutN++; }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the hedge at the far edge of the field
  ctx.fillStyle = RGBA('#050A04', .8);
  ctx.beginPath(); ctx.moveTo(0, H * .79);
  for (let x = 0; x <= W; x += 12) ctx.lineTo(x, H * .79 - 8 - Math.sin(x * .04) * 4 - Math.sin(x * .13) * 3);
  ctx.lineTo(W, H * .79); ctx.closePath(); ctx.fill();
  for (const s of field) {
    const sc = .55 + (s.y - H * .775) * 2.2;
    if (s.cut) {
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + s.lean * 2, s.y - s.h * .12);
      ctx.strokeStyle = RGBA(B.a1, .42); ctx.lineWidth = 1 * sc; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s.x, s.y - 1); ctx.lineTo(s.x + 9 * sc, s.y - 1.5 + s.lean * 2);
      ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = .9 * sc; ctx.stroke();
      continue;
    }
    ctx.beginPath(); ctx.moveTo(s.x, s.y);
    ctx.quadraticCurveTo(s.x + s.lean * 9, s.y - s.h * .55, s.x + s.lean * 18, s.y - s.h);
    ctx.strokeStyle = RGBA(B.a1, .62); ctx.lineWidth = 1.1 * sc; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x + s.lean * 18, s.y - s.h);
    ctx.lineTo(s.x + s.lean * 18 - 3.5 * sc, s.y - s.h - 5 * sc);
    ctx.moveTo(s.x + s.lean * 18, s.y - s.h);
    ctx.lineTo(s.x + s.lean * 18 + 3.5 * sc, s.y - s.h - 4 * sc);
    ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = .9 * sc; ctx.stroke();
  }
  // the blade going through the last of it
  front = lerp(front, W * .42, .011);
  const fx = P.down ? P.x : front, fy = P.down ? P.y : H * .855;
  cut(fx + 12, H * .045);
  ctx.beginPath(); ctx.arc(fx - 30, fy + 10, H * .20, -1.75, -.15);
  ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.8; ctx.stroke();
  Wd.figure(ctx, 'figure', fx + 26, fy + 16, H * .19, { alpha: .95, rimColor: B.a1 });
  ctx.beginPath(); ctx.moveTo(fx + 14, fy + 4); ctx.lineTo(fx - 2, fy - H * .02);
  ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = 1.4; ctx.stroke();
  // the tally, cut into a post at the verge
  const px = W * .085, ptop = H * .26, pbot = H * .90;
  ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = 3.2;
  ctx.beginPath(); ctx.moveTo(px, ptop); ctx.lineTo(px, pbot); ctx.stroke();
  const groups = Math.min(24, Math.floor(cutN / 8));
  for (let g = 0; g < groups; g++) {
    const gx = px + 13 + (g % 2) * 15, gy = pbot - 16 - Math.floor(g / 2) * 24;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath(); ctx.moveTo(gx + k * 3.2, gy); ctx.lineTo(gx + k * 3.2 + 1, gy - 15);
      ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.2; ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(gx - 3, gy - 2); ctx.lineTo(gx + 14, gy - 13);
    ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.2; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66);
  if (t > 2.4) say(1);
}` },

/* 91 — THE CARTOGRAPHER OF SMALL DEATHS (night). Marks that go out one at a time. */
{ n: 91, script: `
let marks = [], lamp = { x: 0, y: 0, init: 0 };
__init = __rs = function () {
  marks = [];
  let idx = 0;
  for (let r = 0; r < 3; r++) {
    const n = 22 - r * 4, y = H * (.735 + r * .062);
    for (let j = 0; j < n; j++) {
      marks.push({
        x: W * (.04 + (j + .5) / n * .92) + rnd(7, -7),
        y: y + rnd(4, -4), h: 5 + r * 2.2 + rnd(2),
        dead: .7 + idx++ * .115, w: rnd(.8, -.8), r,
      });
    }
  }
  marks.sort((a, b) => a.dead - b.dead);
  lamp = { x: 0, y: 0, init: 0 };
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const hy = H * .72;
  // the bank the graves stand on
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 10) ctx.lineTo(x, H * .735 + Math.sin(x * .006) * 10 + Math.pow(x / W, 1.6) * H * .05);
  ctx.lineTo(W, H); ctx.closePath();
  ctx.fillStyle = RGBA('#000000', .55); ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1; ctx.stroke();
  // the village that keeps the count
  for (let i = 0; i < 5; i++) {
    const x = W * (.58 + i * .085), w = W * (.062 - i * .005), h = H * (.07 - i * .006), y = hy + 2;
    ctx.fillStyle = RGBA('#000000', .95);
    ctx.beginPath(); ctx.rect(x, y - h, w, h);
    ctx.moveTo(x - 4, y - h); ctx.lineTo(x + w * .5, y - h - h * .55); ctx.lineTo(x + w + 4, y - h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = .9;
    ctx.beginPath(); ctx.moveTo(x - 4, y - h); ctx.lineTo(x + w * .5, y - h - h * .55); ctx.lineTo(x + w + 4, y - h); ctx.stroke();
    if (i !== 3) { ctx.fillStyle = RGBA(B.a1, .4); ctx.fillRect(x + w * .3, y - h * .62, w * .2, h * .24); }
  }
  // the wall along the lane
  ctx.strokeStyle = RGBA(B.a2, .28); ctx.lineWidth = 1;
  for (let x = 0; x < W * .42; x += 7) {
    ctx.beginPath(); ctx.moveTo(x, hy + 3); ctx.lineTo(x + 3, hy - 4); ctx.stroke();
  }
  let tx = W * .5, ty = H * .76;
  marks.forEach((m) => {
    const life = cl((m.dead - t) / .55, 0, 1);
    if (life > 0) {
      ctx.beginPath();
      ctx.moveTo(m.x - 2.4, m.y); ctx.lineTo(m.x - 2.4, m.y - m.h);
      ctx.quadraticCurveTo(m.x + m.w * 2, m.y - m.h - 2.4, m.x + 2.4 + m.w * 2, m.y - m.h);
      ctx.lineTo(m.x + 2.4 + m.w * 2, m.y);
      ctx.fillStyle = RGBA('#000000', .9); ctx.fill();
      ctx.strokeStyle = RGBA(B.ink, .2 + .55 * life); ctx.lineWidth = .9; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(m.x + m.w * 2, m.y - m.h * .55); ctx.lineTo(m.x + 2.4 + m.w * 2, m.y - m.h * .55);
      ctx.stroke();
    } else {
      ctx.strokeStyle = RGBA(B.a2, .42); ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(m.x - 2.2, m.y - 2); ctx.lineTo(m.x + 2.2, m.y + 2);
      ctx.moveTo(m.x + 2.2, m.y - 2); ctx.lineTo(m.x - 2.2, m.y + 2); ctx.stroke();
    }
    if (Math.abs(m.dead - t) < .8) { tx = m.x; ty = m.y - m.h; }
  });
  if (!lamp.init) { lamp.x = tx; lamp.y = ty; lamp.init = 1; }
  lamp.x = lerp(lamp.x, tx, .07); lamp.y = lerp(lamp.y, ty, .07);
  glow(lamp.x, lamp.y + 4, 52, B.a1, .26);
  glow(lamp.x, lamp.y + 4, 150, B.a1, .05);
  Wd.figure(ctx, 'figure', lamp.x + 15, lamp.y + 22, H * .105, { alpha: .95, rimColor: B.a1 });
  ctx.beginPath(); ctx.arc(lamp.x + 6, lamp.y + 14, 1.8, 0, TAU);
  ctx.fillStyle = RGBA(B.ink, .9); ctx.fill();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.8);
  if (t > 2.4) say(1);
}` },

/* 92 — THE SALT SHEPHERD (glass). Crystal shards that flock with the wind in your hand. */
{ n: 92, script: `
let shards = [], herd = { x: 0, y: 0 };
__init = __rs = function () {
  shards = [];
  for (let i = 0; i < 110; i++)
    shards.push({ x: W * .55 + rnd(150, -150), y: H * .62 + rnd(70, -70), vx: rnd(20, -20), vy: rnd(7, -7), a: rnd(TAU), s: 3.6 + rnd(5.2) });
  herd = { x: W * .56, y: H * .64 };
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  herd.x = W * .56 + Math.sin(t * .18) * W * .1;
  herd.y = H * .63 + Math.cos(t * .13) * H * .04;
  for (const s of shards) {
    let ax = (herd.x - s.x) * .22, ay = (herd.y - s.y) * .3;
    let mvx = 0, mvy = 0, n = 0;
    for (const o of shards) {
      if (o === s) continue;
      const dx = o.x - s.x, dy = o.y - s.y, d2 = dx * dx + dy * dy;
      if (d2 < 1600 && d2 > .1) { n++; mvx += o.vx; mvy += o.vy; if (d2 < 200) { const d = Math.sqrt(d2); ax -= dx / d * 120; ay -= dy / d * 120; } }
    }
    if (n) { ax += (mvx / n - s.vx) * 1.2; ay += (mvy / n - s.vy) * 1.2; }
    if (P.moved) {
      const dx = s.x - P.x, dy = s.y - P.y, d = Math.hypot(dx, dy);
      if (d < 170) { ax += dx / (d + 10) * 300 * (1 - d / 170); ay += dy / (d + 10) * 300 * (1 - d / 170); }
      ax += P.vx * .35 * Math.exp(-d / 200); ay += P.vy * .35 * Math.exp(-d / 200);
    }
    s.vx += ax * dt; s.vy += ay * dt;
    const sp = Math.hypot(s.vx, s.vy), mx = 46;
    if (sp > mx) { s.vx *= mx / sp; s.vy *= mx / sp; }
    s.vx *= .96; s.vy *= .96;
    s.x += s.vx * dt; s.y += s.vy * dt;
    s.a += (Math.atan2(s.vy, s.vx) * .3 - s.a) * .04;
    const c = Math.cos(s.a), sn = Math.sin(s.a), r = s.s;
    // its shadow on the snow
    ctx.beginPath();
    ctx.moveTo(s.x + 5, s.y + 9); ctx.lineTo(s.x + 10, s.y + 7);
    ctx.strokeStyle = RGBA(B.ink, .1); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.x + c * r * 1.5, s.y + sn * r * 1.5);
    ctx.lineTo(s.x - sn * r * .55, s.y + c * r * .55);
    ctx.lineTo(s.x - c * r * 1.5, s.y - sn * r * 1.5);
    ctx.lineTo(s.x + sn * r * .55, s.y - c * r * .55);
    ctx.closePath();
    ctx.fillStyle = RGBA('#FFFFFF', .9); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .48); ctx.lineWidth = .9; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s.x - c * r * 1.4, s.y - sn * r * 1.4); ctx.lineTo(s.x + c * r * 1.2, s.y + sn * r * 1.2);
    ctx.strokeStyle = RGBA(B.a1, .4); ctx.stroke();
  }
  // the shepherd, staff across the shoulder
  Wd.figure(ctx, 'figure', W * .19, H * .80, H * .26, { ink: B.ink });
  ctx.strokeStyle = RGBA(B.ink, .7); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(W * .215, H * .58); ctx.lineTo(W * .27, H * .80); ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4);
  if (t > 2.4) say(1);
}` },

/* 93 — THE WIDOW'S COMPASS (deep). A needle that points only to where you have been. */
{ n: 93, script: `
let trail = [], needle = 0;
__pm = function () {
  trail.push({ x: P.x, y: P.y, t: 1 });
  if (trail.length > 240) trail.shift();
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const cx = W * .60, cy = H * .68, rx = W * .155, ry = H * .105;
  // her wake, still bright
  for (let i = trail.length - 1; i >= 0; i--) { trail[i].t -= dt * .035; if (trail[i].t <= 0) trail.splice(i, 1); }
  trail.forEach((p, i) => {
    const a = trail[i].t * (i / trail.length) * .6;
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + trail[i].t, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, a); ctx.fill();
  });
  // the brass, lying on the silt
  ctx.save();
  ctx.translate(cx, cy); ctx.scale(1, ry / rx);
  ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU);
  ctx.fillStyle = RGBA(B.bg, .85); ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .9); ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, rx * .86, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = 1.2; ctx.stroke();
  for (let i = 0; i < 32; i++) {
    const a = i / 32 * TAU, r0 = rx * (i % 8 ? .93 : .88);
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * rx * .99, Math.sin(a) * rx * .99);
    ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = i % 8 ? .6 : 1.4; ctx.stroke();
  }
  // the rose, eight points
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    ctx.beginPath(); ctx.moveTo(Math.cos(a) * rx * .10, Math.sin(a) * rx * .10);
    ctx.lineTo(Math.cos(a + .35) * rx * .42, Math.sin(a + .35) * rx * .42);
    ctx.lineTo(Math.cos(a) * rx * .55, Math.sin(a) * rx * .55);
    ctx.lineTo(Math.cos(a - .35) * rx * .42, Math.sin(a - .35) * rx * .42);
    ctx.closePath();
    ctx.fillStyle = RGBA(B.a1, i % 2 ? .16 : .3); ctx.fill();
  }
  const tgt = trail.length ? trail[0] : { x: cx + Math.cos(t * .2) * 400, y: cy + Math.sin(t * .2) * 400 };
  const want = Math.atan2((tgt.y - cy) * (rx / ry), tgt.x - cx);
  let d = ((want - needle + Math.PI * 3) % TAU) - Math.PI;
  needle += d * Math.min(1, dt * 2.2);
  ctx.rotate(needle);
  ctx.beginPath(); ctx.moveTo(rx * .74, 0); ctx.lineTo(0, -rx * .028); ctx.lineTo(-rx * .12, 0); ctx.lineTo(0, rx * .028); ctx.closePath();
  ctx.fillStyle = RGBA(B.a1, .9); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-rx * .12, 0); ctx.lineTo(-rx * .55, -rx * .028); ctx.lineTo(-rx * .55, rx * .028); ctx.closePath();
  ctx.fillStyle = RGBA(B.ink, .5); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fillStyle = RGBA(B.ink, .8); ctx.fill();
  // glass sheen and the drowned
  ctx.beginPath(); ctx.ellipse(cx - rx * .42, cy - ry * .30, rx * .26, ry * .10, -.2, .1, 1.5);
  ctx.strokeStyle = RGBA(B.ink, .18); ctx.lineWidth = 1.2; ctx.stroke();
  trail.forEach((p, i) => {
    if (i % 3) return;
    ctx.beginPath(); ctx.arc(p.x, p.y - 2, 1 + trail[i].t * 1.6, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .16 * trail[i].t); ctx.fill();
  });
  glow(cx, cy, rx * 1.5, B.a1, .05);
  Wd.figure(ctx, 'figure', W * .24, H * .90, H * .17, { alpha: .95, rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.7);
  if (t > 2.4) say(1);
}` },

/* 94 — THE CARTOGRAPHER OF SILENCE (bone). A blank plate, registered to a hair. */
{ n: 94, script: `
let loupe = { x: .5, y: .5 }, lt = 0;
__init = __rs = function () { loupe = { x: W * .5, y: H * .45 }; lt = 0; };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const x0 = W * .14, y0 = H * .13, x1 = W * .86, y1 = H * .84;
  // the impression the plate left in the paper
  ctx.fillStyle = RGBA(B.ink, .022); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.strokeStyle = RGBA(B.ink, .18); ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
  // hatch the margin outside the plate, the way a printer frames it
  hatch(() => { ctx.beginPath(); ctx.rect(0, 0, W, y0 - 6); ctx.rect(0, y1 + 6, W, H - y1); ctx.rect(0, 0, x0 - 6, H); ctx.rect(x1 + 6, 0, W - x1, H); }, -.7, 5, .5, B.ink, .16);
  // registration crosses, exact
  [[x0 - 14, y0 - 14], [x1 + 14, y0 - 14], [x0 - 14, y1 + 14], [x1 + 14, y1 + 14]].forEach(([x, y]) => {
    ctx.strokeStyle = RGBA(B.ink, .75); ctx.lineWidth = .9;
    ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 3.4, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .35); ctx.stroke();
  });
  // trim marks
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = .8;
  [[W * .5, -1, W * .5, 12], [W * .5, H - 12, W * .5, H], [-1, H * .5, 12, H * .5], [W - 12, H * .5, W, H * .5]].forEach(([a, b, c, d]) => {
    ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke();
  });
  // a rule for the horizon that was never drawn
  ctx.strokeStyle = RGBA(B.ink, .1); ctx.lineWidth = .8;
  ctx.beginPath(); ctx.moveTo(x0 + 20, H * .70); ctx.lineTo(x1 - 20, H * .70); ctx.stroke();
  for (let i = 0; i < 7; i++) { // the vernier of an empty scale
    const x = lerp(x0 + 20, x1 - 20, i / 6);
    ctx.beginPath(); ctx.moveTo(x, H * .70); ctx.lineTo(x, H * .70 + (i % 3 ? 3 : 6)); ctx.stroke();
  }
  // the loupe: the coast only exists under the glass
  if (P.moved) { loupe.x = lerp(loupe.x, P.x, .2); loupe.y = lerp(loupe.y, P.y, .2); lt = t; }
  else if (t - lt > 3) { lt = t; loupe.x = W * (.2 + Math.random() * .6); loupe.y = H * (.2 + Math.random() * .5); }
  const R = Math.min(W, H) * .17;
  ctx.save();
  ctx.beginPath(); ctx.arc(loupe.x, loupe.y, R, 0, TAU); ctx.clip();
  ctx.beginPath();
  for (let x = loupe.x - R; x <= loupe.x + R; x += 3) {
    const y = loupe.y + Math.sin((x - loupe.x) * .05) * 16 + Math.sin((x - loupe.x) * .13) * 6;
    x === loupe.x - R ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.save(); ctx.clip();
  hatch(() => { ctx.beginPath(); ctx.rect(loupe.x - R, loupe.y, R * 2, R); }, -.55, 4, .55, B.a1, .4);
  ctx.restore();
  ctx.restore();
  ctx.beginPath(); ctx.arc(loupe.x, loupe.y, R, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .4); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.arc(loupe.x, loupe.y, R * .97, 2.2, 3.1);
  ctx.strokeStyle = RGBA(B.ink, .18); ctx.lineWidth = 2; ctx.stroke();
  // the printer's mark
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = .8;
  const mx = x1 - 26, my = y1 - 22;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU;
    ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + Math.cos(a) * 7, my + Math.sin(a) * 7); ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.34);
  if (t > 2.4) say(1);
}` },

/* 95 — THE EMBER CHOIR (ember). Flames that hold one note between them. */
{ n: 95, script: `
let pitch = 1, uni = 0;
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const base = H * .845, n = 7;
  pitch = lerp(pitch, P.moved ? .72 + (P.x / W) * .7 : 1 + Math.sin(t * .23) * .07, .05);
  const ph = [];
  for (let i = 0; i < n; i++) ph.push(t * 6.2 * pitch * (1 + .05 * Math.sin(i * 2.3 + t * .1)) + i * 1.9);
  let m = 0; ph.forEach((p) => (m += Math.cos(p)));
  m /= n;
  uni = lerp(uni, (m + 1) / 2, .06);
  // the arch they are standing in
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(W * .10, base);
  ctx.lineTo(W * .10, H * .30);
  ctx.arc(W * .5, H * .30, W * .40, Math.PI, 0);
  ctx.lineTo(W * .90, base);
  ctx.strokeStyle = RGBA(B.a2, .55); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  // the step they stand on, and the choir behind the flames
  ctx.fillStyle = RGBA('#000000', .35); ctx.fillRect(0, H * .775, W, H * .03);
  ctx.strokeStyle = RGBA(B.a2, .45); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H * .775); ctx.lineTo(W, H * .775); ctx.stroke();
  for (let i = 0; i < n; i++) {
    const x = W * (.17 + i * .11);
    Wd.figure(ctx, 'figure', x, H * .782, H * (.13 + (i % 2) * .015), { alpha: .5, color: '#050201', rimColor: B.a2 });
  }
  // the flames, each a column with its own flicker
  for (let i = 0; i < n; i++) {
    const x = W * (.15 + i * .117);
    const f = .5 + .5 * Math.sin(ph[i]);
    const hh = H * (.11 + .075 * f) * (1 + .25 * uni);
    const sway = (1 - uni) * Math.sin(ph[i] * .5 + i) * 5;
    ctx.beginPath();
    ctx.moveTo(x - 5, base);
    ctx.quadraticCurveTo(x - 6 + sway, base - hh * .55, x + sway * .6, base - hh);
    ctx.quadraticCurveTo(x + 6 + sway, base - hh * .5, x + 5, base);
    ctx.closePath();
    ctx.fillStyle = RGBA(B.a1, .5 + .3 * uni); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 2, base - 2);
    ctx.quadraticCurveTo(x - 2 + sway * .5, base - hh * .45, x + sway * .3, base - hh * .62);
    ctx.quadraticCurveTo(x + 2 + sway * .5, base - hh * .4, x + 2, base - 2);
    ctx.closePath();
    ctx.fillStyle = RGBA(B.ink, .6 + .3 * uni); ctx.fill();
    glow(x, base - hh * .4, 34 + 40 * uni, B.a1, .12 + .18 * uni);
  }
  // the note, strung through the tips of the flames
  const tip = (i) => {
    const x = W * (.15 + i * .117);
    const f = .5 + .5 * Math.sin(ph[i]);
    return [x, H * .845 - H * (.11 + .075 * f) * (1 + .25 * uni)];
  };
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const [x0, y0] = tip(i);
    if (!i) ctx.moveTo(x0, y0);
    const [x1, y1] = tip(Math.min(n - 1, i + 1));
    for (let k = 1; k <= 8; k++) {
      const f = k / 8, x = lerp(x0, x1, f);
      const vib = Math.sin(f * TAU + t * 3.1) * (1.5 + 9 * (1 - uni));
      ctx.lineTo(x, lerp(y0, y1, f) + vib);
    }
  }
  ctx.strokeStyle = RGBA(B.a1, .25 + .55 * uni); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.strokeStyle = RGBA(B.a1, .10); ctx.lineWidth = 3; ctx.stroke();
  // and the one long note leaving the room
  ctx.beginPath();
  for (let x = W * .06; x <= W * .94; x += 6) {
    const y = H * .20 + Math.sin(x * .011 - t * 2.2) * (2 + 26 * uni) * (1 - Math.abs(x - W * .5) / W);
    x === W * .06 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.a1, .06 + .3 * uni); ctx.lineWidth = 1.1; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.62);
  if (t > 2.4) say(1);
}` },

/* 96 — THE CARTOGRAPHER OF STORMS (cosmos). Inside the cell he is drawing. */
{ n: 96, script: `
let orb = 0, flash = 0, flashT = 0;
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const cx = W * .53, cy = H * .40;
  orb += dt * .17 + (P.moved ? cl(P.vx, -40, 40) * .0009 : 0);
  // the eye
  glow(cx, cy, H * .30, B.a1, .10);
  ctx.beginPath(); ctx.arc(cx, cy, H * .028, 0, TAU);
  ctx.fillStyle = RGBA(B.bg, .9); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2; ctx.stroke();
  // rain, wound into spiral arms, seen from inside the turn
  const arms = 5, n = 300;
  for (let i = 0; i < n; i++) {
    const u = ((i * .6180339) + t * .035) % 1;
    if (u < .07) continue;
    const arm = i % arms;
    const a = orb + arm * TAU / arms + Math.log(.1 + u * 3.2) * 2.1;
    const r = H * (.03 + u * .72);
    const x = cx + Math.cos(a) * r * 1.5, y = cy + Math.sin(a) * r * .62;
    const b = a + .3 + u * .5, r2 = r * .93;
    const x2 = cx + Math.cos(b) * r2 * 1.5, y2 = cy + Math.sin(b) * r2 * .62;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2);
    ctx.strokeStyle = RGBA(B.a2, .28 + .3 * (1 - u)); ctx.lineWidth = .8; ctx.stroke();
  }
  // arm edges, a hairline the storm keeps
  ctx.strokeStyle = RGBA(B.a1, .18); ctx.lineWidth = 1;
  for (let k = 0; k < arms; k++) {
    ctx.beginPath();
    for (let u = .08; u <= 1; u += .02) {
      const a = orb + k * TAU / arms + Math.log(.1 + u * 3.2) * 2.1, r = H * (.03 + u * .72);
      const x = cx + Math.cos(a) * r * 1.5, y = cy + Math.sin(a) * r * .62;
      u < .1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // and every so often the eye answers with a ring of light
  if (t - flashT > 2.2) { flashT = t + Math.random() * 1.2; flash = 1; }
  flash = Math.max(0, flash - dt * 1.9);
  if (flash > .05) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 2; k++) {
      const rr = H * (.05 + (1 - flash) * .22) * (1 + k * .35);
      ctx.beginPath(); ctx.ellipse(cx, cy, rr * 1.5, rr * .62, 0, 0, TAU);
      ctx.strokeStyle = RGBA(B.a1, .28 * flash); ctx.lineWidth = 1.2 + k; ctx.stroke();
    }
    glow(cx, cy, H * .5, B.a1, .12 * flash);
    ctx.restore();
  }
  // the one inside it, at the edge of the limb, holding the sheet down
  Wd.figure(ctx, 'figure', W * .17, H * .86, H * .17, { alpha: .95, rimColor: B.a2 });
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(W * .185, H * .765); ctx.lineTo(W * .225, H * .80); ctx.lineTo(W * .235, H * .775); ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.72);
  if (t > 2.4) say(1);
}` },

/* 97 — THE HOLLOW ORCHARD (bloom). Trees made of the leaves that are not there. */
{ n: 97, script: `
let leaves = [], crowns = [], trunks = [];
__init = __rs = function () {
  crowns = [
    { x: W * .28, y: H * .27, rx: W * .115, ry: H * .115 },
    { x: W * .52, y: H * .23, rx: W * .095, ry: H * .10 },
    { x: W * .74, y: H * .30, rx: W * .12, ry: H * .105 },
  ];
  trunks = crowns.map((c) => ({ x: c.x, y: H * .825, top: c.y + c.ry * .55 }));
  leaves = [];
  for (let i = 0; i < 1500; i++) {
    const x = rnd(W * 1.04, -W * .02), y = H * (.06 + Math.pow(rnd(), .75) * .40);
    let inside = false;
    for (const c of crowns) {
      const dx = (x - c.x) / c.rx, dy = (y - c.y) / c.ry;
      if (dx * dx + dy * dy < 1.08) inside = true;
    }
    if (!inside) leaves.push({ x, y, a: rnd(TAU), s: .6 + rnd(1.1), d: rnd(1, .35) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the leaf layer that stops at each crown
  for (const L of leaves) {
    const sway = Math.sin(t * .5 + L.y * .03) * 1.6;
    ctx.beginPath(); ctx.moveTo(L.x + sway, L.y);
    ctx.lineTo(L.x + sway + Math.cos(L.a) * 3.4 * L.s, L.y + Math.sin(L.a) * 2.6 * L.s);
    ctx.strokeStyle = RGBA(B.a1, .18 + .25 * L.d); ctx.lineWidth = .9; ctx.stroke();
  }
  // the trunks, carrying nothing up
  trunks.forEach((tr, i) => {
    ctx.beginPath(); ctx.moveTo(tr.x, tr.y);
    ctx.quadraticCurveTo(tr.x + (i - 1) * 5, (tr.y + tr.top) / 2, tr.x, tr.top);
    ctx.strokeStyle = RGBA('#050A04', .96); ctx.lineWidth = H * .034 - i * 2; ctx.stroke();
    ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = 1; ctx.stroke();
    for (let k = 1; k <= 3; k++) {
      const f = k / 4, bx = tr.x + (k % 2 ? 1 : -1) * W * .05, by = lerp(tr.y, tr.top, f);
      ctx.beginPath(); ctx.moveTo(tr.x, by); ctx.quadraticCurveTo(bx, by - H * .05, bx * 1.1, by - H * .09);
      ctx.strokeStyle = RGBA('#050A04', .92); ctx.lineWidth = 5 - k; ctx.stroke();
    }
  });
  // the crowns as absence, outlined only
  crowns.forEach((c) => {
    const near = P.moved ? cl(1 - Math.hypot(P.x - c.x, P.y - c.y) / (W * .16), 0, 1) : 0;
    if (near > 0) glow(c.x, c.y, c.rx * 1.6, B.a1, .07 * near);
    ctx.beginPath();
    for (let a = 0; a <= 60; a++) {
      const th = a / 60 * TAU;
      const rr = 1 + .12 * Math.sin(th * 5 + c.x) + .07 * Math.sin(th * 11);
      const x = c.x + Math.cos(th) * c.rx * rr, y = c.y + Math.sin(th) * c.ry * rr;
      a ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = RGBA(B.bg, .55); ctx.fill();
    ctx.strokeStyle = RGBA(B.a1, .22 + .5 * near); ctx.lineWidth = 1; ctx.stroke();
    // the shape of leaves, drawn where they are not
    for (let i = 0; i < 20; i++) {
      const th = i * 2.1 + c.y, rr = .35 + .55 * ((i * 13) % 10) / 10;
      const x = c.x + Math.cos(th) * c.rx * rr, y = c.y + Math.sin(th) * c.ry * rr;
      ctx.beginPath(); ctx.ellipse(x, y, 3.2, 1.5, th, 0, TAU);
      ctx.strokeStyle = RGBA(B.a1, .15 + .2 * near); ctx.lineWidth = .6; ctx.stroke();
    }
  });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66);
  if (t > 2.4) say(1);
}` },

/* 98 — THE LAST CARTOGRAPHER (night). The room, drawn inside the room, inside the room. */
{ n: 98, script: `
function room(x, y, w, h, d, t, px, py) {
  ctx.strokeStyle = RGBA(B.ink, .16 + .09 * d); ctx.lineWidth = d > 2 ? 1.2 : .9;
  ctx.strokeRect(x, y, w, h);
  // window, with the night outside it
  const wx = x + w * .68, wy = y + h * .12, ww = w * .20, wh = h * .26;
  ctx.fillStyle = RGBA(B.bg, .9); ctx.fillRect(wx, wy, ww, wh);
  ctx.fillStyle = RGBA(B.ink, .5);
  for (let i = 0; i < 5; i++) ctx.fillRect(wx + (i * 37 % ww), wy + (i * 23 % (wh * .6)), 1, 1);
  ctx.strokeStyle = RGBA(B.ink, .4 + .12 * d); ctx.lineWidth = .9;
  ctx.strokeRect(wx, wy, ww, wh);
  ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh);
  ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
  // the lamp on its cord
  ctx.beginPath(); ctx.moveTo(x + w * .22, y); ctx.lineTo(x + w * .22, y + h * .22); ctx.stroke();
  glow(x + w * .22, y + h * .24, w * .10, B.a1, .16 + .04 * d);
  ctx.beginPath(); ctx.moveTo(x + w * .19, y + h * .28); ctx.lineTo(x + w * .22, y + h * .22);
  ctx.lineTo(x + w * .25, y + h * .28); ctx.closePath();
  ctx.fillStyle = RGBA(B.ink, .5); ctx.fill();
  // desk, and the one who is always in it
  ctx.beginPath(); ctx.moveTo(x + w * .30, y + h * .74); ctx.lineTo(x + w * .86, y + h * .74); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + w * .34, y + h * .74); ctx.lineTo(x + w * .34, y + h * .92);
  ctx.moveTo(x + w * .82, y + h * .74); ctx.lineTo(x + w * .82, y + h * .92); ctx.stroke();
  Wd.figure(ctx, 'figure', x + w * .60, y + h * .735, h * (.17 + .012 * d), { alpha: .92, rimColor: B.a2 });
  // the sheet on the board, and the room on the sheet
  const bx = x + w * .30, by = y + h * .34, bw = w * .33, bh = h * .31;
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .8; ctx.strokeRect(bx, by, bw, bh);
  if (d > 0) room(bx + bw * .06 + px, by + bh * .07 + py, bw * .86, bh * .84, d - 1, t, px * .7, py * .7);
  else { ctx.beginPath(); ctx.arc(bx + bw * .5, by + bh * .5, 2.2, 0, TAU); ctx.fillStyle = RGBA(B.a1, .9); ctx.fill(); }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const px = P.moved ? (P.x / W - .5) * 26 : Math.sin(t * .3) * 6;
  const py = P.moved ? (P.y / H - .5) * 18 : Math.cos(t * .24) * 4;
  room(W * .30, H * .10, W * .66, H * .76, 4, t, px, py);
  // the window into the next plate, at the left, with its mat
  ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = 1;
  ctx.strokeRect(W * .055, H * .14, W * .19, H * .24);
  ctx.strokeStyle = RGBA(B.ink, .3);
  ctx.strokeRect(W * .075, H * .17, W * .15, H * .18);
  ctx.beginPath(); ctx.arc(W * .19, H * .26, 6, 0, TAU);
  ctx.fillStyle = RGBA(B.a1, .18); ctx.fill();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.8);
  if (t > 2.4) say(1);
}` },

/* 99 — THE PAPER LANTERN (deep). The light arrives first; the paper comes to it. */
{ n: 99, script: `
let panels = [], cx = 0, cy = 0, R = 0, Hh = 0;
__init = __rs = function () {
  panels = [];
  cx = W * .46; cy = H * .55; R = H * .13; Hh = H * .22;
  for (let i = 0; i < 7; i++) panels.push({ i, d: .35 + i * .27, push: 0, rot: rnd(.9, -.9) });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  let asm = 0;
  panels.forEach((p) => { p.p = cl((t - p.d) / .95, 0, 1); asm += p.p * p.p * (3 - 2 * p.p); });
  asm /= panels.length;
  // the light, first, alone in the water
  glow(cx, cy, R * (1.1 + 1.9 * asm), B.a1, .10 + .22 * asm);
  ctx.beginPath(); ctx.arc(cx, cy, R * .16, 0, TAU);
  ctx.fillStyle = RGBA(B.a1, .35 + .3 * asm); ctx.fill();
  // panels easing in on their folds
  panels.forEach((p, j) => {
    const a0 = j / 7 * TAU + .03, a1 = (j + 1) / 7 * TAU - .03, mid = (a0 + a1) / 2;
    const push = P.moved ? cl(1 - Math.hypot(P.x - (cx + Math.cos(mid) * R), P.y - cy) / (W * .18), 0, 1) : 0;
    p.push = lerp(p.push, push, .1);
    const e = p.p * p.p * (3 - 2 * p.p);
    const off = (1 - e) * R * (2.4 + 1.4 * Math.sin(p.i)) + p.push * R * .8;
    const rr = R + off;
    const sx = Math.cos(mid) * off * .4, sy = -off * .55;
    const top = Hh * .40, bot = Hh * .50;
    const q = (r, dd, y) => [cx + Math.cos(dd) * r * .82 + sx, cy + y + sy];
    const A = q(rr, a0, -top), Bq = q(rr, a1, -top), C = q(rr, a1, bot), D = q(rr, a0, bot);
    ctx.beginPath();
    ctx.moveTo(A[0], A[1]);
    ctx.quadraticCurveTo((A[0] + Bq[0]) / 2 + Math.cos(mid) * R * .06, A[1] + 3, Bq[0], Bq[1]);
    ctx.lineTo(C[0], C[1]);
    ctx.quadraticCurveTo((C[0] + D[0]) / 2 + Math.cos(mid) * R * .06, C[1] + 3, D[0], D[1]);
    ctx.closePath();
    const lit = Math.cos(mid - 1.1) * .5 + .5;
    ctx.fillStyle = RGBA(B.ink, (.10 + .16 * lit) * e);
    ctx.fill();
    ctx.strokeStyle = RGBA(B.a1, (.2 + .55 * lit) * (.25 + .75 * e));
    ctx.lineWidth = 1.1; ctx.stroke();
  });
  // the caps it hangs between
  if (asm > .4) {
    ctx.beginPath(); ctx.ellipse(cx, cy - Hh * .44, R * .72, R * .16, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.ink, .5 * asm); ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy + Hh * .48, R * .66, R * .15, 0, 0, TAU); ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.72);
  if (t > 2.4) say(1);
}` },

/* 100 — WHAT THE HUNDRED KEPT (cosmos). The hundred, as a constellation. */
{ n: 100, script: `
let pts = [], spin = 0, cx = 0, cy = 0, RR = 0;
__init = __rs = function () {
  cx = W * .52; cy = H * .28; RR = Math.min(W * .35, H * .345);
  pts = [];
  for (let i = 0; i < 100; i++) {
    const a = i * .352 + .4, r = RR * .10 + Math.pow(i / 99, .86) * RR;
    pts.push({ a, r, i, lit: i % 9 === 0 });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  spin += dt * .035;
  const pos = pts.map((p) => [cx + Math.cos(p.a + spin) * p.r, cy + Math.sin(p.a + spin) * p.r * .62]);
  // the thread that walks them in order
  ctx.beginPath();
  pos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.strokeStyle = RGBA(B.a2, .22); ctx.lineWidth = .7; ctx.stroke();
  // and the hundred points themselves
  const rev = cl((t - .3) / 2.2, 0, 1);
  pts.forEach((p, i) => {
    const [x, y] = pos[i];
    if (i % 5 === 0) { ctx.beginPath(); ctx.arc(x, y, 5.5, 0, TAU); ctx.strokeStyle = RGBA(B.a2, .12); ctx.lineWidth = .7; ctx.stroke(); }
    const near = P.moved ? cl(1 - Math.hypot(P.x - x, P.y - y) / (W * .11), 0, 1) : 0;
    const on = rev > i / 110 ? 1 : .15;
    const tw = .5 + .5 * Math.sin(t * 1.3 + i * 1.7);
    const r = (p.lit ? 1.9 : 1.1) + near * 1.8;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = p.lit ? RGBA(B.a1, (.55 + .45 * tw) * on + near * .4) : RGBA(B.ink, (.3 + .35 * tw) * on + near * .5);
    ctx.fill();
    if (p.lit) {
      ctx.beginPath();
      ctx.moveTo(x - 5.5, y); ctx.lineTo(x + 5.5, y);
      ctx.moveTo(x, y - 5.5); ctx.lineTo(x, y + 5.5);
      ctx.strokeStyle = RGBA(B.a1, .45 * on); ctx.lineWidth = .7; ctx.stroke();
      glow(x, y, 11, B.a1, .12 * on);
    }
    if (near > .1) glow(x, y, 26 * near, p.lit ? B.a1 : B.a2, .18 * near);
  });
  glow(cx, cy, RR * .6, B.a2, .07);
  // the one who has read all of it
  Wd.figure(ctx, 'figure', W * .17, H * .93, H * .10, { alpha: .9, rimColor: B.a1 });
  glow(W * .17, H * .84, 16, B.a1, .10);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.74);
  if (t > 2.4) say(1);
}` },
];
