# particle-100 — build contract

One hundred studies, one per verb, in one continuous sequence. No interface: no title bar, no panel,
no nav, no caption. The only furniture is a particle in the corner that counts what you have seen.

A study is one object in `src/studies/<letter>.mjs`. The build wraps it in a page with a 4 KB core.

```js
{ n: 21, verb: 'coil', script: `...` }
```

- `n` 1–100, unique.
- `verb` one lowercase word, ≤ 18 chars, becomes the filename and the only text on the page.
- `script` the study itself. **25–60 lines.** No markup, no CSS, no title.

## What the core gives you

Already in scope — do not redeclare:

```
cv, ctx        canvas + 2D context (alpha:false — paint the whole field every frame or fade it)
W, H, dpr      css pixels
P              { x, y, down, moved }
rnd(max, min)  seeded — reproducible via ?seed=
cl(v,a,b)  lerp(a,b,t)  rgba('#rrggbb', a)  hsl(h,s,l,a)  TAU
```

Your script defines `function draw(t, dt)` — `t` seconds, `dt` seconds since the last frame — and
may define:

| Name | When |
|---|---|
| `__init` | once, before the first frame (build arrays; `W`/`H` are ready) |
| `__rs` | on resize |
| `__pm` / `__pd` | pointer move / down |
| `__key(k)` | a key press (`k` is lowercase) |

Coarse/light pages should paint their own background every frame:
`ctx.fillStyle = 'hsl(<hue> 24% 5.5%)'; ctx.fillRect(0,0,W,H);`

**Never declare:** `cv ctx W H dpr P rnd cl lerp rgba hsl TAU draw frame size t dt last prevT booted`.
A collision is a blank page.

## Rules

1. **One verb, one gesture.** The page *is* the verb. If you cannot describe the mechanic in one
   sentence that begins with the verb, it is the wrong mechanic.
2. **Quiet by default.** This is the opposite of the atlas: no instrument panel, no numbers, no
   labels, no instructions. Restraint is the aesthetic. Two-thirds of your studies should be
   close to monochrome on near-black or on paper.
3. **The first two seconds must be alive.** Motion, growth, drift or accumulation from frame one.
   No "click to start", no loading state.
4. **It responds** — pointer, drag or key — but never *needs* the pointer to be interesting.
5. **No text in canvas** except where the verb demands it (a page called `sign` may typeset).
6. **Performance:** anything per-pixel goes on a small offscreen buffer, scaled up.
7. **No network, no frameworks, no images.**

## Definition of done

```bash
npm i
node src/lint.mjs <letter>    # must print "0 problem(s)"
node src/build.mjs
node src/verify.mjs           # chromium; every one of your numbers must be err=0 and not BLANK
```

`verify` counts pixels that differ from the field colour, so a single hairline on a flat field is
content — but a page that only paints its background is not.

**Only create or edit `src/studies/<your letter>.mjs`.** Never touch `src/build.mjs`,
`src/core.js`, `src/verify.mjs`, `index.html` or another batch's file.
