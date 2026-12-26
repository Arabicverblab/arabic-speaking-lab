# Arabic Speaking Lab: handover (26 December 2026)

For the next Claude who works on this app. Read all of it before changing anything.

## What the app is
30 picture lessons for spoken Arabic, for Bengali speakers (meanings in Bengali, English, Dutch), built from the owner's own book **চারপাশের আরবি**. Learners pick boy or girl; pictures, Arabic forms and quizzes follow that choice.

- Live: https://arabic-speaking-lab.pages.dev/ and https://arabicverblab.github.io/arabic-speaking-lab/ . Both update by themselves from the branch `main`. **Students use them.**
- `handover`: this branch. Source, build tools, tests, lists and notes.
- `login-test`: test copy with login, https://login-test.arabic-speaking-lab.pages.dev/ . Not live.
- `android`, `android-dist`: Android app (a shell that opens the live site, so it updates with the site).
- `before-2026-12-26`: the older app, kept as a backup.

## How the owner wants to work
- Talk to him in Bengali, in plain words; he is not a technical person. Arabic with full harakat.
- Errors of language, meaning, pictures and quiz logic: fix without asking, then show a list by lesson.
- These wait for his yes: login going live, new sections, changes of design, giving the Android app to students.
- Take time; break nothing. Before a release keep the live version so it can be put back at once, test all 30 lessons for boy and girl, compare old and new so that only intended lines changed, and check that saved progress survives.
- Updates must reach students without a new download.
- This app stays separate from his other apps. Do not touch the other repositories or projects.

## Standing rules for the lessons
1. The learner reads each line once before being asked about it.
2. Every quiz item has exactly one right option.
3. Options are reached without scrolling, and nothing is made smaller to achieve that.
4. No voice recordings; the device's or browser's own voice only.

## Work asked for on 26 December, in this order

### 1. Nothing asked before it is taught
What he met in lesson 11 while teaching:
- the first matching game showed words from the second part of the lesson, not read yet;
- the plural was asked, though it is shown only behind the button «আরও জানি»;
- the imperative («আদেশের রূপ কোনটা?» for يَفْتَحُ) was asked in the same way; the masdar has the same gap;
- pictures not met yet came up among the options.

Causes, in `src/app.js`: `mk()` fills the matching pairs from all `know` lines of the lesson; `others()` takes wrong options from unread lines; `PLUS` asks for plural and imperative that the learner has not seen in view.

Rule: the answer, the words of the question, the wrong options and the pictures come only from what has been shown in view. Then review **every** question type in all 30 lessons (end test, returning lessons, word swaps, «দুজন একসাথে», stories), list what was found, and fix it.

Also list content words that a lesson uses but does not teach, such as الشَّاي in lesson 11, which is taught in lesson 8. List only; any new design waits for him.

### 2. Boy and girl in the pictures
With the boy chosen, a girl still speaks in some pictures. Found so far by a quick search (not complete): question pictures in lessons 2 (q1b), 3 (q2b), 5 (q2b), 6 (q1b), 7 (q5b), 8 (q4b), 9 (q1b), 10 (q7b), 11 (q2b and the question of q5). Go through every picture by its speaker, and check the girl's side as well. A mother, aunt or sister as another person in the scene is fine where the line is about her.

### 3. Meanings close to the Arabic
He finds many meanings too free. Each word that carries sense should be found in the meaning: doer, object, attached pronouns, the verb's own sense, tense, number, negation. The Bengali stays natural.

| Arabic | Was | Better |
|---|---|---|
| أَزُورُهُ يَوْمَ الْجُمُعَةِ. | শুক্রবারে যাই। | আমি শুক্রবারে তাকে দেখতে যাই। |
| نُقَدِّمُ الشَّايَ وَالتَّمْرَ. | চা ও খেজুর দেব। | আমরা চা ও খেজুর পরিবেশন করি। |
| هَلْ نَزُورُ جَدَّتِي الْيَوْمَ؟ | আজ কি আমরা দাদির বাড়ি যাব? | আমরা কি আজ আমার দাদিকে দেখতে যাব? |

Set greetings and idioms keep their usual meaning. Check English and Dutch for the same fault. After a change of meaning, quiz items must still have one right option.

### 4. Correctness of the Arabic
Every line: definite and indefinite, i'rab, harakat, meaning. His example is lesson 8, هَذَا الْمَطْبَخُ: with the article it reads "this kitchen" and is no full sentence for "this is a kitchen". Lines of this type were found in 17 lessons. See the notes on this branch for the forms already chosen.

### 5. Agreement
Picture, Arabic, meaning and question must say the same thing: number of people or things, who speaks to whom, time of day, the thing shown and the thing named.

## Later, only after the above
- One sample, on lesson 9, of the book's missing parts as small cards (a rule, a verse or hadith), unit tests in quiz style, tables behind a button; long exercises stay in the book. He sees the sample first. Every verse and hadith needs a checked source.
- Login: works on `login-test`; unit 1 open, units 2 to 10 for approved students. Any change on `main` must be merged into `login-test`, or the fixes are lost when login goes live. Once it goes live, this open source branch would show the locked lessons, so talk to him about that first.
- Android app 1.0: waits for his test on a phone.
- Corrections in the book itself: on hold at his word.

## Not in this repository, because it is public
The lesson key for the login copy, the Android signing key, passwords, and the book's text. The owner's first Claude project holds the two keys. The signing key is needed for any newer Android file; changes to the site don't need it.

## What is on this branch
Folder `handover/`:
- `source/`: everything the lessons are built from. `gen.js` turns `data/` (the lines shown in the app, with translations and Saudi forms) and `src/mNN.js` (per lesson: corrected meanings, story, swaps, allowed wrong options) into the lesson data; `src/pNN.js` are the pictures, drawn by code; `src/app.js` and `style.css` the app; `fem.js`, `femgloss.js` the girl's forms; `duo.js` the pair lesson; `titles.js` the station names; `src/verbs.js` verb meanings; `kit.js`, `person.js`, `src/obj.js` the drawing parts (`mkcore.js` makes `src/core.js` from them: never edit `core.js` by hand).
- `tests/lessons/`, `tests/site/`: see below.
- `lines/`: every Arabic line with its three meanings, girl's form and Saudi form, by lesson, as it stood in the app before the corrections; verbs, plurals and word meanings.
- `notes/where-it-stopped.md`: **read this first.** `notes/corrections.md`: chosen forms. `notes/pictures-boy-girl.md`.
- The rest of this branch is the app as on `main`.

## Build
```
bash handover/setup.sh ~/asl        # lays out ~/asl and installs the npm tools (Node 22)
cd ~/asl/w && node mkcore.js > /dev/null && node build.js     # result in ~/asl/w/out
```
`V=1 node build.js` also prints each answer and reply question with its wrong options. `node chkdump.js` writes the `lines/` files again. `node pics.js 11 '^q' 6 220 /tmp/a.png g` draws a sheet of pictures (last word `g` = girl).

## Test (from ~/asl/qa, all must end with BAD 0 or no output of faults)
- `node nt.js 11`: plays the lesson as boy and girl, alone, in class and as a pair, and fails when anything is asked that was not shown. All 30: `bash nall.sh` (results in /tmp/nt; about 20 minutes).
- `node play.js all`: every question has one right option; the whole lesson is played by pressing.
- `node ff.js b bn cls 360x706,1276x760`: pages with forms fit one screen. `fitall.js` the same for all pages: `node fitall.js 11 b solo adult bn play 360x640`. `t4.js` first start.
- `node ~/asl/main/rt.js` (set at its top which folder it reads): old progress `asl-v2` untouched, picture progress `asl-pic-v2` kept.
- `node ~/asl/main/swt.js OLDSITE NEWSITE`: how a phone that has the old version gets the new one, also without internet.
These tests measure with the real fonts but are no browser. Sound, a real phone and real offline use were never seen by us: say so.

## Release
1. `git fetch`; note the commit now on `main` (the undo point).
2. In a checkout of `main`: `python3 -I tools/build.py ~/asl/w/out .` (writes `lab/`, `index.html`, `sw.js` with a new version number; the version number is what makes phones fetch the update).
3. Compare the old and new `lab/l/NN.js` data so that only intended lines changed; run the tests on the new copy.
4. Commit, push `main`. Both addresses update by themselves in a minute or two. Open both and look.
5. If something is wrong: `git revert` the commit and push. No force push.
6. Put the changed source on this branch as well, with `where-it-stopped.md` brought up to date.
7. `login-test` needs the same change merged before login goes live.
