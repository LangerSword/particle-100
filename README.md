# The Hundred Tales

One hundred illustrated folk tales, eight visual worlds — and one page per tale that you can disturb.

**Live: https://langersword.github.io/particle-100/**

## What this is

Not a gallery of demos. A book of plates. Each tale is a single scene — a corridor of arches, a chart
drawing its own coastline, a storm kept in a jar — and each answers to one gesture.

The cast recurs: cartographers who cannot finish their maps, widows who keep the weather, lanterns
that will not stay lit. The tales are invented; the continuity is deliberate.

## The eight worlds

| | world | its hand |
|---|---|---|
| 0 | Night Ink | slow stars, horizon haze, rim-lit silhouettes |
| 1 | Bone & Plate | ruled graticule, engraving hatch inside every figure, foxing |
| 2 | Deep Water | water column, god rays, surface caustics, marine snow |
| 3 | Ember | embers rising off the ground, heat haze, fire rims |
| 4 | Glass & Frost | diffused pale air, frost needles along every edge |
| 5 | Iron & Static | phosphor grid, scanlines, figures left as wire |
| 6 | Green Hour | canopy shafts, spores, undergrowth |
| 7 | Long Sky | parallax stars, nebula, a planet limb, meteors |

Plates do not draw their own atmosphere. They call `Wd.sky`, `Wd.ground`, `Wd.figure`, `Wd.weather`
and then add one mechanic — which is why the hundred read as one book. `WORLDS.md` is the contract.

## The colophon

Every plate carries its own brief: press the **brief** button (or `b`) and it prints the exact prompt
the plate was drawn from — the mechanic, the world it lives in, and the constraint it had to satisfy.
The contents page shows the same brief under each title on hover. The book is auditable.

## Build

```bash
npm i
node src/build.mjs    # src/bible.mjs + src/tales/*.mjs -> p/*.html + index.html
node src/lint.mjs     # bible and script checks, no browser
node src/verify.mjs   # headless: console errors, blank plates, thumbnails
```

`src/bible.mjs` holds all hundred tales — number, title, the line it speaks, world, mechanic.
A plate is an object in `src/tales/<letter>.mjs` with `{ n, script }`.

Set in Gloock, Archivo and IBM Plex Mono. No frameworks, no CDN, no external images.
GitHub Pages serves `master` from the repository root.
