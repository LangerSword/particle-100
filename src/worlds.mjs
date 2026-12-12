/* ============================================================
   The eight worlds.
   Each exports the same surface, so a plate composes rather than invents:

     sky(t)          the atmosphere and the horizon
     ground(t)       the plane the subject stands on
     figure(kind,x,y,s,o)   a silhouette drawn in this world's hand
     weather(t, dt)  particles, haze, drift
     plate()         registration marks, grain, vignette

   Palette comes from the page (B).  All coordinates are css pixels.
   ============================================================ */

const TAU2 = Math.PI * 2;
const lerp2 = (a, b, t) => a + (b - a) * t;
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const RGBA = (h, a) => { const [r, g, b] = rgb(h); return `rgba(${r},${g},${b},${a})`; };
const MIX = (h1, h2, t, a = 1) => {
  const A = rgb(h1), C = rgb(h2);
  return `rgba(${Math.round(lerp2(A[0], C[0], t))},${Math.round(lerp2(A[1], C[1], t))},${Math.round(lerp2(A[2], C[2], t))},${a})`;
};
const V = (ctx) => ({ ctx });
function lin(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}
function rad(ctx, x, y, r, stops) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}

/* ---------- silhouettes ---------- */
function shape(kind, x, y, s) {
  const p = [];
  const add = (a, b) => p.push([x + a * s, y + b * s]);
  if (kind === 'figure') {
    add(-.06, -1.00); add(.06, -1.00); add(.09, -.86); add(.20, -.80); add(.15, -.55);
    add(.10, -.20); add(.13, .00); add(.05, .00); add(.02, -.34); add(-.02, -.34);
    add(-.05, .00); add(-.13, .00); add(-.10, -.20); add(-.15, -.55); add(-.20, -.80); add(-.09, -.86);
  } else if (kind === 'tall') {
    add(-.10, -1.30); add(.10, -1.30); add(.16, -1.10); add(.14, .00);
    add(-.14, .00); add(-.16, -1.10);
  } else if (kind === 'vessel') {
    add(-.10, -.80); add(.10, -.80); add(.14, -.62); add(.26, -.34); add(.24, -.02);
    add(-.24, -.02); add(-.26, -.34); add(-.14, -.62);
  } else if (kind === 'lantern') {
    add(-.10, -.34); add(.10, -.34); add(.13, -.05); add(-.13, -.05);
  } else if (kind === 'arch') {
    for (let i = 0; i <= 26; i++) { const a = Math.PI + (i / 26) * Math.PI; add(Math.cos(a) * .30, Math.sin(a) * .30 - .52); }
    for (let i = 26; i >= 0; i--) { const a = Math.PI + (i / 26) * Math.PI; add(Math.cos(a) * .23, Math.sin(a) * .23 - .52); }
  } else if (kind === 'tree') {
    add(-.02, -.00); add(-.02, -.55); add(-.22, -.72); add(-.06, -.60); add(-.30, -.86);
    add(-.05, -.66); add(-.16, -1.00); add(-.01, -.70); add(.02, -.70); add(.14, -1.02);
    add(.06, -.68); add(.30, -.88); add(.06, -.62); add(.22, -.74); add(.02, -.56); add(.02, .00);
  } else if (kind === 'bird') {
    add(-.30, -.04); add(-.10, -.12); add(.00, -.06); add(.10, -.12); add(.30, -.04);
    add(.10, -.02); add(.00, .00); add(-.10, -.02);
  } else if (kind === 'mountain') {
    add(-.6, 0); add(-.2, -.55); add(-.1, -.34); add(.05, -.62); add(.2, -.30); add(.35, -.46); add(.6, 0);
  }
  return p;
}
function pathOf(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

/* ============================================================
   0 — NIGHT INK
   ============================================================ */
export const night = {
  init() {
    this.stars = [];
    for (let i = 0; i < 260; i++) this.stars.push({ x: Math.random(), y: Math.random() * .62, r: Math.random() * 1.1 + .25, p: Math.random() * TAU2 });
  },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, MIX(B.bg, '#000000', .45)], [.55, B.bg], [1, MIX(B.bg, B.a2, .10)]]);
    ctx.fillRect(0, 0, W, H);
    for (const s of this.stars) {
      const a = .18 + .32 * (Math.sin(t * .7 + s.p) * .5 + .5);
      ctx.fillStyle = RGBA('#FFFFFF', a * .5);
      ctx.fillRect(s.x * W, s.y * H, s.r, s.r);
    }
    // horizon haze
    ctx.fillStyle = lin(ctx, 0, H * .52, 0, H, [[0, RGBA(B.a2, 0)], [1, RGBA(B.a2, .16)]]);
    ctx.fillRect(0, H * .52, W, H * .48);
  },
  ground(ctx, t, W, H) {
    const hy = H * .72;
    ctx.fillStyle = lin(ctx, 0, hy, 0, H, [[0, MIX(B.bg, '#000000', .3)], [1, MIX(B.bg, '#000000', .72)]]);
    ctx.fillRect(0, hy, W, H - hy);
    ctx.strokeStyle = RGBA(B.a2, .28); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || '#000000', o.alpha ?? .88);
    ctx.fill();
    if (o.rim !== false) {
      ctx.strokeStyle = RGBA(o.rimColor || B.a2, .55); ctx.lineWidth = 1.1; ctx.stroke();
    }
  },
  weather(ctx, t, dt, W, H) {
    if (!this.dust) { this.dust = []; for (let i = 0; i < 120; i++) this.dust.push({ x: Math.random(), y: Math.random(), s: Math.random() * .5 + .2 }); }
    for (const d of this.dust) {
      d.y -= dt * .012 * d.s;
      if (d.y < 0) { d.y = 1; d.x = Math.random(); }
      ctx.fillStyle = RGBA(B.a2, .12 * d.s);
      ctx.fillRect(d.x * W + Math.sin(t * .3 + d.y * 9) * 8, d.y * H, 1.2, 1.2);
    }
  },
};

/* ============================================================
   1 — BONE & PLATE   (engraving on paper)
   ============================================================ */
export const bone = {
  init() { this.seedR = 12345; },
  rnd() { this.seedR = (this.seedR * 16807) % 2147483647; return this.seedR / 2147483647; },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, W * .4, H, [[0, MIX(B.bg, B.ink, .03)], [1, B.bg]]);
    ctx.fillRect(0, 0, W, H);
    // ruled graticule
    ctx.strokeStyle = RGBA(B.ink, .085); ctx.lineWidth = .7;
    for (let x = 0; x < W; x += W / 10) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += H / 7) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  },
  ground(ctx, t, W, H) {
    const hy = H * .74;
    ctx.strokeStyle = RGBA(B.ink, .55); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
    // engraved ground: horizontal rules getting denser toward the horizon
    for (let i = 0, y = hy + 3; y < H; y += 3 + i++ * .8) {
      ctx.strokeStyle = RGBA(B.ink, .13);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.save(); ctx.clip();
    // hatch inside the silhouette: the engraver's only shading tool
    ctx.translate(x, y); ctx.rotate(-.6);
    const span = s * 3;
    for (let i = -span; i < span; i += Math.max(1.6, s * .045)) {
      ctx.strokeStyle = RGBA(o.ink || B.ink, .55);
      ctx.lineWidth = Math.max(.5, s * .007);
      ctx.beginPath(); ctx.moveTo(-span, i); ctx.lineTo(span, i); ctx.stroke();
    }
    ctx.restore();
    pathOf(ctx, pts);
    ctx.strokeStyle = RGBA(o.ink || B.ink, .9); ctx.lineWidth = 1.2; ctx.stroke();
  },
  weather(ctx, t, dt, W, H) {
    // plate wear: a few specks and a soft foxing stain
    if (!this.spots) { this.spots = []; for (let i = 0; i < 40; i++) this.spots.push({ x: Math.random(), y: Math.random(), r: Math.random() * 2 + .4, a: Math.random() * .16 }); }
    for (const s of this.spots) {
      ctx.fillStyle = RGBA(B.a2, s.a);
      ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, TAU2); ctx.fill();
    }
  },
};

/* ============================================================
   2 — DEEP WATER
   ============================================================ */
export const deep = {
  init() {
    this.snow = [];
    for (let i = 0; i < 200; i++) this.snow.push({ x: Math.random(), y: Math.random(), s: Math.random() * .8 + .2, p: Math.random() * TAU2 });
  },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, MIX(B.bg, B.a2, .22)], [.45, B.bg], [1, '#000000']]);
    ctx.fillRect(0, 0, W, H);
    // god rays from above
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 5; i++) {
      const x = W * (.15 + i * .18) + Math.sin(t * .2 + i) * 26;
      ctx.fillStyle = lin(ctx, x, 0, x - 60, H, [[0, RGBA(B.a1, .10)], [1, RGBA(B.a1, 0)]]);
      ctx.beginPath(); ctx.moveTo(x - 40, 0); ctx.lineTo(x + 40, 0); ctx.lineTo(x - 10, H); ctx.lineTo(x - 110, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // caustics near the surface
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 12) {
        const y = 30 + k * 26 + Math.sin(x * .012 + t * .8 + k) * 9 + Math.sin(x * .031 - t * .5) * 4;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = RGBA(B.a1, .07); ctx.lineWidth = 2.5; ctx.stroke();
    }
    ctx.restore();
  },
  ground(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, H * .78, 0, H, [[0, RGBA('#000000', 0)], [1, RGBA('#000000', .8)]]);
    ctx.fillRect(0, H * .78, W, H * .22);
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || '#020406', o.alpha ?? .92);
    ctx.fill();
    ctx.strokeStyle = RGBA(o.rimColor || B.a1, .35); ctx.lineWidth = 1; ctx.stroke();
  },
  weather(ctx, t, dt, W, H) {
    for (const p of this.snow) {
      p.y += dt * .02 * p.s;
      p.x += Math.sin(t * .4 + p.p) * .0006;
      if (p.y > 1) { p.y = 0; p.x = Math.random(); }
      ctx.fillStyle = RGBA(B.ink, .10 + p.s * .18);
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s * 1.1, 0, TAU2); ctx.fill();
    }
  },
};

/* ============================================================
   3 — EMBER
   ============================================================ */
export const ember = {
  init() {
    this.motes = [];
    for (let i = 0; i < 150; i++) this.motes.push({ x: Math.random(), y: Math.random(), s: Math.random() * .9 + .2, p: Math.random() * TAU2, v: Math.random() * .05 + .02 });
  },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, MIX(B.bg, '#000000', .4)], [.6, B.bg], [1, MIX(B.bg, B.a2, .3)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, W * .5, H * .82, H * .7, [[0, RGBA(B.a1, .22)], [1, RGBA(B.a1, 0)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  },
  ground(ctx, t, W, H) {
    const hy = H * .8;
    ctx.fillStyle = lin(ctx, 0, hy, 0, H, [[0, MIX(B.bg, '#000000', .5)], [1, '#000000']]);
    ctx.fillRect(0, hy, W, H - hy);
    ctx.strokeStyle = RGBA(B.a1, .3); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || '#0A0503', o.alpha ?? .95);
    ctx.fill();
    ctx.strokeStyle = RGBA(o.rimColor || B.a1, .8); ctx.lineWidth = 1.4; ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, x, y - s * .6, s * 1.4, [[0, RGBA(B.a1, .10)], [1, RGBA(B.a1, 0)]]);
    ctx.fillRect(x - s * 2, y - s * 2.4, s * 4, s * 4);
    ctx.restore();
  },
  weather(ctx, t, dt, W, H) {
    for (const m of this.motes) {
      m.y -= dt * m.v;
      if (m.y < -.05) { m.y = 1.05; m.x = Math.random(); }
      const a = .25 + .5 * (Math.sin(t * 2 + m.p) * .5 + .5);
      ctx.fillStyle = RGBA(B.a1, a * m.s);
      ctx.fillRect(m.x * W + Math.sin(t + m.p) * 10, m.y * H, 1.6, 1.6);
    }
  },
};

/* ============================================================
   4 — GLASS & FROST
   ============================================================ */
export const glass = {
  init() { this.flakes = []; for (let i = 0; i < 90; i++) this.flakes.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + .5, p: Math.random() * TAU2 }); },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, W, H, [[0, MIX(B.bg, '#FFFFFF', .5)], [1, B.bg]]);
    ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = rad(ctx, W * (.3 + i * .22) + Math.sin(t * .3 + i) * 20, H * (.2 + i * .18), H * .5,
        [[0, RGBA(B.a1, .10)], [1, RGBA(B.a1, 0)]]);
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  },
  ground(ctx, t, W, H) {
    const hy = H * .76;
    ctx.strokeStyle = RGBA(B.ink, .22); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
    ctx.fillStyle = RGBA(B.ink, .04); ctx.fillRect(0, hy, W, H - hy);
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || B.a1, .16);
    ctx.fill();
    ctx.strokeStyle = RGBA(o.ink || B.ink, .55); ctx.lineWidth = 1; ctx.stroke();
    // a frost fringe: short needles along the outline
    ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = .6;
    for (let i = 0; i < pts.length; i += 2) {
      const [px, py] = pts[i];
      const a = Math.atan2(py - y, px - x);
      ctx.beginPath(); ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(a) * s * .06, py + Math.sin(a) * s * .06); ctx.stroke();
    }
  },
  weather(ctx, t, dt, W, H) {
    for (const f of this.flakes) {
      f.y += dt * .018 * f.s; f.x += Math.sin(t * .5 + f.p) * .0008;
      if (f.y > 1) { f.y = -.02; f.x = Math.random(); }
      ctx.fillStyle = RGBA('#FFFFFF', .5);
      ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.s, 0, TAU2); ctx.fill();
    }
  },
};

/* ============================================================
   5 — IRON & STATIC
   ============================================================ */
export const static_ = {
  init() { this.bands = []; for (let i = 0; i < 14; i++) this.bands.push({ y: Math.random(), h: Math.random() * 2 + .5, v: Math.random() * .02 + .004 }); },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, B.bg], [1, MIX(B.bg, B.a2, .25)]]);
    ctx.fillRect(0, 0, W, H);
    // phosphor grid
    ctx.strokeStyle = RGBA(B.a1, .07); ctx.lineWidth = .7;
    for (let x = 0; x < W; x += 26) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // scanlines
    ctx.fillStyle = RGBA('#000000', .22);
    for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
  },
  ground(ctx, t, W, H) {
    const hy = H * .74;
    ctx.strokeStyle = RGBA(B.a1, .5); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.strokeStyle = RGBA(o.color || B.a1, .85); ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = RGBA(o.color || B.a1, .06); ctx.fill();
  },
  weather(ctx, t, dt, W, H) {
    for (const b of this.bands) {
      b.y += dt * b.v;
      if (b.y > 1) b.y = -.05;
      ctx.fillStyle = RGBA(B.a1, .07);
      ctx.fillRect(0, b.y * H, W, b.h);
    }
  },
};

/* ============================================================
   6 — GREEN HOUR
   ============================================================ */
export const bloom = {
  init() {
    this.spores = []; for (let i = 0; i < 160; i++) this.spores.push({ x: Math.random(), y: Math.random(), s: Math.random() * .9 + .3, p: Math.random() * TAU2 });
    this.fronds = []; for (let i = 0; i < 9; i++) this.fronds.push({ x: Math.random(), h: Math.random() * .3 + .3, lean: (Math.random() - .5) * 1.4 });
  },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, MIX(B.bg, '#000000', .5)], [.5, B.bg], [1, MIX(B.bg, B.a1, .10)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const x = W * (.2 + i * .21) + Math.sin(t * .25 + i) * 18;
      ctx.fillStyle = lin(ctx, x, 0, x + 40, H, [[0, RGBA(B.a1, .07)], [1, RGBA(B.a1, 0)]]);
      ctx.beginPath(); ctx.moveTo(x - 26, 0); ctx.lineTo(x + 26, 0); ctx.lineTo(x + 90, H); ctx.lineTo(x + 20, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  },
  ground(ctx, t, W, H) {
    const hy = H * .8;
    ctx.fillStyle = lin(ctx, 0, hy, 0, H, [[0, MIX(B.bg, '#000000', .35)], [1, '#000000']]);
    ctx.fillRect(0, hy, W, H - hy);
    ctx.strokeStyle = RGBA(B.a1, .28); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, hy); ctx.lineTo(W, hy); ctx.stroke();
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || '#050A04', o.alpha ?? .9);
    ctx.fill();
    ctx.strokeStyle = RGBA(o.rimColor || B.a1, .5); ctx.lineWidth = 1; ctx.stroke();
  },
  weather(ctx, t, dt, W, H) {
    for (const p of this.spores) {
      p.y -= dt * .01 * p.s; p.x += Math.sin(t * .6 + p.p) * .0012;
      if (p.y < 0) { p.y = 1; p.x = Math.random(); }
      ctx.fillStyle = RGBA(B.a1, .18 * p.s);
      ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s, 0, TAU2); ctx.fill();
    }
  },
};

/* ============================================================
   7 — LONG SKY
   ============================================================ */
export const cosmos = {
  init() {
    this.stars = []; for (let i = 0; i < 420; i++) this.stars.push({ x: Math.random(), y: Math.random(), d: Math.random(), p: Math.random() * TAU2 });
  },
  sky(ctx, t, W, H) {
    ctx.fillStyle = lin(ctx, 0, 0, W * .3, H, [[0, MIX(B.bg, '#000000', .5)], [.6, B.bg], [1, MIX(B.bg, B.a2, .16)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = rad(ctx, W * .68, H * .34, H * .8, [[0, RGBA(B.a2, .16)], [1, RGBA(B.a2, 0)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = rad(ctx, W * .3, H * .7, H * .5, [[0, RGBA(B.a1, .07)], [1, RGBA(B.a1, 0)]]);
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
    for (const s of this.stars) {
      const tw = .35 + .55 * (Math.sin(t * (.5 + s.d) + s.p) * .5 + .5);
      ctx.fillStyle = RGBA('#FFFFFF', tw * (.3 + s.d * .6));
      const r = .4 + s.d * 1.5;
      ctx.fillRect(s.x * W, s.y * H, r, r);
    }
  },
  ground(ctx, t, W, H) {
    // a planet limb
    ctx.fillStyle = RGBA('#000000', .75);
    ctx.beginPath(); ctx.arc(W * .5, H * 1.32, H * .78, 0, TAU2); ctx.fill();
    ctx.strokeStyle = RGBA(B.a1, .30); ctx.lineWidth = 1.2; ctx.stroke();
  },
  figure(ctx, kind, x, y, s, o = {}) {
    const pts = shape(kind, x, y, s);
    pathOf(ctx, pts);
    ctx.fillStyle = RGBA(o.color || '#05060E', o.alpha ?? .92);
    ctx.fill();
    ctx.strokeStyle = RGBA(o.rimColor || B.a1, .7); ctx.lineWidth = 1.1; ctx.stroke();
  },
  weather(ctx, t, dt, W, H) {
    if (!this.meteors) this.meteors = [];
    if (Math.random() < .006) this.meteors.push({ x: Math.random() * W, y: Math.random() * H * .5, l: 0, v: 2 + Math.random() * 3 });
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const m = this.meteors[i];
      m.l += dt; m.x += m.v * 14 * dt * 6; m.y += m.v * 5 * dt * 6;
      const a = Math.max(0, 1 - m.l * 1.4);
      ctx.strokeStyle = RGBA('#FFFFFF', a * .7); ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - 26 * m.v, m.y - 9 * m.v); ctx.stroke();
      if (a <= 0) this.meteors.splice(i, 1);
    }
    ctx.restore();
  },
};

export const WORLDS = [night, bone, deep, ember, glass, static_, bloom, cosmos];
export const WORLD_NAMES = ['night', 'bone', 'deep', 'ember', 'glass', 'static', 'bloom', 'cosmos'];
