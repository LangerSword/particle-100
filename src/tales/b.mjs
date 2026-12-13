// Plates 26–50. Each one a scene inside its world, plus a single mechanic.
export const list = [

/* 26 — THE PATIENT HUNTER (bloom). He stood long enough to become ground. */
{ n: 26, script: `
let vines = [], coils = [], ferns = [], fx = 0, fy = 0, fh = 0;
__init = __rs = function () {
  fx = W * .38; fy = H * .8; fh = H * .34;
  vines = []; coils = []; ferns = [];
  for (let i = 0; i < 8; i++) {
    const side = i % 2 ? 1 : -1, up = .14 + (i % 6) * .12;
    vines.push({
      x0: fx + side * rnd(W * .3, 24), y0: fy + rnd(26, 2),
      tx: fx + side * fh * rnd(.16, .02), ty: fy - fh * up,
      bend: rnd(1, -1) * W * .07, w: rnd(4.2, 2.4), d: rnd(1.2, 0), sp: rnd(.6, .35), ph: rnd(TAU)
    });
  }
  for (let i = 0; i < 4; i++) coils.push({ h: .08 + i * .2, d: .9 + i * .55, turn: rnd(1, -1) * 2.4, ph: rnd(TAU) });
  for (let i = 0; i < 9; i++) ferns.push({ x: rnd(W), y: H + 10, s: rnd(H * .3, H * .14), a: rnd(1.4, -1.4) });
};
function vine(v, p, t) {
  if (p <= 0) return;
  const x0 = v.x0, y0 = v.y0, cx = (x0 + v.tx) / 2 + v.bend * .5, cy = (y0 + v.ty) / 2 - Math.abs(v.bend) * .3;
  const e = 1 - Math.pow(1 - p, 2);
  const px = (a, b) => lerp(lerp(x0, cx, a), lerp(cx, v.tx, a), b);
  const py = (a, b) => lerp(lerp(y0, cy, a), lerp(cy, v.ty, a), b);
  ctx.beginPath();
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * e, b = a;
    const x = px(a, b) + Math.sin(a * 9 + v.ph + t * .3) * 5 * (1 - a * .4);
    const y = py(a, b);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.a1, .62); ctx.lineWidth = v.w * (1 - e * .55); ctx.lineCap = 'round'; ctx.stroke();
  if (e > .3) {
    for (let k = 1; k <= 4; k++) {
      const a = e * k / 4.4;
      const lx = px(a, a), ly = py(a, a);
      const dir = k % 2 ? 1 : -1;
      ctx.beginPath(); ctx.ellipse(lx + dir * 4, ly, 9, 3.4, dir * .6 + v.ph, 0, TAU);
      ctx.fillStyle = RGBA(B.a1, .55); ctx.fill();
      ctx.beginPath(); ctx.ellipse(lx + dir * 4, ly, 9, 3.4, dir * .6 + v.ph, 0, TAU);
      ctx.strokeStyle = RGBA(B.ink, .25); ctx.lineWidth = .7; ctx.stroke();
    }
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  for (let i = 0; i < 9; i++) {
    const x = W * (.03 + i * .12) + Math.sin(i * 2.7) * 14, w = 4 + (i % 4) * 5;
    ctx.fillStyle = RGBA('#000000', .28 + (i % 4) * .08);
    ctx.fillRect(x - w / 2, 0, w, H * .8);
  }
  Wd.ground(ctx, t, W, H);
  for (const f of ferns) {
    ctx.beginPath(); ctx.moveTo(f.x, f.y);
    for (let k = 0; k < 5; k++) {
      const a = f.a + (k - 2) * .22;
      ctx.moveTo(f.x, f.y);
      ctx.quadraticCurveTo(f.x + Math.cos(a) * f.s * .5, f.y - f.s * .6, f.x + Math.cos(a) * f.s * .95, f.y - f.s * .55);
    }
    ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = 1.3; ctx.stroke();
  }
  glow(fx, fy - fh * .5, fh * 1.5, B.a1, .07);
  Wd.figure(ctx, 'figure', fx, fy, fh, { rimColor: B.a1, alpha: .97 });
  for (const c of coils) {
    const p = beat(t, c.d, c.d + 1.9);
    if (p <= 0) continue;
    ctx.beginPath();
    let lx = 0, ly = 0;
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * c.turn * p + c.ph;
      const rr = fh * .17 * (.86 + .14 * Math.sin(a * 2.3 + c.ph));
      lx = fx + Math.cos(a) * rr; ly = fy - fh * (c.h + (i / 40) * .055) + Math.sin(a) * rr * .22;
      i ? ctx.lineTo(lx, ly) : ctx.moveTo(lx, ly);
    }
    ctx.strokeStyle = RGBA(B.a1, .85); ctx.lineWidth = 2.1; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(lx, ly, 5, 2.4, lx * .01, 0, TAU); ctx.fillStyle = RGBA(B.a1, .7); ctx.fill();
  }
  for (const v of vines) vine(v, cl((t - .3 - v.d) * v.sp, 0, 1), t);
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.68);
  if (t > 2.4) say(1);
}` },

/* 27 — A BESTIARY OF SMALL MACHINES (static). Six devices, six obsessions, none arriving. */
{ n: 27, script: `
let ms = []; const SHELF = [
  [.55, 52, [[.24, 'scope', -2.3], [.6, 'rotor', -.55]]],
  [.73, 68, [[.38, 'pendulum', -1.2], [.76, 'jaw', -2.7]]],
  [.92, 90, [[.58, 'hammer', .3], [.82, 'claw', -1.9]]]
];
__init = __rs = function () {
  ms = []; for (const [y, s, row] of SHELF) for (const [x, k, dir] of row) {
    ms.push({ x: x * W, y: y * H, s, k, dir, gap: 1, cyc: Math.floor(rnd(5, 0)), t0: rnd(1), ph: rnd(TAU) });
  }
};
function device(m, t) {
  const { x, y, s, k } = m; const sw = Math.sin(t * .45 + m.ph) * .5; const ang = m.dir + sw * .3; const reach = s * (1.02 * m.gap + .58);
  const px = x, py = y - s * .82; const ox = px + Math.cos(ang) * reach, oy = py + Math.sin(ang) * reach;
  // the object of desire: it keeps half the remaining distance
  const arm = s * .46 + (reach - s * .46) * .82; const tx2 = px + Math.cos(ang) * arm, ty2 = py + Math.sin(ang) * arm;
  ctx.strokeStyle = RGBA(B.a1, .38); ctx.lineWidth = .9; ctx.beginPath(); ctx.moveTo(tx2, ty2); ctx.lineTo(ox, oy); ctx.stroke();
  for (let d = 1; d <= 4; d++) {
    const f = 1 - Math.pow(.5, d); const lx = lerp(px + Math.cos(ang) * s * .46, ox, f), ly = lerp(py + Math.sin(ang) * s * .46, oy, f);
    ctx.beginPath(); ctx.moveTo(lx, ly - 2.6); ctx.lineTo(lx, ly + 2.6); ctx.stroke();
  }
  glow(ox, oy, s * .22, B.a1, .34);
  ctx.beginPath(); ctx.arc(ox, oy, 2.4, 0, TAU); ctx.fillStyle = RGBA(B.a1, .98); ctx.fill(); ctx.save(); ctx.translate(x, y); ctx.strokeStyle = RGBA(B.ink, .92); ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // every specimen stands on its own foot
  ctx.beginPath(); ctx.moveTo(-s * .16, 0); ctx.lineTo(-s * .05, -s * .16); ctx.lineTo(s * .05, -s * .16); ctx.lineTo(s * .16, 0); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .2, 0); ctx.lineTo(s * .2, 0); ctx.stroke(); const ax = 0, ay = -s * .82; if (k === 'rotor') {
    ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay); ctx.stroke(); ctx.beginPath(); ctx.arc(0, ay, s * .3, 0, TAU); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const b = t * 2.6 + i * TAU / 5; ctx.beginPath(); ctx.moveTo(0, ay); ctx.lineTo(Math.cos(b) * s * .3, ay + Math.sin(b) * s * .3); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(0, ay, s * .05, 0, TAU); ctx.fillStyle = RGBA(B.ink, .9); ctx.fill();
  } else if (k === 'jaw') {
    const o = .22 + Math.abs(Math.sin(t * 1.7 + m.ph)) * .5; ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay + s * .1); ctx.stroke();
    for (const sg of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, ay + s * .1); ctx.quadraticCurveTo(sg * s * .12, ay - s * .1, Math.cos(o) * s * .3, ay - s * .1 - Math.sin(o) * s * .3); ctx.stroke();
    }
  } else if (k === 'scope') {
    ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay + s * .16); ctx.stroke(); ctx.beginPath(); ctx.arc(0, ay + s * .16, s * .07, 0, TAU); ctx.stroke(); ctx.save(); ctx.translate(0, ay + s * .16); ctx.rotate(ang + Math.PI * .5); ctx.beginPath(); ctx.moveTo(-s * .07, 0); ctx.lineTo(s * .07, 0); ctx.lineTo(s * .1, -s * .46); ctx.lineTo(-s * .1, -s * .46); ctx.closePath(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -s * .46, s * .1, s * .03, 0, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .85); ctx.stroke(); ctx.restore();
  } else if (k === 'hammer') {
    const st = Math.abs(Math.sin(t * 1.9 + m.ph)); ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay - s * .1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * .1, ay - s * .1); ctx.lineTo(s * .1, ay - s * .1); ctx.stroke(); ctx.save(); ctx.translate(0, ay - s * .1); ctx.rotate(-1.15 + st * 2.0); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * .44, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * .34, -s * .1); ctx.lineTo(s * .52, -s * .1); ctx.lineTo(s * .52, s * .06); ctx.lineTo(s * .34, s * .06); ctx.closePath(); ctx.stroke(); ctx.restore();
  } else if (k === 'pendulum') {
    const g = Math.sin(t * 1.5 + m.ph) * .85;
    ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay - s * .18); ctx.lineTo(s * .3, ay - s * .18); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * .3, ay - s * .18); ctx.lineTo(s * .3 + Math.sin(g) * s * .42, ay - s * .18 + Math.cos(g) * s * .42); ctx.stroke(); ctx.beginPath(); ctx.arc(s * .3 + Math.sin(g) * s * .42, ay - s * .18 + Math.cos(g) * s * .42, s * .06, 0, TAU); ctx.fillStyle = RGBA(B.a1, .8); ctx.fill();
  } else if (k === 'claw') {
    const o = (Math.sin(t * 1.3 + m.ph) * .5 + .5) * .7; ctx.beginPath(); ctx.moveTo(0, -s * .16); ctx.lineTo(0, ay + s * .2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, ay + s * .2); ctx.lineTo(s * .34, ay + s * .2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(s * .06, ay + s * .2); ctx.quadraticCurveTo(s * .1, ay - s * .1, s * .06 + Math.cos(o) * s * .5, ay - s * .1 - Math.sin(o) * s * .5); ctx.stroke(); ctx.beginPath(); ctx.arc(s * .06 + Math.cos(o) * s * .5, ay - s * .1 - Math.sin(o) * s * .5, s * .05, 0, TAU); ctx.stroke();
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(s * .06 + i * 2, ay + s * .12, 2.4, 0, TAU); ctx.stroke(); }
  }
  // one accessory each, so no two want the same way
  ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 1; if (k === 'rotor') {
    ctx.beginPath(); ctx.arc(0, ay + s * .26, s * .09, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, ay - s * .3); ctx.lineTo(0, ay + s * .17); ctx.moveTo(0, ay + s * .3); ctx.lineTo(0, ay + s * .35); ctx.stroke();
  } else if (k === 'jaw') {
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(0, ay + s * .2 + i * 2.2, s * .05, 0, TAU); ctx.stroke(); }
  } else if (k === 'scope') {
    ctx.beginPath(); ctx.moveTo(0, ay + s * .16); ctx.lineTo(-s * .22, ay + s * .62); ctx.moveTo(0, ay + s * .16); ctx.lineTo(s * .22, ay + s * .62); ctx.stroke();
  } else if (k === 'hammer') {
    ctx.beginPath(); ctx.moveTo(-s * .16, 0); ctx.lineTo(-s * .1, -s * .14); ctx.lineTo(s * .12, -s * .14); ctx.lineTo(s * .18, 0); ctx.stroke();
  } else if (k === 'pendulum') {
    ctx.strokeStyle = RGBA(B.ink, .3); ctx.beginPath(); ctx.moveTo(-s * .3, ay - s * .2); ctx.lineTo(-s * .3, 0); ctx.moveTo(s * .34, ay - s * .2); ctx.lineTo(s * .34, 0); ctx.stroke();
  }
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); for (const [y, s, row] of SHELF) {
    ctx.strokeStyle = RGBA(B.a1, .4); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(W * .06, y * H + 2); ctx.lineTo(W * .98, y * H + 2); ctx.stroke();
    for (let i = 0; i < 6; i++) ctx.fillRect(W * (.1 + i * .02), y * H + 5, .8, 4);
  }
  for (const m of ms) {
    const c = (t * .42 + m.t0) % 1; if (c < m.last) { m.cyc++; m.gap = m.cyc % 6 === 0 ? 1 : Math.pow(.5, m.cyc % 6); }
    m.last = c;
    device(m, t);
  }
  Wd.ground(ctx, t, W, H);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.56); if (t > 2.4) say(1);
}` },

/* 28 — THE WIDOW'S LOOM (bone). Each weft a sentence, each line a last one. */
{ n: 28, script: `
let warpX = [], rows = []; const WORDS = ['and then', 'she said', 'the salt', 'do not', 'because', 'never', 'the door', 'I was', 'later', 'no one'];
__init = __rs = function () {
  warpX = []; rows = []; const x0 = W * .33, x1 = W * .87; for (let i = 0; i <= 34; i++) warpX.push(x0 + (x1 - x0) * (i / 34));
  for (let i = 0; i < 140; i++) rows.push({ dy: i * 4.6, wd: i % 9 === 4 ? WORDS[(i * 7) % WORDS.length] : null, wx: rnd(.62, .1), seed: (i * 2654435761) >>> 0 });
};
function clothRows(x0, x1, fell, bot) {
  const span = x1 - x0;
  rows.forEach((r) => {
    const y = fell + 4 + r.dy; if (y > bot) return; let pen = x0 + 5, h = r.seed;
    while (pen < x1 - 10) {
      h = (h * 1664525 + 1013904223) >>> 0; const L = 2 + (h % 7); for (let k = 0; k < L; k++) {
        h = (h * 1664525 + 1013904223) >>> 0; const tall = h % 13 === 0;
        ctx.fillStyle = RGBA(B.ink, .26); ctx.fillRect(pen, y - (tall ? 3.6 : 2), 1.4, tall ? 3.6 : 1.6);
        pen += 2.7;
      }
      pen += 3.4;
    }
    if (r.wd) {
      ctx.font = '500 6px "IBM Plex Mono", monospace'; ctx.textAlign = 'left'; ctx.fillStyle = RGBA(B.a2, .92); ctx.fillText(r.wd, x0 + 6 + r.wx * span, y);
    }
  });
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const x0 = W * .33, x1 = W * .87, top = H * .2, bot = H * .93; const p = 1 - Math.exp(-t / 5.4);
  const fell = lerp(bot, H * .36, p);
  // the frame, in heavy engraved timber
  ctx.fillStyle = RGBA(B.ink, .09); ctx.fillRect(x0 - 18, top - 22, x1 - x0 + 36, 22); ctx.fillRect(x0 - 18, top - 22, 16, bot - top + 24); ctx.fillRect(x1 + 2, top - 22, 16, bot - top + 24); ctx.strokeStyle = RGBA(B.ink, .85); ctx.lineWidth = 1.3; ctx.strokeRect(x0 - 18, top - 22, x1 - x0 + 36, 22); ctx.strokeRect(x0 - 18, top - 22, 16, bot - top + 24); ctx.strokeRect(x1 + 2, top - 22, 16, bot - top + 24);
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 - 12 + i * 4, top - 10); ctx.lineTo(x0 - 12 + i * 4, top + 6); ctx.strokeStyle = RGBA(B.ink, .18); ctx.lineWidth = .7; ctx.stroke(); }
  // the shed: the warp lifts around the pointer, where the shuttle passes
  const px = P.moved ? cl(P.x, x0, x1) : x0 + (x1 - x0) * .5; for (const wx of warpX) {
    const lift = Math.max(0, 1 - Math.abs(wx - px) / 90);
    ctx.beginPath(); ctx.moveTo(wx, top); ctx.lineTo(wx + Math.sin(t * .7 + wx * .05) * .5, fell - lift * 14); ctx.strokeStyle = RGBA(B.ink, .26 + lift * .5); ctx.lineWidth = .8 + lift * .5; ctx.stroke();
  }
  // the woven cloth
  ctx.save(); ctx.beginPath(); ctx.rect(x0, fell, x1 - x0, bot - fell); ctx.clip(); ctx.fillStyle = RGBA(B.a2, .08); ctx.fillRect(x0, fell, x1 - x0, bot - fell);
  for (let y = fell; y < bot; y += 1.6) { ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.strokeStyle = RGBA(B.ink, .05); ctx.lineWidth = .6; ctx.stroke(); }
  clothRows(x0, x1, fell, bot);
  ctx.restore(); ctx.beginPath(); ctx.moveTo(x0, fell); ctx.lineTo(x1, fell); ctx.strokeStyle = RGBA(B.ink, .9); ctx.lineWidth = 1.7; ctx.stroke();
  // the roller at the cloth's foot
  ctx.beginPath(); ctx.ellipse(W * .6, bot + 6, (x1 - x0) * .53, 8, 0, 0, TAU); ctx.fillStyle = RGBA(B.ink, .13); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .75); ctx.lineWidth = 1.3; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1 + 20, bot + 6); ctx.lineTo(x1 + 34, bot + 6); ctx.stroke();
  // the shuttle running the shed
  const shx = lerp(x0 + 12, x1 - 12, Math.sin(t * 2.1) * .5 + .5); const shy = fell - (P.moved ? 13 : 1) - 2;
  ctx.beginPath(); ctx.moveTo(shx - 16, shy); ctx.lineTo(shx, shy - 4.4); ctx.lineTo(shx + 16, shy); ctx.lineTo(shx, shy + 4.4); ctx.closePath(); ctx.fillStyle = RGBA(B.a2, .95); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .9); ctx.lineWidth = .9; ctx.stroke();
  // the widow at her stool, one hand up at the cloth
  const wx = W * .19; ctx.strokeStyle = RGBA(B.ink, .7); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(wx - 22, H * .795); ctx.lineTo(wx + 26, H * .795); ctx.lineTo(wx + 26, H * .72); ctx.stroke();
  Wd.figure(ctx, 'figure', wx, H * .79, H * .21, { ink: B.ink });
  ctx.beginPath(); ctx.moveTo(wx + 4, H * .7); ctx.lineTo(x0 - 6, fell + 6); ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.44); if (t > 2.4) say(1);
}` },

/* 29 — THE UNDERSTUDY MOON (cosmos). It rehearses the rise, and is never called. */
{ n: 29, script: `
let craters = [], motes = [];
__init = __rs = function () {
  craters = []; motes = []; for (let i = 0; i < 22; i++) craters.push({ a: rnd(TAU), d: Math.sqrt(rnd(1)), r: rnd(.15, .025) });
  for (let i = 0; i < 40; i++) motes.push({ a: rnd(TAU), d: rnd(1.6, 1.05), p: rnd(TAU) });
};
function gate(t) {
  const c = t % 8.6; if (c < 2.9) return smooth(0, 2.9, c); if (c < 4.3) return 1; if (c < 6.2) return 1 - smooth(4.3, 6.2, c);
  return 0;
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const u = gate(t); const cx = W * .63, baseY = H * .96, R = H * .118; const x = cx + Math.sin(u * 1.1) * W * .045;
  const y = baseY - Math.sin(u * Math.PI * .5) * H * .64; const cueX = cx + Math.sin(1.1) * W * .045, cueY = baseY - H * .74;
  // the cue: where it is supposed to stand
  ctx.setLineDash([2, 6]);
  ctx.strokeStyle = RGBA(B.ink, .34);
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(cueX, cueY, R, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cueX - R * 1.3, cueY); ctx.lineTo(cueX - R * 1.75, cueY); ctx.moveTo(cueX + R * 1.3, cueY); ctx.lineTo(cueX + R * 1.75, cueY); ctx.stroke(); ctx.setLineDash([]);
  // the arc of the rehearsal
  ctx.strokeStyle = RGBA(B.a2, .45); ctx.lineWidth = 1; ctx.setLineDash([1.5, 7]); ctx.beginPath(); for (let i = 0; i <= 30; i++) {
    const q = i / 30, qx = cx + Math.sin(q * 1.1) * W * .045, qy = baseY - Math.sin(q * Math.PI * .5) * H * .64;
    i ? ctx.lineTo(qx, qy) : ctx.moveTo(qx, qy);
  }
  ctx.stroke(); ctx.setLineDash([]);
  glow(x, y, R * 4.4, B.a2, .07 + .09 * u); ctx.beginPath(); ctx.arc(x, y, R, 0, TAU);
  const g = ctx.createLinearGradient(x - R, y - R, x + R * .8, y + R);
  g.addColorStop(0, RGBA(B.ink, .96)); g.addColorStop(.62, RGBA(B.ink, .74)); g.addColorStop(1, 'rgba(90,102,150,.45)'); ctx.fillStyle = g; ctx.fill();
  for (const c of craters) {
    const px = x + Math.cos(c.a) * c.d * R * .9, py = y + Math.sin(c.a) * c.d * R * .9;
    ctx.beginPath(); ctx.arc(px, py, R * c.r, 0, TAU); ctx.fillStyle = 'rgba(40,44,72,.22)'; ctx.fill(); ctx.beginPath(); ctx.arc(px - R * c.r * .2, py - R * c.r * .3, R * c.r * .8, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = .7; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = 1; ctx.stroke(); for (const m of motes) {
    const mx = x + Math.cos(m.a) * R * m.d, my = y + Math.sin(m.a) * R * m.d;
    ctx.beginPath(); ctx.arc(mx, my, .9, 0, TAU); ctx.fillStyle = RGBA(B.ink, .1 * (1 + Math.sin(t + m.p))); ctx.fill();
  }
  const lx = W * .22, ly = H * 1.32 - Math.sqrt(Math.pow(H * .78, 2) - Math.pow(lx - W * .5, 2));
  Wd.figure(ctx, 'figure', lx, ly + 2, H * .075, { rimColor: B.a2, alpha: .85 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66); if (t > 2.6) say(1);
}` },

/* 30 — THE WIND'S LEDGER (night). The field keeps the wind's handwriting. */
{ n: 30, script: `
let ink = null, ic = null, iw = 0, ih = 0, rowsN = 10, pen = null; const SC = .6;
__init = __rs = function () {
  const hy = H * .645, fy = H * .975;
  iw = Math.floor(W * SC); ih = Math.floor((fy - hy) * SC);
  ink = document.createElement('canvas'); ink.width = iw; ink.height = ih;
  ic = ink.getContext('2d');
  pen = { x: 6, row: 0, ph: 0, y: 0, p: 0 };
  write(iw * 3.4);
};
function write(n) {
  const rh = ih / rowsN, A = rh * .34; for (let k = 0; k < n; k++) {
    const base = (pen.row + .62) * rh; const gust = (P.moved ? cl(-P.vy * .008, -.7, .7) : 0) + Math.sin(pen.x * .006 + pen.ph) * .5;
    pen.p += .11 * (.66 + .5 * Math.sin(pen.x * .017 + pen.ph) + gust * .5); const y = base + Math.sin(pen.p) * A + Math.sin(pen.p * 2.3 + 1) * A * .3;
    ic.strokeStyle = 'rgba(232,228,218,.42)'; ic.lineWidth = .5; ic.beginPath(); ic.moveTo(pen.x, pen.y || y); ic.lineTo(pen.x + 2.3, y); ic.stroke();
    pen.x += 2.3; pen.y = y;
    // loops, the marks of a fast hand
    if (Math.random() < .11) {
      ic.beginPath(); ic.ellipse(pen.x, y - A * .5, 1.5, A * 1.05, .25, 0, TAU); ic.stroke();
    } else if (Math.random() < .05) {
      ic.beginPath(); ic.moveTo(pen.x, y); ic.lineTo(pen.x + 2, y + A * 1.1); ic.lineTo(pen.x + 4, y + .6); ic.stroke();
    }
    if (Math.random() < .045) pen.x += rh * .7;
    if (pen.x > iw - 8) { pen.row = (pen.row + 1) % rowsN; pen.x = 4; pen.ph += 1.9; pen.p = 0; }
  }
}
function draw(t, dt) {
  const hy = H * .645, fy = H * .975;
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); ctx.strokeStyle = RGBA(B.a2, .22); ctx.lineWidth = .8; for (let i = 1; i <= rowsN; i++) {
    const y = hy + (i / rowsN) * (fy - hy); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(W * .045, hy + 2); ctx.lineTo(W * .045, fy); ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.2; ctx.stroke();
  if (ic) {
    write(P.moved ? 14 : 8); ctx.save(); ctx.globalAlpha = .8; ctx.drawImage(ink, 0, hy, W, fy - hy); ctx.restore();
  }
  // the wind, standing at the head of the column
  Wd.figure(ctx, 'figure', W * .16, H * .78, H * .16, { rimColor: B.a2, alpha: .95 }); ctx.beginPath(); for (let i = 0; i <= 20; i++) {
    const f = i / 20; ctx.lineTo(W * .16 + f * W * .1, H * .78 - H * .16 * .84 + Math.sin(f * 6 + t * 2.6) * 7 - f * 2);
  }
  ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1.2; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6); if (t > 2.4) say(1);
}` },

/* 31 — THE DROWNED LIBRARY (deep). Every book was read by the dark. */
{ n: 31, script: `
let books = [], kelp = [], bubbles = [];
__init = __rs = function () {
  books = []; kelp = []; bubbles = []; for (let i = 0; i < 9; i++) {
    books.push({ x: W * (.14 + rnd(.72, 0)), y: -.3 * H + i * H * .17 + rnd(26, -26),
      rot: rnd(.55, -.55), rv: rnd(.07, -.07), fan: rnd(.5, .12), v: rnd(.05, .028), s: rnd(H * .16, H * .11), d: rnd(TAU) });
  }
  for (let i = 0; i < 18; i++) kelp.push({ x: rnd(W), h: rnd(H * .34, H * .09), p: rnd(TAU) });
};
function book(b, t) {
  const s = b.s, h = s * .3; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot); ctx.scale(1, .82);
  // the page block: a slab with a striated fore-edge
  ctx.beginPath(); ctx.moveTo(-s * .5, -h * .55); ctx.lineTo(s * .487, -h * .6); ctx.lineTo(s * .5, h * .56); ctx.lineTo(-s * .5, h * .6); ctx.closePath(); ctx.fillStyle = 'rgba(1,4,8,.95)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-s * .46, -h * .42); ctx.lineTo(s * .44, -h * .47); ctx.lineTo(s * .455, h * .45); ctx.lineTo(-s * .46, h * .45); ctx.closePath(); ctx.fillStyle = RGBA(B.ink, .38); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = .8; ctx.stroke();
  for (let i = 1; i < 9; i++) {
    const f = i / 9, yy = lerp(-h * .5, h * .5, f); ctx.beginPath(); ctx.moveTo(-s * .44, yy); ctx.lineTo(s * .44 - Math.sin(f * 9) * .6, yy - .6);
    ctx.strokeStyle = 'rgba(6,10,14,.3)'; ctx.lineWidth = .5; ctx.stroke();
  }
  // a few pages escaping the fore-edge, fanning as it falls
  for (let i = 0; i < 3; i++) {
    const a = b.fan * (i + 1) * (1 + .16 * Math.sin(t * .7 + b.d + i)); const y0 = -h * .32 + i * h * .22;
    ctx.beginPath(); ctx.moveTo(s * .43, y0); ctx.quadraticCurveTo(s * (.52 + Math.cos(a) * .2), y0 + Math.sin(a) * h * .8,
      s * (.42 + Math.cos(a) * .22), y0 + Math.sin(a) * h * 1.2 + h * .1);
    ctx.lineTo(s * (.42 + Math.cos(a) * .22) - 2, y0 + Math.sin(a) * h * 1.2 + h * .16); ctx.quadraticCurveTo(s * (.5 + Math.cos(a) * .18), y0 + Math.sin(a) * h * .8 + 2, s * .42, y0 + 3); ctx.closePath(); ctx.fillStyle = RGBA(B.ink, .24); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .4); ctx.lineWidth = .7; ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(-s * .5, -h * .55); ctx.lineTo(s * .487, -h * .6); ctx.lineTo(s * .5, h * .56); ctx.lineTo(-s * .5, h * .6); ctx.closePath(); ctx.strokeStyle = RGBA(B.a1, .75); ctx.lineWidth = 1.1; ctx.stroke();
  // the spine, a raised band
  ctx.beginPath(); ctx.moveTo(-s * .44, -h * .52); ctx.lineTo(-s * .44, h * .55); ctx.strokeStyle = RGBA(B.a1, .85); ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); for (const k of kelp) {
    ctx.beginPath(); ctx.moveTo(k.x, H + 6);
    for (let i = 1; i <= 12; i++) { const f = i / 12; ctx.lineTo(k.x + Math.sin(f * 3 + t * .45 + k.p) * 16 * f, H - k.h * f); }
    ctx.strokeStyle = RGBA(B.a2, .34); ctx.lineWidth = 2; ctx.stroke();
  }
  Wd.ground(ctx, t, W, H);
  ctx.strokeStyle = RGBA(B.a1, .18); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, H * .955); ctx.lineTo(W, H * .955); ctx.stroke();
  // what has already arrived
  for (let i = 0; i < 6; i++) {
    const bx = W * (.52 + i * .075), by = H * (.965 - (i % 3) * .012); ctx.save(); ctx.translate(bx, by); ctx.rotate(-.12 - i * .19); ctx.scale(1, .5);
    ctx.beginPath(); ctx.moveTo(-W * .026, -4); ctx.lineTo(W * .026, -4); ctx.lineTo(W * .026, 4); ctx.lineTo(-W * .026, 4); ctx.closePath(); ctx.fillStyle = 'rgba(1,4,8,.9)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = .8; ctx.stroke(); ctx.restore();
  }
  for (let i = books.length - 1; i >= 0; i--) {
    const b = books[i];
    b.y += b.v * dt * 6; b.rot += b.rv * dt; b.rot = cl(b.rot, -1, 1);
    b.fan = cl(b.fan + dt * .05, 0, .5); if (b.y > H * 1.1) { b.y = -H * .16; b.x = W * (.14 + rnd(.72, 0)); b.fan = .1; }
    book(b, t); if (Math.random() < .1) bubbles.push({ x: b.x + rnd(16, -16), y: b.y, r: rnd(1.8, .5), v: rnd(30, 12) });
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const p = bubbles[i];
    p.y -= p.v * dt; p.x += Math.sin(p.y * .04) * 10 * dt; if (p.y < 0) { bubbles.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .34); ctx.lineWidth = .7; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66); if (t > 2.4) say(1);
}` },

/* 32 — THE CLOCKMAKER'S DAUGHTER (static). The train slips, and she is five minutes behind. */
{ n: 32, script: `
let gears = [], ticks = [], lastStep = 0, her = 0, herV = 0, pale = 0; const STEP = Math.PI / 6;
__init = __rs = function () {
  gears = []; ticks = []; lastStep = 0; her = 0; herV = 0;
  const spec = [[.46, .9, .075, 26, -.22], [.6, .87, .05, 17, .52], [.69, .94, .058, 20, -.3], [.78, .88, .038, 14, .4]];
  for (const [x, y, r, n, th] of spec) gears.push({ x: x * W, y: y * H, r: r * H, n, th, a: 0, a0: 0 });
  for (let i = 1; i < gears.length; i++) {
    const g0 = gears[i - 1], g1 = gears[i], d = g0.r + g1.r;
    g1.x = g0.x + Math.cos(g1.th) * d; g1.y = g0.y + Math.sin(g1.th) * d;
  }
};
function toothRing(g, a, gapAt) {
  ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, TAU); ctx.fillStyle = 'rgba(6,8,6,.85)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = 1; ctx.stroke(); const T = TAU / g.n; ctx.beginPath(); for (let i = 0; i < g.n; i++) {
    if (gapAt >= 0 && i === gapAt) continue;
    const b = a + i * T; ctx.moveTo(g.x + Math.cos(b) * g.r, g.y + Math.sin(b) * g.r);
    ctx.lineTo(g.x + Math.cos(b + T * .22) * g.r * 1.16, g.y + Math.sin(b + T * .22) * g.r * 1.16); ctx.lineTo(g.x + Math.cos(b + T * .56) * g.r * 1.16, g.y + Math.sin(b + T * .56) * g.r * 1.16); ctx.lineTo(g.x + Math.cos(b + T * .8) * g.r, g.y + Math.sin(b + T * .8) * g.r);
  }
  ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.arc(g.x, g.y, g.r * .74, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .8; ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const b = a + i * TAU / 4; ctx.beginPath(); ctx.moveTo(g.x + Math.cos(b) * g.r * .16, g.y + Math.sin(b) * g.r * .16);
    ctx.lineTo(g.x + Math.cos(b) * g.r * .7, g.y + Math.sin(b) * g.r * .7); ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(g.x, g.y, g.r * .16, 0, TAU); ctx.fillStyle = RGBA(B.a1, .7); ctx.fill();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const dcx = W * .63, dcy = H * .42, R = H * .28;
  // the dial
  ctx.beginPath(); ctx.arc(dcx, dcy, R, 0, TAU); ctx.fillStyle = 'rgba(5,7,6,.55)'; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.arc(dcx, dcy, R * .88, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .2); ctx.lineWidth = .8; ctx.stroke();
  for (let i = 0; i < 60; i++) {
    const b = -Math.PI / 2 + (i / 60) * TAU, big = i % 5 === 0;
    ctx.beginPath(); ctx.moveTo(dcx + Math.cos(b) * R * (big ? .8 : .86), dcy + Math.sin(b) * R * (big ? .8 : .86)); ctx.lineTo(dcx + Math.cos(b) * R * .88, dcy + Math.sin(b) * R * .88); ctx.strokeStyle = RGBA(B.ink, big ? .6 : .28); ctx.lineWidth = big ? 1.4 : .7; ctx.stroke();
  }
  // a step every two seconds, and five minutes gone with it
  const idx = Math.floor(t / 2.0); if (idx > lastStep) {
    lastStep = idx; for (let i = 0; i < 5; i++) ticks.push({ a: -Math.PI / 2 + (idx - 1) * STEP + i * STEP / 5, x: 0, y: 0, v: 0, life: 1 });
  }
  pale = idx * STEP + smooth(0, .5, (t / 2.0) % 1) * STEP;
  herV += (pale - STEP - her) * 26 * dt - herV * 5.2 * dt;
  her += herV * dt; const hand = (a, len, w, col, al) => {
    ctx.beginPath(); ctx.moveTo(dcx, dcy); ctx.lineTo(dcx + Math.cos(a - Math.PI / 2) * len, dcy + Math.sin(a - Math.PI / 2) * len); ctx.strokeStyle = RGBA(col, al); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
  };
  // the arc of the five minutes she has lost
  ctx.beginPath(); ctx.arc(dcx, dcy, R * .42, her - Math.PI / 2, pale - Math.PI / 2); ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 3; ctx.stroke();
  for (let i = 1; i < 5; i++) {
    const b = lerp(her, pale, i / 5);
    ctx.beginPath(); ctx.arc(dcx + Math.cos(b - Math.PI / 2) * R * .42, dcy + Math.sin(b - Math.PI / 2) * R * .42, 1.4, 0, TAU); ctx.fillStyle = RGBA(B.a1, .8); ctx.fill();
  }
  hand(pale, R * .74, 2.2, B.ink, .92);
  hand(her, R * .74, 2.2, B.a1, .95);
  hand(idx * .083, R * .42, 4, B.ink, .85); ctx.beginPath(); ctx.arc(dcx, dcy, 4, 0, TAU); ctx.fillStyle = RGBA(B.ink, .9); ctx.fill();
  for (let i = ticks.length - 1; i >= 0; i--) {
    const k = ticks[i]; if (!k.x) { k.x = dcx + Math.cos(k.a) * R * .9; k.y = dcy + Math.sin(k.a) * R * .9; }
    k.v += 300 * dt; k.y += k.v * dt; k.life -= dt * .45; if (k.life <= 0) { ticks.splice(i, 1); continue; }
    ctx.beginPath(); ctx.moveTo(k.x, k.y); ctx.lineTo(k.x + 1.5, k.y + 6); ctx.strokeStyle = RGBA(B.a1, k.life * .95); ctx.lineWidth = 1.4; ctx.stroke();
  }
  // the train, a tooth out of step
  for (let i = 0; i < gears.length; i++) {
    const g = gears[i], prev = i ? gears[i - 1] : null;
    g.a = prev ? -(prev.a * prev.r / g.r) + g.a0 : pale * .4; if (!i) g.a0 = 0; else if (!g.a0) g.a0 = g.a;
    toothRing(g, g.a, i === 1 ? Math.floor((-g.a / (TAU / g.n))) % g.n : -1);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.55); if (t > 2.6) say(1);
}` },

/* 33 — THE FIRE THAT LEARNED NAMES (ember). It burns only what it has been introduced to. */
{ n: 33, script: `
let things = [], front = 0, embers = [], smoke = [];
__init = __rs = function () {
  things = []; embers = []; smoke = []; front = 0; const kinds = ['tall', 'tree', 'vessel', 'tree', 'tall']; for (let i = 0; i < 5; i++) {
    const f = i / 4;
    things.push({ x: W * (.2 + f * .64), y: H * (.71 + f * .19), s: H * (.13 + f * .17), k: kinds[i], on: 0, named: i === 0 });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  // a far treeline, so the field has an edge
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 12) ctx.lineTo(x, H * .69 - Math.abs(Math.sin(x * .011)) * H * .045 - Math.abs(Math.sin(x * .031)) * H * .02);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fillStyle = 'rgba(12,6,4,.85)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, H * .69);
  for (let x = 0; x <= W; x += 12) ctx.lineTo(x, H * .69 - Math.abs(Math.sin(x * .011)) * H * .045);
  ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = 1; ctx.stroke();
  Wd.ground(ctx, t, W, H); const hy = H * .72;
  // furrows, so the field has depth
  ctx.strokeStyle = RGBA(B.a1, .12); ctx.lineWidth = 1; for (let i = -6; i <= 6; i++) {
    ctx.beginPath(); ctx.moveTo(W * .5 + i * W * .06, hy); ctx.lineTo(W * .5 + i * W * .5, H); ctx.stroke();
  }
  for (let i = 0; i < 9; i++) {
    const y = hy + Math.pow(i / 9, 1.8) * (H - hy); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.strokeStyle = RGBA(B.a1, .1); ctx.stroke();
  }
  for (const o of things) if (!o.named && Math.hypot(P.x - o.x, P.y - o.y) < o.s * .9) o.named = true;
  // it goes until it meets something it has not been introduced to
  let stop = W * 1.2; for (const o of things) if (!o.named && o.x > front) { stop = Math.min(stop, o.x - o.s * .5); break; }
  front += (front < stop - 3 ? 40 : 3) * dt;
  front = Math.min(front, stop); for (const o of things) {
    if (o.named && front > o.x - o.s * .45) o.on = Math.min(1, o.on + dt * .7);
    if (o.on > 0) {
      for (let i = 0; i < 2; i++) if (Math.random() < .5)
        embers.push({ x: o.x + rnd(o.s * .42, -o.s * .42), y: o.y - rnd(o.s * .95, 0), vy: rnd(-90, -30), vx: rnd(26, -8), l: 1, r: rnd(2, .7) });
      if (Math.random() < .3) smoke.push({ x: o.x + rnd(20, -20), y: o.y - o.s * .6, vy: rnd(-26, -12), r: rnd(16, 6), l: 1 });
    }
  }
  // the ground it has taken
  if (front > 2) {
    ctx.beginPath(); ctx.moveTo(0, H); for (let y = H; y > hy; y -= 8) ctx.lineTo(front - (y - hy) * .28 + Math.sin(y * .06) * 4, y); ctx.lineTo(0, hy); ctx.closePath(); ctx.fillStyle = 'rgba(7,3,2,.88)'; ctx.fill();
  }
  for (const o of things) {
    if (o.on < .6) {
      glow(o.x, o.y - o.s * .35, o.s * 1.1, B.a1, .16);
      Wd.figure(ctx, o.k, o.x, o.y, o.s, { rimColor: B.a1, alpha: 1, color: '#080403' });
    }
    if (o.named && front <= o.x - o.s * .44) {
      const r = o.s * .26; ctx.beginPath(); ctx.arc(o.x, o.y - o.s * .62, r, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.1; ctx.stroke();
      ctx.beginPath(); ctx.arc(o.x, o.y - o.s * .62, r * .55, 0, TAU); ctx.stroke();
    }
    if (o.on > .01) {
      const fl = o.s * (.25 + o.on * .8);
      glow(o.x, o.y - fl * .5, fl * 2.6, B.a1, .2 * o.on); for (let j = 0; j < 3; j++) {
        ctx.beginPath(); for (let i = 0; i <= 8; i++) {
          const f = i / 8; const xx = o.x + (j - 1) * fl * .26 + Math.sin(f * 6 + t * 5 + j + o.x) * fl * .24 * (1 - f);
          const yy = o.y - f * fl * (1.1 + .2 * Math.sin(t + j));
          i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy);
        }
        ctx.strokeStyle = RGBA(B.a1, (.5 + .3 * o.on) * (1 - j * .22)); ctx.lineWidth = 2.2 - j * .5; ctx.stroke();
      }
    }
  }
  // the front itself, a burning edge dragged across the field
  glow(front, H * .84, H * .26, B.a1, .3); for (let k = 0; k < 2; k++) {
    ctx.beginPath(); for (let y = hy + 2; y < H; y += 5) {
      const x = front - (y - hy) * .28 + Math.sin(y * .09 + t * 6 + k) * 5 - (k ? 4 : 0);
      y < hy + 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = k ? RGBA(B.a1, .35) : 'rgba(255,214,176,.95)'; ctx.lineWidth = k ? 8 : 2; ctx.stroke();
  }
  for (let j = 0; j < 7; j++) {
    const yy = hy + 10 + j * (H - hy) * .13, xx = front - (yy - hy) * .28;
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + Math.sin(t * 7 + j) * 9, yy - 12, xx + Math.sin(t * 5 + j * 2) * 5, yy - 20 - j * 2); ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.6; ctx.stroke();
  }
  for (let i = smoke.length - 1; i >= 0; i--) {
    const p = smoke[i];
    p.y += p.vy * dt; p.x += Math.sin(p.y * .02 + t) * 12 * dt; p.r += 9 * dt; p.l -= dt * .28; if (p.l <= 0) { smoke.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fillStyle = 'rgba(20,12,9,' + (.1 * p.l) + ')'; ctx.fill();
  }
  for (let i = embers.length - 1; i >= 0; i--) {
    const e = embers[i];
    e.vy += 5 * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.l -= dt * .2; if (e.l <= 0) { embers.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU); ctx.fillStyle = RGBA(B.a1, e.l * .85); ctx.fill();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.6); if (t > 2.4) say(1);
}` },

/* 34 — THE LEANING GARDEN (bloom). Everything grows away from the hand. */
{ n: 34, script: `
let stems = [];
__init = __rs = function () {
  stems = []; for (let i = 0; i < 9; i++) {
    stems.push({ x: W * (.1 + i * .095) + rnd(16, -16), h: rnd(H * .32, H * .14), ph: rnd(TAU), gy: H * .755,
      w: rnd(1.4, .8), bend: 0, bv: 0, head: rnd(1.2, .6), leaves: Math.floor(rnd(3, 2)) });
  }
  for (let i = 0; i < 6; i++) {
    stems.push({ x: W * (.16 + i * .14) + rnd(20, -20), h: rnd(H * .46, H * .3), ph: rnd(TAU), gy: H * .88,
      w: rnd(2.4, 1.5), bend: 0, bv: 0, head: rnd(2.1, 1.2), leaves: Math.floor(rnd(4, 2)) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const px = P.moved ? P.x : -9e3, py = P.y; for (const s of stems) {
    const gy = s.gy; const dx = s.x - px, dy = (gy - s.h * .8) - py; const d = Math.hypot(dx, dy) + 26;
    const force = P.moved ? cl(1 - d / (H * .7), 0, 1) * Math.sign(dx) * 1.2
      : Math.sin(t * .5 + s.ph) * .12;
    s.bv += (force - s.bend) * 9 * dt - s.bv * 2.6 * dt;
    s.bend += s.bv * dt; const tipX = s.x + s.bend * s.h * .78, tipY = gy - s.h * (1 - Math.abs(s.bend) * .18); ctx.beginPath(); ctx.moveTo(s.x, gy);
    ctx.bezierCurveTo(s.x + s.bend * s.h * .12, gy - s.h * .45, tipX - s.bend * s.h * .5, tipY + s.h * .2, tipX, tipY); ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = s.w; ctx.lineCap = 'round'; ctx.stroke(); for (let k = 1; k <= s.leaves; k++) {
      const f = k / (s.leaves + 1); const lx = lerp(s.x, tipX, f) + s.bend * s.h * .1 * f; const ly = lerp(gy, tipY, f) - Math.sin(f * 3) * 2;
      const dir = k % 2 ? 1 : -1;
      ctx.beginPath(); ctx.ellipse(lx + dir * 5, ly, 6, 2.3, dir * .5 + s.bend * .5, 0, TAU); ctx.fillStyle = RGBA(B.a1, .3); ctx.fill();
    }
    const r = s.head * s.h * .032; for (let k = 0; k < 7; k++) {
      const a = -Math.PI * .5 + (k - 3) * .46 + s.bend * .4;
      ctx.beginPath();
  ctx.moveTo(tipX, tipY - r * .4);
  ctx.lineTo(tipX + Math.cos(a) * r * 1.7, tipY - r * .4 + Math.sin(a) * r * 1.7); ctx.strokeStyle = RGBA(B.a1, .4); ctx.lineWidth = .9; ctx.stroke();
    }
    ctx.beginPath();
  ctx.arc(tipX, tipY - r * .5, r * .8, 0, TAU);
  ctx.fillStyle = RGBA(B.ink, .55);
  ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .5);
  ctx.lineWidth = 1;
  ctx.stroke(); ctx.beginPath(); ctx.moveTo(s.x, gy); ctx.lineTo(s.x + Math.sin(t * .8 + s.ph) * 2, gy - 6); ctx.strokeStyle = RGBA(B.a1, .35); ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.55); if (t > 2.4) say(1);
}` },

/* 35 — THE SILENT FERRYMAN (deep). He was paid in stories and never listened. */
{ n: 35, script: `
let words = [], bubbles = []; const POOL = ['and then', 'she had', 'the water', 'remember', 'never', 'come back', 'my name', 'listen', 'the last'];
let rel = 0;
__init = __rs = function () { words = []; bubbles = []; rel = 0; for (let i = 0; i < 8; i++) words.push(spawn(H * (.24 + i * .085), i)); };
function spawn(at, i) {
  return { x: W * (.3 + rnd(.42, 0)), y: at || H * (.16 + rnd(.34, 0)), w: POOL[Math.floor(rnd(POOL.length, 0))],
    vy: rnd(26, 12), vx: rnd(5, -5), rot: rnd(.3, -.3), l: 1, ph: i + rnd(6) };
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const wl = H * .19;
  // the surface, seen from beneath
  ctx.beginPath(); ctx.moveTo(0, wl - H * .02); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, wl - H * .02 + Math.sin(x * .012 + t * .9) * 3); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = 'rgba(2,5,9,.9)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .35); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, wl - H * .02);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, wl - H * .02 + Math.sin(x * .012 + t * .9) * 3);
  ctx.stroke();
  // the ferry, from under the hull, crossing away
  const bx = W * .58 + Math.sin(t * .12) * W * .04;
  ctx.beginPath(); ctx.moveTo(bx - W * .26, wl + 4); ctx.quadraticCurveTo(bx - W * .1, wl + H * .14, bx, wl + H * .15); ctx.quadraticCurveTo(bx + W * .1, wl + H * .14, bx + W * .26, wl + 2); ctx.quadraticCurveTo(bx, wl - 6, bx - W * .26, wl + 4); ctx.closePath(); ctx.fillStyle = 'rgba(1,4,8,.98)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .6); ctx.lineWidth = 1.3; ctx.stroke(); ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = .9; for (let i = -5; i <= 5; i++) {
    const x0 = bx + i * W * .042; ctx.beginPath(); ctx.moveTo(x0, wl + 2); ctx.lineTo(x0 * .82 + bx * .18, wl + H * .1 - Math.abs(i) * 1.6); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(bx - W * .24, wl + H * .1); ctx.lineTo(bx + W * .24, wl + H * .1); ctx.stroke();
  // the lantern at the stern, hanging under the waterline
  glow(bx - W * .19, wl + H * .1, H * .2, B.a1, .3);
  Wd.figure(ctx, 'lantern', bx - W * .19, wl + H * .135, H * .035, { rimColor: B.a1, alpha: 1 });
  glow(bx - W * .19, wl + H * .12, H * .05, B.a1, .5);
  Wd.ground(ctx, t, W, H);
  // the listener, in the dark below
  glow(W * .2, H * .86, H * .26, B.a2, .06);
  Wd.figure(ctx, 'figure', W * .2, H * .99, H * .32, { rimColor: B.a1, alpha: 1, color: '#04121A' });
  ctx.beginPath(); ctx.ellipse(W * .2, H * .99, H * .1, H * .012, 0, 0, TAU); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill();
  rel += dt; if (rel > 1.5) { rel = 0; words.push(spawn(wl + H * .16 + rnd(14), words.length)); }
  for (let i = words.length - 1; i >= 0; i--) {
    const o = words[i];
    o.y += o.vy * dt; o.x += (o.vx + Math.sin(t * .9 + o.ph) * 6) * dt;
    o.rot += Math.sin(t * .7 + o.ph) * .2 * dt; if (P.moved && Math.hypot(P.x - o.x, P.y - o.y) < 76) {
      for (let k = 0; k < 5; k++) bubbles.push({ x: o.x + rnd(14, -14), y: o.y + rnd(8, -8), r: rnd(2.2, .6), l: 1 });
      words.splice(i, 1); continue;
    }
    o.l = cl(1 - Math.max(0, (o.y - H * .58) / (H * .3)), 0, 1); if (o.y > H * .99 || o.l <= 0) { words.splice(i, 1); continue; }
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.rot * .35); ctx.font = '400 ' + (9 + (o.y / H) * 4).toFixed(1) + 'px "IBM Plex Mono", monospace'; ctx.textAlign = 'center'; ctx.fillStyle = RGBA(B.ink, .58 * o.l); ctx.fillText(o.w, 0, 0); ctx.restore();
  }
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.y -= 40 * dt; b.l -= dt * .6; if (b.l <= 0 || b.y < 0) { bubbles.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .34 * b.l); ctx.lineWidth = .7; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.7); if (t > 2.4) say(1);
}` },

/* 36 — THE NINEFOLD KNOT (glass). It loosens when ignored and tightens when watched. */
{ n: 36, script: `
let K = 0, KV = 0, pts = []; const NS = 260;
__init = __rs = function () { pts = new Array(NS + 1); };
function knot(th, kap, ry) {
  const R = H * .135 * (1.06 - .1 * kap); const x = Math.sin(th) + 2 * kap * Math.sin(2 * th); const y = Math.cos(th) - 2 * kap * Math.cos(2 * th);
  const z = -kap * Math.sin(3 * th); const X = x * Math.cos(ry) - z * Math.sin(ry); const Z = x * Math.sin(ry) + z * Math.cos(ry);
  return { X, Y: y, Z };
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const cx = W * .42, cy = H * .42; const near = P.moved ? cl(1 - Math.hypot(P.x - cx, P.y - cy) / (H * .75), 0, 1) : 0;
  KV += (near * 1.1 - K) * 3.2 * dt - KV * 2.2 * dt;
  K = cl(K + KV * dt, 0, 1); const kap = .16 + .84 * K; const ry = -.5 + Math.sin(t * .16) * .22; ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(W * .04, H * .1);
  ctx.lineTo(W * .36, H * .1);
  ctx.lineTo(W * .36, H * .58);
  ctx.lineTo(W * .04, H * .58);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(W * .04, H * .1);
  ctx.lineTo(W * .36, H * .58);
  ctx.moveTo(W * .36, H * .1);
  ctx.lineTo(W * .04, H * .58);
  ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, H * .78); ctx.lineTo(W, H * .78); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx + H * .04, H * .79, H * .13 * (.5 + K * .5), H * .018, 0, 0, TAU); ctx.fillStyle = RGBA(B.ink, .1); ctx.fill();
  const S = H * .135; for (let i = 0; i <= NS; i++) pts[i] = knot((i / NS) * TAU, kap, ry); const p0 = pts[0];
  ctx.beginPath(); ctx.moveTo(cx + p0.X * .55, -10); ctx.lineTo(cx + p0.X * S, cy + p0.Y * S * .78 - p0.Z * S * .3); ctx.strokeStyle = RGBA(B.a2, .75); ctx.lineWidth = 2; ctx.stroke(); const proj = (p) => [cx + p.X * S, cy + p.Y * S * .78 - p.Z * S * .3];
  const order = []; for (let i = 0; i < NS; i++) order.push(i);
  order.sort((a, b) => (pts[a].Z + pts[a + 1].Z) - (pts[b].Z + pts[b + 1].Z)); ctx.lineCap = 'round'; for (const i of order) {
    const [ax, ay] = proj(pts[i]), [bx, by] = proj(pts[i + 1]); const dep = cl((pts[i].Z + 2.4) / 4.8, 0, 1);
    ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.strokeStyle = RGBA('#0f1720', .97);
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ax, ay - 1.6); ctx.lineTo(bx, by - 1.6); ctx.strokeStyle = RGBA(B.a1, .1 + .16 * dep); ctx.lineWidth = 4.6; ctx.stroke(); ctx.beginPath(); ctx.moveTo(ax, ay - 2.6); ctx.lineTo(bx, by - 2.6); ctx.strokeStyle = RGBA(B.ink, .1 + .28 * dep); ctx.lineWidth = 1.5; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4); if (t > 2.4) say(1);
}` },

/* 37 — THE ASHEN FEAST (ember). Everything on the table is already gone. */
{ n: 37, script: `
let set = [], ash = [];
__init = __rs = function () {
  set = []; ash = []; const kinds = ['plate', 'goblet', 'candle', 'plate', 'goblet', 'bowl']; for (let i = 0; i < 6; i++) {
    const f = i / 5;
    set.push({ x: W * (.24 + f * .68), y: H * (.655 + f * .215), s: H * (.05 + f * .085), kind: kinds[i], burn: 0, p: rnd(TAU), a: -.06 });
  }
};
function chair(x, y, h) {
  ctx.fillStyle = 'rgba(9,5,4,.98)'; ctx.beginPath(); ctx.moveTo(x - h * .3, y); ctx.lineTo(x - h * .3, y - h); ctx.quadraticCurveTo(x - h * .28, y - h * 1.12, x - h * .16, y - h * 1.12); ctx.lineTo(x + h * .16, y - h * 1.12); ctx.quadraticCurveTo(x + h * .28, y - h * 1.12, x + h * .3, y - h); ctx.lineTo(x + h * .3, y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.3; ctx.stroke(); ctx.fillStyle = 'rgba(9,5,4,.98)'; ctx.beginPath(); ctx.moveTo(x - h * .36, y - h * .42); ctx.lineTo(x + h * .36, y - h * .42); ctx.lineTo(x + h * .32, y - h * .36); ctx.lineTo(x - h * .32, y - h * .36); ctx.closePath(); ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .4); ctx.stroke(); ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = 1.6;
  for (const dx of [-.26, -.2, .2, .26]) { ctx.beginPath(); ctx.moveTo(x + dx * h, y - h * .36); ctx.lineTo(x + dx * h * 1.1, y); ctx.stroke(); }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the table, edge-on and long
  ctx.beginPath(); ctx.moveTo(-10, H * .62); ctx.lineTo(W * 1.05, H * .84); ctx.lineTo(W * 1.05, H * .96); ctx.lineTo(-10, H * .7); ctx.closePath(); ctx.fillStyle = 'rgba(10,5,4,.96)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-10, H * .66); ctx.lineTo(W * 1.05, H * .885); ctx.strokeStyle = RGBA(B.a1, .18); ctx.lineWidth = 5; ctx.stroke();
  chair(W * .14, H * .665, H * .46); for (const o of set) {
    const near = P.moved && Math.hypot(P.x - o.x, P.y - o.y) < o.s * 1.5;
    o.burn = cl(o.burn + dt * (near ? .38 : .045), 0, 1); const a = 1 - o.burn * o.burn, { x, y, s } = o; if (a > .03 && o.kind === 'plate') {
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(x, y + s * .16, s * 1.55, s * .34, o.a, 0, TAU); ctx.fillStyle = 'rgba(6,3,2,.9)'; ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y, s * 1.5, s * .44, o.a, 0, TAU); ctx.fillStyle = 'rgba(28,15,10,.95)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y + s * .06, s * .9, s * .24, o.a, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .9; ctx.stroke(); ctx.restore();
    } else if (a > .03 && o.kind === 'goblet') {
      ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(x - s * .5, 0, x + s * .5, 0);
      g.addColorStop(0, 'rgba(30,16,11,.95)'); g.addColorStop(.5, 'rgba(240,223,200,.12)'); g.addColorStop(1, 'rgba(30,16,11,.95)');
      ctx.beginPath(); ctx.moveTo(x - s * .42, y - s * 1.5); ctx.quadraticCurveTo(x - s * .4, y - s * .55, x, y - s * .55); ctx.quadraticCurveTo(x + s * .4, y - s * .55, x + s * .42, y - s * 1.5); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y - s * .55); ctx.lineTo(x, y - s * .12); ctx.moveTo(x - s * .3, y); ctx.quadraticCurveTo(x, y - s * .06, x + s * .3, y); ctx.strokeStyle = RGBA(B.a1, .8); ctx.stroke(); ctx.restore();
    } else if (a > .03 && o.kind === 'bowl') {
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.ellipse(x, y, s * 1.1, s * .3, o.a, 0, TAU); ctx.fillStyle = 'rgba(30,16,11,.95)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 1.3; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y - s * .12, s * 1.05, s * .26, o.a, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    } else if (a > .03) {
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x - s * .13, y); ctx.lineTo(x - s * .1, y - s * 2.1); ctx.lineTo(x + s * .1, y - s * 2.1); ctx.lineTo(x + s * .13, y); ctx.closePath(); ctx.fillStyle = 'rgba(240,223,200,.16)'; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .65); ctx.lineWidth = 1; ctx.stroke();
      const fl = s * (.8 + .2 * Math.sin(t * 8 + o.p));
      glow(x, y - s * 2.1 - fl * .5, s * 3.2, B.a1, .3); ctx.beginPath(); ctx.moveTo(x, y - s * 2.1);
      ctx.quadraticCurveTo(x + Math.sin(t * 5 + o.p) * fl * .5, y - s * 2.1 - fl * .6, x + Math.sin(t * 7 + o.p) * fl * .2, y - s * 2.1 - fl * 1.3); ctx.strokeStyle = RGBA(B.a1, .95); ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
    }
    if (Math.random() < .2 + o.burn * .6)
      ash.push({ x: x + rnd(s * 1.5, -s * 1.5), y: y - rnd(s * 1.6, 0), vx: rnd(14, -8), vy: rnd(-36, -12), l: 1, r: rnd(1.9, .5), h: rnd(1) });
  }
  for (let i = ash.length - 1; i >= 0; i--) {
    const q = ash[i];
    q.vy += 3 * dt; q.vx += Math.sin(q.y * .03 + t * .8) * 16 * dt;
    q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt * .24; if (q.l <= 0) { ash.splice(i, 1); continue; }
    ctx.beginPath(); ctx.arc(q.x, q.y, q.r * q.l, 0, TAU); ctx.fillStyle = q.h > .45 ? RGBA(B.a1, q.l * .6) : RGBA(B.ink, q.l * .3); ctx.fill();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.62); if (t > 2.6) say(1);
}` },

/* 38 — HOLLOW INSTRUMENTS (night). The room is the instrument; the source is nothing. */
{ n: 38, script: `
let bays = [], rings = []; const MODES = 6;
__init = __rs = function () {
  bays = []; rings = []; const xs = [.13, .37, .62, .87]; for (let i = 0; i < 3; i++) {
    const L = (xs[i + 1] - xs[i]) * W;
    bays.push({ x0: xs[i] * W, x1: xs[i + 1] * W, L, a: new Float32Array(MODES + 1), v: new Float32Array(MODES + 1), ph: i * .9, last: 0 });
    bays[i].a[Math.min(3, i + 2)] = .5;
  }
};
function pluck(b, xp, amp) {
  const f = cl((xp - b.x0) / b.L, .02, .98); for (let n = 1; n <= MODES; n++) b.v[n] += amp * Math.sin(n * Math.PI * f) / Math.pow(n, .9);
}
function curve(b, t, amp) {
  const y0 = H * .54; const pts = []; for (let i = 0; i <= 48; i++) {
    const f = i / 48, x = lerp(b.x0, b.x1, f); let y = 0;
    for (let n = 1; n <= MODES; n++) y += b.a[n] * Math.sin(n * Math.PI * f) * Math.cos(t * (1.5 + n * 1.1) + b.ph + n);
    pts.push([x, y0 + y * amp]);
  }
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  return pts;
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const gy = H * .84;
  // the hall
  for (let i = 0; i < 4; i++) {
    const x = W * (.13 + i * .247), w = 12 + (i % 2) * 6; ctx.fillStyle = 'rgba(2,3,5,.92)'; ctx.fillRect(x - w / 2, -10, w, gy + 10);
    ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1; ctx.strokeRect(x - w / 2, -10, w, gy + 10); ctx.fillStyle = RGBA(B.a2, .18); ctx.fillRect(x - w / 2 - 4, gy - 8, w + 8, 8);
  }
  Wd.ground(ctx, t, W, H);
  // plucking: the hand finds the bay and the wire answers with its whole spectrum
  let touched = -1; for (let i = 0; i < bays.length; i++) {
    const b = bays[i]; if (P.moved && P.x > b.x0 && P.x < b.x1 && Math.abs(P.y - H * .54) < H * .3) { touched = i; }
  }
  for (let i = 0; i < bays.length; i++) {
    const b = bays[i]; for (let n = 1; n <= MODES; n++) {
      b.v[n] += (-b.a[n] * (2.4 + n * 1.6)) * dt;
    }
    for (let n = 1; n <= MODES; n++) b.a[n] += b.v[n] * dt;
    b.a[MODES] = 0; for (let n = 1; n <= MODES; n++) b.a[n] = cl(b.a[n], -2.2, 2.2);
    if (touched === i && Math.abs(P.vx) + Math.abs(P.vy) > 2) { pluck(b, P.x, .09); rings.push({ x: P.x, y: H * .54, r: 4, l: 1 }); }
    const pts = curve(b, t, H * .16); ctx.strokeStyle = RGBA(B.a1, .1 + .2 * Math.abs(b.a[1] + b.a[2])); ctx.lineWidth = 7; ctx.stroke();
    ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1.3; ctx.stroke();
    // the wire's rest, and its ends at the columns
    ctx.beginPath(); ctx.moveTo(b.x0, H * .54); ctx.lineTo(b.x1, H * .54); ctx.strokeStyle = RGBA(B.ink, .12); ctx.lineWidth = .7; ctx.stroke();
    for (const px of [b.x0, b.x1]) {
      ctx.beginPath(); ctx.arc(px, H * .54, 2.6, 0, TAU); ctx.fillStyle = RGBA(B.a2, .8); ctx.fill();
    }
    if (touched === i) {
      ctx.beginPath(); ctx.arc(P.x, H * .54, 16, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .25 + .1 * Math.sin(t * 8)); ctx.lineWidth = 1; ctx.stroke();
    }
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.r += 150 * dt; r.l -= dt * .9; if (r.l <= 0) { rings.splice(i, 1); continue; }
    ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * .55, 0, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .3 * r.l); ctx.lineWidth = 1; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6); if (t > 2.4) say(1);
}` },

/* 39 — THE MARRIAGE OF WEATHER (cosmos). Two systems meet, and then it is quiet. */
{ n: 39, script: `
let ps = [], rings = [], married = 0;
__init = __rs = function () {
  ps = []; rings = []; married = 0; for (let i = 0; i < 1100; i++) {
    const side = i % 2;
    ps.push({ s: side, r: Math.pow(rnd(1), 1.7) * H * .26, th: rnd(TAU), w: rnd(1.5, .5), z: rnd(.5, .2), ph: rnd(TAU) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const mx = W * .56, my = H * .48; const sep = W * .19 * Math.pow(1 - cl((t - 1.0) / 6.0, 0, 1), 1.3);
  const push = P.down && Math.abs(P.x - mx) < W * .16 ? .22 : 0; const d = sep * (1 + push) + W * .035;
  const cx1 = mx - d, cy1 = my - d * .55, cx2 = mx + d, cy2 = my + d * .55;
  married = smooth(5.2, 6.6, t); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(cx1, cy1, H * .34, B.a1, .08);
  glow(cx2, cy2, H * .34, B.a2, .08); for (const p of ps) {
    const c = p.s ? [cx2, cy2] : [cx1, cy1];
    p.th += p.w * dt * (1.1 - married * .95) / (1 + p.r / (H * .16));
    // two arms, so they read as systems rather than clouds
    const arm = p.s ? 0 : Math.PI;
  const rr = p.r * (1 - married * .55); const a = p.th + arm + Math.sin(p.th * 2 + p.ph) * .12;
    const x = lerp(c[0], mx, married) + Math.cos(a) * rr;
  const y = lerp(c[1], my, married) + Math.sin(a) * rr * .55; const col = p.s ? B.a2 : B.a1;
    ctx.fillStyle = RGBA(col, (.2 + p.z * .9) * (1 - rr / (H * .3)));
  ctx.fillRect(x, y, 1 + p.z * 2.1, 1 + p.z * 2.1);
  }
  ctx.restore();
  // the quiet that follows
  if (t > 5.4) {
    const q = t - 5.4;
    glow(mx, my, H * .5, B.a1, .1 * Math.exp(-q * .5));
  ctx.beginPath(); ctx.arc(mx, my, 2.6, 0, TAU); ctx.fillStyle = RGBA(B.ink, .9); ctx.fill();
    for (let k = 0; k < 3; k++) {
      const rr = (q - k * .55) * W * .13;
  if (rr <= 0) continue; ctx.beginPath(); ctx.ellipse(mx, my, rr, rr * .4, 0, 0, TAU);
      ctx.strokeStyle = RGBA(B.ink, .3 * Math.exp(-rr / (W * .3))); ctx.lineWidth = 1; ctx.stroke();
    }
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.62); if (t > 2.6) say(1);
}` },

/* 40 — THE CARTOGRAPHER'S WIDOW (bone). The map finishes itself only where she is not. */
{ n: 40, script: `
let hx = null, hy = null, N = 0, done = 0, coast = [], range = [];
__init = __rs = function () {
  const st = 3.4, w = W * .92, h = H * .88, ox = W * .04, oy = H * .06; const cols = Math.floor(w / st), rows = Math.floor(h / st);
  N = cols * rows; hx = new Float32Array(N); hy = new Float32Array(N); let k = 0; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    hx[k] = ox + c * st + (r % 2) * st * .5; hy[k] = oy + r * st; k++;
  }
  done = 0;
  coast = []; range = []; for (let i = 0; i <= 46; i++) {
    const f = i / 46;
    coast.push([W * (.04 + f * .92), H * (.66 + Math.sin(f * 4.4) * .07 + Math.sin(f * 11) * .02)]);
  }
  for (let m = 0; m < 4; m++) {
    const pts = [], cx = W * (.22 + m * .16), cy = H * (.42 - (m % 2) * .07), rr = H * (.1 + (m % 3) * .035); for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * TAU;
      pts.push([cx + Math.cos(a) * rr * 1.5, cy + Math.sin(a) * rr * .8 + Math.sin(a * 3 + m) * rr * .12]);
    }
    range.push(pts);
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  // the plate printing itself, top to bottom
  const p = cl(t / 3.6, 0, 1); const upTo = Math.floor(N * p); ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = .85; ctx.beginPath();
  while (done < upTo) {
    const x = hx[done], y = hy[done];
    done++; if (P.moved && Math.hypot(x - P.x, y - P.y) < 34) continue; ctx.moveTo(x, y); ctx.lineTo(x + 7.2, y - 4.4);
  }
  ctx.stroke();
  // the drawing that the hatching is under
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.beginPath();
  coast.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = RGBA(B.ink, .9); ctx.lineWidth = 1.5; ctx.stroke();
  for (let k = 1; k <= 7; k++) {
    ctx.beginPath();
    coast.forEach(([x, y], i) => { const yy = y + k * 4 * k * .55; i ? ctx.lineTo(x + Math.sin(i * .34 + k) * 3, yy) : ctx.moveTo(x, yy); });
    ctx.strokeStyle = RGBA(B.a1, .4 - k * .04); ctx.lineWidth = .7; ctx.stroke();
  }
  for (const pts of range) {
    ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.strokeStyle = RGBA(B.ink, .75); ctx.lineWidth = 1; ctx.stroke(); for (let k = 1; k <= 3; k++) {
      ctx.beginPath();
      pts.forEach(([x, y], i) => { const f = 1 - k * .22; const cx = (pts[0][0] + pts[20][0]) / 2, cy = (pts[0][1] + pts[20][1]) / 2; i ? ctx.lineTo(cx + (x - cx) * f, cy + (y - cy) * f) : ctx.moveTo(cx + (x - cx) * f, cy + (y - cy) * f); });
      ctx.strokeStyle = RGBA(B.a2, .3); ctx.lineWidth = .6; ctx.stroke();
    }
  }
  ctx.restore(); ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1; ctx.strokeRect(W * .035, H * .05, W * .93, H * .9);
  Wd.figure(ctx, 'figure', W * .88, H * .92, H * .2, { ink: B.ink });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.42); if (t > 2.4) say(1);
}` },

/* 41 — THE NAMELESS GATE (night). It opens for whoever forgets. */
{ n: 41, script: `
let idle = 0, lx = -9e3, ly = -9e3, open = 0;
__init = __rs = function () { idle = 0; open = 0; };
function draw(t, dt) {
  if (Math.abs(P.x - lx) + Math.abs(P.y - ly) > 1.5) { idle = 0; lx = P.x; ly = P.y; }
  else idle += dt;
  open = lerp(open, smooth(.25, 2.2, idle), .12);
  Wd.sky(ctx, t, W, H); const gx = W * .61, gy = H * .8, gh = H * .5, gw = W * .22; const x0 = gx - gw * .5, x1 = gx + gw * .5;
  Wd.ground(ctx, t, W, H); const gap = open * gw * .72;
  // the light it lets out, pooling on the path
  if (gap > 1) {
    const g = ctx.createLinearGradient(gx - gap * .5, 0, gx + gap * .5, 0);
    g.addColorStop(0, RGBA(B.a2, .1)); g.addColorStop(.5, RGBA(B.ink, .7)); g.addColorStop(1, RGBA(B.a2, .1));
    ctx.fillStyle = g; ctx.fillRect(gx - gap * .5, gy - gh, gap, gh); const gg = ctx.createLinearGradient(0, gy, 0, H);
    gg.addColorStop(0, RGBA(B.ink, .16 * open)); gg.addColorStop(1, RGBA(B.ink, 0));
    ctx.beginPath(); ctx.moveTo(gx - gap * .5, gy); ctx.lineTo(gx + gap * .5, gy); ctx.lineTo(gx + gap * 1.8, H); ctx.lineTo(gx - gap * 1.8, H); ctx.closePath(); ctx.fillStyle = gg; ctx.fill();
    glow(gx, gy - gh * .45, gh * .8, B.ink, .05 * open);
  }
  // the frame: two posts with a face turned toward us
  const post = (px, side) => {
    ctx.fillStyle = 'rgba(3,5,8,.98)'; ctx.fillRect(px - 12, gy - gh - 18, 24, gh + 24); ctx.strokeStyle = RGBA(B.a2, .85); ctx.lineWidth = 1.4; ctx.strokeRect(px - 12, gy - gh - 18, 24, gh + 24); ctx.fillStyle = 'rgba(9,13,19,.98)'; ctx.beginPath(); ctx.moveTo(px + side * 12, gy - gh - 18); ctx.lineTo(px + side * 26, gy - gh - 26); ctx.lineTo(px + side * 26, gy + 6); ctx.lineTo(px + side * 12, gy + 6); ctx.closePath(); ctx.fill(); ctx.strokeStyle = RGBA(B.a2, .45); ctx.stroke(); ctx.strokeStyle = RGBA(B.a2, .22); ctx.lineWidth = .8; for (let i = 1; i < 6; i++) {
      const yy = gy - gh - 18 + (i / 6) * (gh + 24); ctx.beginPath(); ctx.moveTo(px - 12, yy); ctx.lineTo(px + 12, yy); ctx.stroke();
    }
  };
  post(x0 - 12, -1); post(x1 + 12, 1);
  // the lintel and the leaves
  ctx.fillStyle = 'rgba(3,5,8,.98)'; ctx.fillRect(x0 - 26, gy - gh - 38, gw + 52, 22); ctx.strokeStyle = RGBA(B.a2, .9); ctx.lineWidth = 1.4; ctx.strokeRect(x0 - 26, gy - gh - 38, gw + 52, 22);
  const leafW = Math.max(0, gw * .5 - gap * .5); for (const dir of [-1, 1]) {
    const lx0 = gx + dir * gap * .5; ctx.save(); ctx.beginPath(); ctx.rect(lx0, gy - gh, dir * leafW, gh); ctx.clip();
    ctx.fillStyle = 'rgba(7,10,14,.99)'; ctx.fillRect(lx0, gy - gh, dir * leafW, gh); for (let r = 1; r < 7; r++) for (let c = 1; c < 5; c++) {
      ctx.beginPath(); ctx.arc(lx0 + dir * (c * leafW / 5.5), gy - gh + r * gh / 7, 1.7, 0, TAU); ctx.fillStyle = RGBA(B.a2, .35); ctx.fill();
    }
    ctx.restore(); ctx.beginPath(); ctx.moveTo(lx0, gy); ctx.lineTo(lx0, gy - gh); ctx.strokeStyle = RGBA(B.a2, .85); ctx.lineWidth = 1.3; ctx.stroke(); ctx.beginPath(); ctx.moveTo(lx0, gy - gh); ctx.lineTo(lx0 + dir * leafW, gy - gh); ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1; ctx.stroke();
  }
  if (open > .05) {
    ctx.beginPath(); ctx.moveTo(gx, gy - gh + 2); ctx.lineTo(gx, gy); ctx.strokeStyle = RGBA(B.ink, .85 * open); ctx.lineWidth = 1.4; ctx.stroke();
  }
  // the path, and the threshold
  ctx.beginPath(); ctx.moveTo(x0 - 4, gy); ctx.lineTo(W * .22, H + 10); ctx.moveTo(x1 + 4, gy); ctx.lineTo(W * .92, H + 10); ctx.strokeStyle = RGBA(B.a2, .25); ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0 - 20, gy); ctx.lineTo(x1 + 20, gy); ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1.2; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6); if (t > 2.4) say(1);
}` },

/* 42 — THE TIN FOREST (static). It grows exactly where it is told. */
{ n: 42, script: `
let trees = [], curT = 0; const GRID = 26;
__init = __rs = function () {
  trees = []; const gx = (x) => Math.round(x / GRID) * GRID; for (const [x, h] of [[.14, .26], [.3, .34], [.52, .2], [.74, .3], [.88, .22]]) {
    trees.push({ x: gx(x * W), h: h * H, t0: -9, list: segs(gx(x * W), Math.round(H * .78 / GRID) * GRID, h * H, x) });
  }
};
function segs(x, y, h, j) {
  const out = []; const walk = (bx, by, a, len, depth) => {
    const n = 2; let cx = bx, cy = by; for (let i = 0; i < n; i++) {
      const nx = cx + Math.cos(a) * len / n, ny = cy + Math.sin(a) * len / n;
      out.push([cx, cy, nx, ny, depth]);
      cx = nx; cy = ny;
    }
    if (depth >= 3) return;
    walk(cx, cy, a - .34 - j * .07, len * (.58 + j * .02), depth + 1);
    walk(cx, cy, a + .3 + j * .05, len * (.64 + j * .03), depth + 1);
  };
  walk(x, y, -Math.PI / 2, h, 0);
  return out;
}
const q3 = (v) => Math.round(v / 3) * 3;
function wire(t, x, y, h, p, list) {
  for (const [x0, y0, x1, y1, d] of list) {
    if (p < d / 4.4) continue;
    ctx.beginPath(); ctx.moveTo(q3(x0), q3(y0)); ctx.lineTo(q3(x1), q3(y1)); ctx.strokeStyle = RGBA(B.ink, .9 - d * .17); ctx.lineWidth = 1.7 - d * .38; ctx.stroke();
    if (d === 3) { ctx.fillStyle = RGBA(B.a1, .55); ctx.fillRect(q3(x1) - 1, q3(y1) - 1, 2, 2); }
  }
  ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y); ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.5; ctx.stroke();
}
__pd = function () {
  const gx = Math.round(P.x / GRID) * GRID, gy = Math.round((H * .78) / GRID) * GRID; if (trees.some((tr) => Math.abs(tr.x - gx) < GRID * .6)) return;
  trees.push({ x: gx, y: gy, h: H * .3, t0: curT, list: segs(gx, gy, H * .3, Math.sin(gx)) });
};
function draw(t, dt) {
  curT = t;
  Wd.sky(ctx, t, W, H); const gy = Math.round((H * .78) / GRID) * GRID;
  // the grid it obeys
  ctx.strokeStyle = RGBA(B.a1, .12); ctx.lineWidth = .7;
  for (let x = 0; x <= W; x += GRID) { ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x, gy); ctx.stroke(); }
  for (let y = gy; y <= H; y += GRID) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2; ctx.stroke();
  Wd.ground(ctx, t, W, H);
  // where a tree would go
  if (P.moved && P.y > gy - 40) {
    const cx = Math.round(P.x / GRID) * GRID;
    ctx.beginPath(); ctx.rect(cx - GRID * .5, gy - GRID * .5, GRID, GRID); ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = .8; ctx.stroke();
  }
  for (const tr of trees) {
    const p = tr.t0 > 0 ? cl((t - tr.t0) / 1.3, 0, 1) : 1; if (p <= 0) continue;
    wire(t, tr.x, tr.y || gy, tr.h, p, tr.list);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.5); if (t > 2.4) say(1);
}` },

/* 43 — WHAT THE DUST REMEMBERS (ember). Every mote was once a wall. */
{ n: 43, script: `
let pts = null, tx = null, ty = null, tz = null, N = 2400;
__init = __rs = function () {
  pts = new Float32Array(N * 2); tx = new Float32Array(N); ty = new Float32Array(N); tz = new Float32Array(N); let i = 0;
  const add = (x, y, z, jx, jy) => { if (i < N) { tx[i] = x + (Math.random() - .5) * (jx || 1.6); ty[i] = y + (Math.random() - .5) * (jy || 1.6); tz[i] = z; i++; } };
  const baseY = H * .84, top = H * .26, cx = W * .5; for (let c = 0; c < 5; c++) {
    const px = W * (.24 + c * .13), w = 7; for (let k = 0; k < 150; k++) {
      const f = k / 150;
      add(px + (f < .05 || f > .95 ? 0 : (k % 2 ? -w : w)), baseY - f * (baseY - top), Math.random());
    }
    for (let k = 0; k < 60; k++) add(px + (Math.random() - .5) * 40, top - 2 + Math.random() * 8, Math.random(), 2, 1);
    for (let k = 0; k < 26; k++) add(px + (Math.random() - .5) * 34, baseY - 2, Math.random(), 2, 1);
  }
  for (let k = 0; k < 300; k++) add(W * .19 + Math.random() * W * .62, top - 15 + Math.random() * 4, Math.random(), 2, 1);
  for (let k = 0; k < 170; k++) {
    const f = k / 170, a = Math.PI + f * Math.PI;
    add(cx + Math.cos(a) * W * .105, top - 16 + Math.sin(a) * H * .1, Math.random());
  }
  for (let k = 0; k < 260; k++) add(W * .19 + Math.random() * W * .62, baseY + 2 + Math.random() * 12, Math.random(), 2, 1);
  for (; i < N; i++) { const a = Math.random() * TAU, r = Math.random(); add(cx + Math.cos(a) * W * .55 * r, H * .5 + Math.sin(a) * H * .7 * r, Math.random()); }
  for (let k = 0; k < N; k++) {
    const a = Math.random() * TAU, r = Math.max(W, H) * Math.random();
    pts[k * 2] = W * .5 + Math.cos(a) * r; pts[k * 2 + 1] = H * .5 + Math.sin(a) * r * .7;
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const k = Math.min(1, t / 3.2), ease = k * k * (3 - 2 * k); for (let i = 0; i < N; i++) {
    const px = pts[i * 2], py = pts[i * 2 + 1];
  const pull = (1 - Math.pow(1 - ease, 3)) * .5 * Math.min(1, dt * 60);
    let nx = px + (tx[i] - px) * pull, ny = py + (ty[i] - py) * pull;
    nx += Math.sin(t * .7 + i) * .4; ny += Math.cos(t * .6 + i * 1.7) * .4; if (P.moved) {
      const dx = nx - P.x, dy = ny - P.y, d2 = dx * dx + dy * dy;
      if (d2 < 11000) { const f = (11000 - d2) / 11000 * 120 * dt / Math.sqrt(d2 + 1); nx += dx * f; ny += dy * f; }
    }
    pts[i * 2] = nx; pts[i * 2 + 1] = ny;
  const d3 = tz[i]; ctx.fillStyle = RGBA(B.a1, .1 + d3 * .45); ctx.fillRect(nx, ny, .8 + d3 * 1.1, .8 + d3 * 1.1);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.62); if (t > 2.4) say(1);
}` },

/* 44 — THE BALANCING STONE (glass). It weighed exactly what a promise weighs. */
{ n: 44, script: `
let th = .12, om = 0, dust = [], edge = []; const LIM = .32;
__init = __rs = function () {
  th = .12; om = 0; dust = []; edge = [];
  for (let i = 0; i < 16; i++) edge.push({ a: (i / 16) * TAU, r: .84 + Math.sin(i * 2.7) * .1 + Math.cos(i * 1.3) * .06 });
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const gx = W * .47, gy = H * .78, ph = H * .26, s = H * .2; const pxTop = gx, pyTop = gy - ph;
  const d = P.moved ? Math.hypot(P.x - pxTop, P.y - pyTop) : 9e3; const hold = cl(1 - d / (H * .6), 0, 1);
  om += ((9.8 / s * 22) * Math.sin(th) - om * 1.2) * dt;
  om += -th * hold * 30 * dt;
  om += hold * (P.moved ? (P.x - pxTop) * .0018 : 0);
  th += om * dt;
  if (th > LIM) { th = LIM; if (om > 0) { om = -om * .2; for (let i = 0; i < 3; i++) dust.push({ x: pxTop + rnd(6, -6), y: pyTop + s * .1, vy: rnd(24, 6), vx: rnd(12, -12), l: 1 }); } }
  if (th < -LIM) { th = -LIM; if (om < 0) om = -om * .2; }
  // the window on the wall, to make the room cold
  ctx.strokeStyle = RGBA(B.ink, .14); ctx.lineWidth = 1; ctx.strokeRect(W * .1, H * .16, W * .16, H * .3); ctx.beginPath(); ctx.moveTo(W * .18, H * .16); ctx.lineTo(W * .18, H * .46); ctx.moveTo(W * .1, H * .31); ctx.lineTo(W * .26, H * .31); ctx.stroke();
  // the pedestal and the needle
  ctx.beginPath(); ctx.moveTo(gx - 30, gy - 8); ctx.lineTo(gx - 15, gy - ph + 12); ctx.lineTo(gx + 15, gy - ph + 12); ctx.lineTo(gx + 30, gy - 8); ctx.closePath();
  const g3 = ctx.createLinearGradient(gx - 30, 0, gx + 30, 0);
  g3.addColorStop(0, '#D8DFE3'); g3.addColorStop(.5, '#EDF1F3'); g3.addColorStop(1, '#AEBCC4');
  ctx.fillStyle = g3; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = 1.1; ctx.stroke(); for (const yy of [gy - 8, gy - ph + 12]) {
    ctx.beginPath(); ctx.moveTo(gx - 34, yy); ctx.lineTo(gx + 34, yy); ctx.lineTo(gx + 30, yy - 6); ctx.lineTo(gx - 30, yy - 6); ctx.closePath(); ctx.fillStyle = '#DCE3E7'; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .5); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(gx - 5, gy - ph + 6); ctx.lineTo(gx, gy - ph - 16); ctx.lineTo(gx + 5, gy - ph + 6); ctx.closePath(); ctx.fillStyle = '#C9D4DA'; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .7); ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.ellipse(gx, gy + 3, H * .19, H * .024, 0, 0, TAU); ctx.fillStyle = RGBA(B.ink, .08); ctx.fill();
  // the stone on its point
  ctx.save(); ctx.translate(gx, gy - ph - 16); ctx.rotate(th); ctx.beginPath();
  edge.forEach((e, i) => {
    const x = Math.cos(e.a) * s * e.r * 1.25, y = -s * .42 + Math.sin(e.a) * s * e.r * .58;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }); ctx.closePath(); const g2 = ctx.createLinearGradient(-s, -s, s * .6, s * .5);
  g2.addColorStop(0, '#FFFFFF'); g2.addColorStop(.45, '#E4E8EA'); g2.addColorStop(1, '#9FB0B8');
  ctx.fillStyle = g2; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, s * .16); ctx.lineTo(s * .2, -s * .3); ctx.lineTo(s * .55, -s * .1); ctx.lineTo(s * .3, s * .1); ctx.closePath(); ctx.fillStyle = RGBA(B.ink, .10); ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .8; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .55, -s * .55); ctx.lineTo(-s * .2, -s * .8); ctx.strokeStyle = RGBA('#FFFFFF', .9); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); if (hold > .02) {
    glow(pxTop, pyTop - s * .4, s * 2, B.a1, .04 * hold);
    ctx.beginPath(); ctx.arc(pxTop, pyTop, 3 + hold * 4, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .45 * hold); ctx.lineWidth = 1; ctx.stroke();
  }
  for (let i = dust.length - 1; i >= 0; i--) {
    const p = dust[i];
    p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt * .8; if (p.l <= 0) { dust.splice(i, 1); continue; }
    ctx.fillStyle = RGBA(B.a2, p.l * .6); ctx.fillRect(p.x, p.y, 1.3, 1.3);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4); if (t > 2.4) say(1);
}` },

/* 45 — THE CARTOGRAPHER OF RAIN (deep). He draws each drop before it falls. */
{ n: 45, script: `
let drops = [], rings = [], acc = 0;
__init = __rs = function () { drops = []; rings = []; acc = 0; };
function addDrop(x, y) {
  drops.push({ x, y: y || H * (.08 + Math.random() * .3), hold: 0, v: 0, st: 0, len: 3 + Math.random() * 4 });
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const wy = H * .63;
  // the chart: a faint rule over the sky
  ctx.strokeStyle = RGBA(B.a1, .1); ctx.lineWidth = .7;
  for (let x = 0; x < W; x += W / 12) { ctx.beginPath(); ctx.moveTo(x, H * .04); ctx.lineTo(x, wy); ctx.stroke(); }
  for (let y = H * .04; y < wy; y += (wy - H * .04) / 7) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  acc += dt; if (acc > .12) { acc = 0; addDrop(W * (.08 + Math.random() * .84)); }
  if (P.moved && Math.abs(P.vx) + Math.abs(P.vy) > 6 && Math.random() < .7 && P.y < wy) addDrop(P.x, P.y);
  for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i]; if (d.st === 0) {
      d.hold += dt;
      ctx.beginPath(); ctx.moveTo(d.x, d.y - d.len); ctx.lineTo(d.x, d.y); ctx.strokeStyle = RGBA(B.a2, .8); ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(d.x - 2.4, d.y - d.len); ctx.lineTo(d.x + 2.4, d.y - d.len); ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = .8; ctx.stroke(); if (d.hold > .75) d.st = 1;
    } else {
      d.v += 900 * dt; d.y += d.v * dt;
      ctx.beginPath(); ctx.moveTo(d.x, d.y - 9); ctx.lineTo(d.x, d.y); ctx.strokeStyle = RGBA(B.ink, .7); ctx.lineWidth = 1.2; ctx.stroke();
      if (d.y > wy) { rings.push({ x: d.x, y: wy, r: 1, l: 1 }); drops.splice(i, 1); continue; }
    }
  }
  // the water it falls into
  ctx.beginPath(); ctx.moveTo(0, wy); for (let x = 0; x <= W; x += 16) ctx.lineTo(x, wy + Math.sin(x * .02 + t * .8) * 1.6); ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.1; ctx.stroke(); for (let i = rings.length - 1; i >= 0; i--) {
    const r = rings[i];
    r.r += 34 * dt; r.l -= dt * 1.1; if (r.l <= 0) { rings.splice(i, 1); continue; }
    ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * .3, 0, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .5 * r.l); ctx.lineWidth = .9; ctx.stroke();
  }
  Wd.ground(ctx, t, W, H);
  // he stands at the edge of the water with his board
  const fx = W * .88, fy = wy + 2;
  Wd.figure(ctx, 'figure', fx, fy, H * .2, { rimColor: B.a1, alpha: .95, color: '#02070B' });
  ctx.save(); ctx.translate(fx + 12, fy - H * .13); ctx.rotate(-.22); ctx.beginPath(); ctx.rect(0, 0, 22, 15); ctx.fillStyle = 'rgba(3,10,14,.9)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .7); ctx.lineWidth = .9; ctx.stroke();
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(1, i * 3.6); ctx.lineTo(21, i * 3.6); ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = .6; ctx.stroke(); }
  ctx.restore(); for (let i = 0; i < 9; i++) {
    const rx = W * (.06 + i * .11); ctx.beginPath(); ctx.ellipse(rx + Math.sin(t * .6 + i) * 8, wy + 14 + (i % 3) * 11, 14 + (i % 4) * 8, 1.6, 0, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = .9; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.62); if (t > 2.4) say(1);
}` },

/* 46 — THE SOFT MACHINE (bloom). It thinks only when it is touched. */
{ n: 46, script: `
let r = null, v = null, N = 128, hit = -1;
__init = __rs = function () {
  N = 128; r = new Float32Array(N); v = new Float32Array(N); for (let i = 0; i < N; i++) { r[i] = Math.sin(i * .19) * .5; v[i] = 0; }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const cx = W * .38, cy = H * .56, R = H * .18;
  // the wave on a ring of its skin
  for (let i = 0; i < N; i++) {
    const l = r[(i - 1 + N) % N], rr = r[(i + 1) % N];
    v[i] += ((l + rr - 2 * r[i]) * 9 - v[i] * 1.1) * dt;
  }
  for (let i = 0; i < N; i++) { r[i] = cl(r[i] + v[i] * dt, -1.6, 1.6); }
  if (P.moved) {
    const a = Math.atan2(P.y - cy, P.x - cx); const idx = Math.round((a / TAU + .5) * N) % N;
    if (Math.hypot(P.x - cx, P.y - cy) < R * 1.9 && Math.abs(P.vx) + Math.abs(P.vy) > 3) {
      for (let k = -7; k <= 7; k++) v[(idx + k + N) % N] += 3.4 * Math.cos(k * .22);
    }
  }
  // a slow breathing, so it is alive without being touched
  const path = (scale) => {
    ctx.beginPath(); for (let i = 0; i <= N; i++) {
      const j = i % N, a = (j / N) * TAU; const w = 1 + .07 * Math.sin(a * 3 + t * .9) + r[j] * .24 * scale;
      const x = cx + Math.cos(a) * R * 1.3 * w, y = cy + Math.sin(a) * R * .86 * w;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
  };
  path(1); const gb = ctx.createLinearGradient(cx - R, cy - R, cx + R * .6, cy + R);
  gb.addColorStop(0, 'rgba(14,22,10,.98)'); gb.addColorStop(.6, 'rgba(7,11,6,.99)'); gb.addColorStop(1, 'rgba(3,5,3,1)');
  ctx.fillStyle = gb; ctx.fill(); ctx.strokeStyle = RGBA(B.a1, .75); ctx.lineWidth = 1.4; ctx.stroke(); for (let i = 0; i < N; i += 3) {
    const a = (i / N) * TAU; const w = 1 + .07 * Math.sin(a * 3 + t * .9) + r[i] * .24;
    const ex = cx + Math.cos(a) * R * 1.3 * w, ey = cy + Math.sin(a) * R * .86 * w; const gl = .05 + Math.min(.4, Math.abs(r[i]) * .5);
    ctx.beginPath(); ctx.moveTo(cx + (ex - cx) * .3, cy + (ey - cy) * .3); ctx.lineTo(ex, ey); ctx.strokeStyle = RGBA(B.a1, gl); ctx.lineWidth = 1.1; ctx.stroke();
  }
  // the socket it rests in
  ctx.beginPath(); ctx.ellipse(cx, cy + R * .92, R * .9, R * .12, 0, 0, TAU); ctx.fillStyle = RGBA(B.ink, .1); ctx.fill(); ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.55); if (t > 2.4) say(1);
}` },

/* 47 — THE LANTERNS OF THE DROWNED (deep). One for each ship that forgot. */
{ n: 47, script: `
let lamps = [];
__init = __rs = function () {
  lamps = []; for (let i = 0; i < 11; i++) {
    lamps.push({ y: H * (.16 + i * .085), x: W * .47 + rnd(26, -26), dx: 0, vx: 0, r: rnd(1.2, .7), ph: rnd(TAU), l: rnd(1, .5) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the wreck at the bottom, and its one window
  ctx.beginPath();
  ctx.moveTo(W * .58, H + 10); ctx.lineTo(W * .62, H * .86); ctx.quadraticCurveTo(W * .8, H * .8, W * .96, H * .94); ctx.lineTo(W, H + 10); ctx.closePath(); ctx.fillStyle = 'rgba(1,4,7,.97)'; ctx.fill(); ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = 1.1; ctx.stroke(); for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(W * (.7 + i * .075), H * .885, 3, 0, TAU); ctx.fillStyle = RGBA(B.a1, .35); ctx.fill();
  }
  for (const L of lamps) {
    L.y -= 7 * dt; if (P.moved) {
      const d = Math.hypot(P.x - (L.x + L.dx), P.y - L.y); if (d < H * .4) L.vx += Math.sign(L.dx || (L.x - P.x)) * (1 - d / (H * .4)) * 90 * dt;
    }
    L.vx += -L.dx * 2.2 * dt - L.vx * 1.6 * dt;
    L.dx += L.vx * dt; if (L.y < H * .06) { L.y = H * 1.02; L.dx = rnd(20, -20); L.l = 1; }
    const f = cl((L.y - H * .06) / (H * .5), 0, 1); const x = L.x + L.dx + Math.sin(t * .7 + L.ph) * 5; const rr = H * .028 * L.r;
    glow(x, L.y, rr * 5, B.a1, .16 * L.l * (.3 + f * .7)); const a = L.l * (.35 + f * .65);
    glow(x, L.y, rr * 3.2, B.a1, .1 * a);
    ctx.beginPath();
  ctx.arc(x, L.y, rr * .74, 0, TAU);
  ctx.fillStyle = 'rgba(226,255,242,' + (.85 * a).toFixed(2) + ')';
  ctx.fill(); ctx.beginPath();
  ctx.moveTo(x - rr * .8, L.y - rr);
  ctx.lineTo(x + rr * .8, L.y - rr);
  ctx.lineTo(x + rr * .62, L.y + rr * .9);
  ctx.lineTo(x - rr * .62, L.y + rr * .9);
  ctx.closePath();
  ctx.strokeStyle = RGBA(B.a1, .8 * a);
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(x, L.y - rr * 1.15, rr * .34, Math.PI, TAU); ctx.strokeStyle = RGBA(B.a1, .7 * a); ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, L.y - rr * 1.5); ctx.lineTo(x, L.y - rr * 5.5); ctx.strokeStyle = RGBA(B.a2, .18 * a); ctx.lineWidth = .7; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.66); if (t > 2.4) say(1);
}` },

/* 48 — THE WORD EATER (bone). It grew fat on the ends of sentences. */
{ n: 48, script: `
let lines = [], eaten = [], active = 5, blob = { x: 0, y: 0 }, flecks = [];
const WORDS = ['she had never', 'the water keeps', 'and the salt', 'because nothing', 'a promise is', 'he did not', 'later the door', 'what remains', 'of the letter', 'was never read', 'and still the', 'river carried'];
__init = __rs = function () {
  lines = []; eaten = []; flecks = []; let seed = 7; const nx = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const x0 = W * .09, y0 = H * .18, lh = H * .049, cw = 5.4; for (let i = 0; i < 14; i++) {
    let str = '';
    while ((x0 + str.length * cw) < W * .82) { str += WORDS[Math.floor(nx() * WORDS.length)] + ' '; }
    lines.push(str.slice(0, Math.floor((W * .82 - x0) / cw)));
    eaten.push(0);
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const x0 = W * .09, y0 = H * .18, lh = H * .049, cw = 5.4; const li = P.moved ? cl(Math.round((P.y - y0) / lh), 0, 13) : 6;
  active = li; const line = lines[active]; if (t > .4) eaten[active] = Math.min(line.length, eaten[active] + dt * 14);
  // the text, with its ends gone
  ctx.font = '400 8px "IBM Plex Mono", monospace'; ctx.textBaseline = 'alphabetic';
  lines.forEach((str, i) => {
    const keep = str.slice(0, Math.max(0, str.length - Math.floor(eaten[i]))); ctx.fillStyle = RGBA(B.ink, i === active ? .92 : .66);
    for (let k = 0; k < keep.length; k++) {
      if (keep[k] === ' ') continue;
      ctx.fillRect(x0 + k * cw, y0 + i * lh, cw * .62, 1.5); if (k % 4 === 1) ctx.fillRect(x0 + k * cw, y0 + i * lh - 3.4, cw * .5, 1.3);
    }
  });
  // the eater at the ragged edge of the line it is on
  const bx = x0 + (line.length - Math.floor(eaten[active])) * cw, by = y0 + active * lh - 3;
  blob.x = lerp(blob.x || bx, bx, .2); blob.y = lerp(blob.y || by, by, .25); const wob = Math.sin(t * 3.2) * 2;
  ctx.beginPath(); ctx.moveTo(blob.x + 6, blob.y - 22); ctx.bezierCurveTo(blob.x + 34 + wob, blob.y - 26, blob.x + 42 + wob, blob.y + 8, blob.x + 20, blob.y + 20); ctx.bezierCurveTo(blob.x + 6, blob.y + 24, blob.x - 8, blob.y + 8, blob.x + 6, blob.y - 22); ctx.closePath(); ctx.fillStyle = 'rgba(20,22,26,.96)'; ctx.fill(); ctx.strokeStyle = RGBA(B.ink, .95); ctx.lineWidth = 1.3; ctx.stroke(); ctx.save(); ctx.clip(); ctx.translate(blob.x, blob.y); ctx.rotate(-.55);
  for (let i = -30; i < 30; i += 3) {
    ctx.beginPath(); ctx.moveTo(-30, i); ctx.lineTo(30, i); ctx.strokeStyle = 'rgba(233,227,214,.22)'; ctx.lineWidth = .7; ctx.stroke();
  }
  ctx.restore(); ctx.beginPath(); ctx.arc(blob.x + 7, blob.y - 5, 2.6, 0, TAU); ctx.fillStyle = RGBA(B.a2, .95); ctx.fill();
  for (let i = 0; i < 7; i++) {
    const yy = blob.y - 18 + i * 5.6; ctx.beginPath(); ctx.moveTo(blob.x + 1, yy); ctx.lineTo(blob.x - 9, yy + 2.4); ctx.lineTo(blob.x + 1, yy + 4.8);
    ctx.fillStyle = 'rgba(233,227,214,.75)'; ctx.fill();
  }
  if (Math.random() < .5) flecks.push({ x: bx, y: by, vx: rnd(30, 4), vy: rnd(-6, -26), l: 1 });
  for (let i = flecks.length - 1; i >= 0; i--) {
    const f = flecks[i];
    f.vy += 40 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.l -= dt * .8; if (f.l <= 0) { flecks.splice(i, 1); continue; }
    ctx.fillStyle = RGBA(B.a2, f.l * .8); ctx.fillRect(f.x, f.y, 2.4, 1.4);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.44); if (t > 2.4) say(1);
}` },

/* 49 — THE NORTH ROOM (glass). It was colder the closer you came. */
{ n: 49, script: `
let twigs = [], lastX = 0, lastY = 0;
__init = __rs = function () { twigs = []; };
function branch(x, y, a, len, w, life) {
  let px = x, py = y; const seg = 4; for (let i = 0; i < seg; i++) {
    const aa = a + (Math.random() - .5) * .5; const nx = px + Math.cos(aa) * len / seg, ny = py + Math.sin(aa) * len / seg;
    twigs.push({ x0: px, y0: py, x1: nx, y1: ny, w, life, max: life });
    px = nx; py = ny;
  }
  if (len > 5 && w > .3) {
    branch(px, py, a - .7, len * .55, w * .6, life); if (Math.random() < .6) branch(px, py, a + .75, len * .5, w * .6, life);
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H); const hy = H * .74;
  // the room, in one point, cold
  const vx = W * .5, vy = H * .44; ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = 1; ctx.strokeRect(W * .3, H * .12, W * .4, H * .42);
  ctx.beginPath();
  ctx.moveTo(W * .3, H * .12);
  ctx.lineTo(0, 0);
  ctx.moveTo(W * .7, H * .12);
  ctx.lineTo(W, 0);
  ctx.moveTo(W * .3, H * .54); ctx.lineTo(0, hy); ctx.moveTo(W * .7, H * .54); ctx.lineTo(W, hy); ctx.strokeStyle = RGBA(B.ink, .22); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.strokeStyle = RGBA(B.ink, .4); ctx.lineWidth = 1.2; ctx.stroke();
  // the window in the far wall
  ctx.strokeRect(W * .34, H * .18, W * .12, H * .2); ctx.beginPath(); ctx.moveTo(W * .4, H * .18); ctx.lineTo(W * .4, H * .38); ctx.moveTo(W * .34, H * .28); ctx.lineTo(W * .46, H * .28); ctx.strokeStyle = RGBA(B.ink, .35); ctx.stroke(); if (P.moved) {
    const d = Math.hypot(P.x - lastX, P.y - lastY); if (d > 6) {
      lastX = P.x; lastY = P.y; for (let k = 0; k < 4; k++) branch(P.x + rnd(12, -12), P.y + rnd(12, -12), rnd(TAU), rnd(34, 16), 1.5, 1);
      twigs = twigs.slice(-3200);
    }
  }
  for (let i = twigs.length - 1; i >= 0; i--) {
    const g = twigs[i];
    g.life -= dt * .07; if (g.life <= 0) { twigs.splice(i, 1); continue; }
    const a = Math.min(1, g.life * 1.6);
    ctx.beginPath();
  ctx.moveTo(g.x0, g.y0);
  ctx.lineTo(g.x1, g.y1); ctx.strokeStyle = RGBA('#3C6E92', a * .42); ctx.lineWidth = g.w * 2.1; ctx.stroke(); ctx.beginPath(); ctx.moveTo(g.x0, g.y0); ctx.lineTo(g.x1, g.y1); ctx.strokeStyle = RGBA('#FFFFFF', a * .8); ctx.lineWidth = g.w * .8; ctx.stroke();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.4); if (t > 2.4) say(1);
}` },

/* 50 — THE WIDOW'S WEATHER (ember). She wore the storm like a coat. */
{ n: 50, script: `
let sm = null, sc = null, sw = 0, sh = 0, ps = []; const SS = .5;
__init = __rs = function () {
  sw = Math.floor(W * SS); sh = Math.floor(H * SS);
  sm = document.createElement('canvas'); sm.width = sw; sm.height = sh;
  sc = sm.getContext('2d'); ps = [];
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H); const fx = W * .3, fy = H * .88, fh = H * .46; const sx = fx, sy = fy - fh * .82; if (sc) {
    sc.globalCompositeOperation = 'source-over';
  sc.fillStyle = 'rgba(18,10,7,.11)'; sc.fillRect(0, 0, sw, sh); for (let k = 0; k < 12; k++) {
      const z = Math.random(); const side = Math.random() < .5 ? 1 : -1; const bx0 = sx + side * fh * (.06 + z * .12);
  const by0 = sy + z * fh * .72;
      ps.push({ x: bx0 * SS, y: by0 * SS, vx: (side * 10 + rnd(34, 16)) * SS, vy: rnd(14, -4) * SS, r: rnd(5, 2) * SS, l: 1, d: rnd(.7) });
    }
    sc.globalCompositeOperation = 'lighter'; for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i];
      p.vx += (34 + Math.sin(p.y * .02 + t * 1.4) * 22) * dt;
      p.vy += Math.cos(p.x * .021 + t * 1.1) * 30 * dt - 12 * dt; if (P.moved) {
        const dx = p.x - P.x * SS, dy = p.y - P.y * SS, d2 = dx * dx + dy * dy;
        if (d2 < 26000) { const f = (1 - d2 / 26000) * 150 * dt / Math.sqrt(d2 + 1); p.vx += dx * f * .35 - dy * f * .45; p.vy += dy * f * .35 + dx * f * .45; }
      }
      p.x += p.vx * dt; p.y += p.vy * dt; p.r += 15 * dt * SS; p.l -= dt * .34; if (p.l <= 0 || p.x > sw + 40) { ps.splice(i, 1); continue; }
      const g = sc.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, 'rgba(255,160,108,' + (.05 * p.l * (1 - p.d * .5)).toFixed(3) + ')');
      g.addColorStop(.45, 'rgba(126,72,60,' + (.045 * p.l).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(40,20,16,0)');
      sc.fillStyle = g; sc.beginPath(); sc.arc(p.x, p.y, p.r, 0, TAU); sc.fill();
    }
    ctx.save(); ctx.globalAlpha = .95; ctx.filter = 'blur(6px)'; ctx.drawImage(sm, 0, 0, W, H); ctx.filter = 'none'; ctx.restore();
  }
  // her, inside the weather
  Wd.figure(ctx, 'figure', fx, fy, fh, { rimColor: B.a1, alpha: 1, color: '#0A0503' });
  ctx.beginPath();
  ctx.moveTo(fx - fh * .2, fy - fh * .78);
  ctx.quadraticCurveTo(fx - fh * .34, fy - fh * .4, fx - fh * .22, fy - fh * .02);
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.4; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.035); vignette(.6); if (t > 2.4) say(1);
}` },

];
