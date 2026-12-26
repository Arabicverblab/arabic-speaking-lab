# Where the work stopped
Last updated: 26 Dec 2026, 12:40 UTC. Work item numbers are those of HANDOVER.md.

| Item | State |
|---|---|
| 1. Nothing asked before it is taught | **Live on main since 26 Dec 11:33 UTC, commit f312b14.** Tested on all 30 lessons, boy and girl, class, solo and pair. The list for the owner (question types, words taught in earlier lessons) is not written yet. |
| 2. Boy and girl in the pictures | Not started; first search only, `pictures-boy-girl.md`. |
| 3. Meanings close to the Arabic | **Written for all 30 lessons** in `source/src/fix.txt` (one line per changed item: `id :: new Arabic :: Bengali | English | Dutch`, empty = unchanged); applied by `source/fix.js` when `gen.js` runs. Word cards, girl forms (`fem.js`), extra word meanings (`gloss2.js`) follow. Not live yet: full tests still to pass. |
| 4. Correctness of the Arabic | All 30 lessons read line by line; forms chosen in `corrections.md` and **entered in `source/src/fix.txt`; built, not live yet**. Still to read: plurals, the word meanings (`lines/gloss.txt`), and the options that `V=1 node build.js` prints. |
| 5. Agreement of picture, Arabic, meaning, question | Not started. |
| Word file for the owner (old line, new line, kind, reason in Bengali) | Not started. |

## What changed on 26 Dec for item 1
- The app remembers which lines (and which plural or verb forms) this learner has been shown, `S.rd` in `app.js`. Questions, matching pairs, wrong options and pictures are drawn from those only.
- Plural and verb forms are shown on a page of their own right after the line, before they can be asked.
- A swap sentence with a new word is read first (`nv` in the lesson data, 31 of them).
- The big game, opened before the lesson was read, first offers to read; «এগুলো আমার জানা, খেলি» goes on.
- Undo point: commit 3fbddb1.
