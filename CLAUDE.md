# VK feed concept

A desktop web concept of the vk.com feed, written in plain HTML, CSS and JS with no build step and no dependencies.
The design source is Figma file `1HQRqcOsB0p0jbPNihhbtF`.
The site is published on GitHub Pages: https://valerikvaler4ik.github.io/vk/ (repo `valerikvaler4ik/vk`, branch `main`).

## Working with the user
- Reply in Russian, short and plain. Say what was checked and what was not.
- Commit and push (that is, publish) only when the user asks. After a change, ask: «Выложить изменения на GitHub Pages?»
- When something "glitches", find the real cause first: log frame by frame, then fix it. Don't guess.

## Files
- `index.html`: markup and the SVG icon sprite (`<symbol id="i-…">`).
- `styles.css`: all styles.
  - Corners use `calc(Xpx * var(--sm))` plus `corner-shape: superellipse(1.25)` (`--sm: 1.12`).
  - Hover plates use `--field`.
- `app.js`: one IIFE.
  - Data: `POSTS`, `EG_POSTS`, `GK_POSTS`, `STORIES`, `CHATS`, `COMMENTS` (by community key).
  - The feed is shuffled on every load.
  - Post texts and comments go through `nb()`, which adds non-breaking spaces after prepositions and conjunctions.
- `assets/`: pictures.
  - `eg/`, `gorky/`: community posts.
  - `stories/c-*.jpg`: text-free crops for stories.
  - `people/`: avatars.

## Rules
- After every edit, bump the cache-busting stamp `?v=` in `index.html`. All of them carry the same value, in `YYYYMMDD` + letter format.
  ```bash
  sed -i '' 's/?v=OLD"/?v=NEW"/g' index.html
  ```
- Check JS syntax with no Node:
  ```bash
  osascript -l JavaScript -e "ObjC.import('Foundation'); new Function(\$.NSString.stringWithContentsOfFileEncodingError('$PWD/app.js',4,null).js); 'syntax-ok'"
  ```
- Check things in the browser at 1280×800. Use JS measurements, not just screenshots.
  - Animations stall in a hidden tab, so the pane must be visible.
  - Simulate drag with `PointerEvent`: `pointerdown` on the element, then `move`/`up` on `window`.
- CSS variables `--tx/--ty/--px/--py/--s/--rs/--rx/--ry` on `.drag-ghost` are reserved for position, scale and tilt. Don't reuse them for other effects.
- Hover menus (`.pop`) must not change layout around them: nothing may move under the pointer.
- Git:
  - author `valerikvaler4ik <valerikvaler4ik@users.noreply.github.com>` (already set in the repo config);
  - remote `git@github.com:valerikvaler4ik/vk.git`;
  - commit messages end with a `Co-Authored-By` line.
