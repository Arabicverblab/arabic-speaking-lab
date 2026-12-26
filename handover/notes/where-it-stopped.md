# Where the work stopped
Last updated: 26 Dec 2026, 12:50 UTC. Work item numbers are those of HANDOVER.md.

| Item | State |
|---|---|
| 1. Nothing asked before it is taught | **Live on main since 26 Dec 11:33 UTC, commit f312b14.** Tested on all 30 lessons, boy and girl, class, solo and pair. The list for the owner is written (Word file, made by `source/listdoc.py`). |
| 2. Boy and girl in the pictures | **Live on main** (release of 26 Dec, about 12:25 UTC). Boy forms in `source/mal.js` (lessons 2-12, 19, 27: 45 pictures), girl forms in `source/fem.js` (lesson 25 now female). Left as they are, for the owner to be told: lesson 16 class commands and lesson 23 rows for prayer (girls still see the boys' class or the men's rows), 25 q5b/x1 mixed staff. |
| 3. Meanings close to the Arabic | **Written for all 30 lessons** in `source/src/fix.txt` (one line per changed item: `id :: new Arabic :: Bengali | English | Dutch`, empty = unchanged); applied by `source/fix.js` when `gen.js` runs. Word cards, girl forms (`fem.js`), extra word meanings (`gloss2.js`) follow. **Live on main** with the same release. |
| 4. Correctness of the Arabic | All 30 lessons read line by line; forms chosen in `corrections.md` and **entered in `source/src/fix.txt`; live with the same release**. The word meanings were all read once and words with more than one sense set per lesson (`GLF`, `GLS` in `source/gloss2.js`), live. Still to read: plurals, and the options that `V=1 node build.js` prints. |
| 5. Agreement of picture, Arabic, meaning, question | Only the changed pictures were looked at; the others were not compared again with the new meanings. |
| Word files for the owner | **Done**: a short list and the full list of meanings, made by `source/listdoc.py`. |

## What changed on 26 Dec for item 1
- The app remembers which lines (and which plural or verb forms) this learner has been shown, `S.rd` in `app.js`. Questions, matching pairs, wrong options and pictures are drawn from those only.
- Plural and verb forms are shown on a page of their own right after the line, before they can be asked.
- A swap sentence with a new word is read first (`nv` in the lesson data, 31 of them).
- The big game, opened before the lesson was read, first offers to read; «এগুলো আমার জানা, খেলি» goes on.
- Undo point: commit 3fbddb1.

## Release of 26 Dec, 12:23 UTC, commit b5f50a7 (items 2, 3, 4)
Tests before it: nt.js on all 30 lessons (boy, girl, class, solo), fitall.js on all lessons (phone and class screens), rt.js (old progress survives), swt.js (update reaches installed copies). Undo point: commit f312b14.

## Release of 26 Dec, 12:39 UTC
Only the word meanings (what a tap on a word shows) changed. Undo point: b5f50a7.
