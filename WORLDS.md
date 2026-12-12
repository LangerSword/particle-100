# The world renderers — how a plate is composed

Every plate is a *scene*, not a loop. `src/worlds.mjs` gives you eight renderers; a plate calls three or
four of their methods and then adds **one** mechanic. That is what makes the hundred feel like one book.

```js
function draw(t, dt) {
  Wd.sky(ctx, t, W, H);              // atmosphere: gradient, stars, caustics, rays, graticule
  Wd.ground(ctx, t, W, H);           // the plane / horizon the subject stands on
  Wd.figure(ctx, 'figure', x, y, H * .22, { rimColor: B.a1 });   // a silhouette in this world's hand
  Wd.weather(ctx, t, dt, W, H);      // dust, marine snow, embers, spores, meteors
  /* …your mechanic… */
  grain(.05); vignette(.6);          // plate furniture — always last
  if (t > 2.4) say(1);               // reveal the story line once the scene has settled
}
```

`Wd` is already bound to your plate's world. `B` is the palette (`B.bg`, `B.ink`, `B.a1`, `B.a2`, `B.light`).

## The eight worlds

| index | world | what it gives you |
|---|---|---|
| 0 | `night` | night sky with a slow star field, horizon haze, rim-lit silhouettes |
| 1 | `bone` | warm paper, ruled graticule, engraving hatching, plate foxing |
| 2 | `deep` | water column, god rays, surface caustics, marine snow |
| 3 | `ember` | ember glow rising from the ground, heat haze, rim-lit figures |
| 4 | `glass` | pale air, diffused light, frost fringes, falling flakes |
| 5 | `static` | phosphor grid, scanlines, wireframe figures, bands of interference |
| 6 | `bloom` | canopy shafts, spores, dark undergrowth |
| 7 | `cosmos` | parallax star field, nebula wash, a planet limb, meteors |

## Figures

`Wd.figure(ctx, kind, x, y, scale, { alpha, color, rimColor, rim, ink })`

`kind` is one of `figure`, `tall`, `vessel`, `lantern`, `arch`, `tree`, `bird`, `mountain`.
Each world draws them in its own dialect — `bone` hatches them, `static` leaves them as wire, `ember`
gives them a fire rim. `y` is the **base** of the figure; `scale` is its height in pixels.

## What a plate must have

1. **A horizon or a plane.** `Wd.ground` or your own. A scene floating in a void reads as a demo.
2. **A subject.** Usually one, often small, often at one third. `Wd.figure` or your own drawing.
3. **Atmosphere.** `Wd.sky` before anything else, `Wd.weather` after the subject.
4. **One mechanic** that anyone discovers in two seconds and cannot break.
5. **The line**, via `say(1)` once the scene has settled (after ~2.4s).
6. **Plate furniture** last: `grain(.05)`, `vignette(.5)`.

## Never

- Never call `Wd.sky` twice per frame.
- Never paint a flat `fillRect` over the whole frame as your background — that erases the world.
  Fade with `RGBA(B.bg, .2)` only when you are accumulating trails on purpose.
- Never animate without a settled state: the page is photographed at ~4s, so it must look finished then.
- Never write your title, number or brief — the shell owns those (the brief panel is generated from the
  bible, and `b` opens it).
