# Where the work stopped
Last updated: 27 Dec 2026, 07:30 UTC. Work item numbers are those of HANDOVER.md.

| Item | State |
|---|---|
| 1. Nothing asked before it is taught | **Live on main since 26 Dec 11:33 UTC, commit f312b14.** Tested on all 30 lessons, boy and girl, class, solo and pair. The list for the owner is written (Word file, made by `source/listdoc.py`). |
| 2. Boy and girl in the pictures | **Done, live on main** (ac6da73, 27 Dec). Lesson 16 class commands: for a girl the group is one boy and two girls, so the masculine plural of the book stays right. Lesson 23: her own prayer pictures; the congregation shows a women's row behind the men's. Lines about the men's first row, the imam and the minbar keep the men on purpose. |
| 3. Meanings close to the Arabic | **Written for all 30 lessons** in `source/src/fix.txt` (one line per changed item: `id :: new Arabic :: Bengali | English | Dutch`, empty = unchanged); applied by `source/fix.js` when `gen.js` runs. Word cards, girl forms (`fem.js`), extra word meanings (`gloss2.js`) follow. **Live on main** with the same release. |
| 4. Correctness of the Arabic | All 30 lessons read line by line; forms chosen in `corrections.md` and **entered in `source/src/fix.txt`; live with the same release**. The word meanings were all read once and words with more than one sense set per lesson (`GLF`, `GLS` in `source/gloss2.js`), live. Still to read: plurals, and the options that `V=1 node build.js` prints. |
| 5. Agreement of picture, Arabic, meaning, question | **Pictures done, live on main** (ac6da73): every picture of all 30 lessons compared by eye with its new meaning, boy and girl form (`tests/lessons/sheet.js N b/g cols width outprefix per` draws the sheets). Corrected: 2/p10, 7/p8, 14/r3a, 18/x6; for the girl 11/p16, 21/g4 g12, 22/k4 k8 k9 d10 d11 x0 x6, 25/k1, 26/k6, 27/d12, 28/k5 k6 k8 k10 q1b, 29/d5. |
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

## Release of 27 Dec, 07:18 UTC, commit ac6da73 (items 2 and 5)
29/d3 left the word-order game: too long for a very short phone screen. Tests before it: nt.js and fitall.js on all 30 lessons (phone 360x706, 375x560 and class screen), play.js on the 14 changed lessons, rt.js, swt.js, all without a fault. Undo point: 5dd858c.

## Branch login-test, 27 Dec
main is merged into it and the locked lessons are rebuilt from the corrected ones. lab/acc.js now also keeps `S.rd` (lines read) in the account. The accounts stay off the students' app until the owner says yes.

## Not done
Reading the plurals and the options printed by `V=1 node build.js` beyond lesson 3; a look on a real phone; sound.
