# Arabic Speaking Lab: publishing

GitHub Pages serves the main branch root. The app is thirty picture lessons:
index.html at the root, everything else in lab/ (one file per lesson in lab/l/).

To publish a new version:

    python3 -I tools/build.py SRC .      # SRC = built lessons: index.html, app.js, core.js, index.js, style.css, l/NN.js
    git add -A && git commit -m "..." && git push origin main

build.py copies the files, adds the install tags to index.html and writes a new sw.js
version. Installed apps fetch it the next time they open online and show it at the
opening after that. pic/index.html only sends an earlier address to the front page.

The earlier app (book lessons, exercises, tests, glossary) is on the branch
before-2026-12-26. Learners' progress in it stays on their devices under the key asl-v2,
which this app never changes.
