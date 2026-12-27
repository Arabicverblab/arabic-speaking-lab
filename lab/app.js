/* ছবি দেখে বলি: ইঞ্জিন। সাধারণ ছবি core.js-এ, পাঠের তালিকা index.js-এ, প্রতি পাঠের ছবি ও লাইন l/NN.js-এ (পাঠ খুললে তবেই আসে) */
{
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const AC = window.ACC, COURSE = window.COURSE, LD = {}, KEY = AC ? AC.key : 'asl-pic-v2', A = $('#a'), SH = $('#s');
let S = { me: null, mode: 'solo', lvl: 'adult', lang: 'bn', ar: 'fusha', bn: true, as: 32, sec: 5, rate: .8, snd: { solo: true, cls: false }, n: 20, done: {}, box: {}, days: [], last: 0, rd: {} };
const crs = n => COURSE.find(c => c.n === n);

/* ---------- পাঠের ধাপ ---------- */
const SIZE = { know: 6, do: 5, qa: 5, cmd: 6, req: 5, sw: 8, dlg: 15, story: 18 }, OLD = { know: 4, do: 4, qa: 4, cmd: 3, req: 3, sw: 4, dlg: 7, story: 5 };
/* সমান ভাগ: কোনো ভাগে এক-দুটি পড়ে থাকে না */
const cut = (len, m) => { const k = Math.ceil(len / m), out = []; let i = 0; for (let j = 0; j < k; j++) { const n = Math.ceil((len - i) / (k - j)); out.push([i, i += n]); } return out; };
const steps = n => { const c = crs(n), o = []; for (const s in SIZE) if (c.st[s] && (s !== 'story' || S.lvl === 'adult')) cut(c.st[s], SIZE[s]).forEach((r, i, a) => o.push({ s, c: i, id: s + i, r, many: a.length > 1 })); o.push({ s: 'big', id: 'big' }, { s: 'duo', id: 'duo' }); return o; };

/* পুরোনো অগ্রগতি নিয়ে আসা */
try {
  const v2 = JSON.parse(localStorage.getItem(KEY));
  if (v2) Object.assign(S, v2);
  else {
    const o = JSON.parse(localStorage.getItem('asl-v2')) || {}; if (['en', 'nl'].includes(o.lang)) S.lang = o.lang; if (o.armode === 'sa') S.ar = 'sa';
    const v1 = JSON.parse(localStorage.getItem('asl-pic-v1'));
    if (v1) {
      for (const k of ['lang', 'ar', 'bn', 'n', 'mode', 'rate']) if (v1[k] != null) S[k] = v1[k]; if (v1.me === 'g') S.me = 'g'; if (v1.snd) S.snd = Object.assign(S.snd, v1.snd);
      const D1 = Object.keys(v1.done || {}).map(k => k.split(':')).filter(k => k.length === 4 && /play$/.test(k[3])); if (D1.some(k => k[2] === 'kid') && !D1.some(k => k[2] === 'adult')) S.lvl = 'kid';
      const has = {}; for (const [n, , , r] of D1) { const m = r.match(/^([a-z]+)(\d)play$/); if (m && OLD[m[1]] && crs(+n)) (cut(crs(+n).st[m[1]], OLD[m[1]])[+m[2]] || []).forEach((x, i, q) => { if (!i) for (let z = q[0]; z < q[1]; z++) (has[n + m[1]] = has[n + m[1]] || new Set()).add(z); }); }
      const lv = S.lvl; S.lvl = 'adult'; for (const c of COURSE) for (const t of steps(c.n)) if (t.r && has[c.n + t.s]) { let ok = 1; for (let z = t.r[0]; z < t.r[1]; z++) if (!has[c.n + t.s].has(z)) ok = 0; if (ok) S.done[c.n + ':' + t.id] = 1; } S.lvl = lv;
      for (const k of v1.miss || []) if (/^\d+\/\w+$/.test(k)) S.box[k] = { n: 0, d: 0 };
    }
  }
} catch (e) {}
if (!S.rd) S.rd = {};
const keepS = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { S.t = Date.now(); keepS(); if (AC) AC.dirty(); };
/* তালা: লগইন ও অনুমোদন ছাড়া যে ইউনিট খোলে না (acc.js না থাকলে সব খোলা) */
const can = n => !AC || AC.can(crs(n).u);

/* ---------- ভাষা ---------- */
const li = () => ({ bn: 0, en: 1, nl: 2 })[S.lang] || 0;
const X = {
  app: ['ছবি দেখে বলি', 'See it, say it', 'Kijk en zeg'], book: ['চারপাশের আরবি · খণ্ড ১', 'The Arabic Around Me · Volume 1', 'Arabisch om me heen · Deel 1'], by: ['শরীফুল ইসলাম সজীব', 'Shariful Islam Sajib', 'Shariful Islam Sajib'], unit: ['ইউনিট', 'Unit', 'Deel'], less: ['পাঠ', 'Lesson', 'Les'], load: ['ছবি আসছে…', 'Loading…', 'Laden…'], fail: ['পাঠটা আনা গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।', 'Could not load the lesson. Check the internet and try again.', 'De les kon niet laden. Controleer het internet en probeer het opnieuw.'], retry: ['আবার চেষ্টা', 'Try again', 'Opnieuw'],
  whoq: ['পাঠ কার জন্য?', 'Who is this lesson for?', 'Voor wie is deze les?'], whoc: ['ক্লাসে কারা?', 'Who is in the class?', 'Wie zitten er in de klas?'], whop: ['আরবি লাইন আর ছবি সেই অনুযায়ী আসবে। পরে বদলানো যায়।', 'The Arabic lines and pictures will match. You can change it later.', 'De Arabische zinnen en platen passen zich aan. Je kunt het later wijzigen.'],
  boy: ['ছেলে', 'Boy', 'Jongen'], girl: ['মেয়ে', 'Girl', 'Meisje'], boys: ['ছেলেরা', 'Boys', 'Jongens'], girls: ['মেয়েরা', 'Girls', 'Meisjes'], me: ['কার জন্য', 'For whom', 'Voor wie'],
  start: ['শুরু করি', 'Start', 'Begin'], nexts: ['এরপর', 'Next', 'Hierna'], redo: ['আবার করি', 'Again', 'Nog eens'], cont: ['যেখানে ছিলাম', 'Where I was', 'Waar ik was'],
  solo: ['একা শিখি', 'On my own', 'Zelf leren'], cls: ['ক্লাসে পড়াই', 'I teach a class', 'Ik geef les'], kid: ['ছোটদের', 'Children', 'Kinderen'], adult: ['বড়দের', 'Adults', 'Volwassenen'], lvl: ['কাদের জন্য', 'Level', 'Niveau'], mode: ['কীভাবে', 'How', 'Hoe'],
  week: ['এই সপ্তাহ', 'This week', 'Deze week'], studied: ['পড়া হয়েছে', 'Studied', 'Geleerd'], weekp: ['কোনো দিন বাদ গেলে কিছু কাটা যায় না।', 'Miss a day and nothing is lost.', 'Een dag gemist? Je verliest niets.'], dn: [['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র'], ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'], ['za', 'zo', 'ma', 'di', 'wo', 'do', 'vr']],
  due: ['আজকের ঝালাই', "Today's review", 'Herhalen vandaag'], duen: ['{n}টি ছবি আবার বলি', 'Say {n} pictures again', 'Zeg {n} platen opnieuw'], duep: ['ভুলে যাওয়ার আগে একবার', 'Once, before you forget', 'Eén keer, voor je het vergeet'], due0: ['আজকের মতো শেষ। যেগুলো পেরেছেন, কয়েক দিন পরে নিজে থেকেই এখানে ফিরবে।', 'Done for today. What you know comes back here in a few days.', 'Klaar voor vandaag. Wat je kent komt over een paar dagen terug.'], due1: ['প্রথম ধাপটা করলে ছবিগুলো ঠিক দিনে এখানে ফিরে আসবে।', 'After your first step the pictures come back here on the right day.', 'Na je eerste stap komen de platen hier op de juiste dag terug.'],
  path: ['পথটা', 'The path', 'Het pad'], pathp: ['পরপর গেলে সহজ, তবে যেকোনোটা খুলতে পারেন।', 'In order is easiest, but you can open any of them.', 'Op volgorde is het makkelijkst, maar je kunt alles openen.'], goal: ['এই পাঠ শেষে ', 'After this lesson ', 'Na deze les '], can: ['যা যা এখন বলতে পারেন: {n}টি', 'What you can say now: {n}', 'Wat je nu kunt zeggen: {n}'], foot: ['আওয়াজ আসে এই যন্ত্রের নিজের আরবি কণ্ঠ থেকে। অগ্রগতি শুধু এই যন্ত্রে থাকে।', 'The sound is this device’s own Arabic voice. Progress stays on this device.', 'Het geluid is de Arabische stem van dit apparaat. Je voortgang blijft op dit apparaat.'],
  cmd: ['করুন, করবেন না', "Do and don't", 'Doe en doe niet'], req: ['ভদ্রভাবে চাই ও দিই', 'Ask and give politely', 'Beleefd vragen en geven'], sw: ['শব্দ বদলে নিজের কথা', 'Swap a word, say your own', 'Verander een woord'], dlg: ['সংলাপে কথা বলি', 'Talk in the dialogue', 'Praat mee in de dialoog'], story: ['গল্পটা পড়ি', 'Read the story', 'Lees het verhaal'], big: ['বড় খেলা: সব মিলিয়ে', 'Big game: everything', 'Groot spel: alles'], duo: ['দুজন একসাথে', 'Two together', 'Met z’n tweeën'],
  npic: ['{n}টি ছবি ও ছোট খেলা', '{n} pictures and a short game', '{n} platen en een spelletje'], npair: ['{n}টি ছবি-জোড়া ও ছোট খেলা', '{n} picture pairs and a short game', '{n} platenparen en een spelletje'], ndlg: ['{n}টি কথা, একজনের ভূমিকা আপনার', '{n} lines, one part is yours', '{n} zinnen, één rol is voor jou'], nstory: ['{n}টি ছবি', '{n} pictures', '{n} platen'], nbig: ['পুরো পাঠ থেকে প্রশ্ন', 'Questions from the whole lesson', 'Vragen uit de hele les'], nduo: ['ছেলে আর মেয়ে পালা করে', 'Boy and girl take turns', 'Jongen en meisje om de beurt'],
  ah: ['গল্পটি আহমাদের', "This is Ahmad's story", 'Dit is het verhaal van Ahmad'],
  tNew: ['নতুন ছবি, জোরে পড়ুন', 'New picture: read aloud', 'Nieuw: lees hardop'], tQ: ['প্রশ্নটা জোরে পড়ুন', 'Read the question aloud', 'Lees de vraag hardop'], tA: ['উত্তরটা জোরে পড়ুন', 'Read the answer aloud', 'Lees het antwoord hardop'], tDo: ['এটা করতে বলা', 'Telling to do it', 'Zeggen: doe het'], tNo: ['এটা নিষেধ', "Telling not to", 'Zeggen: doe het niet'], tR: ['একজন বললেন', 'Someone says', 'Iemand zegt'], tC: ['শিক্ষক পড়বেন, সবাই বলবে', 'Teacher reads, all repeat', 'Leraar leest, allen herhalen'],
  sAsk: ['ছবি দেখে আরবিতে বলুন', 'Say it in Arabic', 'Zeg het in het Arabisch'], sAns: ['উত্তরটা আরবিতে বলুন', 'Say the answer in Arabic', 'Zeg het antwoord'], sNo: ['এবার নিষেধ করে বলুন', "Now say the don't", 'Zeg nu het verbod'], sSw: ['শব্দ বদলে বলুন', 'Swap the word and say it', 'Verander het woord'], sCls: ['সবাই একসাথে, লেখা ছাড়া', 'All together, no text', 'Samen, zonder tekst'], sTurn: ['আপনার পালা', 'Your turn', 'Jouw beurt'],
  read: ['পড়েছি, এগোই', 'Read it, go on', 'Gelezen, verder'], know: ['এগুলো জানি', 'I know these', 'Ken ik al'], show: ['উত্তর দেখি', 'Show the answer', 'Toon het antwoord'], again: ['আবার চাই', 'Once more', 'Nog eens'], got: ['পেরেছি', 'Got it', 'Gelukt'], go: ['এগিয়ে যাই', 'Go on', 'Verder'], back: ['আগেরটা', 'Back', 'Vorige'], page: ['পরের পাতা', 'Next page', 'Volgende'], over: ['গল্প শেষ', 'The end', 'Einde'], close: ['বন্ধ করি', 'Close', 'Sluiten'], ok: ['ঠিক আছে', 'OK', 'Oké'], saya: ['আবার বলি', 'Say again', 'Nog eens zeggen'],
  fpl: ['এবার বহুবচনটা জোরে পড়ুন', 'Now read the plural aloud', 'Lees nu het meervoud hardop'], bigq: ['বড় খেলায় শুধু পড়া লাইন থেকে প্রশ্ন আসে। এই পাঠের লাইন এখনো তেমন পড়া হয়নি।', 'The big game only asks what you have read. You have not read enough of this lesson yet.', 'Het grote spel vraagt alleen wat je hebt gelezen. Je hebt nog te weinig van deze les gelezen.'], bigk: ['এগুলো আমার জানা, খেলি', 'I know these, let me play', 'Ik ken ze al, spelen'],
  more: ['আরও জানি', 'More', 'Meer'], verb: ['ফেয়েলের রূপগুলো জোরে পড়ুন', 'Read the verb forms aloud', 'Lees de werkwoordsvormen hardop'], mean: ['অর্থ দেখি', 'Show the meaning', 'Toon de betekenis'], vf: [['মাজি (অতীত)', 'মুজারি (বর্তমান)', 'আমর (আদেশ)', 'মাসদার (কাজের নাম)'], ['past', 'present', 'command', 'masdar (name of the act)'], ['verleden', 'heden', 'gebod', 'masdar (naam van de handeling)']], sg: ['একবচন', 'Singular', 'Enkelvoud'], pl: ['বহুবচন', 'Plural', 'Meervoud'], fem: ['নারীকে বললে', 'To a woman', 'Tegen een vrouw'], one1: ['একজনকে বললে', 'To one person', 'Tegen één persoon'], girlsx: ['মেয়েদের দলকে বললে', 'To a group of girls', 'Tegen een groep meisjes'], own: ['নিজের উত্তর: প্রশ্নটা পাশের জনকে করুন, সে নিজের কথা দিয়ে উত্তর দেবে। তারপর বদল।', 'Your own answer: ask your neighbour, they answer about themselves. Then swap.', 'Eigen antwoord: vraag het je buur, die antwoordt over zichzelf. Daarna wisselen.'], san: ['সৌদি রূপ খসড়া, যাচাই করুন', 'Saudi forms are a draft; please check', 'Saoedische vormen zijn een concept'],
  hear: ['শুনে ছবি বাছুন', 'Listen, pick the picture', 'Luister en kies'], rp: ['পড়ে ছবি বাছুন', 'Read, pick the picture', 'Lees en kies'], pick: ['ছবির লাইন কোনটা?', 'Which line fits?', 'Welke zin past?'], order: ['শব্দ সাজিয়ে লাইন বানান', 'Build the line', 'Maak de zin'], tf: ['ছবির সঙ্গে মিলেছে?', 'Does it match?', 'Klopt het?'], gen: ['هَذَا না هَذِهِ?', 'هَذَا or هَذِهِ?', 'هَذَا of هَذِهِ?'], fill: ['ফাঁকা ঘরে কোনটা?', 'Fill the gap', 'Vul in'], answer: ['ঠিক উত্তর কোনটা?', 'Which answer fits?', 'Welk antwoord past?'], reply: ['এর পরের কথা কোনটা?', 'What comes next?', 'Wat komt hierna?'], swap: ['নতুন ছবির লাইন কোনটা?', 'Line for the new picture?', 'Zin bij de nieuwe plaat?'], plural: ['বহুবচন কোনটা?', 'Which is the plural?', 'Wat is het meervoud?'], amr: ['আমর (আদেশ) কোনটা?', 'Which is the command?', 'Wat is de gebiedende wijs?'], masdar: ['মাসদার (কাজের নাম) কোনটা?', 'Which is the masdar?', 'Wat is de masdar?'], match: ['ছবি আর শব্দ মেলান', 'Match', 'Zoek bij elkaar'], dto: ['কাকে বলা হচ্ছে?', 'Who is being spoken to?', 'Tegen wie is dit?'], dsay: ['এখানে কোনটা বলবে?', 'Which one is right here?', 'Welke hoort hier?'],
  yes: ['হ্যাঁ, মিলেছে', 'Yes', 'Ja'], no: ['না, মেলেনি', 'No', 'Nee'], peek: ['আওয়াজ আসছে না? লেখা দেখি', 'No sound? Show the text', 'Geen geluid? Toon de tekst'], tap: ['একটা বেছে নিন', 'Pick one', 'Kies er een'], tapo: ['শব্দে চাপুন', 'Tap the words', 'Tik op de woorden'], tapm: ['একটা ছবি, তারপর তার শব্দ', 'A picture, then its word', 'Een plaat, dan het woord'], fing: ['আঙুল তুলে নম্বর দেখাও', 'Hold up fingers', 'Steek vingers op'], good: [['মাশাআল্লাহ, ঠিক!', 'একদম ঠিক!', 'দারুণ!'], ['MashaAllah, right!', 'Exactly!', 'Great!'], ['MashaAllah, goed!', 'Precies!', 'Knap!']], bad: ['ঠিকটা সবুজ ঘরে', 'The right one is green', 'De goede is groen'], badl: ['ঠিকটা এই', 'This is right', 'Dit is goed'],
  role: ['এবার আপনি কে?', 'Now, who are you?', 'Wie ben jij nu?'], rolen: ['{n}টি কথা', '{n} lines', '{n} zinnen'], skip: ['এখন থাক, শেষ করি', 'Not now, finish', 'Nu niet, klaar'], you: ['আপনি', 'You', 'Jij'], first: ['আগে পুরোটা শুনি ও পড়ি', 'First listen and read it all', 'Luister en lees eerst alles'],
  pair: ['জোড়ায়: একজন ছবি ধরবে, একজন বলবে', 'Pairs: one points, one says', 'Tweetallen: wijzen en zeggen'], pairq: ['জোড়ায়: একজন প্রশ্ন, একজন উত্তর', 'Pairs: ask and answer', 'Tweetallen: vraag en antwoord'], paird: ['জোড়ায়: প্রত্যেকে একজনের কথা বলবে', 'Pairs: each takes a person', 'Tweetallen: ieder een persoon'], tapsee: ['ছবিতে চাপলে লেখা', 'Tap a picture for the text', 'Tik op een plaat voor de tekst'], min1: ['১ মিনিট', '1 minute', '1 minuut'], num: ['এবার কে বলবে?', 'Who is next?', 'Wie is aan de beurt?'], roll: ['নাম্বার তুলি', 'Pick a number', 'Kies een nummer'], numis: ['নাম্বার {n} বলবে', 'Number {n} speaks', 'Nummer {n} zegt het'], toPlay: ['এবার খেলি', "Let's play", 'Nu spelen'], tm: ['দল', 'Team', 'Team'], clsn: ['ক্লাসে কতজন', 'How many in class', 'Hoeveel in de klas'], how: ['শিক্ষক কীভাবে পড়াবেন', 'How to teach this', 'Zo geef je deze les'],
  tips: [['প্রথমে ছবি, আরবি আর অর্থ একসাথে থাকে। আপনি লাইনটা পড়ুন, সবাই একসাথে বলুক।', 'এরপর একই ছবি লেখা ছাড়া আসে। সবাই বলবে, তারপর «উত্তর দেখি» চেপে মিলিয়ে নিন।', 'জোড়ায়: দুজনে মিলে ধাপের ছবিগুলো বলবে, এক মিনিট।', 'অ্যাপ একটা নাম্বার তুলবে, সেই ছাত্র বা ছাত্রী বলবে।', 'খেলায় সবাই আঙুল তুলে নম্বর দেখাবে, আপনি চাপবেন। দলের ঘরে চাপলে নম্বর বাড়ে।', 'মেয়েদের ক্লাসে ওপরে «মেয়ে» বেছে নিন। ছেলে-মেয়ে দুই দলই থাকলে পাঠের শেষে «দুজন একসাথে» ধাপে ছেলেরা আর মেয়েরা পালা করে বলবে।'], ['First the picture, Arabic and meaning are together. Read the line; everyone repeats.', 'Then the same pictures return without text. The class says them; tap “Show the answer” to check.', 'Pairs: two students say the pictures of this step, one minute.', 'The app picks a number; that student says it.', 'In the game everyone holds up fingers and you tap. Tap a team to add a point.', 'For a girls’ class choose “Girl” at the top. With both, use “Two together” at the end: boys and girls take turns.'], ['Eerst staan plaat, Arabisch en betekenis samen. Lees de zin voor; iedereen herhaalt.', 'Dan komen dezelfde platen zonder tekst. De klas zegt ze; tik op “Toon het antwoord”.', 'Tweetallen: samen de platen van deze stap zeggen, één minuut.', 'De app kiest een nummer; die leerling zegt het.', 'In het spel steken ze vingers op en jij tikt. Tik op een team voor een punt.', 'Voor een meisjesklas kies je bovenaan “Meisje”. Met beide groepen: “Met z’n tweeën” aan het eind, om de beurt.']],
  dInh: ['পালা করে বলুন', 'Take turns', 'Om de beurt'], rolep: ['একজনকে বেছে নিন, তার কথাগুলো আপনি বলবেন।', 'Pick one person. You say their lines.', 'Kies één persoon. Jij zegt die zinnen.'], stepn: ['{a}টির মধ্যে {n}টি ধাপ হয়েছে', '{n} of {a} steps done', '{n} van {a} stappen klaar'],
  dIn: ['ছেলে নিজের রূপে বলবে, মেয়ে নিজের রূপে। কার পালা, ওপরে বড় ছবিতে দেখা যাবে।', 'The boy says his form, the girl says hers. The big face shows whose turn it is.', 'De jongen zegt zijn vorm, het meisje de hare. Het grote gezicht toont wiens beurt het is.'], dT: ['{w} বলবে', '{w}: your turn', '{w} is aan de beurt'], dTo: ['{w} শুনবে', '{w} listens', '{w} luistert'], dBoth: ['দুজন একসাথে বলুন', 'Say it together', 'Zeg het samen'], dNext: ['বলেছি, এবার {w}', 'Done, now: {w}', 'Klaar, nu: {w}'], dAl: ['এবার {w} একা', 'Now {w} alone', 'Nu {w} alleen'], dAlp: ['লেখা ছাড়া সব কটা একবার বলুন। অন্যজন শুনবে।', 'Say them all once without the text. The other one listens.', 'Zeg ze allemaal één keer zonder tekst. De ander luistert.'], dGa: ['এবার দুজনে মিলে খেলা', 'Now a game for two', 'Nu een spel voor twee'], toB: ['ছেলেকে', 'To the boy', 'Tegen de jongen'], toG: ['মেয়েকে', 'To the girl', 'Tegen het meisje'], dSame: ['এই লাইন ছেলে-মেয়ে দুজনেরই এক', 'Boy and girl say this the same', 'Jongen en meisje zeggen dit hetzelfde'],
  e1: ['এগুলো এখন আপনার মুখে', 'You can say these now', 'Deze kun je nu zeggen'], e2: ['সংলাপটা এখন আপনার', 'The dialogue is yours now', 'De dialoog is nu van jou'], e3: ['গল্পটা পড়া হলো', 'You read the story', 'Je hebt het verhaal gelezen'], e4: ['প্রথমবার পড়া হলো', 'First reading done', 'Eerste keer gelezen'], e5: ['দুজনে মিলে বললেন, মাশাআল্লাহ', 'You both said it, mashaAllah', 'Samen gezegd, mashaAllah'], e6: ['বড় খেলা শেষ', 'The big game is done', 'Het grote spel is klaar'], enil: ['আলহামদুলিল্লাহ।', 'Alhamdulillah.', 'Alhamdulillah.'], eno: ['{n}টি ছবি আজই ঝালাইয়ে ফিরবে।', '{n} pictures return in today’s review.', '{n} platen komen vandaag terug.'], eyes: ['আলহামদুলিল্লাহ। কাল এগুলো একবার ফিরে আসবে।', 'Alhamdulillah. They come back once tomorrow.', 'Alhamdulillah. Morgen komen ze één keer terug.'], today: ['আজ এটুকুই', 'Enough for today', 'Genoeg voor vandaag'], nextl: ['পরের পাঠ', 'Next lesson', 'Volgende les'], fst: ['প্রথমবারেই ঠিক: {n}', 'Right first time: {n}', 'Meteen goed: {n}'],
  set: ['নিজের মতো সাজাই', 'Make it yours', 'Naar jouw smaak'], size: ['আরবি লেখা কত বড়', 'Arabic text size', 'Grootte Arabisch'], sec: ['মনে করার সময়', 'Time to remember', 'Bedenktijd'], secv: [['৩ সেকেন্ড', '৫ সেকেন্ড', '৯ সেকেন্ড', 'নিজে খুলব'], ['3 seconds', '5 seconds', '9 seconds', 'I tap'], ['3 seconden', '5 seconden', '9 seconden', 'Zelf']], snd: ['আওয়াজ', 'Sound', 'Geluid'], on: ['চালু', 'On', 'Aan'], off: ['বন্ধ', 'Off', 'Uit'], spd: ['আওয়াজের গতি', 'Speed', 'Snelheid'], spv: [['ধীর', 'মাঝারি', 'স্বাভাবিক'], ['Slow', 'Medium', 'Normal'], ['Langzaam', 'Gemiddeld', 'Normaal']], bnl: ['লাইনের অর্থ', 'Meaning', 'Betekenis'], see: ['দেখাও', 'Show', 'Tonen'], hide: ['লুকাও', 'Hide', 'Verbergen'], lang: ['অর্থের ভাষা', 'Language', 'Taal'], arm: ['সংলাপের আরবি', 'Arabic in the dialogue', 'Arabisch in de dialoog'], fus: ['ফুসহা', 'Fusha', 'Fusha'], sau: ['সৌদি', 'Saudi', 'Saoedisch'], reset: ['অগ্রগতি মুছে নতুন করে শুরু', 'Clear progress and start again', 'Voortgang wissen'], sure: ['সত্যিই সব মুছব?', 'Really clear all?', 'Echt alles wissen?'],
  novoice: ['এই যন্ত্রে আরবি কণ্ঠ পাওয়া যায়নি, তাই আওয়াজ না-ও আসতে পারে। লেখা দেখে জোরে পড়ুন।', 'No Arabic voice was found on this device, so there may be no sound. Read aloud from the text.', 'Geen Arabische stem gevonden, dus misschien geen geluid. Lees hardop.'], lsn: ['শুনি', 'Listen', 'Luister'], slow: ['ধীরে শুনি', 'Listen slowly', 'Langzaam'], sett: ['লেখা বড়-ছোট ও সেটিংস', 'Text size and settings', 'Tekstgrootte en instellingen']
};
const T = (k, o) => { let v = X[k][li()]; if (v == null) v = X[k][0]; if (o) for (const z in o) v = v.replace('{' + z + '}', o[z]); return v; };
const D = n => S.lang === 'bn' ? String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(n);
const mean = t => t[li()] || t[0];
const mixAr = s => s.replace(/[\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF]/g, m => `<span class="ar">${m}</span>`);
const day = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const one = a => a[Math.random() * a.length | 0];
const isC = () => S.mode === 'cls', adult = () => S.lvl === 'adult', girl = () => S.me === 'g';
const TWO = x => ['qa', 'cmd', 'req'].includes(x.st), full = x => x.b || x.a;

/* ---------- পাঠ আনা ও শিক্ষার্থীর রূপে সাজানো ---------- */
window.LESSON = (n, d) => { LD[n] = d; };
const nn = n => String(n).padStart(2, '0'), WAIT = {};
function load(n) {
  if (LD[n]) return Promise.resolve(); if (WAIT[n]) return WAIT[n];
  if (AC && !(window.FREE || [1]).includes(crs(n).u)) return WAIT[n] = AC.get(n).then(t => { const e = document.createElement('script'); e.textContent = t; document.head.append(e); e.remove(); if (!LD[n]) throw 0; }).catch(e => { WAIT[n] = null; throw e; });
  return WAIT[n] = new Promise((res, rej) => {
    const e = document.createElement('script'), box = document.getElementById('L' + nn(n));
    if (box) { e.textContent = box.textContent; document.head.append(e); return LD[n] ? res() : rej(); }
    e.src = `${window.DIR || ''}l/${nn(n)}.js`; e.onload = () => LD[n] ? res() : rej(); e.onerror = () => { WAIT[n] = null; e.remove(); rej(); }; document.head.append(e);
  });
}
let MD = {};
function model(n) {
  if (MD[n]) return MD[n];
  const L = LD[n], g = girl(), F = g ? L.fem : L.mal || {}, K = new Set(g ? L.fk : []), P = p => p.includes('/') ? p : n + '/' + p, mg = (a, b) => b ? Object.assign({}, a, b) : a;
  const I = L.items.map(it => { const r = F[it.id] || {}, o = Object.assign({}, it, { n, a: mg(it.a, r.a), b: mg(it.b, r.b), p: it.p.map(P) }); if (it.base) o.base = Object.assign({}, mg(it.base, r.base), { p: P(it.base.p) }); for (const k of ['who', 'g', 'sg1', 'pf']) if (r[k]) o[k] = r[k]; if (g) delete o.f; else if (r.a && it.st === 'qa') o.f = [it.a.ar]; if (K.has(it.id)) o.m = 'a'; return o; });
  const by = id => I.find(x => x.id === id), CF = {};
  for (const a in L.cf) for (const b of L.cf[a]) { const x = P(a), y = P(b); (CF[x] = CF[x] || new Set()).add(y); (CF[y] = CF[y] || new Set()).add(x); }
  const LN = I.flatMap(x => TWO(x) ? [{ x, k: 'a', p: x.p[0], l: x.a }, { x, k: 'b', p: x.p[1], l: x.b }] : [{ x, k: 'a', p: x.p[0], l: full(x) }]);
  const cast = {}; L.cast.forEach(c => cast[c[0]] = c[1]); if (g) Object.assign(cast, L.fc);
  return MD[n] = { n, L, I, by, LN, CF, ORD: new Set(L.ord.map(P)), cast };
}
const clash = (M, a, b) => a === b || (M.CF[a] && M.CF[a].has(b)) || (a.slice(0, -1) === b.slice(0, -1) && /[ab]$/.test(a) && /[ab]$/.test(b));
const pic = (p, x) => PIC.draw(p, x && x.m);
const nm = (M, w) => M.cast[w] ? mean(M.cast[w]) : w;

/* ---------- আওয়াজ: যন্ত্রের নিজের আরবি কণ্ঠ; শব্দ বলার সঙ্গে সঙ্গে জ্বলে ---------- */
const syn = window.speechSynthesis; let VO = [], tok = 0;
const lv = () => { if (syn) VO = syn.getVoices().filter(v => /^ar/i.test(v.lang)); }; if (syn) { lv(); syn.onvoiceschanged = lv; }
const MV = /\bmale\b|hamed|naayf|shakir|tarik|maged|hamdan|bassel|moaz|taim|ar-xa-x-ard|ar-xa-x-are/i;
const voice = () => { const a = VO.filter(v => /SA/i.test(v.lang.slice(2))), Z = a.length ? a : VO; return Z.find(v => MV.test(v.name + ' ' + v.voiceURI) && !/female/i.test(v.name)) || Z[0]; };
const sndOn = () => !!S.snd[S.mode];
function hush() { tok++; if (syn) syn.cancel(); $$('.rd.on').forEach(b => b.classList.remove('on')); $$('.w.on').forEach(b => b.classList.remove('on')); }
/* কুরআনের আয়াত যন্ত্রের কণ্ঠে পড়ানো হয় না: ﴿…﴾ অংশ বাদ দিয়ে বাকিটা পড়ে */
function say(text, el, btn, slow) {
  text = text.replace(/﴿[^﴾]*﴾\s*…?/g, '').trim(); hush(); const my = tok, ws = el ? $$('.w', el) : [], r = slow ? .5 : S.rate, tm = [];
  const lit = k => my === tok && ws.forEach((w, j) => w.classList.toggle('on', j === k));
  const parts = text.split(' '), pos = []; let p = 0; for (const w of parts) { pos.push(p); p += w.length + 1; }
  let own = false; const pace = () => { let t = 0; parts.forEach((w, k) => { tm.push(setTimeout(() => own || lit(k), t)); t += (130 + w.replace(/[\u064B-\u0652]/g, '').length * 75) / r; }); return t; };
  return new Promise(res => {
    let dn = 0; const fin = () => { if (dn++) return; tm.forEach(clearTimeout); if (my === tok) { lit(-1); if (btn) btn.classList.remove('on'); } res(my === tok); };
    if (!text) return fin(); if (btn) btn.classList.add('on');
    if (!sndOn() || !syn) return void tm.push(setTimeout(fin, isC() ? 0 : pace() + 300));
    const u = new SpeechSynthesisUtterance(text), v = voice(); if (v) u.voice = v; u.lang = v ? v.lang : 'ar-SA'; u.rate = r;
    u.onstart = pace; u.onend = u.onerror = fin;
    u.onboundary = e => { if (e.name && e.name !== 'word') return; own = true; let k = 0; while (k + 1 < pos.length && pos[k + 1] <= e.charIndex) k++; lit(k); };
    setTimeout(() => my === tok ? syn.speak(u) : fin(), 80); setTimeout(fin, 5000 + text.length * 260);
  });
}

/* ---------- ছোট অংশ ---------- */
const sv = (p, f) => `<svg viewBox="0 0 24 24" fill="${f || 'none'}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = { spk: sv('<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11"/>'), slow: sv('<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M9 2.500h6"/>'), x: sv('<path d="M6 6l12 12M18 6L6 18"/>'), bk: sv('<path d="M14.500 5.500L8 12l6.500 6.500"/>'), ok: sv('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), play: sv('<path d="M7 5l12 7-12 7z"/>', 'currentColor'), gear: sv('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'), cup: sv('<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4.500 3.500 5M17 6h3c0 3-1 4.500-3.500 5M12 14v4M8 20h8"/>') };
const wds = (t, base) => { const B = base ? base.split(' ') : null; return t.split(' ').map((w, k) => `<span class="w${B && B[k] !== w ? ' nw' : ''}">${w}</span>`).join(' '); };
const saOn = x => S.ar === 'sa' && x.sa, ar1 = x => saOn(x) ? x.sa : x.ar;
const lnA = (x, base) => `<div class="ar ln" lang="ar">${wds(ar1(x), base)}</div>${saOn(x) ? `<div class="ar fu" lang="ar">${x.ar}</div>` : ''}`;
const bnA = x => `<div class="bn">${mean(x.t)}</div><button class="mn">${T('mean')}</button>`;
const line = (x, base) => `<div class="tx">${lnA(x, base)}${bnA(x)}</div>`;
const bub = (x, me, who, sp) => `<div class="bs ${me ? 'me' : ''}">${sp ? `<button class="rd sm" data-say aria-label="${T('lsn')}">${I.spk}</button>` : ''}<div>${who ? `<div class="nm">${who}</div>` : ''}${lnA(x)}${bnA(x)}</div></div>`;
const vt = x => x.v && adult() ? `<div class="vb fx">${T('vf').map((n, k) => `<div><div class="ar">${x.v[k]}</div><small>${n}</small></div>`).join('')}</div>` : '';
const pv = x => x.pl && adult() ? `<div class="vb fx">${[0, 1].map(k => `<div><div class="ar">${x.pl[k]}</div><small>${T(k ? 'pl' : 'sg')}</small></div>`).join('')}</div>` : '';
const plT = x => x.pl[2].map((t, i) => t ? `${t} (${X.pl[i].toLowerCase()})` : t);
/* যা এখনো দেখানো হয়নি, তা কখনো জিজ্ঞেস করা হয় না। ১ = লাইন পড়া হয়েছে, ২ = বহুবচন বা ফেয়েলের রূপও দেখা হয়েছে */
const mark = (x, v = 1, n = x.n) => { if (!n) return; const r = S.rd[n] = S.rd[n] || {}; if ((r[x.id] || 0) < v) { r[x.id] = v; save(); } };
const readIn = M => { const r = S.rd[M.n] || {}, s = new Set(M.I.filter(x => r[x.id])); steps(M.n).forEach(z => { if (z.r && S.done[M.n + ':' + z.id]) its(M, z).forEach(x => s.add(x)); }); return s; };
const formIn = M => { const r = S.rd[M.n] || {}; return new Set(M.I.filter(x => r[x.id] === 2)); };
/* বড়দের বাড়তি কথা: আলাদা পাতায় খোলে, মূল পর্দা লম্বা হয় না */
function extra(x) {
  if (!adult()) return ''; const L = LD[x.n]; let h = '';
  if (x.sg1) h += `<div><span class="lb">${T('one1')}</span><div class="ar md">${x.sg1}</div></div>`;
  if (x.pf) h += `<div><span class="lb">${T('girlsx')}</span>${x.pf.map(a => `<div class="ar md">${a}</div>`).join('')}</div>`;
  if (x.f) h += `<div><span class="lb">${T('fem')}</span>${x.f.map(a => `<div class="ar md">${a}</div>`).join('')}</div>`;
  if (x.st === 'cmd' && L.cn && !girl() && L.items.find(z => z.st === 'cmd').id === x.id && !x.f) h += `<p>${mixAr(mean(L.cn))}</p>`;
  if (x.st === 'qa') h += `<p>${T('own')}</p>`;
  return h;
}
const moreB = x => extra(x) ? `<button class="lnk more">${T('more')}</button>` : '';
function wire(r, x) {
  $$('[data-say]', r).forEach(b => b.onclick = e => { e.stopPropagation(); const c = b.closest('.bs') || $('.sg'), l = $('.ln', c); say(b.dataset.t || (l ? l.textContent : ''), b.dataset.t ? null : c, b, b.dataset.say === 's'); });
  $$('.w', r).forEach(w => w.onclick = e => { e.stopPropagation(); word(w.textContent); });
  $$('.mn', r).forEach(b => b.onclick = () => { const h = b.previousElementSibling.textContent; sheet(`<p class="big">${h}</p><button class="alt" data-x>${T('close')}</button>`); });
  const m = $('.more', r); if (m && x) m.onclick = () => sheet(`<div class="ar md c">${full(x).ar}</div>${extra(x)}<button class="alt" data-x>${T('close')}</button>`);
}
function word(w) {
  const k = w.replace(/[.،؟!:؛«»()…]/g, ''), n = P ? (P.q[P.at] && P.q[P.at].x || {}).n || P.n : 0, G = n && LD[n] && LD[n].gloss[k]; if (!G) return;
  sheet(`<div class="c"><div class="ar wd">${k}</div><div class="big">${G[1 + li()] || G[1]}</div>${G[0] !== k ? `<div class="ar md">${G[0]}</div>` : ''}</div><div class="tools"><button class="rd" id="ws" aria-label="${T('lsn')}">${I.spk}</button></div><button class="alt" data-x>${T('close')}</button>`);
  $('#ws').onclick = e => say(k, null, e.currentTarget); say(k);
}
let last; function sheet(h, end) { last = document.activeElement; SH.innerHTML = `<div class="sh"><div role="dialog" aria-modal="true">${h}</div></div>`; const off = () => { SH.innerHTML = ''; if (last && last.isConnected) last.focus({ preventScroll: true }); if (end) end(); }; $('.sh').onclick = e => { if (e.target === e.currentTarget || e.target.closest('[data-x]')) off(); }; const f = $('.sh button'); if (f) f.focus({ preventScroll: true }); }
function look() { const R = document.documentElement; R.lang = S.lang; R.style.setProperty('--as', S.as + 'px'); document.body.className = (S.bn ? '' : 'nobn ') + (isC() ? 'cls' : ''); PIC.me = S.me || 'b'; }
const seg = (k, o) => `<div class="sg2" data-k="${k}">${o.map(([v, t]) => { const on = (k === 'snd' ? sndOn() : S[k]) === v; return `<button data-v='${JSON.stringify(v)}' class="${on ? 'on' : ''}" aria-pressed="${on}">${t}</button>`; }).join('')}</div>`;
const setv = (k, v) => { if (k === 'snd') S.snd[S.mode] = v; else S[k] = v; if (k === 'me') MD = {}; look(); save(); };
function wireSeg(r, f) { $$('.sg2 button', r).forEach(b => b.onclick = () => { const k = b.parentNode.dataset.k; setv(k, JSON.parse(b.dataset.v)); $$('button', b.parentNode).forEach(z => { z.classList.toggle('on', z === b); z.setAttribute('aria-pressed', z === b); }); if (k === 'snd' && !sndOn()) hush(); if (f) f(k); }); }
function setg() {
  const inP = !!P, lb = (k, h) => `<div><span class="lb">${T(k)}</span>${h}</div>`, m0 = S.me, l0 = S.lang; let re = 0;
  sheet(`<h2>${T('set')}</h2><div><label for="sz">${T('size')}</label><input type="range" id="sz" min="26" max="54" value="${S.as}"><div class="ar ln c">آكُلُ خُبْزًا</div></div>
  ${lb('sec', seg('sec', [3, 5, 9, 0].map((v, i) => [v, T('secv')[i]])))}${lb('snd', seg('snd', [[true, T('on')], [false, T('off')]]))}${lb('spd', seg('rate', [.6, .8, 1].map((v, i) => [v, T('spv')[i]])))}${lb('bnl', seg('bn', [[true, T('see')], [false, T('hide')]]))}${lb('arm', seg('ar', [['fusha', T('fus')], ['sa', T('sau')]]))}
  ${inP ? '' : lb('me', seg('me', [['b', T('boy')], ['g', T('girl')]])) + lb('lvl', seg('lvl', [['kid', T('kid')], ['adult', T('adult')]])) + lb('lang', seg('lang', [['bn', 'বাংলা'], ['en', 'English'], ['nl', 'Nederlands']])) + `<button class="lnk" id="rst">${T('reset')}</button>`}<button class="go" data-x>${T('ok')}</button>`, () => { if (!inP) route(); else if (re) step(1); });
  $('#sz').oninput = e => { S.as = +e.target.value; re = 1; look(); save(); }; wireSeg($('.sh'), () => { re = 1; });
  const z = $('#rst'); if (z) z.onclick = () => { if (!z.dataset.y) { z.dataset.y = 1; z.textContent = T('sure'); return; } S.done = {}; S.box = {}; S.days = []; S.last = 0; S.rd = {}; S.rs = Date.now(); save(); SH.innerHTML = ''; go(''); };
}

/* ঝালাই: যেটা পেরেছেন সেটা ১, ৩, ৭, ১৬, ৩০ দিন পরে ফেরে; যেটা পারেননি সেটা আজই */
const GAP = [0, 1, 3, 7, 16, 30], bk = x => x.n + '/' + x.id;
const rate = (x, ok) => { if (isC()) return; const b = S.box[bk(x)] || { n: 0 }; b.n = ok ? Math.min(5, b.n + 1) : 0; b.d = day() + GAP[b.n]; b.t = Date.now(); S.box[bk(x)] = b; save(); };
const due = () => Object.keys(S.box).filter(k => S.box[k].d <= day() && crs(+k.split('/')[0]) && can(+k.split('/')[0])).sort((a, b) => S.box[a].d - S.box[b].d);
const visit = () => { if (!S.days.includes(day())) { S.days.push(day()); S.days = S.days.slice(-60); save(); } };

/* ---------- পথ: #  #9  #9-know0 ---------- */
let P = null, tk;
const go = h => { if ((location.hash || '').slice(1) === String(h)) route(); else location.hash = h; };
let rn = 0; function route() {
  hush(); stop(); look(); const me = ++rn, m = (location.hash || '').slice(1).match(/^(\d+)(?:-([a-z]+\d?))?/);
  const uu = (location.hash || '').match(/^#u(\d+)$/); if (uu && un(+uu[1]).length) { P = null; return unit(+uu[1]); } if (AC && location.hash === '#teacher' && AC.isT()) { P = null; return AC.teach(A); } if (!m || !crs(+m[1])) { P = null; return home(); }
  const n = +m[1], show = () => { if (me !== rn) return; const st = m[2] && steps(n).find(z => z.id === m[2]); if (st && S.me) open(n, st); else if (st) { P = null; lesson(n); ask(route); } else { P = null; lesson(n); } };
  if (!can(n)) { P = null; unit(crs(n).u); return AC.show('auto'); }
  if (LD[n]) return show(); P = null; A.innerHTML = ld(T('load'));
  load(n).then(show, () => { if (me === rn) { A.innerHTML = ld(T('fail') + `<button class="go" id="rt">${T('retry')}</button>`); $('#rt').onclick = route; } });
}
window.addEventListener('hashchange', route);

/* ---------- ছেলে না মেয়ে: প্রথম পাঠ শুরুর সময় একবার, পাতার ওপর ছোট পর্দায় ---------- */
function ask(f) {
  sheet(`<h2>${T(isC() ? 'whoc' : 'whoq')}</h2><p class="sub">${T('whop')}</p><div class="yn">${['b', 'g'].map(g => `<button class="alt" data-g="${g}">${T(isC() ? (g === 'g' ? 'girls' : 'boys') : g === 'g' ? 'girl' : 'boy')}</button>`).join('')}</div>`);
  $$('.yn button').forEach(b => b.onclick = () => { SH.innerHTML = ''; setv('me', b.dataset.g); look(); f(); });
}
const ld = h => `<div class="ld"><span class="lg ar" aria-hidden="true">ع</span>${h}</div>`;
const begin = h => S.me ? go(h) : ask(() => go(h));
const chip = () => `<div class="sg2 who" role="group" aria-label="${T('me')}" data-k="me">${['b', 'g'].map(g => `<button data-v='"${g}"' class="${S.me === g ? 'on' : ''}" aria-pressed="${S.me === g}">${T(isC() ? (g === 'g' ? 'girls' : 'boys') : g === 'g' ? 'girl' : 'boy')}</button>`).join('')}</div>`;
const top = (t, bkb) => `<nav>${bkb ? `<button class="ic" id="bk" aria-label="${T('back')}">${I.bk}</button>` : ''}<b>${t}</b><button class="ic" id="gr" aria-label="${T('sett')}">${I.gear}</button></nav>`;
const dnn = n => steps(n).filter(z => S.done[n + ':' + z.id]).length;
const st1 = (n, z) => { const t = crs(n).tt; return ['know', 'do', 'qa'].includes(z.s) ? mean(t[z.s][z.c]) : T(z.s) + (z.many ? ' ' + D(z.c + 1) : ''); };
const ttl = n => mean(crs(n).t).replace(/^[^:]*:\s*/, '');
const nxt = n => { const a = steps(n); return a.find(z => !S.done[n + ':' + z.id]) || a[0]; };

/* ---------- ইউনিটের বক্স, তারপর সেই ইউনিটের পাঠ ---------- */
const anm = z => `<span class="anm">${(z.an[S.me === 'g' ? 1 : 0] || z.an[0]).replace('<svg', '<svg preserveAspectRatio="xMidYMid slice"')}</span>`;
let HY = 0, IO = null;
/* চোখের সামনে থাকা ছবিগুলোই শুধু নড়ে */
const live = () => { if (IO) IO.disconnect(); const e = $$('.anm').filter(z => !z.closest('.week') || z.closest('.t')); if (!window.IntersectionObserver) return e.forEach(z => z.classList.add('on')); IO = new IntersectionObserver(r => r.forEach(z => z.target.classList.toggle('on', z.isIntersecting)), { threshold: .15 }); e.forEach(z => IO.observe(z)); };
const un = u => COURSE.filter(c => c.u === u), pct = u => { let d = 0, a = 0; un(u).forEach(c => { d += dnn(c.n); a += steps(c.n).length; }); return 100 * d / a; };
const rng = u => { const q = un(u); return `${T('less')} ${D(q[0].n)}–${D(q[q.length - 1].n)}`; };
const opts = () => `<div class="opt2">${chip()}${seg('mode', [['solo', T('solo')], ['cls', T('cls')]])}</div>`;
const brand = () => `<nav class="bd0"><span class="lg ar" aria-hidden="true">ع</span><span class="bt"><b>Arabic Speaking Lab</b><small>${T('book')}</small></span>${AC ? AC.head() : ''}<button class="ic" id="gr" aria-label="${T('sett')}">${I.gear}</button></nav>`;
function home() {
  const n = S.last && crs(S.last) ? (dnn(S.last) >= steps(S.last).length && crs(S.last + 1) ? S.last + 1 : S.last) : 1, z = nxt(n), du = isC() ? [] : due(), wd = new Date().getDay(), sat = day() - (wd + 1) % 7, c = crs(n);
  A.innerHTML = `<div class="hero hm">${brand()}<div class="in"><button class="cta" id="go">${anm(c)}<span><small>${T('less')} ${D(n)}: ${ttl(n)}</small><b>${dnn(n) ? T('nexts') : T('start')}: ${st1(n, z)}</b></span>${I.play}</button>${opts()}${isC() ? `<button class="lnk" id="how">${T('how')}</button>` : ''}</div></div>
<main class="hm">${du.length ? `<button class="due" id="du"><span><b>${T('due')}</b><span class="sub">${T('duen', { n: D(Math.min(du.length, 8)) })}</span></span>${I.play}</button>` : ''}
${AC ? AC.card() : ''}<div class="ubs">${UNITS.map(u => `<button class="ub${c.u === u.u ? ' nw' : ''}" data-u="${u.u}">${anm(u)}${AC && !AC.can(u.u) ? AC.badge() : ''}<small>${T('unit')} ${D(u.u)}</small><span class="t"><b>${mean(u.ut)}</b><span class="pr" role="img" aria-label="${D(Math.round(pct(u.u)))}%"><i style="width:${pct(u.u)}%"></i></span></span></button>`).join('')}</div>
${isC() ? '' : `<section class="wkb"><h2>${T('week')}</h2><div class="week">${T('dn').map((d, i) => { const y = S.days.includes(sat + i), t = sat + i === day(); return `<div class="${t ? 't' : ''}${y ? ' y' : ''}"${t ? ' aria-current="date"' : ''}><span class="wp">${anm({ an: WEEK[i] })}${y ? `<i role="img" aria-label="${T('studied')}">${I.ok}</i>` : ''}</span>${d}</div>`; }).join('')}</div><p class="sub">${T('weekp')}</p></section>`}
<p class="foot"><b>Arabic Speaking Lab · ${T('by')}</b>${AC ? AC.foot(T('foot')) : T('foot')}</p></main>`;
  $('#gr').onclick = setg; $('#go').onclick = () => { HY = window.scrollY || 0; begin(`${n}-${z.id}`); }; $$('.ub').forEach(b => b.onclick = () => { HY = window.scrollY || 0; go('u' + b.dataset.u); }); if ($('#du')) $('#du').onclick = review; wireSeg($('.opt2'), () => home()); if ($('#how')) $('#how').onclick = tips; if (AC) AC.wire(A); live(); window.scrollTo(0, HY);
}
function unit(u) {
  const U = UNITS.find(z => z.u === u), L = un(u), nx = L.find(c => dnn(c.n) < steps(c.n).length);
  A.innerHTML = `<div class="hero un">${top(`${T('unit')} ${D(u)} · ${rng(u)}`, 1)}<h1>${mean(U.ut)}</h1></div>
<main class="hm"><div class="les">${L.map(c => { const d = dnn(c.n), a = steps(c.n).length; return `<button class="lc${c === nx ? ' nw' : ''}" data-n="${c.n}"><span class="t"><small>${T('less')} ${D(c.n)}</small><b>${ttl(c.n)}</b><span class="ar">${c.ar}</span><span class="pr" role="img" aria-label="${D(d)}/${D(a)}"><i style="width:${100 * d / a}%"></i></span></span>${anm(c)}${can(c.n) ? '' : AC.badge()}</button>`; }).join('')}</div>
<div class="nb">${UNITS.some(z => z.u === u - 1) ? `<button class="alt" data-u="${u - 1}">${T('unit')} ${D(u - 1)}</button>` : ''}${UNITS.some(z => z.u === u + 1) ? `<button class="alt" data-u="${u + 1}">${T('unit')} ${D(u + 1)}</button>` : ''}</div></main>`;
  $('#gr').onclick = setg; $('#bk').onclick = () => go(''); $$('.lc').forEach(b => b.onclick = () => go(b.dataset.n)); $$('.nb button').forEach(b => b.onclick = () => go('u' + b.dataset.u)); live(); window.scrollTo(0, 0);
}
const tips = () => sheet(`<h2>${T('how')}</h2><ol>${T('tips').map(t => `<li>${t}</li>`).join('')}</ol><button class="go" data-x>${T('ok')}</button>`);

/* ---------- একটি পাঠের পথ ---------- */
const cnt = z => T(TWO({ st: z.s }) ? 'npair' : z.s === 'dlg' ? 'ndlg' : z.s === 'story' ? 'nstory' : z.s === 'big' ? 'nbig' : z.s === 'duo' ? 'nduo' : 'npic', { n: z.r ? D(z.r[1] - z.r[0]) : '' });
const its = (M, z) => M.I.filter(x => x.st === z.s).slice(z.r[0], z.r[1]);
function lesson(n) {
  const M = model(n), a = steps(n), nx = a.find(z => !S.done[n + ':' + z.id]), z = nx || a[0], c = crs(n); if (S.last !== n) { S.last = n; save(); }
  const th = z => { if (z.s === 'big') return `<span class="cp">${I.cup}</span>`; if (z.s === 'duo') return `<span class="f2">${PIC.face(0)}${PIC.face(1)}</span>`; const I2 = its(M, z), x = I2[Math.min(1, I2.length - 1)]; return pic(x.p[x.p.length - 1], x); };
  const arl = z => { if (!z.r) return ''; const x = its(M, z).map(x => full(x).ar).filter(t => !/﴿/.test(t)).sort((p, q) => Math.abs(p.length - 22) - Math.abs(q.length - 22))[0]; return x && x.length < 44 ? `<span class="ar">${x}</span>` : ''; };
  const can = isC() ? [] : M.I.filter(x => S.box[bk(x)] && S.box[bk(x)].n > 0).slice(0, 24), own = girl() && M.I.some(x => x.st === 'story' && x.m);
  A.innerHTML = `<div class="hero">${top(`${T('less')} ${D(n)}`, 1)}<div class="in"><div class="sc">${anm(c)}</div><div><div class="ar">${c.ar}</div><h1>${ttl(n)}</h1><p>${T('goal')}${mean(c.tt.g)}</p><button class="cta" id="go"><span><b>${nx ? (nx === a[0] ? T('start') : T('nexts')) : T('redo')}: ${st1(n, z)}</b><small>${cnt(z)}</small></span>${I.play}</button>${opts()}</div></div></div>
<main><section><h2>${T('path')}</h2><p class="sub">${T('pathp')}</p><div class="path">${a.map(z => { const d = S.done[n + ':' + z.id]; return `<button class="nd ${d ? 'dn' : z === nx ? 'nw' : ''}" data-i="${z.id}"><span class="th">${th(z)}</span>${d || z === nx ? `<span class="bd">${d ? I.ok : I.play}</span>` : ''}<span><b>${st1(n, z)}</b>${z.s === 'story' && own ? `<span class="sub">${T('ah')}</span>` : z.r ? arl(z) : `<span class="sub">${cnt(z)}</span>`}</span></button>`; }).join('')}</div></section>
${can.length ? `<section><h2>${T('can', { n: D(can.length) })}</h2><div class="can">${can.map(x => `<button data-say data-t="${full(x).ar}"><span class="p">${pic(x.p[x.p.length - 1], x)}</span><span class="ar">${full(x).ar}</span></button>`).join('')}</div></section>` : ''}<p class="foot"><b>Arabic Speaking Lab · ${T('by')}</b>${AC ? AC.foot(T('foot')) : T('foot')}</p></main>`;
  wire(A); $('#gr').onclick = setg; live(); $('#bk').onclick = () => go('u' + c.u); $('#go').onclick = () => begin(`${n}-${z.id}`); $$('.nd').forEach(b => b.onclick = () => begin(`${n}-${b.dataset.i}`)); wireSeg($('.opt2'), () => lesson(n)); window.scrollTo(0, 0);
}

/* ---------- পাঠ চালানো ---------- */
const nw = x => ({ x, k: 'meet' }), rc = x => ({ x, k: 'rec' });
/* নতুনের ফাঁকে ফাঁকে আগেরটা ফেরে */
function plan(I) { const q = []; I.forEach((x, i) => { q.push(nw(x)); if (i > 0) q.push(rc(I[i - 1])); if (i > 2) q.push(rc(I[i - 3])); }); const n = I.length; q.push(rc(I[n - 1])); for (let i = Math.max(0, n - 3); i < n - 1; i++) q.push(rc(I[i])); return q; }
/* না পড়ে বড় খেলা খুললে আগে পড়ার ধাপে যেতে বলে */
function gate(n, z) {
  const f = steps(n).find(y => y.r && !S.done[n + ':' + y.id]) || steps(n)[0]; P = null; lesson(n);
  sheet(`<p class="big c">${T('bigq')}</p><button class="go" id="g1">${T('start')}: ${st1(n, f)}</button><button class="alt" id="g2">${T('bigk')}</button>`);
  $('#g1').onclick = () => { SH.innerHTML = ''; go(`${n}-${f.id}`); }; $('#g2').onclick = () => { SH.innerHTML = ''; open(n, z, 1); };
}
function open(n, z, all) {
  const M = model(n), R0 = readIn(M); M.R = M.F = null; if (z.s === 'big' && !all) { if (R0.size < 10) return gate(n, z); M.R = R0; M.F = formIn(M); }
  P = { n, z, M, t: st1(n, z), I: z.r ? its(M, z) : [], q: [], at: 0, no: new Set(), ok: 0, tot: 0, tm: [0, 0] }; const I = P.I, c = isC(); if (z.r) { I.forEach(x => R0.add(x)); M.R = R0; M.F = formIn(M); I.forEach(x => M.F.add(x)); }
  if (S.last !== n) { S.last = n; save(); }
  if (z.s === 'big') P.q = games(M, null);
  else if (z.s === 'duo') P.q = duoQ(M);
  else if (z.s === 'story') P.q = [...I.map(x => ({ x, k: 'read' })), ...(c ? games(M, I) : [])];
  else if (z.s === 'dlg') P.q = [...I.map(x => ({ x, k: 'hear' })), ...(c ? [{ k: 'pair' }, { k: 'num' }] : [{ k: 'role' }]), ...games(M, I)];
  else if (c) P.q = [...I.filter(x => z.s !== 'sw' || x.nv).map(nw), ...I.map(rc), { k: 'pair' }, { k: 'num' }, ...games(M, I)];
  else P.q = [...(z.s === 'sw' ? I.flatMap(x => x.nv ? [nw(x), rc(x)] : [rc(x)]) : plan(I)), ...games(M, I)];
  shell(); step();
}
function review() {
  const ks = due().slice(0, 8), ns = [...new Set(ks.map(k => +k.split('/')[0]))]; A.innerHTML = ld(T('load'));
  Promise.all(ns.map(load)).then(() => { const I = ks.map(k => { const [n, id] = k.split('/'); return model(+n).by(id); }).filter(Boolean); if (!I.length) return home(); P = { n: 0, z: { s: 'rev' }, t: T('due'), I, q: I.map(rc), at: 0, no: new Set(), ok: 0, tot: 0, tm: [0, 0] }; shell(); step(); }, home);
}
function shell() {
  window.scrollTo(0, 0); A.innerHTML = `<div class="pl"><div class="pt"><button class="ic" id="x" aria-label="${T('close')}">${I.x}</button><div class="mid"><div class="bar" role="progressbar" aria-label="${P.t}"><i style="width:0"></i></div><div class="tag" id="tg"></div></div><button class="ic" id="gr" aria-label="${T('sett')}"><span>ক<sup>+</sup></span></button></div><div class="sg"></div><div class="ab"></div></div>`;
  $('#x').onclick = () => P && P.n ? go(P.n) : go(''); $('#gr').onclick = () => { stop(); setg(); };
}
const stop = () => { clearInterval(tk); tk = 0; };

/* একটাই পর্দা, স্ক্রল নেই: ছবি আর লেখা মেপে বসে। আগে ফাঁক কমে, তারপর বাড়তি অংশ আলাদা পাতায় যায়, একদম শেষে ছবি একটু ছোট হয় */
const MZ = window.MZ || { w: e => e.clientWidth, h: e => e.clientHeight, c: e => e.scrollHeight, t: e => e.offsetHeight, vh: () => window.innerHeight };
const LV = [1, 1, 1, .84, .66, .5];
function fit() {
  const g = $('.sg'), w = $('.wrap'); if (!g || !w) return 0; const c = $('.c', w), fr = $('.fr', w), W = MZ.w(g) - 32, H = MZ.h(g) - (MZ.vh() <= 420 ? 6 : 12), op = $('.op.p', w), mt = $('.mt', w);
  const two = W >= 560 && W > H * 1.12, cw = two ? Math.min(W, 1180) : Math.min(W, 640); w.classList.toggle('two', two); w.classList.toggle('np', !fr);
  const mx = fr ? (two ? cw * .55 : cw) * .75 : 0, bs = fr ? (two ? Math.min(mx, H) : Math.min(mx, MZ.vh() <= 700 ? 232 : 396)) : 0; let lv = 0;
  /* অক্ষর বড় করা থাকলে: আগে ছবি পুরো রেখে যত বড় ধরে তত বড়, সাধারণ মাপের নিচে কখনো নয় */
  for (let as = S.as; ; as -= 3) {
  const big = as > 32, top = big ? 3 : 5; if (as < S.as) w.style.setProperty('--as', Math.max(as, 32) + 'px'); else w.style.removeProperty('--as');
  for (lv = 0; ; lv++) {
    w.dataset.l = lv; const s = LV[lv];
    if (op) { const o = op.children.length, pw = two ? cw * .62 : cw, hr = two && !fr; w.style.setProperty('--po', '10px'); const rest = H - (hr ? 0 : MZ.c(c) - 2 * 13.5), a = Math.min((pw - 12) / 2, (rest / Math.ceil(o / 2) - 12) * 4 / 3); w.style.setProperty('--po', Math.floor(a) + 'px'); w.dataset.po = Math.floor(a); if (a >= Math.min((pw - 12) / 2, 134) || lv === top) break; continue; }
    if (mt) { w.style.setProperty('--mh', Math.floor(Math.min(150, (H - 30) / $$('.mi', mt).length * 2)) + 'px'); const mh = parseFloat(w.style.getPropertyValue('--mh')); $$('.mi span', mt).forEach(z => { let f = Math.round(Math.max(as, 32) * .86); z.style.fontSize = ''; while (f > 21 && MZ.t(z) > mh - 8) { f -= 1; z.style.fontSize = f + 'px'; } }); break; }
    if (two && fr) w.style.setProperty('--ph', Math.floor(Math.min(mx, H) * s) + 'px');
    const ch = MZ.c(c), ph = two ? Math.min(mx, H) * s : Math.min(mx, H - ch - (fr ? 12 : 0)); if (fr) w.style.setProperty('--ph', Math.floor(Math.max(ph, 80)) + 'px'); w.dataset.ph = Math.floor(ph); w.dataset.ch = Math.ceil(ch);
    if ((two || !fr ? ch <= H : ph >= bs * s - .5) || lv === top) break;
  }
  if (!big || lv < 3) break;
  }
  g.dataset.l = lv; return lv;
}
let ft; window.addEventListener('resize', () => { clearTimeout(ft); ft = setTimeout(() => { if (P) fit(); }, 60); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => P && fit());
const scr = (tag, pc, h, x) => { const g = $('.sg'); $('#tg').innerHTML = mixAr(tag); g.innerHTML = `<div class="wrap">${pc ? `<div class="fr">${pc}</div>` : ''}<div class="c">${h}</div></div>`; wire(g, x); };
/* নিচের পাটাতন সব সময় একই জায়গায়: বাঁয়ে আওয়াজ, ডানে এগোনোর বোতাম */
const act = (snd, ...b) => { const e = $('.ab'); e.className = 'ab'; e.innerHTML = `<div>${snd && sndOn() ? `<button class="rd" data-say aria-label="${T('lsn')}">${I.spk}</button>${b.length < 2 ? `<button class="rd" data-say="s" aria-label="${T('slow')}">${I.slow}</button>` : ''}` : ''}${b.map((z, i) => `<button class="${z[1]}" data-n="${i}">${z[0]}</button>`).join('')}</div>`; $$('[data-n]', e).forEach((z, i) => z.onclick = b[i][2]); wire(e); };
const next = () => { P.at++; step(); };
function step() { stop(); hush(); if (!P) return; document.body.classList.remove('tb', 'tg'); $('.bar i').style.width = 100 * P.at / P.q.length + '%'; const c = P.q[P.at]; if (!c) return end(); ({ meet, rec, game, hear, role, turn, read, pair, num, dIn, dTurn, dMe, dWait })[c.k](c); if (P && $('.wrap')) fit(); }
const sp = () => { const b = $('.ab [data-say]'); if (b) b.click(); };
let nv = 0; const warn = () => { if (nv || !sndOn()) return; nv = 1; setTimeout(() => { lv(); if (!(syn && VO.length)) sheet(`<p class="big">${T('novoice')}</p><button class="go" data-x>${T('ok')}</button>`); }, 1200); };

/* প্রথম দেখা */
function meet({ x }) {
  const two = TWO(x), m = x.st === 'cmd', fm = adult() && (x.pl || x.v); let part = 0;
  /* বহুবচন আর ফেয়েলের রূপ নিজের পাতায়, একই ছবির পাশে বড় করে পড়া হয়; না পড়িয়ে জিজ্ঞেস করা হয় না */
  const forms = () => { hush(); mark(x, 2); scr(T(x.pl ? 'fpl' : 'verb'), pic(x.p[0], x), x.pl ? pv(x) + `<div class="tx">${lnA({ ar: x.pl[1] })}${bnA({ t: plT(x) })}</div>` : vt(x) + `<div class="tx">${bnA({ t: x.v[4] })}</div>`, x); fit(); act(1, [T('read'), 'go', next]); if (x.v) $$('.ab [data-say]').forEach(b => b.dataset.t = x.v.filter(z => z !== '—').join('، ')); sp(); };
  const show = () => {
    const l = two && !part ? x.a : full(x), p = x.p[two ? part : 0];
    scr(isC() ? T('tC') : two ? T(part ? (m ? 'tNo' : 'tA') : m ? 'tDo' : x.st === 'req' ? 'tR' : 'tQ') : T('tNew'), pic(p, x), `${line(l, x.st === 'sw' ? x.base.ar : 0)}${part || !two ? moreB(x) : ''}`, x); fit(); if (part || !two) mark(x);
    act(1, ...(P.at === 0 && !part && !isC() && P.I.length > 2 ? [[T('know'), 'alt', () => { const g = P.q.findIndex(z => z.k === 'game'), I = P.I.map(rc); P.M.F = formIn(P.M); P.q = [...I, ...(g < 0 ? [] : games(P.M, P.I))]; P.at = 0; step(); }]] : []), [T('read'), 'go', () => { if (two && !part) { part = 1; hush(); show(); } else if (fm) forms(); else next(); }]);
    sp(); warn();
  }; show();
}
/* মনে করে বলা: ছবি আসে, কোনায় সময় চলে, তারপর একই জায়গায় উত্তর আসে */
function ring(done) {
  if (!S.sec || isC()) return; let t = S.sec; const f = $('.fr'), e = document.createElement('div'); e.className = 'ring'; e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<svg viewBox="0 0 104 104"><circle cx="52" cy="52" r="44"/><circle cx="52" cy="52" r="44" style="stroke-dashoffset:0"/></svg><b>${D(t)}</b>`; f.append(e);
  setTimeout(() => { const c = $('.ring circle+circle'); if (c) c.style.strokeDashoffset = 277 / S.sec; }, 40);
  tk = setInterval(() => { t--; const b = $('.ring b'); if (!b) return stop(); if (t <= 0) { stop(); return done(); } b.textContent = D(t); $('.ring circle+circle').style.strokeDashoffset = 277 * Math.min(1, (S.sec - t + 1) / S.sec); }, 1000);
}
/* উত্তরের জায়গা আগে থেকেই রাখা থাকে, তাই খুললে কিছু সরে না */
const slot = (ask, ans) => `<div class="sl"><div class="ask" id="ak"><span>${ask}</span></div><div class="an" id="an">${ans}</div></div>`;
const openS = () => { stop(); const r = $('.ring'); if (r) r.remove(); $('.sl').classList.add('op1'); };
function rec(c) {
  const { x } = c, two = TWO(x), sw = x.st === 'sw', ans = full(x), p = x.p[x.p.length - 1], q = two && x.st !== 'cmd', cl = isC();
  const ask = x.st === 'cmd' ? T('sNo') : sw ? T('sSw') : q ? T('sAns') : T('sAsk');
  scr(cl ? T('sCls') : P.n ? ask : `${T('less')} ${D(x.n)}: ${ttl(x.n)}`, pic(p, x), `${two ? bub(x.a, 0, 0, sndOn()) : sw ? bub(x.base, 0, 0, sndOn()) : ''}${slot(ask, two || sw ? bubA(ans, sw ? x.base.ar : 0) : line(ans))}`, x); fit();
  const rev = () => {
    openS(); mark(x); act(1, ...(cl ? [[T('go'), 'go', next]] : [[T('again'), 'alt', () => { P.no.add(bk(x)); rate(x, false); c.r = (c.r || 0) + 1; if (c.r < 3) P.q.splice(Math.min(P.q.length, P.at + 3), 0, { x, k: 'rec', r: c.r }); next(); }], [T('got'), 'go g', () => { if (!P.no.has(bk(x)) && !P.q.slice(P.at + 1).some(z => z.k === 'rec' && z.x === x)) rate(x, true); next(); }]]));
    const l = $('#an .ln'), b = $('.ab [data-say]'); if (b) b.onclick = () => { b.dataset.k = b.dataset.k ? '' : 1; say(l.textContent, $('#an'), b, !b.dataset.k && b.dataset.j); b.dataset.j = 1; }; if (b) b.click();
  };
  act(0, [T('show'), 'go', rev]); const go1 = () => ring(rev), b = $('.bs [data-say]');
  if (two && b && !cl) { const at = P.at; say(ar1(x.a), $('.bs'), b).then(ok => { if (ok && P && P.at === at && !$('.sl.op1')) go1(); }); } else go1();
}
const bubA = (x, base) => `<div class="bs me"><div>${lnA(x, base)}${bnA(x)}</div></div>`;

/* ---------- ছোট খেলা: প্রতিটিতে ঠিক একটি উত্তর ---------- */
/* rdy: লাইনটা পড়া হয়েছে; fdy: বহুবচন বা ফেয়েলের রূপটা দেখা হয়েছে */
const rdy = (M, x) => !M.R || M.R.has(x), fdy = (M, x) => !M.F || M.F.has(x);
function others(M, l, n, near) {
  const Z = M.LN.filter(z => rdy(M, z.x) && z.x.st === l.x.st && z.k === l.k && !clash(M, z.p, l.p) && z.l.ar !== l.l.ar && mean(z.l.t) !== mean(l.l.t) && !(z.k === 'a' && TWO(z.x) && z.l.ar === l.l.ar)), a = [...shuf(Z.filter(z => near && near.includes(z.x))), ...shuf(Z.filter(z => !near || !near.includes(z.x)))], o = [];
  for (const y of a) if (o.length < n && !o.some(z => clash(M, z.p, y.p) || z.l.ar === y.l.ar)) o.push(y);
  for (const y of a) if (o.length < n && !o.some(z => z.p === y.p || z.l.ar === y.l.ar)) o.push(y); return o;
}
function mk(M, t, x, near) {
  const ls = M.LN.filter(l => l.x === x), l = ['pick', 'hear', 'tf'].includes(t) ? one(x.st === 'req' ? ls.slice(0, 1) : ls) : ls[0], q = { k: 'game', t, l, x, M, near };
  if (t === 'hear' || t === 'pick') { q.o = shuf([l, ...others(M, l, t === 'hear' ? 3 : 2, near)]); if (q.o.length < 3) return null; q.r = q.o.indexOf(l); }
  if (t === 'hear' && l.l.ar.length > 80) return null;
  if (t === 'tf') { const v = Math.random() < .5; q.sh = v ? l : others(M, l, 1, near)[0]; if (!q.sh) return null; q.r = v ? 0 : 1; }
  if (t === 'gen') { if (!x.g) return null; q.o = ['هَذَا', 'هَذِهِ']; q.r = x.g === 'm' ? 0 : 1; }
  if (t === 'swap') { const z = shuf(M.I.filter(y => y.st === 'sw' && rdy(M, y) && y !== x && y.a.ar !== x.a.ar && y.a.ar !== x.base.ar)), a = z.find(y => y.base.p === x.base.p) || z[0]; if (!a) return null; q.o = shuf([x.a, x.base, a.a]); q.r = q.o.indexOf(x.a); }
  if (t === 'order') { q.l = ls.find(z => M.ORD.has(z.p)); if (!q.l) return null; q.w = q.l.l.ar.split(' '); let b = shuf(q.w.slice(1).map((v, i) => ({ v, i }))); if (b.every((z, i) => z.i === i)) b.reverse(); q.bag = b; }
  if (t === 'fill') { if (!x.b) return null; const v = x.a.ar, u = new Set([v]), rs = ls[0].l.ar.split(' ').slice(1).join(' '), al = new Set(M.LN.map(z => z.l.ar)); q.o = shuf([v, ...shuf(M.I.filter(z => z.st === 'do' && z.b && rdy(M, z) && !z.m === !x.m && !al.has(z.a.ar + ' ' + rs))).filter(z => !u.has(z.a.ar) && u.add(z.a.ar)).slice(0, 2).map(z => z.a.ar)]); if (q.o.length < 3) return null; q.r = q.o.indexOf(v); }
  if (t === 'answer') { const w = [...shuf(x.na.map(M.by).filter(z => rdy(M, z) && z.a.ar !== x.a.ar).map(z => z.b)), ...shuf(x.nx || [])].filter((z, i, a) => z.ar !== x.b.ar && a.findIndex(y => y.ar === z.ar) === i); if (w.length < 2) return null; q.o = shuf([x.b, ...w.slice(0, 2)]); q.r = q.o.indexOf(x.b); }
  if (t === 'reply') { if (!x.nx || !rdy(M, M.by(x.nx))) return null; const z = M.by(x.nx).a, w = shuf(x.na.map(M.by).filter(y => rdy(M, y)).map(y => y.a)).filter((y, i, a) => y.ar !== z.ar && a.findIndex(v => v.ar === y.ar) === i); if (w.length < 2) return null; q.o = shuf([z, ...w.slice(0, 2)]); q.r = q.o.indexOf(z); }
  if (t === 'plural') { if (!x.pl || !fdy(M, x)) return null; const w = [...new Set(M.I.filter(z => z.pl && z !== x && fdy(M, z)).map(z => z.pl[1]))].filter(z => z !== x.pl[1]); if (w.length < 2) return null; q.o = shuf([x.pl[1], ...shuf(w).slice(0, 2)]); q.r = q.o.indexOf(x.pl[1]); }
  if (t === 'amr' || t === 'masdar') { const i = t === 'amr' ? 2 : 3; if (!x.v || x.v[i] === '—' || !fdy(M, x)) return null; const v = x.v[i], u = new Set([v]); q.o = shuf([v, ...shuf(M.I.filter(z => z.v && z.v[i] !== '—' && fdy(M, z))).filter(z => !u.has(z.v[i]) && u.add(z.v[i])).slice(0, 2).map(z => z.v[i])]); if (q.o.length < 3) return null; q.r = q.o.indexOf(v); }
  if (t === 'match') { const Z = [], sh = y => y.a.ar.replace(/[\u064B-\u0670]/g, '').length <= 30; if (!sh(x)) return null; for (const y of [x, ...shuf(near || []), ...shuf(M.I.filter(z => z.st === 'know' && rdy(M, z)))]) if (Z.length < 4 && y.st === 'know' && sh(y) && !Z.some(z => clash(M, z.p[0], y.p[0]) || z.a.ar === y.a.ar)) Z.push(y); if (Z.length < 3) return null; q.L = shuf(Z); q.R = shuf(Z); }
  return q;
}
const PLAN = { know: ['hear', 'pick', 'gen', 'match', 'hear'], do: ['pick', 'hear', 'fill', 'order', 'tf'], qa: ['answer', 'pick', 'answer', 'order'], cmd: ['pick', 'hear', 'pick', 'order'], req: ['answer', 'pick', 'answer'], dlg: ['reply', 'pick', 'reply', 'hear'], sw: ['swap', 'swap', 'swap'], story: ['pick', 'hear', 'tf'] }, PLUS = { know: 'plural', do: 'amr' };
function games(M, I) {
  const out = [], add = (t, src) => { for (const x of shuf(src)) { if (out.some(q => q.t === t && q.x === x)) continue; const q = mk(M, t, x, I); if (q) return out.push(q); } }, fresh = s => { const u = s.filter(x => !out.some(q => q.x === x)); return u.length ? u : s; };
  if (I) { const s = I[0].st; for (const t of PLAN[s]) { add(t, t === 'reply' ? I.filter(x => x.nx) : fresh(I)); if (t === 'order' && !out.some(q => q.t === t)) add(t, I); } if (adult() && PLUS[s]) add(PLUS[s], I); if (out.length < 3 && s !== 'sw') for (const t of ['pick', 'hear', 'tf']) if (out.length < 3) add(t, fresh(I)); }
  else for (const [s, t] of [['know', 'hear'], ['know', 'pick'], ['know', 'gen'], ['do', 'pick'], ['do', 'fill'], ['know', 'match'], ['do', 'order'], ['qa', 'answer'], ['cmd', 'pick'], ['do', 'tf'], ['req', 'answer'], ['dlg', 'reply'], ['sw', 'swap'], ...(adult() ? [['know', 'plural'], ['do', 'amr'], ['do', 'masdar'], ['story', 'pick']] : [])]) { const src = M.I.filter(x => x.st === s && rdy(M, x)); add(t, t === 'reply' ? src.filter(x => x.nx) : fresh(src)); }
  /* পাঠের কিছু অংশ পড়া থাকলে সেই অংশ থেকেই বাকি প্রশ্ন */
  if (!I) for (let k = 0; k < 9 && out.length < 9; k++) add(['pick', 'hear', 'order', 'tf'][k % 4], fresh(M.I.filter(x => rdy(M, x) && (adult() || x.st !== 'story'))));
  return out;
}
const cno = i => isC() ? `<span class="no">${D(i + 1)}</span>` : '';
const optT = (o, c2) => `<div class="op t${c2 ? ' c2' : ''}">${o.map((z, i) => `<button class="ar" data-i="${i}">${cno(i)}${z.ar || z}</button>`).join('')}</div>`;
const optP = (o, x) => `<div class="op p">${o.map((z, i) => `<button data-i="${i}" aria-label="${D(i + 1)}">${cno(i)}${pic(z.p, z.x)}</button>`).join('')}</div>`;
const qln = t => `<div class="ar ln q">${t}</div>`;
/* খেলার নিচের পাটাতন: উত্তরের কথা এখানেই আসে, ওপরের কিছু সরে না বা ঢাকে না */
function gbar(txt, cls, btn) {
  const e = $('.ab'); e.className = 'ab gm ' + (cls || ''); e.innerHTML = `<div>${isC() ? `<span class="tms">${[0, 1].map(i => `<button data-tm="${i}" aria-label="${T('tm')} ${D(i + 1)}">${T('tm')} ${D(i + 1)}<b>${D(P.tm[i])}</b></button>`).join('')}</span>` : ''}<div class="fbk" role="status">${txt}</div>${btn ? `<button class="go ${cls === 'ok' ? 'g' : ''}">${T('go')}</button>` : ''}</div>`;
  $$('[data-tm]', e).forEach(b => b.onclick = () => { const i = +b.dataset.tm; P.tm[i]++; $('b', b).textContent = D(P.tm[i]); }); if (btn) $('.go', e).onclick = next;
}
function game(c, tr = 0) {
  const { l, x, M } = c, t = c.t === 'hear' && (!sndOn() || c.txt) ? 'rp' : c.t; let h = '', pc = '', ans = l.l, sq = l.l.ar;
  if (t === 'hear' || t === 'rp') h = `<div class="pq"><div class="hs">${t === 'hear' ? `<button class="rd hearb" data-say data-t="${sq}" aria-label="${T('lsn')}">${I.spk}</button><button class="lnk" id="pk">${T('peek')}</button>` : ''}</div><div class="sh1">${lnA(l.l)}${bnA(l.l)}</div></div>${optP(c.o)}`;
  if (t === 'pick') { pc = pic(l.p, x); h = optT(c.o.map(z => z.l)); }
  if (t === 'tf') { pc = pic(l.p, x); h = qln(c.sh.l.ar) + `<div class="op t c2 bnl">${[T('yes'), T('no')].map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div>`; }
  if (t === 'gen' || t === 'fill') { pc = pic(x.p[0], x); ans = full(x); sq = ans.ar; h = qln(`<span class="bl"></span> ${ans.ar.split(' ').slice(1).join(' ')}`) + (t === 'fill' ? `<div class="tx">${bnA(ans)}</div>` : '') + optT(c.o, t === 'gen'); }
  if (t === 'answer') { pc = pic(x.p[0], x); ans = x.b; sq = ans.ar; h = qln(x.a.ar) + optT(c.o); }
  if (t === 'reply') { pc = pic(x.p[0], x); ans = c.o[c.r]; sq = ans.ar; h = qln(x.a.ar) + optT(c.o); }
  if (t === 'swap') { pc = pic(x.p[0], x); ans = x.a; sq = ans.ar; h = optT(c.o); }
  if (t === 'plural') { pc = pic(x.p[0], x); ans = { ar: x.pl[1], t: plT(x) }; sq = ans.ar; h = qln(x.pl[0]) + optT(c.o); }
  if (t === 'amr' || t === 'masdar') { pc = pic(x.p[0], x); ans = { ar: c.o[c.r], t: x.v[4] }; sq = ans.ar; h = qln(x.v[1]) + optT(c.o); }
  if (t === 'match') return matchG(c);
  if (t === 'order') return orderG(c);
  if (t === 'dto' || t === 'dsay') return duoG(c);
  gbar(T(isC() ? 'fing' : 'tap')); scr(T(t === 'rp' ? 'rp' : t), pc, h, x); if (t === 'rp') $('.pq').classList.add('op1');
  /* লম্বা লাইনে সব এক পর্দায় না ধরলে একই রকমের অন্য প্রশ্ন আসে */
  if (fit() > 1 && tr < 14 && !c.keep) { const s = shuf(M.I.filter(z => z.st === x.st && z !== x && rdy(M, z))), nr = c.near && tr < 9 ? s.filter(z => c.near.includes(z)) : s; let q = null; for (const z of nr.length ? nr : s) if ((q = mk(M, c.t, z, c.near))) break; if (q) { const o = c.best && c.best.lv <= +$('.sg').dataset.l ? c.best : { lv: +$('.sg').dataset.l, q: Object.assign({}, c, { best: null }) }; Object.assign(c, q, { best: tr === 13 ? null : o }); if (tr === 13) Object.assign(c, o.q, { keep: 1 }); return game(c, tr + 1); } }
  /* তবুও ছবি ছোট হয়ে গেলে একটা ভুল বিকল্প কমে, লেখা আর ছবি ছোট হয় না */
  if (+$('.sg').dataset.l > 2 && $('.op.t') && t !== 'tf' && c.o.length > 2) { const w = c.o.map((z, i) => i).filter(i => i !== c.r), d = w[Math.floor(Math.random() * w.length)]; c.o = c.o.filter((z, i) => i !== d); if (d < c.r) c.r--; c.keep = 1; return game(c, tr); }
  const b = $('.hearb'); if (b) { b.click(); $('#pk').onclick = () => { hush(); c.txt = 1; c.keep = 1; game(c); }; }
  let over = 0; $$('.op button').forEach(b => b.onclick = () => { if (over) return; over = 1; const i = +b.dataset.i, ok = i === c.r; $$('.op button').forEach((z, j) => z.classList.add(j === c.r ? 'r' : 'd')); if (!ok) b.classList.add('x'); const pq = $('.pq'); if (pq) pq.classList.add('op1'); judge(c, ok, ans, sq); });
}
function judge(c, ok, ans, sq) {
  if (!c.r2) { P.tot++; if (ok) P.ok++; } if (!ok) { P.no.add(bk(c.x)); if (['know', 'do', 'qa'].includes(c.x.st)) rate(c.x, false); if (!c.r2) P.q.push(Object.assign({}, c, { r2: 1, keep: 1 })); }
  gbar(`<b>${ok ? one(T('good')) : T(c.t === 'order' || c.t === 'tf' ? 'badl' : 'bad')}</b>${ans ? `<span>${mean(ans.t)}</span>` : ''}`, ok ? 'ok' : 'no', 1); if (sq) say(sq, $('.pq') || $('.op .r') || null);
}
function orderG(c) {
  const { l, x } = c; let pk = [], over = 0; gbar(T('tapo'));
  scr(T('order'), pic(l.p, x), `<div class="tk an1 ar"></div><div class="tk bg ar"></div>`, x);
  const dr = () => {
    $('.an1').innerHTML = `<span>${c.w[0]}</span>${pk.map((b, i) => `<button data-o="${i}">${b.v}</button>`).join('')}${c.bag.filter(b => !pk.includes(b)).map(b => `<span class="gh">${b.v}</span>`).join('')}`; $('.bg').innerHTML = c.bag.map((b, i) => `<button data-b="${i}"${pk.includes(b) ? ' class="gh" tabindex="-1"' : ''}>${b.v}</button>`).join('');
    $$('[data-b]').forEach(b => b.onclick = () => { const z = c.bag[b.dataset.b]; if (over || pk.includes(z)) return; pk.push(z); dr(); if (pk.length === c.bag.length) { over = 1; const ok = pk.map(z => z.v).join(' ') === c.w.slice(1).join(' '); if (!ok) { pk = c.bag.slice().sort((p, q) => p.i - q.i); dr(); } $('.an1').classList.add(ok ? 'r' : 'z'); judge(c, ok, l.l, l.l.ar); } }); $$('[data-o]').forEach(b => b.onclick = () => { if (over) return; pk.splice(b.dataset.o, 1); dr(); });
  }; dr(); fit();
}
function matchG(c) {
  gbar(T('tapm')); scr(T('match'), '', `<div class="mt"><div>${c.L.map(x => `<button class="mi" data-a="${x.id}">${pic(x.p[0], x)}</button>`).join('')}</div><div>${c.R.map(x => `<button class="mi ar" data-w="${x.id}"><span>${x.a.ar}</span></button>`).join('')}</div></div>`, c.x); fit(); let a, w, n = 0, bad = 0;
  $$('.mi').forEach(b => b.onclick = () => { if (b.classList.contains('r')) return; if (b.dataset.a) { a = b; $$('.mi[data-a]').forEach(z => z.classList.toggle('sl1', z === b)); } else { w = b; $$('.mi[data-w]').forEach(z => z.classList.toggle('sl1', z === b)); say(b.textContent); } if (a && w) { const ok = a.dataset.a === w.dataset.w; [a, w].forEach(z => { z.classList.remove('sl1'); z.classList.add(ok ? 'r' : 'shk'); setTimeout(() => z.classList.remove('shk'), 400); }); if (ok) n++; else bad = 1; a = w = null; if (n === c.L.length) judge(Object.assign(c, { r2: 1 }), !bad || true, null, ''); } });
}

/* ---------- সংলাপ ---------- */
const dlgT = () => girl() && P.I.some(x => x.m) ? T('ah') : T('first');
function hear({ x }) { mark(x); scr(isC() ? T('tC') : P.at ? P.t : T('first'), pic(x.p[0], x), bub(x.a, 0, nm(P.M, x.who)), x); fit(); act(1, [T('go'), 'go', next]); sp(); warn(); }
function role() {
  const M = P.M; let W = [...new Set(P.I.map(x => x.who))].map(w => ({ w, l: P.I.filter(x => x.who === w) })).filter(z => z.l.length > 1 || P.I.length < 6).sort((a, b) => b.l.length - a.l.length).slice(0, 4); const mine = girl() ? /فَاطِمَة|مَرْيَم/ : /أَحْمَد/, ow = W.filter(z => /فَاطِمَة|مَرْيَم|زَيْنَب|عَائِشَة|سَلْمَى|الْأُمّ|الْجَدَّة|الْمُعَلِّمَة|الطَّبِيبَة|الْمُمَرِّضَة/.test(z.w) === girl()); /* ছেলে ছেলের কথা বলে, মেয়ে মেয়ের */ if (ow.length) W = ow; W.sort((a, b) => mine.test(b.w) - mine.test(a.w));
  scr(T('role'), '', `<p class="big c rp">${T("rolep")}</p><div class="rl${W.length > 4 ? " r5" : W.length > 3 ? " r4" : ""}">${W.map((z, i) => `<button data-i="${i}"><span class="p">${pic(z.l[0].p[0], z.l[0])}</span><span class="t"><b>${nm(M, z.w)}</b><span class="sub">${T('rolen', { n: D(z.l.length) })}</span></span></button>`).join('')}</div>`); fit();
  act(0, [T('skip'), 'alt', next]); $$('.rl button').forEach(b => b.onclick = () => { const w = W[b.dataset.i].w; P.q.splice(P.at + 1, 0, ...P.I.map(x => ({ x, k: 'turn', me: x.who === w }))); next(); });
}
function turn(c) {
  const { x, me } = c; if (!me) { scr(P.t, pic(x.p[0], x), bub(x.a, 0, nm(P.M, x.who)), x); fit(); act(1, [T('go'), 'go', next]); return sp(); }
  scr(T('sTurn'), pic(x.p[0], x), slot(mean(x.a.t), bub(x.a, 1, T('you'))), x); fit(); const rev = () => { openS(); act(1, [T('saya'), 'alt', () => turn(c)], [T('go'), 'go g', next]); sp(); };
  act(0, [T('show'), 'go', rev]); ring(rev);
}
function read({ x }) { mark(x); const i = P.at, n = P.I.length; scr(x.m ? T('ah') : `${P.t}: ${D(i + 1)}/${D(n)}`, pic(x.p[0], x), line(x.a), x); fit(); act(1, ...(i ? [[T('back'), 'alt', () => { P.at--; step(); }]] : []), [i === n - 1 ? T('over') : T('page'), 'go', next]); sp(); warn(); }

/* ---------- ক্লাসে ---------- */
const tiles = () => P.I.flatMap(x => x.st === 'cmd' ? [{ p: x.p[0], l: [x.a], x }, { p: x.p[1], l: [x.b], x }] : [{ p: x.p[0], l: TWO(x) ? [x.a, x.b] : [full(x)], x }]);
function pair() {
  let g = tiles(), k = 0; const N = 6, pg = Math.ceil(g.length / N), dr = () => {
    const h = g.slice(k * N, k * N + N); scr(T(P.z.s === 'dlg' ? 'paird' : ['qa', 'req'].includes(P.z.s) ? 'pairq' : 'pair'), '', `<div class="op p pr">${h.map((z, i) => `<button data-i="${i}" aria-label="${D(i + 1)}">${pic(z.p, z.x)}${z.x.who ? `<span class="wh">${nm(P.M, z.x.who)}</span>` : ''}</button>`).join('')}</div>`); fit();
    $$('.op button').forEach(b => b.onclick = () => { const z = h[b.dataset.i]; sheet(`<div class="c">${z.l.map(x => `<div class="ar ln">${ar1(x)}</div><p>${mean(x.t)}</p>`).join('')}</div><button class="alt" data-x>${T('close')}</button>`); });
    act(0, [`<span id="t6">${T('min1')}</span>`, 'alt', () => { stop(); let t = 60; const f = () => { const e = $('#t6'); if (!e || t < 0) return stop(); e.textContent = D(t--); }; f(); tk = setInterval(f, 1000); }], [k < pg - 1 ? T('page') : T('go'), 'go', () => { stop(); if (k < pg - 1) { k++; dr(); } else next(); }]);
  }; dr();
}
function num() {
  let pi = -1; const g = P.I.length ? P.I : P.M.I; const dr = no => {
    if (!no) { scr(T('num'), '', `<div class="nu" id="no">${D(0)}</div><div class="stp">${T('clsn')}<button id="mi1" aria-label="−">−</button><b>${D(S.n)}</b><button id="pl1" aria-label="+">+</button></div>`); fit(); $('#mi1').onclick = () => { S.n = Math.max(2, S.n - 1); save(); dr(); }; $('#pl1').onclick = () => { S.n = Math.min(99, S.n + 1); save(); dr(); }; return act(0, [T('toPlay'), 'alt', next], [T('roll'), 'go', roll]); }
    const x = g[pi], q = ['qa', 'req'].includes(x.st), k = x.st === 'cmd' && Math.random() < .5 ? 0 : 1, l = TWO(x) ? (k ? x.b : x.a) : full(x), p = TWO(x) ? x.p[k] : x.p[0];
    scr(T('numis', { n: D(no) }), pic(p, x), `${q ? bub(x.a) : ''}${slot(T(q ? 'sAns' : 'sAsk'), q ? bubA(l) : line(l))}`, x); fit(); act(0, [T('toPlay'), 'alt', next], [T('show'), 'go', () => { openS(); act(0, [T('toPlay'), 'alt', next], [T('roll'), 'go', roll]); }]);
  }, roll = () => { stop(); scr(T('num'), '', `<div class="nu" id="no">${D(0)}</div>`); act(0, [T('toPlay'), 'alt', next]); let k = 0, no; pi = one(g.map((_, i) => i).filter(i => i !== pi || g.length < 2)); tk = setInterval(() => { no = 1 + (Math.random() * S.n | 0); const e = $('#no'); if (e) e.textContent = D(no); if (++k > 9) { stop(); dr(no); } }, 70); }; dr();
}

/* ---------- দুজন একসাথে ---------- */
const W2 = g => T(isC() ? (g ? 'girls' : 'boys') : g ? 'girl' : 'boy');
function duoQ(M) {
  const { q, c, t } = M.L.duo, n = M.n, B = id => M.L.items.find(x => x.id === id), G = (x, k) => Object.assign({}, x[k], (M.L.fem[x.id] || {})[k]), T1 = [], R = { b: [], g: [] }, E = [];
  const mp = (ask, ans, g) => ({ m: { [ask]: g ? 'duoG' : 'duoB', [ans]: g ? 'duoB' : 'duoG' }, me: g ? 'b' : 'g' });
  /* s বলছে, t শুনছে (১ = মেয়ে): বক্তা-নির্ভর কথা s ধরে, সম্বোধন t ধরে */
  for (const [id, ask, ans, o] of q) { const x = B(id), pk = (k, by, s, t) => (by === 's' ? s : t) ? G(x, k) : x[k];
    for (const g of [1, 0]) { const h = g ? 0 : 1, d = mp(ask, ans, g), d1 = o.w ? d : { m: { [ans]: h ? 'duoG' : 'duoB' }, me: h ? 'g' : 'b' }; let la = pk('a', o.a, g, h), lb = pk('b', o.b, h, g);
      if (o.am) la = Object.assign({}, la, { ar: o.am[g ? 0 : 1] }); if (o.bf && g) lb = Object.assign({}, lb, { ar: o.bf });
      const A1 = { k: 'dTurn', g, to: h, l: la, p: n + '/' + x.p[0], d, x, no: o.a === 's' }, B1 = { k: 'dTurn', g: h, to: g, l: lb, p: n + '/' + x.p[1], d: d1, x }; T1.push(A1, B1); (g ? R.g : R.b).push(Object.assign({}, A1, { k: 'dMe' })); if (G(x, 'b').ar !== x.b.ar || o.bf) (h ? R.g : R.b).push(Object.assign({}, B1, { k: 'dMe', pre: la })); if (!A1.no) E.push(A1); } }
  for (const id of c) { const x = B(id); for (const g of [1, 0]) { const d = mp('ahmad', 'yusuf', g), A1 = { k: 'dTurn', g, to: !g, l: g ? x.a : G(x, 'a'), p: n + '/' + x.p[0], d, x, cm: 1 }; T1.push(A1); (g ? R.g : R.b).push(Object.assign({}, A1, { k: 'dMe' })); E.push(A1); } }
  const same = t.map(id => { const x = B(id); return { k: 'dTurn', both: 1, l: full(x), p: n + '/' + x.p[0], x }; });
  const gs = []; const es = shuf(E); es.slice(0, 2).forEach(z => gs.push({ k: 'game', t: 'dto', z, x: z.x, l: { l: z.l, x: z.x, p: z.p }, M, keep: 1, r: z.to ? 1 : 0 }));
  es.slice(2, 5).forEach(z => { const o = E.find(y => y.x === z.x && y.g !== z.g), O = shuf([z.l, o.l]); gs.push({ k: 'game', t: 'dsay', z, x: z.x, l: { l: z.l, x: z.x, p: z.p }, M, keep: 1, o: O, r: O.indexOf(z.l) }); });
  return [{ k: 'dIn' }, ...T1.slice(0, 4), ...same.slice(0, 1), ...T1.slice(4), ...same.slice(1), { k: 'dWait', g: 0 }, ...R.b, { k: 'dWait', g: 1 }, ...R.g, ...gs];
}
const tint = g => document.body.classList.add(g ? 'tg' : 'tb');
const whoB = c => c.both ? `<div class="wt both"><i>${PIC.face(0)}</i><i>${PIC.face(1)}</i><b>${T('dBoth')}</b></div>` : `<div class="wt ${c.g ? 'g' : 'b'}"><i>${PIC.face(c.g)}</i><b>${T('dT', { w: W2(c.g) })}</b><span>${T('dTo', { w: W2(c.to) })}<i>${PIC.face(c.to)}</i></span></div>`;
const dPic = c => c.both ? `<div class="hf">${PIC.draw(c.p, { m: {}, me: 'b' })}${PIC.draw(c.p, { m: {}, me: 'g' })}</div>` : PIC.draw(c.p, c.d);
function dIn() { scr(T('duo'), PIC.two(), `<div class="end"><h1>${T('dInh')}</h1><p class="big">${T('dIn')}</p></div>${prog()}`); fit(); act(0, [T('start'), 'go', next]); }
const nxW = () => { const z = P.q[P.at + 1]; return z && z.k === 'dTurn' ? (z.both ? T('dBoth') : T('dNext', { w: W2(z.g) })) : T('go'); };
function dTurn(c) { mark(c.x, 1, P.n); if (!c.both) tint(c.g); scr(c.both ? T('dSame') : c.cm ? T('cmd') : P.t, dPic(c), whoB(c) + line(c.l), c.x); if (c.both) $('.fr').classList.add('w2f'); fit(); act(1, [nxW(), 'go', next]); sp(); warn(); }
function dWait({ g }) { tint(g); scr(T('duo'), PIC.who(!!g), `<div class="end"><h1>${T('dAl', { w: W2(g) })}</h1><p class="big">${T('dAlp')}</p></div>`); fit(); act(0, [T('start'), 'go', next]); }
function dMe(c) { tint(c.g); scr(c.pre ? T('sAns') : T('sAsk'), dPic(c), whoB(c) + (c.pre ? bub(c.pre, 0, 0, sndOn()) : '') + slot(mean(c.l.t), c.pre ? bubA(c.l) : line(c.l)), c.x); fit(); const rev = () => { openS(); act(1, [T('go'), 'go g', next]); const l = $('#an .ln'), b = $('.ab [data-say]'); if (b) { $$('.ab [data-say]').forEach(z => z.onclick = () => say(l.textContent, $('#an'), z, z.dataset.say === 's')); b.click(); } }; act(0, [T('show'), 'go', rev]); ring(rev); }
function duoG(c) {
  const { z, t } = c; gbar(T('tap')); let h;
  if (t === 'dto') h = qln(wds(z.l.ar)) + `<div class="op t c2 fc">${[0, 1].map(g => `<button data-i="${g}"><i>${PIC.face(g)}</i>${T(g ? 'toG' : 'toB')}</button>`).join('')}</div>`;
  else h = whoB(z) + optT(c.o); scr(T(t), t === 'dto' ? '' : dPic(z), h, z.x); fit(); let over = 0;
  $$('.op button').forEach(b => b.onclick = () => { if (over) return; over = 1; const ok = +b.dataset.i === c.r; $$('.op button').forEach((y, j) => y.classList.add(j === c.r ? 'r' : 'd')); if (!ok) b.classList.add('x'); judge(c, ok, z.l, z.l.ar); }); if (t === 'dto') say(z.l.ar, $('.c'));
}

/* ---------- শেষ ---------- */
/* পাঠটা কত দূর এগোল */
const prog = () => { const n = P.n; if (!n) return ''; const a = steps(n).length, d = dnn(n); return `<div class="pgc"><span><b>${T('less')} ${D(n)}: ${ttl(n)}</b>${T('stepn', { n: D(d), a: D(a) })}</span><i><i style="width:${100 * d / a}%"></i></i></div>`; };
function end() {
  visit(); const n = P.n, z = P.z, s = z.s; if (n) { S.done[n + ':' + z.id] = 1; save(); }
  const I = P.I, no = P.no.size, a = n ? steps(n) : [], i = a.findIndex(y => y.id === z.id), nx = n ? a.slice(i + 1).find(y => !S.done[n + ':' + y.id]) || a.find(y => !S.done[n + ':' + y.id]) : 0;
  const ok = I.filter(x => !P.no.has(bk(x))), h = s === 'duo' ? 'e5' : s === 'big' ? 'e6' : s === 'dlg' ? 'e2' : s === 'story' ? 'e3' : !ok.length ? 'e4' : 'e1', show = ['dlg', 'story', 'duo', 'big'].includes(s) ? [] : ok.slice(0, 3);
  scr(P.t, show.length ? '' : s === 'duo' ? PIC.two() : pic((I[I.length - 1] || P.M.I.find(x => x.st === 'dlg')).p[0], I[I.length - 1]), `<div class="end"><h1>${T(h)}</h1><p class="sub">${isC() && (P.tm[0] || P.tm[1]) ? `${T('tm')} ${D(1)}: ${D(P.tm[0])} · ${T('tm')} ${D(2)}: ${D(P.tm[1])}` : s === 'big' ? T('fst', { n: `${D(P.ok)}/${D(P.tot)}` }) : no && !isC() ? T('eno', { n: D(no) }) : T(['dlg', 'story', 'duo'].includes(s) || isC() ? 'enil' : 'eyes')}</p></div>${show.length ? `<div class="can">${show.map(x => `<button data-say data-t="${full(x).ar}"><span class="p">${pic(x.p[x.p.length - 1], x)}</span><span class="ar">${full(x).ar}</span></button>`).join('')}</div>` : ''}${prog()}`); fit();
  $('.bar i').style.width = '100%'; const home1 = () => go(n || ''); act(0, [T('today'), 'alt', home1], ...(nx ? [[`${T('nexts')}: ${st1(n, nx)}`, 'go', () => go(`${n}-${nx.id}`)]] : n && crs(n + 1) ? [[T('nextl'), 'go', () => go(n + 1)]] : [])); $('.ab').classList.add('en'); fit();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const x = $('.sh [data-x]'); if (x) x.click(); } });
window.UI = { S, X, get P() { return P; }, set P(v) { P = v; }, model, steps, open, step, next, mk, games, duoQ, plan, clash, fit, load, route, due, shell, its, LD, resetM: () => { MD = {}; }, day };
if (AC) AC.boot({ S, go, busy: () => !!P, home: () => { if (!P && location.hash !== '#teacher') route(); }, take: m => { Object.assign(S, m); keepS(); if (m.me) MD = {}; if (!P && location.hash !== '#teacher') { look(); route(); } } });
look(); route();
}
