# Arabic Speaking Lab — publishing

GitHub Pages serves the main branch root. The files here are the app's source
(from the claude.ai artifact) plus manifest.webmanifest, sw.js and the icons.

To publish a new version:

    python3 -I tools/build.py SRC .      # SRC = folder with index.html, *.js, data/*.json
    git add -A && git commit -m "..." && git push origin main

build.py copies the source, adds the install tags to index.html and writes a new
sw.js version, so installed apps load the new version the next time they open online.

The thirty picture lessons live in pic/ (their own page, pic/index.html). pic.js draws
the cards on the home, unit and lesson pages that open them.
