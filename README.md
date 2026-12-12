# particle-100

One hundred studies in motion — one verb per page, one gesture per verb, no interface at all.

**Live: https://langersword.github.io/particle-100/**

## The shape of it

This is a sequence, not a gallery. Pages have no title bars, no panels, no captions. The title is
shy: it fades in only after you stop moving for seven seconds, and leaves the moment you touch the
page again.

A small particle sits in the bottom-right corner of every page. It counts the studies you have seen
and fans a hairline tick for each one, so the journey is visible without being announced.

Colour is one continuous spectrum: page N sits a golden angle from page N−1, so walking the hundred
is a slow rotation through the wheel rather than a grid of unrelated palettes.

The index is a **constellation** — a phyllotaxis spiral of the hundred, unvisited points dim, visited
ones lit in their own hue, with a hairline threading them in the order you actually visited. Clicking
empty space walks you to the next unvisited study.

## Keys

`→` next · `←` previous · `m` (or `Esc`) the constellation · `h` reveal the title

## Development

```bash
npm i
node src/build.mjs      # src/studies/*.mjs -> p/*.html + index.html
node src/lint.mjs       # field + syntax checks, no browser
node src/verify.mjs     # headless: console errors, blank fields, thumbnails
```

A study is one object in `src/studies/<letter>.mjs`; `src/core.js` is the 4 KB core that owns the
canvas, the loop, the pointer, the seeding and the particle. `CONTRACT.md` has the exact rules.

GitHub Pages serves `master` from the repository root.
