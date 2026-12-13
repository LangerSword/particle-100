// Plates 51–75, composed inside their worlds.
export const list = [

/* 51 — THE NINTH WAVE (deep). Eight breakers come in and pass; the ninth is built of light. */
{ n: 51, script: `
const waveY = (x, y0, amp, ph) => y0 + Math.sin(x * .0085 + ph) * amp + Math.sin(x * .024 - ph * 1.6) * amp * .28;
function breaker(y0, amp, ph, ph2, a, col) {
  ctx.beginPath();
  for (let x = -20; x <= W + 20; x += 7) { const y = waveY(x, y0, amp, ph); x < -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.strokeStyle = RGBA(col, a); ctx.lineWidth = 1.3; ctx.stroke();
  for (let x = 4; x <= W; x += 11) {
    const y = waveY(x, y0, amp, ph), f = .5 + .5 * Math.sin(x * .045 + ph2);
    ctx.beginPath(); ctx.arc(x, y - 2 - f * 4, .8 + f * 1.5, 0, TAU);
    ctx.fillStyle = RGBA('#E6F7F3', a * .5 * f); ctx.fill();
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .40;
  for (let i = 7; i >= 0; i--) {
    const p = ((t - i * .34) / 3.6 + 4) % 1;
    const y0 = hy + Math.pow(p, 1.85) * (H - hy) * 1.1;
    breaker(y0, 2 + p * 14, t * .7 + i * 1.3, t * 1.2 + i, .12 + p * .48, B.ink);
  }
  const rise = smooth(2.1, 3.5, t);
  const bx = W * .31, base = hy + H * .30;
  const hh = H * .34 * rise, wob = Math.sin(t * .9) * 3;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  ctx.moveTo(bx - W * .11, base);
  ctx.bezierCurveTo(bx - W * .10, base - hh * .72, bx + wob, base - hh * 1.06, bx + W * .055 + wob, base - hh * .60);
  ctx.bezierCurveTo(bx + W * .105, base - hh * .74, bx + W * .135, base - hh * .26, bx + W * .145, base);
  ctx.closePath();
  const gg = ctx.createLinearGradient(0, base - hh, 0, base);
  gg.addColorStop(0, RGBA(B.a1, .04 * rise)); gg.addColorStop(.55, RGBA(B.a1, .28 * rise)); gg.addColorStop(1, RGBA('#FFFFFF', .5 * rise));
  ctx.fillStyle = gg; ctx.fill();
  ctx.strokeStyle = RGBA('#FFFFFF', .75 * rise); ctx.lineWidth = 1.3; ctx.stroke();
  for (let i = 0; i < 90; i++) {
    const ph = (t * .5 + i * .37) % 1;
    const a = i * 2.399, rr = W * (.02 + (i % 7) / 7 * .10);
    const x = bx + Math.cos(a) * rr, y = base - ph * hh * (.5 + (i % 5) / 5);
    ctx.beginPath(); ctx.arc(x + Math.sin(ph * 6 + i) * 4, y, .9 + (i % 3) * .5, 0, TAU);
    ctx.fillStyle = RGBA('#FFFFFF', .45 * rise * (1 - ph)); ctx.fill();
  }
  glow(bx + W * .02, base - hh * .5, W * .26, B.a1, .10 * rise);
  ctx.restore();
  ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  Wd.figure(ctx, 'figure', W * .80, hy + H * .16, H * .13, { alpha: .95, rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.64);
  if (t > 2.5) say(1);
}` },
/* 52 — THE CARTOGRAPHER'S SON (bone). A road that draws itself across country, and the loop his father refused. */
{ n: 52, script: `
let peaks = [], road = [], refus = [], pen = 0;
function ring(p, f) {
  ctx.beginPath();
  for (let i = 0; i <= 54; i++) {
    const a = (i / 54) * TAU;
    const rr = 1 + .085 * Math.sin(a * 4 + p.rot) + .045 * Math.sin(a * 9 - p.rot);
    const x = p.x + Math.cos(a) * p.r * f * rr, y = p.y + Math.sin(a) * p.r * f * .70 * rr;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.closePath();
}
__init = __rs = function () {
  let s = 4321; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  peaks = [];
  for (let i = 0; i < 5; i++) peaks.push({ x: W * (.13 + r() * .74), y: H * (.09 + r() * .34), r: W * (.055 + r() * .075), rot: r() * TAU });
  peaks.sort((a, b) => a.y - b.y);
  road = [];
  for (let i = 0; i <= 132; i++) {
    const f = i / 132;
    road.push({ x: W * (.09 + f * .82), y: H * (.82 - f * .50) + Math.sin(f * 3.5 + 1) * H * .06 + Math.sin(f * 10.5) * H * .013 });
  }
  const pk = peaks[peaks.length - 1]; refus = [];
  for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU; refus.push({ x: pk.x + Math.cos(a) * pk.r * 2.1, y: pk.y + Math.sin(a) * pk.r * 1.5 }); }
  pen = 0;
};
function roadLine(upto, off) {
  ctx.beginPath();
  for (let i = 0; i <= upto; i++) {
    const a = road[Math.max(0, i - 1)], b = road[Math.min(road.length - 1, i + 1)];
    const nx = -(b.y - a.y), ny = b.x - a.x, L = Math.hypot(nx, ny) || 1;
    const x = road[i].x + (nx / L) * off, y = road[i].y + (ny / L) * off;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  for (const p of peaks) {
    const rings = 5;
    for (let k = 0; k < rings; k++) {
      const f = 1 - k / (rings + .2);
      ring(p, f);
      ctx.strokeStyle = RGBA(B.ink, k === 0 ? .62 : .26); ctx.lineWidth = k === 0 ? 1.2 : .7; ctx.stroke();
      if (k < 2) {
        ctx.save(); ctx.clip();
        for (let i = 0; i < 30; i++) {
          const a = Math.PI * (.95 + i / 30 * 1.1);
          const x1 = p.x + Math.cos(a) * p.r, y1 = p.y + Math.sin(a) * p.r * .7;
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + Math.cos(a) * p.r * .26, y1 + Math.sin(a) * p.r * .20);
          ctx.strokeStyle = RGBA(B.ink, .26); ctx.lineWidth = .65; ctx.stroke();
        }
        ctx.restore();
      }
    }
  }
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  refus.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
  ctx.strokeStyle = RGBA(B.a2, .5); ctx.lineWidth = .9; ctx.stroke();
  ctx.setLineDash([]);
  pen = Math.min(road.length - 1, pen + dt * 44);
  if (pen > 2) {
    const u = Math.floor(pen);
    for (const o of [-1.8, 1.8]) { roadLine(u, o); ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 1; ctx.stroke(); }
    roadLine(u, 0);
    ctx.strokeStyle = RGBA(B.ink, .14); ctx.lineWidth = 2.6; ctx.stroke();
    for (const i of [20, 54, 92, 122]) {
      if (u < i) continue;
      const q = road[i], a = cl((u - i) / 8, 0, 1);
      ctx.beginPath(); ctx.arc(q.x, q.y, 3.2, 0, TAU); ctx.fillStyle = RGBA(B.a1, .85 * a); ctx.fill();
      ctx.beginPath(); ctx.arc(q.x, q.y, 7 + 3 * Math.sin(t * 1.6 + i), 0, TAU);
      ctx.strokeStyle = RGBA(B.a1, .4 * a); ctx.lineWidth = .8; ctx.stroke();
    }
    const tip = road[u];
    ctx.beginPath(); ctx.arc(tip.x, tip.y, 2.4, 0, TAU); ctx.fillStyle = B.a1; ctx.fill();
    glow(tip.x, tip.y, 26, B.a1, .30);
  }
  const cx = W * .88, cy = H * .16;
  ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(cx, cy, 15, 0, TAU); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + .2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * (i % 2 ? 8 : 14), cy + Math.sin(a) * (i % 2 ? 8 : 14));
    ctx.strokeStyle = RGBA(B.ink, i % 2 ? .22 : .55); ctx.stroke();
  }
  Wd.figure(ctx, 'figure', W * .065, H * .815, H * .12, { ink: B.ink }); Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.42);
  if (t > 3.0) say(1);
}` },
/* 53 — THE HUSHED BELLS (night). Two bells that never sound: the air lights only where their waves meet. */
{ n: 53, script: `
function bell(x, top, h, tilt) {
  ctx.save(); ctx.translate(x, top); ctx.rotate(tilt);
  ctx.beginPath();
  ctx.moveTo(-h * .11, 0);
  ctx.bezierCurveTo(-h * .11, h * .30, -h * .30, h * .44, -h * .30, h * .60);
  ctx.quadraticCurveTo(-h * .30, h * .70, -h * .20, h * .70);
  ctx.lineTo(h * .20, h * .70);
  ctx.quadraticCurveTo(h * .30, h * .70, h * .30, h * .60);
  ctx.bezierCurveTo(h * .30, h * .44, h * .11, h * .30, h * .11, 0);
  ctx.closePath();
  ctx.fillStyle = RGBA('#04060A', .97); ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .9); ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-h * .2, h * .70); ctx.lineTo(h * .2, h * .70);
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, h * .74, h * .05, 0, TAU); ctx.fillStyle = RGBA(B.a2, .95); ctx.fill();
  ctx.beginPath(); ctx.arc(0, h * .03, h * .05, Math.PI, 0); ctx.strokeStyle = RGBA(B.a2, .7); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .78;
  const A = { x: W * .24, y: H * .30, h: H * .24 }, C = { x: W * .50, y: H * .22, h: H * .17 };
  const ay = A.y + A.h * .72, cy = C.y + C.h * .72;
  // belfry: one beam, two ropes, no walls
  ctx.strokeStyle = RGBA(B.a2, .45); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(W * .10, H * .085); ctx.lineTo(W * .64, H * .085); ctx.stroke();
  ctx.strokeStyle = RGBA(B.a2, .18); ctx.lineWidth = .8;
  for (let x = W * .10; x < W * .64; x += 14) { ctx.beginPath(); ctx.moveTo(x, H * .085); ctx.lineTo(x + 8, H * .105); ctx.stroke(); }
  for (const c of [[A, ay], [C, cy]]) {
    ctx.beginPath(); ctx.moveTo(c[0].x, H * .09); ctx.lineTo(c[0].x, c[0].y);
    ctx.strokeStyle = RGBA(B.a1, .45); ctx.lineWidth = 1; ctx.stroke();
    bell(c[0].x, c[0].y, c[0].h, Math.sin(t * .5 + c[0].x) * .02);
  }
  const d = Math.hypot(C.x - A.x, cy - ay);
  const mx = (A.x + C.x) / 2, my = (ay + cy) / 2;
  // the space between them, where the sound is
  const lg = ctx.createLinearGradient(mx, 0, mx, H);
  lg.addColorStop(0, RGBA(B.ink, .05)); lg.addColorStop(.45, RGBA(B.ink, .11)); lg.addColorStop(1, RGBA(B.ink, .02));
  ctx.fillStyle = lg; ctx.fillRect(mx - W * .06, 0, W * .12, H);
  const sg2 = ctx.createLinearGradient(mx - W * .035, 0, mx + W * .035, 0);
  sg2.addColorStop(0, RGBA(B.ink, 0)); sg2.addColorStop(.5, RGBA(B.ink, .035)); sg2.addColorStop(1, RGBA(B.ink, 0));
  ctx.fillStyle = sg2; ctx.fillRect(mx - W * .035, H * .1, W * .07, H * .8);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 7; k++) {
    const age = (t * .38 + k * .145) % 1;
    const r = 18 + age * W * .82;
    const al = (1 - age) * (1 - age);
    for (const [qx, qy] of [[A.x, ay], [C.x, cy]]) {
      ctx.beginPath(); ctx.arc(qx, qy, r, 0, TAU);
      ctx.strokeStyle = RGBA(B.ink, .38 * al); ctx.lineWidth = 1 + (1 - age) * 2.4; ctx.stroke();
    }
    if (r > d / 2) {
      const hh = Math.sqrt(r * r - d * d / 4);
      for (const sg of [-1, 1]) {
        const y = my + sg * hh;
        if (y < -30 || y > H + 30) continue;
        glow(mx, y, 18 + 62 * al, B.a1, .8 * al);
        ctx.beginPath(); ctx.arc(mx, y, 2 + 2 * al, 0, TAU); ctx.fillStyle = RGBA('#FFFFFF', .95 * al); ctx.fill();
      }
    }
  }
  ctx.restore();
  Wd.ground(ctx, t, W, H);
  ctx.beginPath(); ctx.moveTo(mx, H * .12); ctx.lineTo(mx, hy);
  ctx.strokeStyle = RGBA(B.a1, .14); ctx.setLineDash([2, 8]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
  Wd.figure(ctx, 'figure', W * .78, H * .80, H * .15, { rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.68);
  if (t > 2.6) say(1);
}` },
/* 54 — THE GLASS ORCHARD (glass). Six hanging lenses; the whole field is bent inside each fruit. */
{ n: 54, script: `
let fruit = [], sway = { x: 0, y: 0 };
__init = __rs = function () {
  fruit = [];
  for (let i = 0; i < 6; i++) fruit.push({ x: W * (.12 + i * .155) + rnd(24, -24), y: H * (.20 + (i % 3) * .15), r: W * rnd(.075, .032), p: rnd(TAU) });
};
function orchard(t) {
  const hy = H * .74;
  for (let row = 3; row >= 0; row--) {
    const s = 1 - row * .22, base = hy - row * 7;
    for (let i = 0; i < 8; i++) {
      const x = W * (-.02 + i * .145) + row * 26, h = H * .33 * s;
      ctx.strokeStyle = RGBA(B.ink, .13 + row * .075); ctx.lineWidth = .8;
      ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x + Math.sin(t * .3 + i) * 2, base - h);
      ctx.moveTo(x, base - h * .52); ctx.lineTo(x - h * .17, base - h * .74);
      ctx.moveTo(x, base - h * .64); ctx.lineTo(x + h * .16, base - h * .82);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(x, base - h * .87, h * .13, 0, TAU); ctx.stroke();
    }
  }
  ctx.strokeStyle = RGBA(B.ink, .28); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  orchard(t);
  Wd.ground(ctx, t, W, H);
  ctx.strokeStyle = RGBA(B.ink, .30); ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(-12, H * .07); ctx.quadraticCurveTo(W * .5, H * .185, W + 12, H * .06); ctx.stroke();
  sway.x = lerp(sway.x, cl((P.x / W - .5) * 14, -8, 8), .05);
  sway.y = lerp(sway.y, cl((P.y / H - .5) * 10, -6, 6), .05);
  for (const f of fruit) {
    const bx = f.x + Math.sin(t * .7 + f.p) * 5 + sway.x, by = f.y + Math.cos(t * .5 + f.p) * 3 + sway.y;
    ctx.beginPath(); ctx.moveTo(bx - 1, H * .13); ctx.lineTo(bx, by - f.r); ctx.strokeStyle = RGBA(B.ink, .38); ctx.lineWidth = .9; ctx.stroke();
    ctx.save();
    ctx.beginPath(); ctx.arc(bx, by, f.r, 0, TAU); ctx.clip();
    const A = 1.9;
    ctx.translate(bx, by); ctx.scale(A, -A); ctx.translate(-bx, -by);
    ctx.drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, W, H);
    ctx.restore();
    ctx.beginPath(); ctx.arc(bx, by, f.r, 0, TAU);
    ctx.strokeStyle = RGBA(B.ink, .42); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.beginPath(); ctx.arc(bx, by, f.r * .84, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = .8; ctx.stroke();
    const g = ctx.createRadialGradient(bx - f.r * .38, by - f.r * .42, 1, bx - f.r * .12, by - f.r * .12, f.r * 1.3);
    g.addColorStop(0, 'rgba(255,255,255,.62)'); g.addColorStop(.32, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, f.r, 0, TAU); ctx.fill();
  }
  Wd.figure(ctx, 'figure', W * .83, H * .91, H * .14);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.40);
  if (t > 2.4) say(1);
}` },

/* 55 — THE EMBER ALPHABET (ember). Writing of fire, going out as the eye crosses it. */
{ n: 55, script: `
const FORMS = [
  [[.12, 0, .12, 1], [.12, 0, .88, .06], [.12, .5, .8, .46]],
  [[.1, 0, .1, 1], [.1, 1, .9, .96], [.5, .5, .86, .48], [.86, .48, .9, 0]],
  [[.55, .04, .88, .34], [.88, .34, .55, .62], [.55, .62, .16, .34], [.16, .34, .55, .04], [.55, .62, .55, .98]],
  [[.14, .02, .86, .8], [.86, .02, .14, .8], [.14, .02, .14, .34]],
  [[.16, .02, .16, .98], [.84, .02, .84, .98], [.16, .4, .84, .36]],
  [[.5, .02, .5, .98], [.5, .3, .18, .02], [.5, .54, .84, .3], [.18, .98, .84, .94]],
  [[.1, .98, .1, .1], [.1, .1, .9, .02], [.3, .98, .9, .92], [.44, .1, .44, .5]]
];
let glyphs = [];
__init = __rs = function () {
  glyphs = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
    glyphs.push({ x: W * (.10 + c * .082), y: H * (.30 + r * .16), s: W * .052, f: FORMS[(r * 6 + c * 3) % FORMS.length], k: r * 6 + c, j: rnd(.6, -.6) });
  }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const wl = ctx.createLinearGradient(0, 0, W * .75, 0);
  wl.addColorStop(0, RGBA('#000000', .30)); wl.addColorStop(1, RGBA('#000000', .05));
  ctx.fillStyle = wl; ctx.fillRect(0, H * .10, W * .72, H * .70);
  for (const g of glyphs) {
    const cx = g.x + g.s * .5, cy = g.y + g.s * .5;
    const read = Math.hypot(P.x - cx, P.y - cy) < 60;
    const age = (t - (.40 + g.k * .30) + 8) % 8;
    let heat = age < 1.1 ? smooth(0, .20, age) : 1 - smooth(1.1, 2.6, age);
    heat = cl(heat, 0, 1) * (.78 + .22 * Math.sin(t * 9 + g.k * 1.9)) * (read ? .1 : 1);
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(g.j * .04);
    for (const st of g.f) {
      ctx.beginPath();
      ctx.moveTo(st[0] * g.s, st[1] * g.s * 1.15);
      ctx.lineTo(st[2] * g.s, st[3] * g.s * 1.15);
      ctx.strokeStyle = RGBA(B.ink, .14); ctx.lineWidth = 1.1; ctx.stroke();
      if (heat > .02) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = RGBA(B.a1, .26 * heat); ctx.lineWidth = 6; ctx.stroke();
        ctx.strokeStyle = RGBA(B.a1, .85 * heat); ctx.lineWidth = 2; ctx.stroke();
        ctx.strokeStyle = RGBA('#FFE9CE', .75 * heat); ctx.lineWidth = .8; ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
    if (heat > .04) glow(cx, cy, g.s * 1.6, B.a1, .16 * heat);
  }
  Wd.figure(ctx, 'tall', W * .87, H * .78, H * .34, { rimColor: B.a1 });
  const lx = W * .845, ly = H * .60;
  ctx.beginPath(); ctx.moveTo(lx, ly - 16); ctx.lineTo(lx, ly + 12);
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = .9; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(lx - 9, ly - 2); ctx.lineTo(lx + 9, ly - 2);
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(lx, ly + 6, 10, 13, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.2; ctx.stroke();
  glow(lx, ly + 6, 90, B.a1, .18);
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.62);
  if (t > 2.5) say(1);
}` },
/* 56 — THE LONG TABLE (bone). Places set from the far end forward, and emptied one by one as they are reached. */
{ n: 56, script: `
let places = [];
const NEAR0 = H * .715, NEAR1 = H * .625, DROP = H * .052;
function place(i, t) {
  const f = Math.pow(i / 8, .86);
  const x = lerp(-W * .06, W * 1.06, f), k = 1 - f * .46;
  const yF = lerp(NEAR0 - DROP, NEAR1 - DROP, f), yN = lerp(NEAR0, NEAR1, f);
  const rx = 34 * k, ry = 9 * k;
  const t0 = .30 + (8 - i) * .34;
  const fill = cl(smooth(t0, t0 + .30, t) - smooth(t0 + .95, t0 + 2.1, t), 0, 1);
  // chair, standing behind the far edge
  ctx.beginPath();
  ctx.moveTo(x - rx * 1.35, yF);
  ctx.lineTo(x - rx * 1.35, yF - 58 * k);
  ctx.quadraticCurveTo(x, yF - 72 * k, x + rx * 1.35, yF - 58 * k);
  ctx.lineTo(x + rx * 1.35, yF);
  ctx.strokeStyle = RGBA(B.ink, .42); ctx.lineWidth = Math.max(.6, k * 1.2); ctx.stroke();
  for (let j = 1; j < 4; j++) {
    ctx.beginPath();
    ctx.moveTo(x - rx * 1.25, yF - 58 * k * j / 4); ctx.lineTo(x + rx * 1.25, yF - 58 * k * j / 4);
    ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = .7; ctx.stroke();
  }
  // the place
  ctx.beginPath(); ctx.ellipse(x, yN - 2, rx, ry, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .75); ctx.lineWidth = Math.max(.7, k * 1.5); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, yN, rx * .72, ry * .62, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .8; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - rx * 1.6, yF + 1); ctx.lineTo(x - rx * 1.48, yN + ry * 1.6);
  ctx.moveTo(x + rx * 1.55, yF + 1); ctx.lineTo(x + rx * 1.42, yN + ry * 1.6);
  ctx.strokeStyle = RGBA(B.ink, .38); ctx.lineWidth = .85; ctx.stroke();
  if (fill > .02) {
    ctx.beginPath(); ctx.ellipse(x, yN - 4 * k, rx * .44 * fill, ry * .8 * fill, 0, 0, TAU);
    ctx.fillStyle = RGBA(B.a2, .40 * fill); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .75 * fill); ctx.lineWidth = 1; ctx.stroke();
    for (let j = 1; j < 4; j++) {
      ctx.beginPath();
      ctx.ellipse(x, yN - 4 * k - j * 2.4 * k, rx * (.40 - j * .09) * fill, ry * .7 * fill, 0, Math.PI, TAU);
      ctx.strokeStyle = RGBA(B.ink, .5 * fill); ctx.lineWidth = .8; ctx.stroke();
    }
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4, rr = (j % 5) / 5 * rx * .34 * fill;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * rr, yN - 4 * k + Math.sin(a) * rr * .34, 1.1 * k, 0, TAU);
      ctx.fillStyle = RGBA(B.ink, .45 * fill); ctx.fill();
    }
  }
  const g = smooth(.45, 1, 1 - fill);
  if (g > .03) {
    const hy = yF - 34 * k * g;
    ctx.beginPath(); ctx.arc(x, hy, 6.8 * k * g, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .68 * g); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 14 * k * g, yF + 2);
    ctx.quadraticCurveTo(x, hy + 11 * k * g, x + 14 * k * g, yF + 2);
    ctx.strokeStyle = RGBA(B.ink, .68 * g); ctx.lineWidth = 1.6 * k; ctx.stroke();
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the cloth: a long plane running away to the right
  ctx.beginPath();
  ctx.moveTo(-8, NEAR0 - DROP); ctx.lineTo(W + 8, NEAR1 - DROP);
  ctx.lineTo(W + 8, NEAR1); ctx.lineTo(-8, NEAR0); ctx.closePath();
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .68); ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-8, NEAR0 - DROP); ctx.lineTo(W + 8, NEAR1 - DROP); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, NEAR0); ctx.lineTo(W + 8, NEAR1); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .12); ctx.lineWidth = .8;
  for (let i = 0; i < 30; i++) {
    const f = i / 30, x0 = lerp(-40, W + 40, f);
    ctx.beginPath(); ctx.moveTo(x0, lerp(NEAR0 - DROP, NEAR1 - DROP, f)); ctx.lineTo(x0 + 26, lerp(NEAR0, NEAR1, f)); ctx.stroke();
  }
  // the drop of the cloth
  ctx.fillStyle = RGBA(B.ink, .09);
  ctx.beginPath();
  ctx.moveTo(-8, NEAR0); ctx.lineTo(W + 8, NEAR1);
  ctx.lineTo(W + 8, NEAR1 + DROP * 1.5); ctx.lineTo(-8, NEAR0 + DROP * 1.7); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-8, NEAR0 + DROP * 1.7); ctx.lineTo(W + 8, NEAR1 + DROP * 1.5); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = 3;
  for (const f of [.02, .34, .66, .98]) {
    const x = lerp(-20, W + 20, f), y = lerp(NEAR0 + DROP * 1.7, NEAR1 + DROP * 1.5, f);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (f - .5) * 6, H * .985); ctx.stroke();
  }
  for (let i = 0; i < 9; i++) place(i, t);
  Wd.weather(ctx, t, dt, W, H); grain(.05); vignette(.46);
  if (t > 2.8) say(1);
}` },
/* 57 — THE CARTOGRAPHER OF FOG (night). A map that is only legible inside the weather. */
{ n: 57, script: `
let mapC = null, mapG = null;
function drawMap(g, w, h) {
  g.clearRect(0, 0, w, h);
  g.fillStyle = RGBA('#0B0E13', .82); g.fillRect(0, 0, w, h);
  g.strokeStyle = RGBA(B.ink, .55); g.lineWidth = 1.4;
  g.strokeRect(w * .03, h * .04, w * .94, h * .92);
  g.strokeStyle = RGBA(B.ink, .26);
  for (let i = 1; i < 14; i++) { g.beginPath(); g.moveTo(w * .03 + w * .94 * i / 14, h * .04); g.lineTo(w * .03 + w * .94 * i / 14, h * .96); g.stroke(); }
  for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(w * .03, h * .04 + h * .92 * i / 9); g.lineTo(w * .97, h * .04 + h * .92 * i / 9); g.stroke(); }
  for (let k = 0; k < 4; k++) {
    for (let r = 0; r < 3; r++) {
      g.beginPath();
      const cy = h * (.12 + k * .085), amp = h * (.035 - r * .008);
      for (let x = w * .05; x <= w * .95; x += 3) g.lineTo(x, cy + Math.sin(x * .022 + k * 1.4) * amp + Math.sin(x * .055 - k) * amp * .35 + r * h * .007);
      g.strokeStyle = RGBA(B.ink, r ? .40 : .85); g.lineWidth = r ? .9 : 1.5; g.stroke();
    }
  }
  g.beginPath(); g.moveTo(w * .04, h * .70);
  for (let x = w * .04; x <= w * .96; x += 3) g.lineTo(x, h * (.70 + Math.sin(x * .012) * .07 + Math.sin(x * .03) * .02));
  g.strokeStyle = RGBA(B.a1, 1); g.lineWidth = 2.6; g.stroke();
  g.strokeStyle = RGBA(B.ink, .34); g.lineWidth = .9;
  for (let k = 1; k < 6; k++) {
    g.beginPath();
    for (let x = w * .04; x <= w * .96; x += 3) g.lineTo(x, h * (.70 + k * .032 + Math.sin(x * .012) * .07 + Math.sin(x * .03) * .02));
    g.stroke();
  }
  g.fillStyle = RGBA(B.ink, .55);
  for (let i = 0; i < 170; i++) g.fillRect(w * .04 + (i * 137) % (w * .9), h * .76 + ((i * 59) % (h * .18)), 1.5, 1.5);
  const cx = w * .79, cy = h * .20, R = h * .10;
  g.strokeStyle = RGBA(B.a1, .95); g.lineWidth = 1.6;
  g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  g.beginPath(); g.arc(cx, cy, R * .58, 0, TAU); g.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R * (i % 2 ? .62 : 1), cy + Math.sin(a) * R * (i % 2 ? .62 : 1)); g.stroke();
  }
}
__init = __rs = function () {
  mapC = document.createElement('canvas');
  mapC.width = Math.max(200, Math.floor(W / 1.4)); mapC.height = Math.max(130, Math.floor(H / 1.4));
  mapG = mapC.getContext('2d');
  drawMap(mapG, mapC.width, mapC.height);
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const fx = W * (.42 + Math.sin(t * .16) * .18), fy = H * (.46 + Math.cos(t * .20) * .13);
  const fr = W * (.30 + .025 * Math.sin(t * .5));
  if (mapC) {
    ctx.globalAlpha = .07; ctx.drawImage(mapC, 0, 0, W, H); ctx.globalAlpha = 1;
    const mg = mapG, sc = 1 / 1.4;
    mg.save();
    drawMap(mg, mapC.width, mapC.height);
    mg.globalCompositeOperation = 'destination-in';
    const g = mg.createRadialGradient(fx * sc, fy * sc, fr * .1, fx * sc, fy * sc, fr * .62);
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.55, 'rgba(0,0,0,.97)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    mg.fillStyle = g; mg.fillRect(0, 0, mapC.width, mapC.height);
    mg.restore();
    ctx.globalAlpha = 1; ctx.drawImage(mapC, 0, 0, W, H);
  }
  for (let i = 0; i < 7; i++) {
    const x = fx + Math.sin(t * .35 + i * 1.9) * fr * .8, y = fy + Math.cos(t * .29 + i * 1.3) * fr * .45;
    const rg = 30 + (i % 3) * 26;
    const g3 = ctx.createRadialGradient(x, y, 0, x, y, rg);
    g3.addColorStop(0, RGBA(B.ink, .035)); g3.addColorStop(1, RGBA(B.ink, 0));
    ctx.fillStyle = g3; ctx.beginPath(); ctx.arc(x, y, rg, 0, TAU); ctx.fill();
  }
  Wd.ground(ctx, t, W, H);
  Wd.figure(ctx, 'figure', W * .80, H * .80, H * .20, { rimColor: B.a2 });
  glow(W * .787, H * .715, 26, B.a1, .34);
  ctx.beginPath(); ctx.moveTo(W * .80, H * .72); ctx.lineTo(W * .80, H * .80);
  ctx.strokeStyle = RGBA(B.a1, .35); ctx.lineWidth = .9; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.66);
  if (t > 2.6) say(1);
}` },
/* 58 — THE WEIGHT OF NAMES (deep). Each one dropped sinks slower than the one before it. */
{ n: 58, script: `
const FORMS = [
  [[.15, 0, .15, 1], [.15, 0, .85, .06], [.15, .55, .78, .5]],
  [[.1, 1, .1, 0], [.1, 0, .9, .04], [.5, .5, .86, .46], [.86, .46, .88, 0]],
  [[.55, .06, .86, .34], [.86, .34, .55, .62], [.55, .62, .18, .34], [.18, .34, .55, .06], [.55, .62, .55, 1]],
  [[.14, .02, .86, .82], [.86, .04, .14, .84], [.14, .04, .14, .34]],
  [[.16, .04, .16, .98], [.84, .04, .84, .98], [.16, .42, .84, .38]],
  [[.5, .02, .5, .98], [.5, .32, .18, .04], [.5, .56, .84, .32]],
  [[.12, .98, .12, .1], [.12, .1, .88, .04], [.32, .98, .88, .92]]
];
let names = [];
__init = __rs = function () {
  names = [];
  for (let i = 0; i < 9; i++) {
    const g = [];
    for (let k = 0, kn = 3 + Math.floor(rnd(3)); k < kn; k++) g.push(FORMS[Math.floor(rnd(FORMS.length))]);
    names.push({ g, x: W * (.14 + (i % 4) * .155) + rnd(14, -14), t0: .2 + i * .34, v: 68 / (1 + i * .5),
      s: W * rnd(.022, .016), rot: rnd(.10, -.10), ph: rnd(TAU) });
  }
};
function word(n, x, y, s, a, col, lw) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(n.rot);
  ctx.strokeStyle = RGBA(col, a); ctx.lineWidth = lw; ctx.lineCap = 'round';
  n.g.forEach((f, gi) => {
    for (let i = 1; i < f.length; i++) {
      ctx.beginPath();
      ctx.moveTo(gi * s * 1.45 + f[i - 1][0] * s * .84, f[i - 1][1] * s * 1.15);
      ctx.lineTo(gi * s * 1.45 + f[i][0] * s * .84, f[i][1] * s * 1.15);
      ctx.stroke();
    }
  });
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  ctx.strokeStyle = RGBA(B.a1, .20); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H * .105); ctx.lineTo(W, H * .105); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = W * (.06 + i * .11), ph = (t * .3 + i * .17) % 1;
    ctx.beginPath(); ctx.moveTo(x + Math.sin(t + i) * 6, H * .11);
    ctx.lineTo(x + Math.sin(t + i) * 10, H * .11 + ph * H * .5);
    ctx.strokeStyle = RGBA(B.a1, .05 * (1 - ph)); ctx.lineWidth = 1.5; ctx.stroke();
  }
  for (const n of names) {
    const age = t - n.t0;
    if (age < 0) continue;
    const y = H * .115 + age * n.v;
    if (y > H * .96) continue;
    const x = n.x + Math.sin(t * .45 + n.ph) * 6;
    const a = cl(.95 - (y / H) * .45, .25, .95);
    word(n, x + 1.5, y + 1.5, n.s, a * .22, B.a1, 2.4);
    word(n, x, y, n.s, a, B.ink, 1.5);
    for (let b = 0; b < 3; b++) {
      const ph = (t * .34 + b * .33 + n.ph) % 1;
      const by = y - ph * 54, bx = x + n.g.length * n.s * .78 + Math.sin(ph * 6 + n.ph) * 7;
      ctx.beginPath(); ctx.arc(bx, by, 1.3 + ph * 1.5, 0, TAU);
      ctx.strokeStyle = RGBA(B.a1, .36 * (1 - ph) * a); ctx.lineWidth = .8; ctx.stroke();
    }
  }
  Wd.figure(ctx, 'figure', W * .87, H * .88, H * .19, { rimColor: B.a1, alpha: .92 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.64);
  if (t > 2.5) say(1);
}` },
/* 59 — THE TIN POET (static). A two-link arm taps the line out, rivet by rivet. */
{ n: 59, script: `
let chars = [], SH = { x: 0, y: 0 }, L1 = 0, L2 = 0;
const FORMS = [[[0, 0], [0, 1]], [[0, 0], [0, 1], [1, .42]], [[.5, 0], [1, .5], [.5, 1], [0, .5]], [[0, 1], [.5, 0], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]]];
__init = __rs = function () {
  L1 = H * .33; L2 = H * .29;
  SH = { x: W * .15, y: H * .22 };
  chars = [];
  for (let i = 0; i < 12; i++) chars.push({ x: W * (.30 + i * .039), y: H * .655, f: FORMS[(i * 3 + 1) % FORMS.length] });
};
function ik(tx, ty) {
  const dx = tx - SH.x, dy = ty - SH.y;
  const d = cl(Math.hypot(dx, dy), Math.abs(L1 - L2) + 6, L1 + L2 - 4);
  const a = Math.atan2(dy, dx);
  const Bt = Math.acos(cl((d * d + L1 * L1 - L2 * L2) / (2 * d * L1), -1, 1));
  return { ex: SH.x + Math.cos(a - Bt) * L1, ey: SH.y + Math.sin(a - Bt) * L1 };
}
function member(x1, y1, x2, y2, w, al) {
  const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1;
  const ux = (nx / L) * w, uy = (ny / L) * w;
  ctx.strokeStyle = RGBA(B.a1, al); ctx.lineWidth = 1.1;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x1 + ux * s, y1 + uy * s); ctx.lineTo(x2 + ux * s, y2 + uy * s); ctx.stroke(); }
  const n = Math.max(2, Math.floor(L / 16));
  ctx.lineWidth = .7;
  for (let i = 1; i < n; i++) {
    const f = i / n;
    ctx.beginPath(); ctx.moveTo(x1 + ux + (x2 - x1) * f, y1 + uy + (y2 - y1) * f);
    ctx.lineTo(x1 - ux + (x2 - x1) * f, y1 - uy + (y2 - y1) * f); ctx.stroke();
  }
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x1 + ux * s, y1 + uy * s, 2.4, 0, TAU); ctx.stroke(); }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  // the writing bed
  ctx.fillStyle = RGBA(B.a2, .28); ctx.fillRect(W * .25, H * .665, W * .58, H * .014);
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(W * .25, H * .665); ctx.lineTo(W * .83, H * .665); ctx.stroke();
  ctx.strokeStyle = RGBA(B.a1, .2); ctx.lineWidth = .7;
  for (let j = 0; j <= chars.length; j++) {
    const x = W * (.27 + j * .039);
    ctx.beginPath(); ctx.moveTo(x, H * .665); ctx.lineTo(x, H * .679); ctx.stroke();
  }
  ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = 2;
  for (const x of [W * .28, W * .80]) { ctx.beginPath(); ctx.moveTo(x, H * .679); ctx.lineTo(x, H * .80); ctx.stroke(); }
  const rate = .42, k = (t - .45) / rate, i = cl(Math.floor(k), 0, chars.length - 1), f = cl(k - i, 0, 1);
  const A = chars[Math.max(0, i - 1)], Bc = chars[i];
  const travel = smooth(0, .66, f);
  const dip = smooth(.66, .76, f) - smooth(.86, 1, f);
  const tx = lerp(A.x, Bc.x, travel), ty = lerp(A.y, Bc.y, travel) - 22 * (1 - travel) - 8 + dip * 22;
  const p = ik(tx, ty);
  member(W * .02, H * .105, SH.x, SH.y, 6, .45);
  member(SH.x, SH.y, p.ex, p.ey, 8, .85);
  member(p.ex, p.ey, tx, ty, 6, .85);
  // typed glyphs
  chars.forEach((c, j) => {
    if (j > i) return;
    const lit = j < i ? 1 : smooth(.78, .96, f);
    if (lit <= 0) return;
    ctx.strokeStyle = RGBA(B.a1, .9 * lit); ctx.lineWidth = 1.3;
    for (let s = 1; s < c.f.length; s++) {
      ctx.beginPath();
      ctx.moveTo(c.x + c.f[s - 1][0] * 13, c.y - c.f[s - 1][1] * 17);
      ctx.lineTo(c.x + c.f[s][0] * 13, c.y - c.f[s][1] * 17);
      ctx.stroke();
    }
    if (c.f.length === 1) { ctx.beginPath(); ctx.moveTo(c.x + 6, c.y - 17); ctx.lineTo(c.x + 6, c.y); ctx.stroke(); }
  });
  ctx.beginPath(); ctx.arc(p.ex, p.ey, 4.4, 0, TAU); ctx.fillStyle = RGBA(B.a1, .75); ctx.fill();
  ctx.beginPath(); ctx.arc(p.ex, p.ey, 7.5, 0, TAU); ctx.strokeStyle = RGBA(B.a1, .4); ctx.lineWidth = .8; ctx.stroke();
  ctx.beginPath(); ctx.arc(tx, ty, 2.4, 0, TAU); ctx.fillStyle = '#FFFFFF'; ctx.fill();
  const hit = smooth(.68, .74, f) * (1 - smooth(.84, .9, f));
  if (hit > .02) {
    glow(tx, ty, 30, B.a1, .5 * hit);
    for (let s = 0; s < 6; s++) {
      const an = s * 1.05 + .3, r = 6 + 24 * ((s % 3) / 3 + .4);
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(an) * r * hit, ty + Math.sin(an) * r * hit);
      ctx.strokeStyle = RGBA(B.a1, .7 * hit); ctx.lineWidth = 1; ctx.stroke();
    }
  }
  for (let j = 0; j < chars.length; j++) {
    ctx.beginPath(); ctx.arc(W * .28 + j * 9, H * .755, 1.9, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, j < i ? .6 : .16); ctx.fill();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.6);
  if (t > 2.6) say(1);
}` },
/* 60 — THE SECOND SUN (cosmos). It rose behind us, so our own shadow fell into the plate. */
{ n: 60, script: `
function shadowShape(e) {
  const hy = H * .62, sx = W * .37;
  const headY = hy + H * (.055 + (1 - e) * .10);
  const hw = W * (.030 + (1 - e) * .018), bw = W * (.15 + (1 - e) * .12);
  ctx.beginPath();
  ctx.ellipse(sx, headY, hw, hw * 1.06, 0, 0, TAU);
  ctx.moveTo(sx - hw * 2.4, headY + hw * .85);
  ctx.lineTo(sx - bw * 1.6, H + 20);
  ctx.lineTo(sx + bw * 1.4, H + 20);
  ctx.lineTo(sx + hw * 2.2, headY + hw * .85);
  ctx.quadraticCurveTo(sx, headY + hw * 1.9, sx - hw * 2.4, headY + hw * .85);
  ctx.closePath();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const e = .34 + .18 * Math.sin(t * .3);
  const hy = H * .62;
  const gr = ctx.createLinearGradient(0, hy - 60, 0, H);
  gr.addColorStop(0, MIX(B.bg, B.a2, .45, .9));
  gr.addColorStop(.22, MIX(B.bg, B.a1, .18, .95));
  gr.addColorStop(1, MIX(B.bg, '#000000', .3));
  ctx.fillStyle = gr;
  ctx.beginPath(); ctx.moveTo(0, H + 5);
  for (let x = 0; x <= W; x += 10) ctx.lineTo(x, hy + Math.sin(x * .004 + .6) * 10 + Math.sin(x * .012) * 3);
  ctx.lineTo(W, H + 5); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = RGBA('#000000', .62);
  shadowShape(e); ctx.fill();
  ctx.restore();
  ctx.beginPath();
  for (let x = 0; x <= W; x += 10) { const y = hy + Math.sin(x * .004 + .6) * 10 + Math.sin(x * .012) * 3; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = RGBA(B.a1, .7); ctx.lineWidth = 1.3; ctx.stroke();
  Wd.figure(ctx, 'figure', W * .66, hy + 9, H * .095, { color: '#05060E', alpha: .96, rimColor: B.a1 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const gg = ctx.createRadialGradient(W * .5, H * 1.08, 0, W * .5, H * 1.08, H * (.5 + e));
  gg.addColorStop(0, RGBA(B.a1, .12 + .3 * e)); gg.addColorStop(.5, RGBA(B.a1, .05)); gg.addColorStop(1, RGBA(B.a1, 0));
  ctx.fillStyle = gg; ctx.fillRect(0, H * .4, W, H * .6);
  ctx.restore();
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.72);
  if (t > 2.6) say(1);
}` },
/* 61 — THE FORGOTTEN COLOUR (bloom). A bloom of an unnamed colour in the air; the eye takes it away. */
{ n: 61, script: `
let motes = [], gx = 0, gy = 0, hasP = false;
const VIV = '#B08ED8';
__init = __rs = function () {
  motes = [];
  for (let i = 0; i < 2700; i++) {
    const a = rnd(TAU), r = Math.sqrt(rnd(1));
    motes.push({
      x: W * .40 + Math.cos(a) * r * W * .34,
      y: H * .74 + Math.sin(a) * r * H * .14,
      s: rnd(2.6, .6), ph: rnd(TAU), f: 0
    });
  }
  gx = W * .40; gy = H * .74;
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .60;
  ctx.fillStyle = RGBA('#050A06', .95);
  ctx.beginPath(); ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, hy - 10 - Math.sin(x * .011) * 15 - Math.sin(x * .037) * 6);
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .20); ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0; x <= W; x += 8) { const y = hy - 10 - Math.sin(x * .011) * 15 - Math.sin(x * .037) * 6; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke();
  for (let i = 0; i < 90; i++) {
    const x = (i * 71) % W, base = H * (.64 + ((i * 37) % 100) / 100 * .34);
    const h = H * (.05 + ((i * 17) % 100) / 100 * .12), lean = Math.sin(i * 2.1 + t * .55) * 8;
    ctx.beginPath(); ctx.moveTo(x, base); ctx.quadraticCurveTo(x + lean * .5, base - h * .6, x + lean, base - h);
    ctx.strokeStyle = RGBA(B.ink, .22 + ((i * 13) % 100) / 100 * .3); ctx.lineWidth = 1.2; ctx.stroke();
  }
  Wd.figure(ctx, 'figure', W * .84, H * .79, H * .15);
  const px = P.moved ? P.x : W * .40 + Math.sin(t * .27) * W * .26;
  const py = P.moved ? P.y : H * .74 + Math.cos(t * .21) * H * .08;
  gx = lerp(gx, px, .05); gy = lerp(gy, py, .05);
  ctx.save();
  for (const m of motes) {
    const dd = Math.hypot(m.x - gx, m.y - gy);
    if (dd < 88) m.f = Math.min(1, m.f + dt * (1.6 - dd / 88));
    else m.f = Math.max(0, m.f - dt * .05);
    if (m.f > .96) continue;
    const warm = 1 - m.f;
    ctx.beginPath();
    ctx.arc(m.x + Math.sin(t * .8 + m.ph) * 2.4, m.y + Math.cos(t * .6 + m.ph) * 2, m.s * warm, 0, TAU);
    ctx.fillStyle = RGBA(VIV, .22 + .55 * warm);
    ctx.fill();
  }
  ctx.globalAlpha = .5;
  ctx.beginPath(); ctx.ellipse(gx, gy, 88, 70, 0, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .12); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.58);
  if (t > 2.6) say(1);
}` },
/* 62 — THE CARTOGRAPHER OF SMALL HOURS (bone). A country the size of a bed, on a plate, under glass. */
{ n: 62, script: `
let plate = { x: 0, y: 0, w: 0, h: 0 };
function country(g, cx, cy, s, fine) {
  const w = 74 * s, h = 46 * s;
  g.strokeStyle = RGBA(B.ink, .85); g.lineWidth = Math.max(.7, s * .9);
  g.beginPath(); g.roundRect(cx - w, cy - h, w * 2, h * 2, 6 * s); g.stroke();
  // pillow
  g.beginPath(); g.roundRect(cx - w * .86, cy - h * .78, w * .30, h * 1.56, 3 * s);
  g.strokeStyle = RGBA(B.ink, .55); g.stroke();
  // blanket folds: the country's ridges
  for (let k = 1; k <= 4; k++) {
    g.beginPath();
    for (let x = -w * .5; x <= w * .92; x += 2 * s) {
      const y = cy - h * .62 + k * h * .40 + Math.sin(x / (14 * s) + k * 1.3) * 7 * s + Math.sin(x / (5 * s)) * 1.6 * s;
      x === -w * .5 ? g.moveTo(cx + x, y) : g.lineTo(cx + x, y);
    }
    g.strokeStyle = RGBA(B.ink, k % 2 ? .65 : .30); g.lineWidth = Math.max(.6, s * .8); g.stroke();
  }
  // the river down the seam
  g.beginPath();
  for (let y = -h * .9; y <= h * .9; y += 2 * s) {
    const x = cx - w * .2 + Math.sin(y / (18 * s)) * 9 * s;
    y === -h * .9 ? g.moveTo(x, cy + y) : g.lineTo(x, cy + y);
  }
  g.strokeStyle = RGBA(B.a1, .85); g.lineWidth = Math.max(.7, s * 1.1); g.stroke();
  if (fine > 0) {
    g.strokeStyle = RGBA(B.ink, .30 * fine); g.lineWidth = .7;
    g.setLineDash([2 * s, 2 * s]);
    for (let k = 0; k < 5; k++) {
      const y = cy - h * .5 + k * h * .4;
      g.beginPath(); g.moveTo(cx - w * .95, y); g.lineTo(cx + w * .95, y); g.stroke();
    }
    g.setLineDash([]);
    g.fillStyle = RGBA(B.a2, .8 * fine);
    for (let i = 0; i < 26; i++) {
      const x = cx - w * .8 + ((i * 37) % (w * 1.6)), y = cy - h * .7 + ((i * 53) % (h * 1.4));
      g.fillRect(x, y, 1.6, 1.6);
    }
  }
}
__init = __rs = function () { plate = { x: W * .28, y: H * .36, w: W * .36, h: H * .28 }; };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const p = plate;
  ctx.fillStyle = RGBA(B.bg, .70); ctx.fillRect(p.x - 12, p.y - 12, p.w + 24, p.h + 24);
  ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1;
  ctx.strokeRect(p.x - 12, p.y - 12, p.w + 24, p.h + 24);
  ctx.strokeStyle = RGBA(B.ink, .16); ctx.lineWidth = .7;
  ctx.strokeRect(p.x - 6, p.y - 6, p.w + 12, p.h + 12);
  for (const c of [[p.x - 20, p.y - 20, 1, 1], [p.x + p.w + 20, p.y - 20, -1, 1], [p.x - 20, p.y + p.h + 20, 1, -1], [p.x + p.w + 20, p.y + p.h + 20, -1, -1]]) {
    ctx.beginPath(); ctx.moveTo(c[0], c[1] + 12 * c[3]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0] + 12 * c[2], c[1]);
    ctx.strokeStyle = RGBA(B.a2, .8); ctx.lineWidth = 1; ctx.stroke();
  }
  const ccx = p.x + p.w * .5, ccy = p.y + p.h * .5;
  country(ctx, ccx, ccy, p.w / 320, 0);
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(ccx - 26, p.y + p.h + 34); ctx.lineTo(ccx + 26, p.y + p.h + 34); ctx.stroke();
  for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(ccx - 26 + i * 13, p.y + p.h + 30); ctx.lineTo(ccx - 26 + i * 13, p.y + p.h + 38); ctx.stroke(); }
  const gx = P.moved ? cl(P.x, p.x - 50, p.x + p.w + 50) : ccx + p.w * .60 * Math.sin(t * .45);
  const gy = P.moved ? cl(P.y, p.y - 30, p.y + p.h + 30) : ccy + p.h * .55 * Math.cos(t * .38);
  const R = 64, S = 2.3;
  ctx.save();
  ctx.beginPath(); ctx.arc(gx, gy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = RGBA(B.bg, .95); ctx.fillRect(gx - R, gy - R, R * 2, R * 2);
  country(ctx, gx, gy, p.w / 320 * S, 1);
  ctx.restore();
  ctx.beginPath(); ctx.arc(gx, gy, R, 0, TAU); ctx.strokeStyle = RGBA(B.ink, .8); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(gx, gy, R + 5, 0, TAU); ctx.strokeStyle = RGBA(B.a2, .55); ctx.lineWidth = .9; ctx.stroke();
  ctx.beginPath(); ctx.arc(gx - R * .3, gy - R * .34, R * .5, 3.5, 4.6); ctx.strokeStyle = RGBA('#FFFFFF', .55); ctx.lineWidth = 2; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.44);
  if (t > 2.8) say(1);
}` },
/* 63 — THE KEEPING ROOM (glass). A glass room holding a field, holding the room, holding the field. */
{ n: 63, script: `
function glimmer(g, x, y, w, h) {
  const gg = g.createLinearGradient(x, y, x + w, y + h);
  gg.addColorStop(0, RGBA(B.a1, .09)); gg.addColorStop(.5, 'rgba(255,255,255,.03)'); gg.addColorStop(1, RGBA(B.a2, .07));
  g.fillStyle = gg; g.fillRect(x, y, w, h);
}
function field(g, x, y, w, h, t, d) {
  g.fillStyle = RGBA(B.bg, .88); g.fillRect(x, y, w, h);
  const hy = y + h * .74;
  g.strokeStyle = RGBA(B.ink, .42); g.lineWidth = Math.max(.6, d * .3);
  g.beginPath(); g.moveTo(x, hy); g.lineTo(x + w, hy); g.stroke();
  for (let i = 0; i < 4; i++) {
    const tx = x + w * (.16 + i * .24), th = h * (.26 + .05 * Math.sin(i * 2 + t * .3));
    g.beginPath(); g.moveTo(tx, hy); g.lineTo(tx, hy - th); g.stroke();
    g.beginPath(); g.arc(tx, hy - th, th * .26, 0, TAU); g.stroke();
  }
  if (d > 0) room(g, x + w * .09, y + h * .38, w * .44, h * .34, t, d - 1);
}
function room(g, x, y, w, h, t, d) {
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  field(g, x, y, w, h, t, d);
  glimmer(g, x, y, w, h);
  g.restore();
  g.strokeStyle = RGBA(B.ink, .82); g.lineWidth = Math.max(.8, d * .5);
  g.strokeRect(x, y, w, h);
  g.strokeStyle = RGBA(B.a1, .75); g.lineWidth = Math.max(.7, d * .4);
  g.beginPath(); g.moveTo(x + 2, y + h); g.lineTo(x + w * .08, y + h + h * .10); g.lineTo(x + w + w * .08, y + h + h * .10); g.stroke();
  g.strokeStyle = RGBA('#FFFFFF', .7);
  g.beginPath(); g.moveTo(x + 1.5, y + h * .12); g.lineTo(x + 1.5, y + h * .88); g.stroke();
  g.beginPath(); g.moveTo(x + w * .1, y + 1.5); g.lineTo(x + w * .9, y + 1.5); g.stroke();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .72;
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fillRect(0, hy, W, H - hy);
  ctx.strokeStyle = RGBA(B.ink, .34); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .26); ctx.lineWidth = .9;
  for (let i = 0; i < 8; i++) {
    const x = W * (.02 + i * .13), h = H * (.08 + .05 * Math.sin(i * 1.7));
    ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(x, hy - h); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, hy - h, h * .26, 0, TAU); ctx.stroke();
  }
  const dx = cl((P.x / W - .5) * 22, -14, 14);
  ctx.fillStyle = RGBA(B.a2, .16);
  ctx.beginPath(); ctx.moveTo(W * .34, H * .795); ctx.lineTo(W * .86, H * .845); ctx.lineTo(W * .80, H * .90); ctx.lineTo(W * .28, H * .86); ctx.closePath(); ctx.fill();
  room(ctx, W * .30 + dx * .2, H * .22, W * .32, H * .54, t, 4);
  Wd.figure(ctx, 'figure', W * .13, hy + 6, H * .18);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.40);
  if (t > 2.6) say(1);
}` },
/* 64 — THE DRIFTWOOD CHOIR (deep). Grain lines standing up into a wave that travels the planks. */
{ n: 64, script: `
let planks = [];
__init = __rs = function () {
  planks = [];
  for (let i = 0; i < 3; i++) planks.push({ x: W * (-.06 + i * .012), y: H * (.585 + i * .125), len: W * (.54 + i * .12), ang: -.055 - i * .022, w: H * (.058 - i * .009) });
};
function plank(p, t, lam, amp) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang);
  ctx.beginPath();
  ctx.moveTo(0, -p.w); ctx.lineTo(p.len, -p.w * .76);
  ctx.lineTo(p.len, p.w * .84); ctx.lineTo(0, p.w); ctx.closePath();
  ctx.fillStyle = MIX('#080F0E', B.a1, .04, .99); ctx.fill();
  ctx.strokeStyle = RGBA(B.a1, .55); ctx.lineWidth = 1.2; ctx.stroke();
  // the end grain
  ctx.beginPath(); ctx.moveTo(0, -p.w); ctx.lineTo(0, p.w);
  ctx.strokeStyle = RGBA(B.a1, .35); ctx.stroke();
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, -p.w); ctx.lineTo(p.len, -p.w * .76);
  ctx.lineTo(p.len, p.w * .84); ctx.lineTo(0, p.w); ctx.closePath();
  ctx.clip();
  for (let j = 0; j < 7; j++) {
    const gy = -p.w + (j + 1) * (p.w * 2 / 8);
    ctx.beginPath();
    for (let x = 0; x <= p.len; x += 4) {
      const grow = smooth(p.len * .10, p.len * .88, x);
      const y = gy + Math.sin((x / lam) * TAU - t * 1.7 + j * 1.1) * amp * grow + Math.sin(x * .04 + j) * 1.5;
      x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = RGBA(B.ink, .26 + j * .05); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.beginPath();
    for (let x = p.len * .32; x <= p.len; x += 4) {
      const grow = smooth(p.len * .18, p.len * .92, x);
      const y = gy + Math.sin((x / lam) * TAU - t * 1.7 + j * 1.1) * amp * grow + Math.sin(x * .04 + j) * 1.5;
      x > p.len * .32 ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.strokeStyle = RGBA(B.a1, .16); ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.beginPath();
  for (let x = 0; x <= p.len; x += 4) {
    const grow = smooth(p.len * .26, p.len * .96, x);
    const y = Math.sin((x / lam) * TAU - t * 1.7) * amp * grow * 1.06;
    x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = RGBA('#FFFFFF', .82); ctx.lineWidth = 1.8; ctx.stroke();
  ctx.restore();
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .46;
  ctx.strokeStyle = RGBA(B.a1, .34); ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  for (let i = 1; i < 7; i++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 9) { const y = hy + i * H * .033 + Math.sin(x * .010 + t * .5 + i) * 4; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = RGBA(B.a1, .10); ctx.lineWidth = 1; ctx.stroke();
  }
  const lam = W * (.15 + cl(P.moved ? P.x / W : .38 + .2 * Math.sin(t * .22), 0, 1) * .48);
  const amp = H * (.028 + cl(P.moved ? P.y / H : .35 + .15 * Math.cos(t * .28), 0, 1) * .085);
  planks.forEach((p, i) => plank(p, t + i * .35, lam, amp * (1 - i * .16)));
  Wd.figure(ctx, 'figure', W * .82, H * .60, H * .21, { rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.6);
  if (t > 2.6) say(1);
}` },
/* 65 — THE LANTERN OF THE NINTH HOUR (night). A dark shape carrying light away, and leaving none. */
{ n: 65, script: `
let trailC = null, tg = null, tw = 0, th = 0, lastX = -1e9;
__init = __rs = function () {
  tw = Math.max(90, Math.floor(W / 3)); th = Math.max(60, Math.floor(H / 3));
  trailC = document.createElement('canvas'); trailC.width = tw; trailC.height = th;
  tg = trailC.getContext('2d');
  tg.fillStyle = '#FFFFFF'; tg.fillRect(0, 0, tw, th);
  lastX = -1e9;
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const cyc = 13, u = (t % cyc) / cyc;
  const bx = W * (-.15 + u * 1.35), by = H * (.34 + Math.sin(t * .42) * .04);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(W * .22, H * .26, H * .85, B.a2, .22);
  glow(W * .30, H * .22, H * .34, B.ink, .07);
  ctx.restore();
  if (u < .006) { tg.fillStyle = '#FFFFFF'; tg.fillRect(0, 0, tw, th); }
  if (bx - lastX > 1.5 || lastX < -1e8) {
    const g = tg.createRadialGradient(bx / 3, by / 3, 0, bx / 3, by / 3, 22);
    g.addColorStop(0, 'rgba(6,8,14,.9)'); g.addColorStop(.45, 'rgba(14,17,26,.62)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    tg.fillStyle = g; tg.beginPath(); tg.arc(bx / 3, by / 3, 22, 0, TAU); tg.fill();
    lastX = bx;
  }
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(trailC, 0, 0, W, H);
  ctx.restore();
  // the thing itself
  ctx.save();
  ctx.translate(bx, by); ctx.rotate(Math.sin(t * .5) * .07);
  ctx.beginPath(); ctx.moveTo(-24, -19); ctx.lineTo(24, -19); ctx.lineTo(16, 22); ctx.lineTo(-16, 22); ctx.closePath();
  ctx.fillStyle = '#03040A'; ctx.fill();
  ctx.strokeStyle = RGBA(B.a2, .55); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, -19); ctx.quadraticCurveTo(0, -42, 24, -19);
  ctx.strokeStyle = RGBA(B.a1, .6); ctx.lineWidth = 1.3; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -22); ctx.lineTo(86, -52);
  ctx.strokeStyle = RGBA(B.a2, .4); ctx.lineWidth = 1.1; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, -2); ctx.lineTo(24, -2);
  ctx.strokeStyle = RGBA(B.a2, .22); ctx.lineWidth = .8; ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(bx - 28, by + 6, 46, B.a1, .07);
  ctx.restore();
  Wd.ground(ctx, t, W, H);
  Wd.figure(ctx, 'figure', W * .84, H * .80, H * .18, { rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.7);
  if (t > 2.6) say(1);
}` },
/* 66 — THE HOLLOW CROWN (ember). It floats above nobody, and casts the shadow of the head it fits. */
{ n: 66, script: `
const GY = () => H * .84;
const LAMP = () => ({ x: W * .10, y: H * .06 });
function cast(x, y) {
  const L = LAMP(), gy = GY();
  const u = (gy - L.y) / (y - L.y);
  return { x: L.x + u * (x - L.x), y: gy, u };
}
function crownPts(cx, cy, R, rot) {
  const out = [];
  for (let i = 0; i < 9; i++) {
    const a = rot + (i / 9) * TAU;
    out.push({ x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R * .30, d: Math.sin(a) });
  }
  return out;
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const gy = GY();
  const gl = ctx.createRadialGradient(W * .30, gy, 20, W * .30, gy, W * .7);
  gl.addColorStop(0, MIX(B.bg, B.a1, .20)); gl.addColorStop(1, RGBA(B.bg, 1));
  ctx.fillStyle = gl; ctx.fillRect(0, gy - H * .10, W, H - gy + H * .10);
  ctx.strokeStyle = RGBA(B.a1, .28); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
  const cx = W * .33, cy = H * .44, R = Math.min(W, H) * .115, rot = t * .32;
  // the shadow of the missing wearer
  const head = cast(cx, cy + R * .72);
  const sR = R * .95;
  ctx.fillStyle = RGBA('#000000', .50);
  ctx.beginPath(); ctx.ellipse(head.x, head.y - sR * .30, sR * .92, sR * 1.06, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(head.x - sR * .52, head.y + 2); ctx.lineTo(head.x - sR * 1.15, gy + H * .1);
  ctx.lineTo(head.x + sR * 1.05, gy + H * .1); ctx.lineTo(head.x + sR * .48, head.y + 2); ctx.closePath(); ctx.fill();
  for (const p of crownPts(cx, cy, R, rot)) {
    const s = cast(p.x, p.y);
    ctx.beginPath(); ctx.arc(s.x, s.y, 2.1, 0, TAU);
    ctx.fillStyle = RGBA('#000000', .45); ctx.fill();
  }
  const pts = crownPts(cx, cy, R, rot);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(cx, cy, R * 2.4, B.a1, .12);
  ctx.restore();
  for (const p of pts) {
    const al = .40 + .60 * ((p.d + 1) / 2);
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 1);
    ctx.lineTo(p.x + Math.cos(rot) * 3, p.y - R * (.40 + .17 * ((p.d + 1) / 2)));
    ctx.strokeStyle = RGBA(B.a1, .85 * al); ctx.lineWidth = 1.7; ctx.stroke();
    ctx.beginPath(); ctx.arc(p.x, p.y - R * .44, 2.4, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .5 * al); ctx.fill();
  }
  ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath();
  ctx.strokeStyle = RGBA(B.a1, .95); ctx.lineWidth = 2.1; ctx.stroke();
  const front = pts.filter((p) => p.d > -.1);
  ctx.beginPath(); front.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y + R * .13) : ctx.moveTo(p.x, p.y + R * .13)));
  ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1.2; ctx.stroke();
  // a hanging lamp, the only light
  const L = LAMP();
  ctx.beginPath(); ctx.moveTo(L.x, 0); ctx.lineTo(L.x, L.y - 12);
  ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(L.x, L.y, 10, 15, 0, 0, TAU);
  ctx.fillStyle = RGBA('#FFDFB4', .92); ctx.fill();
  glow(L.x, L.y, 120, B.a1, .34);
  for (let i = 0; i < 40; i++) {
    const ph = (t * .28 + (i * .37) % 1) % 1;
    const a = i * 2.4, rr = R * (.15 + (i % 5) / 5);
    const x = cx + Math.cos(a + rot) * rr, y = gy - ph * (gy - cy + 60);
    ctx.beginPath(); ctx.arc(x, y, 1 + (i % 3) * .5, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .45 * (1 - ph)); ctx.fill();
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.06); vignette(.66);
  if (t > 2.6) say(1);
}` },
/* 67 — THE CARTOGRAPHER'S LADDER (night). Rungs going up into a sky that has no top in it. */
{ n: 67, script: `
let vp = { x: 0, y: 0 }, K = 0;
__init = __rs = function () { vp = { x: W * .50, y: -H * .80 }; K = (H * 1.12 - vp.y) * 1.12; };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  vp.x = W * (.50 + (P.moved ? cl(P.x / W - .5, -.28, .28) : Math.sin(t * .18) * .05));
  const d0 = 1.08 + ((t * .40) % .44);
  const yOf = (d) => vp.y + K / d, xOf = (d, s) => vp.x + s * (W * .135) / d;
  ctx.save();
  for (const s of [-1, 1]) {
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) { const d = 1.06 + i * .5; i ? ctx.lineTo(xOf(d, s), yOf(d)) : ctx.moveTo(xOf(d, s), yOf(d)); }
    ctx.strokeStyle = RGBA(B.a2, .85); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = 1.1; ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const d = d0 + i * .44;
    const y = yOf(d), x1 = xOf(d, -1), x2 = xOf(d, 1);
    if (y > H + 60 || y < -80) continue;
    const al = cl(1.25 - (y + 80) / (H + 140), .06, 1);
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y);
    ctx.strokeStyle = RGBA(B.ink, .62 * al); ctx.lineWidth = 1 + 2.2 * al; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, y + 3); ctx.lineTo(x2, y + 3);
    ctx.strokeStyle = RGBA(B.a2, .3 * al); ctx.lineWidth = .8; ctx.stroke();
    ctx.beginPath(); ctx.arc(x1, y, 1.6, 0, TAU); ctx.fillStyle = RGBA(B.a1, .5 * al); ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = RGBA(B.a2, .25); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H * .94); ctx.lineTo(W, H * .94); ctx.stroke();
  // mist gathering at the foot of the climb
  const mg = ctx.createLinearGradient(0, H * .72, 0, H * .97);
  mg.addColorStop(0, RGBA(B.a2, 0)); mg.addColorStop(.7, RGBA(B.a2, .10)); mg.addColorStop(1, RGBA(B.a2, .16));
  ctx.fillStyle = mg; ctx.fillRect(0, H * .72, W, H * .25);
  for (let i = 0; i < 4; i++) {
    const y = H * (.76 + i * .05), x = W * (.2 + .5 * Math.sin(t * .2 + i));
    const rg = ctx.createRadialGradient(x, y, 0, x, y, W * .2);
    rg.addColorStop(0, RGBA(B.a2, .05)); rg.addColorStop(1, RGBA(B.a2, 0));
    ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(x, y, W * .2, H * .05, 0, 0, TAU); ctx.fill();
  }
  // the rope that hangs from the lowest rung
  ctx.beginPath();
  for (let i = 0; i <= 10; i++) {
    const f = i / 10, y = yOf(d0) + f * H * .12;
    const x = xOf(d0, .18) + Math.sin(f * 2.2 + t * .7) * 3;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.a1, .35); ctx.lineWidth = 1; ctx.stroke();
  Wd.figure(ctx, 'figure', W * .30, H * .955, H * .17, { rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.68);
  if (t > 2.6) say(1);
}` },
/* 68 — THE SALT ORCHARD (glass). Crystal trees on a grid, growing facet by facet. */
{ n: 68, script: `
let trees = [];
__init = __rs = function () {
  trees = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
    const sc = 1 - r * .3;
    trees.push({ x: W * (.14 + c * .22) + r * W * .07, y: H * (.74 + r * .07) - r * H * .02, s: H * .17 * sc, t0: .25 + c * .18 + r * .30, r, c });
  }
};
function crystal(x, y, len, ang, w, p, al) {
  if (p <= 0) return;
  const L = len * cl(p, 0, 1);
  const x2 = x + Math.cos(ang) * L, y2 = y + Math.sin(ang) * L;
  const nx = Math.cos(ang + Math.PI / 2) * w, ny = Math.sin(ang + Math.PI / 2) * w;
  ctx.beginPath();
  ctx.moveTo(x + nx, y + ny); ctx.lineTo(x2 + nx * .7, y2 + ny * .7);
  ctx.lineTo(x2 - nx * .7, y2 - ny * .7); ctx.lineTo(x - nx, y - ny); ctx.closePath();
  ctx.fillStyle = RGBA(B.a1, .30 * al); ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .55 * al); ctx.lineWidth = .85; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + nx * .55 - 1, y + ny * .55); ctx.lineTo(x2 + nx * .35 - 1, y2 + ny * .35);
  ctx.strokeStyle = RGBA('#FFFFFF', .75 * al); ctx.lineWidth = 1.1; ctx.stroke();
  if (p >= 1) {
    ctx.beginPath(); ctx.moveTo(x2, y2 - 5); ctx.lineTo(x2 + 3.4, y2); ctx.lineTo(x2, y2 + 5); ctx.lineTo(x2 - 3.4, y2); ctx.closePath();
    ctx.strokeStyle = RGBA(B.a2, .8 * al); ctx.lineWidth = .8; ctx.stroke();
  }
}
function branch(x, y, len, ang, w, p, depth, al) {
  const g = cl((p - depth * .22) / .34, 0, 1);
  if (g <= 0) return;
  crystal(x, y, len, ang, w, g, al);
  if (depth >= 4) return;
  const ex = x + Math.cos(ang) * len * g, ey = y + Math.sin(ang) * len * g;
  branch(ex, ey, len * .56, ang - .62, w * .62, p, depth + 1, al);
  branch(ex, ey, len * .50, ang + .30, w * .52, p, depth + 1, al);
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .73;
  ctx.strokeStyle = RGBA(B.ink, .32); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  ctx.strokeStyle = RGBA(B.ink, .09); ctx.lineWidth = .7;
  for (let i = 0; i < 9; i++) { const x = W * (.04 + i * .115); ctx.beginPath(); ctx.moveTo(x, hy); ctx.lineTo(vpX(i), H); ctx.stroke(); }
  for (const tr of trees) {
    const p = cl((t - tr.t0) / 2.3, 0, 1);
    if (p <= 0) continue;
    ctx.beginPath(); ctx.ellipse(tr.x, tr.y, tr.s * .30, tr.s * .05, 0, 0, TAU);
    ctx.fillStyle = RGBA(B.ink, .08); ctx.fill();
    branch(tr.x, tr.y, tr.s * .60, -Math.PI / 2, tr.s * .072, smooth(0, 1, p), 0, tr.r ? .55 : 1);
  }
  Wd.figure(ctx, 'figure', W * .88, H * .80, H * .15);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.38);
  if (t > 2.6) say(1);
}
function vpX(i) { return W * .5 + (W * (.04 + i * .115) - W * .5) * .55; }` },

/* 69 — THE QUIET ENGINE (static). Opposed cylinders whose pistons are missing: the gap does the work. */
{ n: 69, script: `
let C = { x: 0, y: 0 }, R = 0, L = 0;
__init = __rs = function () { C = { x: W * .42, y: H * .46 }; R = H * .085; L = H * .27; };
const rod = (th) => R * Math.cos(th) + Math.sqrt(L * L - R * R * Math.sin(th) * Math.sin(th));
function cyl(side, th) {
  const px = C.x + side * rod(th), crown = C.x + side * (L + R * 1.25);
  const x1 = Math.min(px, crown), x2 = Math.max(px, crown), hh = H * .088;
  // gas in the chamber: what the missing piston holds
  ctx.save();
  ctx.beginPath(); ctx.rect(x1, C.y - hh, x2 - x1, hh * 2); ctx.clip();
  ctx.fillStyle = RGBA(B.a1, .07); ctx.fillRect(x1, C.y - hh, x2 - x1, hh * 2);
  ctx.strokeStyle = RGBA(B.a1, .22); ctx.lineWidth = .7;
  for (let i = -40; i < 60; i++) { ctx.beginPath(); ctx.moveTo(x1 + i * 9, C.y + hh); ctx.lineTo(x1 + i * 9 + hh * 2, C.y - hh); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = RGBA(B.a1, .8); ctx.lineWidth = 1.4;
  for (const dy of [-hh, hh]) { ctx.beginPath(); ctx.moveTo(x1, C.y + dy); ctx.lineTo(x2, C.y + dy); ctx.stroke(); }
  for (let x = x1 + 8; x < x2; x += 16) for (const dy of [-hh, hh]) { ctx.beginPath(); ctx.arc(x, C.y + dy, .9, 0, TAU); ctx.fillStyle = RGBA(B.a1, .35); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(crown, C.y - hh * 1.2); ctx.lineTo(crown, C.y + hh * 1.2);
  ctx.strokeStyle = RGBA(B.a1, .95); ctx.lineWidth = 2.6; ctx.stroke();
  ctx.save(); ctx.setLineDash([4, 4]);
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1;
  ctx.strokeRect(px - 5, C.y - hh * .96, 10, hh * 1.92);
  ctx.setLineDash([]); ctx.restore();
  // the rod that drives nothing
  ctx.beginPath();
  ctx.moveTo(C.x + side * R * Math.cos(th), C.y + R * Math.sin(th));
  ctx.lineTo(px, C.y);
  ctx.strokeStyle = RGBA(B.a1, .9); ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.arc(C.x + side * R * Math.cos(th), C.y + R * Math.sin(th), 2.8, 0, TAU);
  ctx.fillStyle = RGBA(B.ink, .85); ctx.fill();
  ctx.beginPath(); ctx.arc(px, C.y, 3.4, 0, TAU);
  ctx.strokeStyle = RGBA(B.ink, .45); ctx.lineWidth = .9; ctx.stroke();
  // dimension line
  const m = (crown + px) / 2;
  ctx.beginPath(); ctx.moveTo(m - 14, C.y - hh * 1.45); ctx.lineTo(m + 14, C.y - hh * 1.45);
  ctx.moveTo(m, C.y - hh * 1.45); ctx.lineTo(m, C.y - hh * 1.2);
  ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .7; ctx.stroke();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const th = t * 1.4;
  ctx.strokeStyle = RGBA(B.a1, .13); ctx.lineWidth = .7;
  ctx.strokeRect(W * .05, H * .18, W * .66, H * .56);
  ctx.beginPath(); ctx.moveTo(W * .05, H * .74); ctx.lineTo(W * .71, H * .74);
  ctx.strokeStyle = RGBA(B.a1, .3); ctx.stroke();
  cyl(1, th);
  cyl(-1, th + Math.PI);
  ctx.beginPath(); ctx.arc(C.x, C.y, R * 1.7, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .75); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.beginPath(); ctx.arc(C.x, C.y, R * 1.55, 0, TAU);
  ctx.strokeStyle = RGBA(B.a1, .28); ctx.lineWidth = .8; ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = th + i * TAU / 6;
    ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(C.x + Math.cos(a) * R * 1.6, C.y + Math.sin(a) * R * 1.6);
    ctx.strokeStyle = RGBA(B.a1, .34); ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(C.x, C.y, R * .24, 0, TAU); ctx.fillStyle = RGBA(B.a1, .85); ctx.fill();
  // the vanished pistons keep their places
  for (const side of [1, -1]) {
    const px = C.x + side * rod(side > 0 ? th : th + Math.PI);
    ctx.beginPath(); ctx.ellipse(px, C.y, 4.5, H * .088, 0, 0, TAU);
    ctx.fillStyle = RGBA(B.bg, .92); ctx.fill();
    ctx.setLineDash([2, 4]); ctx.strokeStyle = RGBA(B.ink, .3); ctx.lineWidth = .8; ctx.stroke(); ctx.setLineDash([]);
  }
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.58);
  if (t > 2.6) say(1);
}` },
/* 70 — THE WIDOW'S TIDE (deep). A shore she calls in and sends out again, twice a minute. */
{ n: 70, script: `
let tide = .5;
const shoreY = (x, f) => H * (.44 + .26 * (x / W)) - f * H * .16;
__init = __rs = function () { tide = .5; };
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const want = P.moved ? cl(.5 + (P.x / W - .5) * 1.15, .04, .96) : .5 + .36 * Math.sin(t * .30);
  tide = lerp(tide, want, .035);
  // the water sheet
  const wg = ctx.createLinearGradient(0, H * .30, 0, H * .80);
  wg.addColorStop(0, RGBA(B.a2, .20)); wg.addColorStop(.6, RGBA(B.a2, .10)); wg.addColorStop(1, RGBA(B.a1, .12));
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, shoreY(W, tide));
  for (let x = W; x >= 0; x -= 10) ctx.lineTo(x, shoreY(x, tide));
  ctx.closePath(); ctx.fillStyle = wg; ctx.fill();
  // sand
  ctx.beginPath(); ctx.moveTo(0, shoreY(0, tide));
  for (let x = 0; x <= W; x += 10) ctx.lineTo(x, shoreY(x, tide));
  ctx.lineTo(W, H + 4); ctx.lineTo(0, H + 4); ctx.closePath();
  const gs = ctx.createLinearGradient(0, H * .5, 0, H);
  gs.addColorStop(0, MIX('#0A1A1D', B.bg, .25)); gs.addColorStop(1, '#02050A');
  ctx.fillStyle = gs; ctx.fill();
  for (let k = 1; k <= 6; k++) {
    const f = tide + k * .07;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 10) { const y = shoreY(x, f) + 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = RGBA(B.a1, .16 - k * .02); ctx.lineWidth = .8; ctx.stroke();
  }
  ctx.beginPath();
  for (let x = 0; x <= W; x += 6) {
    const y = shoreY(x, tide) + Math.sin(x * .05 + t * 1.5) * 2 + Math.sin(x * .012 - t * .7) * 3;
    x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.strokeStyle = RGBA(B.ink, .85); ctx.lineWidth = 1.8; ctx.stroke();
  for (let k = 1; k < 5; k++) {
    ctx.beginPath();
    for (let x = 0; x <= W; x += 9) { const y = shoreY(x, tide) - k * 17 + Math.sin(x * .016 + t * .45 + k) * 5; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = RGBA(B.a1, .15 / k); ctx.lineWidth = 1.1; ctx.stroke();
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const x = (i * 131 + t * 6) % W, y = shoreY(x, tide) - 40 - (i % 4) * 34;
    ctx.beginPath(); ctx.ellipse(x, y, 34 + (i % 3) * 14, 4, .05, 0, TAU);
    ctx.strokeStyle = RGBA(B.a1, .10); ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < 22; i++) {
    const x = (i * 113) % W, y = shoreY(x, tide) + 14 + (i % 5) * 12;
    ctx.beginPath(); ctx.ellipse(x, y, 3.2 + (i % 3), 1.5, .3, 0, TAU);
    ctx.strokeStyle = RGBA(B.ink, .34); ctx.lineWidth = 1; ctx.stroke();
  }
  Wd.figure(ctx, 'figure', W * .22, shoreY(W * .22, tide) + 20, H * .20, { rimColor: B.a1, alpha: .95 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.62);
  if (t > 2.7) say(1);
}` },
/* 71 — THE CARTOGRAPHER OF ASH (ember). A sheet burning inward from every edge at once. */
{ n: 71, script: `
let sheet = null, sg = null, sw = 0, sh = 0;
__init = __rs = function () {
  sw = Math.max(160, Math.floor(W / 1.8)); sh = Math.max(110, Math.floor(H / 1.8));
  sheet = document.createElement('canvas'); sheet.width = sw; sheet.height = sh;
  sg = sheet.getContext('2d');
};
function mapInto(g, w, h) {
  g.fillStyle = 'rgba(236,224,200,1)'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(28,24,20,.28)'; g.lineWidth = 1;
  for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(w * i / 9, 0); g.lineTo(w * i / 9, h); g.stroke(); }
  for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(0, h * i / 7); g.lineTo(w, h * i / 7); g.stroke(); }
  g.strokeStyle = 'rgba(28,24,20,.85)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(0, h * .66);
  for (let x = 0; x <= w; x += 4) g.lineTo(x, h * (.66 + Math.sin(x * .018) * .08 + Math.sin(x * .05) * .022));
  g.stroke();
  g.strokeStyle = 'rgba(120,36,24,.8)'; g.lineWidth = 1.4;
  for (let k = 0; k < 5; k++) {
    g.beginPath();
    for (let x = 0; x <= w; x += 4) g.lineTo(x, h * (.16 + k * .068 + Math.sin(x * .026 + k) * .028));
    g.stroke();
  }
  g.strokeStyle = 'rgba(28,24,20,.55)'; g.lineWidth = 1.4;
  g.beginPath(); g.moveTo(w * .06, h * .06); g.lineTo(w * .94, h * .09); g.lineTo(w * .91, h * .93); g.lineTo(w * .08, h * .9); g.closePath(); g.stroke();
}
function front(a, p) {
  const k = 1 - p * 1.02;
  const rx = sw * .66 * k * (1 + .07 * Math.sin(a * 3 + p * 7) + .04 * Math.sin(a * 7 - p * 3));
  const ry = sh * .74 * k * (1 + .07 * Math.sin(a * 5 - p * 5) + .04 * Math.sin(a * 11 + 1));
  return { x: sw * .5 + Math.cos(a) * rx, y: sh * .5 + Math.sin(a) * ry };
}

function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const p = smooth(.01, .95, (t * .07) % 1);
  if (sheet) {
    sg.clearRect(0, 0, sw, sh);
    mapInto(sg, sw, sh);
    sg.save();
    sg.globalCompositeOperation = 'destination-out';
    sg.beginPath();
    sg.rect(-10, -10, sw + 20, sh + 20);
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * TAU, f = front(a, p);
      i ? sg.lineTo(f.x, f.y) : sg.moveTo(f.x, f.y);
    }
    sg.closePath();
    sg.fill('evenodd');
    sg.restore();
    const DW = W * .50, DH = H * .60, ox = W * .60, oy = H * .50;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(-.075);
    ctx.fillStyle = 'rgba(0,0,0,.22)';
    ctx.beginPath(); ctx.ellipse(6, DH * .46, DW * .48, DH * .10, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = .97;
    ctx.drawImage(sheet, -DW / 2, -DH / 2, DW, DH);
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * TAU, f = front(a, p);
      const lx = f.x / sw * DW - DW / 2, ly = f.y / sh * DH - DH / 2;
      i ? ctx.lineTo(lx, ly) : ctx.moveTo(lx, ly);
    }
    ctx.strokeStyle = RGBA('#2A1409', .9); ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = RGBA(B.a1, .7); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = RGBA(B.a1, .18); ctx.lineWidth = 9; ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 54; i++) {
      const a = (i / 54) * TAU, f = front(a, p);
      const lx = f.x / sw * DW - DW / 2, ly = f.y / sh * DH - DH / 2;
      const ph = (t * .7 + i * .17) % 1;
      ctx.beginPath(); ctx.arc(lx + Math.sin(t * 2 + i) * 8 * ph, ly - ph * 110, 1.4 * (1 - ph * .4), 0, TAU);
      ctx.fillStyle = RGBA(B.a1, .6 * (1 - ph)); ctx.fill();
    }
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    glow(ox, oy, W * .34, B.a1, .10);
    ctx.restore();
  }
  Wd.figure(ctx, 'figure', W * .11, H * .87, H * .18, { rimColor: B.a1 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.62);
  if (t > 2.6) say(1);
}` },
/* 72 — THE NINTH DOOR (night). Eight doorways down a wall; the ninth is the whole wall. */
{ n: 72, script: `
let doors = [];
const VPX = () => W * 1.55, VPY = () => H * .50;
const px = (z) => VPX() * (1 - 1 / z);
const py = (z, h) => VPY() + (lerp(H * .12, H * .94, h) - VPY()) / z;
__init = __rs = function () {
  doors = [];
  for (let i = 0; i < 8; i++) { const z1 = 1.10 + i * .62; doors.push({ z1, z2: z1 * 1.34, t0: .60 + i * .42 }); }
};
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  Wd.ground(ctx, t, W, H);
  const vx = VPX(), vy = VPY();
  // the wall as one surface
  ctx.beginPath(); ctx.moveTo(0, H * .12); ctx.lineTo(vx, vy); ctx.lineTo(vx, vy); ctx.lineTo(0, H * .94); ctx.closePath();
  const wg = ctx.createLinearGradient(0, H * .2, W, H * .6);
  wg.addColorStop(0, RGBA(B.a2, .10)); wg.addColorStop(.55, RGBA(B.a2, .20)); wg.addColorStop(1, RGBA(B.a2, .42));
  ctx.fillStyle = wg; ctx.fill();
  const prog = cl(t / 9, 0, 1);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(0, H * .12); ctx.lineTo(vx, vy); ctx.lineTo(0, H * .94); ctx.closePath(); ctx.clip();
  ctx.strokeStyle = RGBA(B.a2, .22); ctx.lineWidth = .8;
  for (let i = 0; i < 34; i++) {
    const y0 = (i * 22) % (H * 1.1);
    ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(vx, vy + (y0 - vy) * .12); ctx.stroke();
  }
  ctx.restore();
  doors.forEach((d, i) => {
    const k = smooth(d.t0, d.t0 + 4.2, t) * prog;
    const a = 1 - k * .9;
    ctx.beginPath();
    ctx.moveTo(px(d.z1), py(d.z1, .17)); ctx.lineTo(px(d.z2), py(d.z2, .17));
    ctx.lineTo(px(d.z2), py(d.z2, .99)); ctx.lineTo(px(d.z1), py(d.z1, .99));
    ctx.closePath();
    ctx.fillStyle = RGBA('#010207', .96 * a); ctx.fill();
    ctx.strokeStyle = RGBA(B.ink, .62 * a + .06); ctx.lineWidth = 1.4; ctx.stroke();
    const mx = (px(d.z1) + px(d.z2)) / 2;
    ctx.beginPath(); ctx.moveTo(px(d.z1), py(d.z1, .20)); ctx.lineTo(px(d.z2), py(d.z2, .20));
    ctx.strokeStyle = RGBA(B.a1, .55 * a); ctx.lineWidth = 2.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px(d.z1), py(d.z1, .17)); ctx.lineTo(px(d.z1), py(d.z1, .99));
    ctx.strokeStyle = RGBA(B.ink, .5 * a); ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px(d.z1) - 5, py(d.z1, .17)); ctx.lineTo(px(d.z1) - 5, py(d.z1, .99));
    ctx.strokeStyle = RGBA(B.a2, .28 * a); ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(mx, (py(d.z1, .17) + py(d.z1, .99)) / 2, 2.1, 0, TAU);
    ctx.fillStyle = RGBA(B.a1, .55 * a); ctx.fill();
    ctx.beginPath(); ctx.moveTo(mx, py(d.z1, .17) + 4); ctx.lineTo(mx, py(d.z1, .99) - 4);
    ctx.strokeStyle = RGBA(B.a2, .16 * a); ctx.lineWidth = .7; ctx.stroke();
  });
  // the ninth: the end of the wall, taken as a door
  const zEnd = 1.10 + 7 * .62 * 1.34;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const gx = px(zEnd);
  ctx.fillStyle = RGBA(B.a1, .06 + .16 * prog);
  ctx.fillRect(gx - 30, py(zEnd, .17), 30, py(zEnd, .99) - py(zEnd, .17));
  glow(gx, (py(zEnd, .17) + py(zEnd, .99)) / 2, 70, B.a1, .12 * prog);
  ctx.restore();
  ctx.strokeStyle = RGBA(B.a2, .55); ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(0, H * .12); ctx.lineTo(vx, vy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, H * .94); ctx.lineTo(vx, vy); ctx.stroke();
  ctx.strokeStyle = RGBA(B.a2, .3); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, H * .94); ctx.lineTo(W, H * .94); ctx.stroke();
  Wd.figure(ctx, 'figure', W * .07, H * .92, H * .17, { rimColor: B.a2 });
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.66);
  if (t > 2.8) say(1);
}` },
/* 73 — THE PAPER STORM (bone). Sheets of everything unsaid, tumbling over a standing figure. */
{ n: 73, script: `
let sheets = [], wind = 0;
__init = __rs = function () {
  sheets = [];
  for (let i = 0; i < 34; i++) sheets.push({
    x: rnd(W), y: rnd(H * .82), s: W * rnd(.055, .026), r: rnd(TAU), spin: rnd(.7, -.7),
    v: rnd(1.5, .55), ph: rnd(TAU), lines: 2 + Math.floor(rnd(4)), frag: i % 7 === 0
  });
};
function sheet(s, t) {
  ctx.save();
  ctx.translate(s.x, s.y); ctx.rotate(s.r + Math.sin(t * .9 + s.ph) * .35);
  const w = s.s, h = s.s * .72;
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 + Math.sin(t + s.ph) * 2, -h / 2 + 2);
  ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2 - 1); ctx.closePath();
  ctx.fillStyle = 'rgba(247,243,234,.94)'; ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .35); ctx.lineWidth = .6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(-w / 2 + w * .28, -h / 2 + h * .16); ctx.lineTo(w / 2, -h / 2 + 2);
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fill();
  ctx.strokeStyle = RGBA(B.ink, .30); ctx.lineWidth = .55;
  for (let i = 0; i < s.lines; i++) {
    const y = -h * .28 + i * h * .20;
    ctx.beginPath(); ctx.moveTo(-w * .34, y); ctx.lineTo(w * .34 - (i === s.lines - 1 ? w * .18 : 0), y); ctx.stroke();
  }
  if (s.frag) {
    ctx.fillStyle = RGBA(B.a2, .7); ctx.font = '5px "IBM Plex Mono", monospace';
    ctx.fillText('and she said', -w * .34, -h * .16);
  }
  ctx.restore();
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .80;
  ctx.strokeStyle = RGBA(B.ink, .4); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  for (let i = 0, y = hy + 4; y < H; y += 3 + i++ * .7) {
    ctx.strokeStyle = RGBA(B.ink, .10); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  wind = .55 + (P.moved ? cl(P.vx / 40, -1.6, 1.6) : Math.sin(t * .3) * .5);
  for (const s of sheets) {
    s.x += (26 + 60 * s.v) * dt * wind;
    s.y += Math.sin(t * 1.4 + s.ph) * 16 * dt - 6 * dt;
    s.r += s.spin * dt;
    if (s.x > W + 90) { s.x = -90; s.y = rnd(H * .8); }
    if (s.x < -90) { s.x = W + 90; s.y = rnd(H * .8); }
    if (s.y < -40) s.y = H * .7;
    sheet(s, t);
  }
  new Array(6).fill(0).forEach((_, i) => {
    ctx.beginPath();
    for (let x = -40; x < W + 40; x += 14) {
      const y = H * (.14 + i * .115) + Math.sin(x * .008 + t * 1.1 + i) * 12;
      x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = RGBA(B.ink, .10); ctx.lineWidth = .7; ctx.stroke();
  });
  Wd.figure(ctx, 'figure', W * .74, hy + 4, H * .22, { ink: B.ink });
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.45);
  if (t > 2.6) say(1);
}` },

/* 74 — THE BLIND ASTRONOMER (cosmos). Stars heard, not seen: constellations that speak up and fall silent. */
{ n: 74, script: `
let stars = [], pitch = 1;
__init = __rs = function () {
  stars = [];
  for (let i = 0; i < 34; i++) {
    const a = rnd(TAU), rr = Math.sqrt(rnd(1)) * Math.min(W, H) * .42;
    stars.push({ x: W * .58 + Math.cos(a) * rr * 1.25, y: H * .40 + Math.sin(a) * rr * .85, p: rnd(5.4, 2.1), ph: rnd(TAU), r: rnd(1.9, .8) });
  }
};
function bright(s, t) {
  const u = .5 + .5 * Math.sin((t / s.p) * TAU * pitch + s.ph);
  return Math.pow(u, 7);
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  pitch = 1 + cl((P.moved ? P.x / W - .5 : -.1), -.35, .35);
  const vis = stars.map((s) => bright(s, t));
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const a = stars[i], b = stars[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > W * .27) continue;
      const al = Math.min(vis[i], vis[j]) * (1 - d / (W * .27));
      if (al < .03) continue;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = RGBA(B.a1, al * .75); ctx.lineWidth = .9; ctx.stroke();
    }
  }
  stars.forEach((s, i) => {
    const v = vis[i];
    const r = s.r * (1 + v * 1.6);
    ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, TAU);
    ctx.fillStyle = RGBA('#FFFFFF', .25 + v * .75); ctx.fill();
    if (v > .06) {
      glow(s.x, s.y, 22 + 30 * v, B.a1, .20 * v);
      ctx.beginPath(); ctx.arc(s.x, s.y, 10 + 40 * (1 - v), 0, TAU);
      ctx.strokeStyle = RGBA(B.a1, .16 * v); ctx.lineWidth = .9; ctx.stroke();
    }
  });
  ctx.restore();
  Wd.ground(ctx, t, W, H);
  const hy = H * .845;
  Wd.figure(ctx, 'figure', W * .20, hy, H * .20, { rimColor: B.a2 });
  ctx.strokeStyle = RGBA(B.a2, .35); ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(W * .20 + 6, hy - H * .19, 26 + i * 22, -2.5, -1.2); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(W * .21, hy - H * .195); ctx.lineTo(W * .21 + 6, hy - H * .215);
  ctx.strokeStyle = RGBA(B.ink, .6); ctx.lineWidth = 1.6; ctx.stroke();
  Wd.weather(ctx, t, dt, W, H);
  grain(.055); vignette(.62);
  if (t > 2.6) say(1);
}` },

/* 75 — THE CARTOGRAPHER'S MIRROR (glass). A map with a seam that folds the country onto itself. */
{ n: 75, script: `
let band = { x: 0, y: 0, w: 0, h: 0 }, seam = .42;
__init = __rs = function () { band = { x: W * .13, y: H * .30, w: W * .70, h: H * .48 }; seam = .42; };
const mx = (u) => lerp(band.x, band.x + band.w, u), my = (v) => lerp(band.y, band.y + band.h, v);
const fold = (u, s) => (u > s ? 2 * s - u : u);
function contours(g, cu, cv, rad, s) {
  for (let k = 0; k < 4; k++) {
    g.beginPath();
    for (let i = 0; i <= 46; i++) {
      const a = (i / 46) * TAU, r = rad * (1 - k * .23) * (1 + .10 * Math.sin(a * 3 + k));
      const u = fold(cu + Math.cos(a) * r, s), v = cv + Math.sin(a) * r * .64;
      i ? g.lineTo(mx(u), my(v)) : g.moveTo(mx(u), my(v));
    }
    g.strokeStyle = RGBA(B.ink, k === 0 ? .6 : .28); g.lineWidth = k === 0 ? 1.3 : .8; g.stroke();
  }
}
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);
  const hy = H * .74;
  ctx.fillStyle = RGBA(B.ink, .05); ctx.fillRect(0, hy, W, H - hy);
  ctx.strokeStyle = RGBA(B.ink, .24); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  ctx.fillStyle = RGBA(B.a2, .16);
  ctx.beginPath(); ctx.moveTo(band.x + 20, band.y + 26); ctx.lineTo(band.x + band.w + 30, band.y + 10);
  ctx.lineTo(band.x + band.w + 12, band.y + band.h + 28); ctx.lineTo(band.x, band.y + band.h + 34); ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.fillStyle = 'rgba(251,253,254,.95)';
  ctx.fillRect(band.x, band.y, band.w, band.h);
  ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.2;
  ctx.strokeRect(band.x, band.y, band.w, band.h);
  ctx.beginPath(); ctx.rect(band.x, band.y, band.w, band.h); ctx.clip();
  const s = P.moved ? cl((P.x - band.x) / band.w, .06, .94) : .44 + .32 * Math.sin(t * .21);
  seam = lerp(seam, s, .05);
  ctx.strokeStyle = RGBA(B.ink, .13); ctx.lineWidth = .7;
  for (let i = 1; i < 11; i++) { const u = i / 11; ctx.beginPath(); ctx.moveTo(mx(u), my(0)); ctx.lineTo(mx(u), my(1)); ctx.stroke(); }
  for (let i = 1; i < 8; i++) { const v = i / 8; ctx.beginPath(); ctx.moveTo(mx(0), my(v)); ctx.lineTo(mx(1), my(v)); ctx.stroke(); }
  // a coast, folded about the seam
  ctx.beginPath();
  for (let i = 0; i <= 160; i++) {
    const u = i / 160, v = .68 + Math.sin(u * 7.5) * .075 + Math.sin(u * 21) * .018;
    i ? ctx.lineTo(mx(fold(u, seam)), my(v)) : ctx.moveTo(mx(fold(u, seam)), my(v));
  }
  ctx.strokeStyle = RGBA(B.ink, .85); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i <= 120; i++) {
    const v = i / 120, u = .30 + Math.sin(v * 6.5) * .11 + Math.sin(v * 15) * .02;
    i ? ctx.lineTo(mx(fold(u, seam)), my(v)) : ctx.moveTo(mx(fold(u, seam)), my(v));
  }
  ctx.strokeStyle = RGBA(B.a1, .85); ctx.lineWidth = 1.3; ctx.stroke();
  contours(ctx, .24, .40, .20, seam);
  contours(ctx, .40, .24, .12, seam);
  contours(ctx, .13, .20, .08, seam);
  for (let i = 0; i < 14; i++) {
    const u = fold(.07 + (i * .071) % .86, seam), v = .10 + ((i * 41) % 78) / 100 * .82;
    ctx.beginPath(); ctx.arc(mx(u), my(v), 1.9, 0, TAU);
    ctx.fillStyle = RGBA(B.a2, .6); ctx.fill();
    ctx.beginPath(); ctx.arc(mx(u), my(v), 4, 0, TAU);
    ctx.strokeStyle = RGBA(B.a2, .25); ctx.lineWidth = .7; ctx.stroke();
  }
  // the seam: bright, moving, both a fold and a mirror
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(mx(seam) - .9, band.y, 1.8, band.h);
  glow(mx(seam), band.y + band.h * .5, band.h * .9, B.a1, .12);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(mx(seam), band.y - 7); ctx.lineTo(mx(seam), band.y + band.h + 7);
  ctx.strokeStyle = RGBA(B.a1, .7); ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();
  // scale bar and corner marks
  ctx.strokeStyle = RGBA(B.ink, .5); ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(band.x + 14, band.y + band.h + 16); ctx.lineTo(band.x + 74, band.y + band.h + 16); ctx.stroke();
  for (let i = 0; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(band.x + 14 + i * 20, band.y + band.h + 12); ctx.lineTo(band.x + 14 + i * 20, band.y + band.h + 20); ctx.stroke(); }
  ctx.fillStyle = RGBA(B.a2, .5);
  for (const c of [[band.x, band.y], [band.x + band.w, band.y], [band.x, band.y + band.h], [band.x + band.w, band.y + band.h]]) ctx.fillRect(c[0] - 2, c[1] - 2, 4, 4);
  Wd.figure(ctx, 'figure', W * .84, hy + 5, H * .19);
  Wd.weather(ctx, t, dt, W, H);
  grain(.05); vignette(.42);
  if (t > 2.7) say(1);
}` },
];
