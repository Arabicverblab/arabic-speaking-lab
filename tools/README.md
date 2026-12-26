# Arabic Speaking Lab: publishing

GitHub Pages serves the main branch root. The app is thirty picture lessons:
index.html at the root, everything else in lab/ (one file per lesson in lab/l/).

To publish a new version:

    python3 -I tools/build.py SRC . KEYFILE     # SRC = built lessons: index.html, app.js, core.js, index.js, style.css, l/NN.js
    git add -A && git commit -m "..." && git push origin main

build.py copies the files, adds the install tags to index.html and writes a new sw.js
version. Installed apps fetch it the next time they open online and show it at the
opening after that. pic/index.html only sends an earlier address to the front page.

The earlier app (book lessons, exercises, tests, glossary) is on the branch
before-2026-12-26. Learners' progress in it stays on their devices under the key asl-v2,
which this app never changes.

## Accounts

lab/acc.js holds sign-up, log-in, approval, progress and the teacher's page (address #teacher, only for the teacher).
It talks to the Firebase project arabic-speaking-lab; who may read or change what is decided by tools/firestore.rules.
FREE in tools/build.py lists the units that open without an account. The other lessons are published only locked
(lab/x/NN.bin, made by tools/lock.js); the key is in the database at app/key and reaches approved students only.
KEYFILE must hold that same key and must never be put in this repository.
