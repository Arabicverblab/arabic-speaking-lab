# Arabic Speaking Lab — publishing

The site (GitHub Pages, main branch root) is a built, single-page copy of the app.
The app's source lives elsewhere (the claude.ai artifact). To publish a new version:

1. Put the source files (index.html, *.js, data/*.json) in a folder, e.g. SRC.
2. Build into a temporary folder, keeping the existing icons:

       KEEP_ICONS=/path/to/this/repo python3 -I tools/build.py SRC OUT unused-font

3. Copy OUT/index.html, OUT/manifest.webmanifest and OUT/sw.js into the repo root,
   test with `node tools/test.js index.html` (needs jsdom), commit and push to main.

sw.js gets a new version on every build, so installed apps pick up the update
the next time they open with internet.
