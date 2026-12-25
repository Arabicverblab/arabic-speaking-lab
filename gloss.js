/* শব্দে চাপ দিলে অর্থ: বইয়ের শব্দকোষ থেকে */
(function () {
  const SAY = (t, o) => { try { if (typeof stopAll === 'function') stopAll(); return say(t, o); } catch (e) {} };
  const NH = t => String(t || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/[^\u0621-\u064A]/g, '');
  const HV = t => String(t || '').replace(/[\u064B-\u064D]/g, '').replace(/[ٱ]/g, 'ا');
  const P = [
    ['فِي', '-এ, ভেতরে'], ['عَلَى', 'ওপরে; -এর ওপর'], ['مِنْ', 'থেকে'], ['مَنْ', 'কে'], ['إِلَى', 'দিকে, পর্যন্ত'], ['عَنْ', 'সম্পর্কে; থেকে'], ['مَعَ', 'সঙ্গে'],
    ['هَذَا', 'এটি, এই (পুংলিঙ্গ)'], ['هَذِهِ', 'এটি, এই (স্ত্রীলিঙ্গ)'], ['ذَلِكَ', 'ওটি, ওই (পুংলিঙ্গ)'], ['تِلْكَ', 'ওটি, ওই (স্ত্রীলিঙ্গ)'], ['هَؤُلَاءِ', 'এরা'],
    ['هُوَ', 'সে (পুরুষ)'], ['هِيَ', 'সে (নারী)'], ['أَنَا', 'আমি'], ['أَنْتَ', 'তুমি (পুরুষ)'], ['أَنْتِ', 'তুমি (নারী)'], ['نَحْنُ', 'আমরা'], ['هُمْ', 'তারা'], ['أَنْتُمْ', 'তোমরা'], ['هُمَا', 'তারা দুজন'],
    ['مَا', 'কী; না (অতীতে)'], ['مَاذَا', 'কী'], ['أَيْنَ', 'কোথায়'], ['مَتَى', 'কখন'], ['كَيْفَ', 'কেমন, কীভাবে'], ['كَمْ', 'কত'], ['لِمَاذَا', 'কেন'], ['هَلْ', 'কি (প্রশ্নসূচক)'], ['أَيُّ', 'কোন'],
    ['نَعَمْ', 'হ্যাঁ'], ['لَا', 'না'], ['لَمْ', 'না (لَمْ + বর্তমান রূপ = অতীতের না)'], ['لَنْ', 'কখনো না (ভবিষ্যতে)'], ['لَيْسَ', 'নয়'], ['يَا', 'হে (ডাকার শব্দ)'],
    ['وَ', 'এবং'], ['ثُمَّ', 'তারপর'], ['أَوْ', 'অথবা'], ['لَكِنْ', 'কিন্তু'], ['لَكِنَّ', 'কিন্তু'], ['بَلْ', 'বরং'], ['أَنْ', 'যে, যাতে'], ['إِنَّ', 'নিশ্চয়ই'], ['أَنَّ', 'যে'], ['قَدْ', 'অবশ্যই, ইতিমধ্যে'], ['سَوْفَ', 'ভবিষ্যতে (করব)'],
    ['قَبْلَ', 'আগে'], ['بَعْدَ', 'পরে'], ['بَعْدُ', 'এখনো (না বাক্যে)'], ['عِنْدَ', 'কাছে'], ['الْآنَ', 'এখন'], ['جِدًّا', 'খুব'], ['أَيْضًا', '-ও'], ['كُلُّ', 'প্রত্যেক, সব'], ['هُنَا', 'এখানে'], ['هُنَاكَ', 'ওখানে'],
    ['الْيَوْمَ', 'আজ'], ['غَدًا', 'আগামীকাল'], ['أَمْسِ', 'গতকাল'], ['الَّذِي', 'যে, যা (পুংলিঙ্গ)'], ['الَّتِي', 'যে, যা (স্ত্রীলিঙ্গ)'], ['كَانَ', 'ছিল'], ['حَتَّى', 'পর্যন্ত, যাতে'], ['لِأَنَّ', 'কারণ'],
    ['شُكْرًا', 'ধন্যবাদ'], ['عَفْوًا', 'স্বাগতম; মাফ করবেন'], ['مَرْحَبًا', 'স্বাগতম, হ্যালো'], ['حَسَنًا', 'আচ্ছা, ঠিক আছে'], ['هَيَّا', 'চলো'], ['أَهْلًا', 'স্বাগতম'], ['سَهْلًا', 'স্বাগতম (أَهْلًا وَسَهْلًا)'],
    ['السَّلَامُ', 'শান্তি, সালাম'], ['عَلَيْكُمْ', 'তোমাদের ওপর'], ['اللَّهُ', 'আল্লাহ'], ['الْحَمْدُ', 'প্রশংসা'], ['لِلَّهِ', 'আল্লাহর জন্য'], ['شَاءَ', 'চাইলেন (إِنْ شَاءَ اللَّهُ = আল্লাহ চাইলে)'], ['إِنْ', 'যদি'],
    ['الْخَيْرِ', 'কল্যাণ, ভালো (صَبَاحُ الْخَيْرِ = সুপ্রভাত)'], ['النُّورِ', 'আলো (صَبَاحُ النُّورِ = সুপ্রভাত, উত্তরে)'], ['فَضْلِكَ', 'তোমার অনুগ্রহ (مِنْ فَضْلِكَ = দয়া করে)'], ['فَضْلِكِ', 'তোমার অনুগ্রহ (مِنْ فَضْلِكِ = দয়া করে)'],
    ['أَحْمَدُ', 'আহমাদ (নাম)'], ['مَرْيَمُ', 'মারইয়াম (নাম)'], ['يُوسُفُ', 'ইউসুফ (নাম)'], ['عُمَرُ', 'উমার (নাম)'], ['خَالِدٌ', 'খালিদ (নাম)'], ['سَلِيمٌ', 'সালিম (নাম)'], ['كَرِيمٌ', 'কারীম (নাম)'], ['حَمْزَةُ', 'হামযা (নাম)'], ['زَيْنَبُ', 'যাইনাব (নাম)'],
    ['خَيْرًا', 'ভালো, কল্যাণ (جَزَاكَ اللَّهُ خَيْرًا = আল্লাহ তোমাকে উত্তম প্রতিদান দিন)'], ['جَزَاكَ', 'তোমাকে প্রতিদান দিন'], ['جَزَاكِ', 'তোমাকে প্রতিদান দিন (নারী)'], ['بَارَكَ', 'বরকত দিন (بَارَكَ اللَّهُ فِيكَ)'],
    ['قَلِيلًا', 'একটু, অল্প'], ['قَلِيلٌ', 'অল্প'], ['كَثِيرًا', 'অনেক, খুব'], ['كَثِيرٌ', 'অনেক'], ['كَثِيرَةٌ', 'অনেক'], ['بَأْسَ', 'অসুবিধা (لَا بَأْسَ = কোনো সমস্যা নেই)'],
    ['جَيِّدًا', 'ভালোভাবে'], ['جَيِّدٌ', 'ভালো'], ['جَيِّدَةٌ', 'ভালো'], ['جَمِيلٌ', 'সুন্দর'], ['جَمِيلَةٌ', 'সুন্দর'], ['أَجْمَلُ', 'আরও সুন্দর, সবচেয়ে সুন্দর'], ['أَطْيَبُ', 'আরও মজার, সবচেয়ে উত্তম'], ['أَدْفَأُ', 'আরও উষ্ণ'],
    ['لَكَ', 'তোমার জন্য'], ['لَكِ', 'তোমার জন্য (নারী)'], ['لِي', 'আমার জন্য, আমার'], ['بِكَ', 'তোমার সাথে, তোমাকে'], ['بِكِ', 'তোমার সাথে (নারী)'], ['بِنَا', 'আমাদের নিয়ে'], ['فِيكَ', 'তোমার মধ্যে'],
    ['إِذَا', 'যখন, যদি'], ['الْقُرْآنُ', 'কুরআন'], ['مَاءٌ', 'পানি'], ['فَقَطْ', 'শুধু'], ['اُنْظُرْ', 'দেখো'], ['أَوَّلًا', 'প্রথমে'], ['الْأَوَّلُ', 'প্রথম'], ['رَاجْشَاهِي', 'রাজশাহী (শহর)'],
    ['اللِّقَاءِ', 'সাক্ষাৎ (إِلَى اللِّقَاءِ = আবার দেখা হবে)'], ['السَّلَامَةِ', 'নিরাপত্তা (مَعَ السَّلَامَةِ = বিদায়, নিরাপদে থাকো)'], ['آخَرُ', 'অন্য'], ['آخِرُ', 'শেষ'], ['أُخْرَى', 'অন্য (স্ত্রীলিঙ্গ)'],
    ['ثَلَاثُ', 'তিন'], ['خُطْوَةٌ', 'ধাপ, পদক্ষেপ'], ['بِخَيْرٍ', 'ভালো আছি, ভালো'], ['شَيْءٌ', 'কিছু, জিনিস'], ['شَيْئًا', 'কিছু'], ['فِكْرَةٌ', 'ধারণা, আইডিয়া'], ['تَنْسَ', 'ভুলো (لَا تَنْسَ = ভুলো না)'],
    ['جَاهِزٌ', 'প্রস্তুত'], ['مِئَةُ', 'একশো'], ['سُرُورٍ', 'আনন্দ (بِكُلِّ سُرُورٍ = সানন্দে)'], ['فَارِغٌ', 'খালি'], ['غَيْرُ', 'ছাড়া; অ- (না-বোধক)'], ['نَاوِلْنِي', 'আমাকে এগিয়ে দাও'], ['أَعْطِنِي', 'আমাকে দাও'],
    ['الْعَرَبِيَّةُ', 'আরবি (ভাষা)'], ['خَرَجَ', 'বের হওয়া'], ['يَمِينًا', 'ডানে'], ['الْقَادِمُ', 'আগামী'], ['وَفَّقَكَ', 'তোমাকে তাওফিক দিন'], ['مُفِيدٌ', 'উপকারী'], ['الْجُمُعَةُ', 'জুমা, শুক্রবার'],
    ['مَشْغُولٌ', 'ব্যস্ত'], ['الْيُمْنَى', 'ডান (হাত)'], ['مُرَتَّبَةٌ', 'গোছানো'], ['رَائِحَةٌ', 'গন্ধ'], ['يَدَاكَ', 'তোমার দুই হাত'], ['بِالْهَنَاءِ', 'তৃপ্তির সাথে (খাবারের দোয়া)'], ['أَبُوكَ', 'তোমার বাবা'],
    ['ذَاهِبٌ', 'যাচ্ছে, যাচ্ছি'], ['مُزْدَحِمٌ', 'ভিড়'], ['سَمَحْتَ', 'অনুমতি দিলে (لَوْ سَمَحْتَ = অনুগ্রহ করে)'], ['سَمَحْتِ', 'অনুমতি দিলে (لَوْ سَمَحْتِ = অনুগ্রহ করে)'], ['لَوْ', 'যদি'], ['قَرِيبٌ', 'কাছে, নিকটে'],
    ['وَاحِدٌ', 'এক'], ['وَاحِدَةٌ', 'এক'], ['بِدُونِ', 'ছাড়া'], ['وُضُوءٌ', 'অজু'], ['جَدِيدٌ', 'নতুন'], ['جَدِيدَةٌ', 'নতুন'], ['فِيلٌ', 'হাতি'], ['أَعُوذُ', 'আশ্রয় চাই'], ['الشَّيْطَانِ', 'শয়তান'], ['الرَّجِيمِ', 'বিতাড়িত'],
    ['مُنْذُ', 'থেকে, যাবৎ (সময়)'], ['شَفَاكَ', 'তোমাকে আরোগ্য দিন'], ['اللَّيْلُ', 'রাত'], ['آمِينَ', 'আমিন (কবুল করো)'], ['الظُّهْرِ', 'যোহর, দুপুর'], ['الظُّهْرُ', 'যোহর, দুপুর'], ['وَإِيَّاكَ', 'তোমাকেও (উত্তরে বলা হয়)'], ['وَإِيَّاكِ', 'তোমাকেও (নারী)'], ['تَاكَا', 'টাকা'], ['لَذِيذٌ', 'সুস্বাদু'], ['لَذِيذًا', 'সুস্বাদু'], ['خَيْرٌ', 'ভালো, কল্যাণ'],
    ['بِي', 'আমার সাথে, আমাকে'], ['بِهِ', 'তার সাথে, তা দিয়ে'], ['بِهَا', 'তার সাথে, তা দিয়ে (স্ত্রীলিঙ্গ)'], ['دَائِمًا', 'সবসময়'], ['سَرِيعٌ', 'দ্রুত'], ['سَلَامٌ', 'শান্তি, সালাম'], ['الْمَغْرِبُ', 'মাগরিব'],
    ['دَاكَا', 'ঢাকা (শহর)'], ['كُومِيلَا', 'কুমিল্লা (শহর)'], ['فُرْصَةٌ', 'সুযোগ'], ['حَاضِرٌ', 'উপস্থিত; জি, আচ্ছা'], ['غَائِبٌ', 'অনুপস্থিত'], ['بَسِيطٌ', 'সহজ, সাধারণ'], ['بَيْنَ', 'মাঝে, মধ্যে'], ['الْيَمِينِ', 'ডান দিক'], ['الْيَسَارِ', 'বাম দিক'], ['الْيُسْرَى', 'বাম (হাত)'], ['وَرَحْمَةُ', 'এবং রহমত'], ['مَبْرُوكٌ', 'অভিনন্দন'],
    ['السَّبْتُ', 'শনিবার'], ['الْخَمِيسُ', 'বৃহস্পতিবার'], ['الِاثْنَيْنِ', 'সোমবার'], ['يُوجَدُ', 'আছে, পাওয়া যায়'], ['سُبْحَانَ', 'পবিত্রতা ঘোষণা'], ['رَبِّي', 'আমার রব'], ['خَمْسُ', 'পাঁচ'], ['سِتُّ', 'ছয়'],
    ['جَائِعٌ', 'ক্ষুধার্ত'], ['شَبْعَانُ', 'পেট ভরা'], ['حَارٌّ', 'গরম'], ['بَعِيدٌ', 'দূরে'], ['طَالِبٌ', 'ছাত্র'], ['مُعَلِّمٌ', 'শিক্ষক'], ['مُعَلِّمَةٌ', 'শিক্ষিকা'], ['نَظِيفَةٌ', 'পরিষ্কার'], ['الطَّعَامُ', 'খাবার'],
    ['الْجَوُّ', 'আবহাওয়া'], ['النَّارُ', 'আগুন'], ['أَبْحَثُ', 'খুঁজি'], ['وَاضِحٌ', 'স্পষ্ট'], ['نَفْسَكَ', 'নিজেকে'], ['أَصْغَرُ', 'আরও ছোট, সবচেয়ে ছোট'], ['النَّبِيُّ', 'নবী'],
    ['وِشْ', 'কী (সৌদি কথ্য)'], ['إِيشْ', 'কী (সৌদি কথ্য)'], ['وِين', 'কোথায় (সৌদি কথ্য)'], ['الْحِين', 'এখন (সৌদি কথ্য)'], ['إِيه', 'হ্যাঁ (সৌদি কথ্য)'], ['أَبْغَى', 'আমি চাই (সৌদি কথ্য)'], ['تِبْغَى', 'তুমি চাও (সৌদি কথ্য)'],
    ['لِيش', 'কেন (সৌদি কথ্য)'], ['زِين', 'ভালো (সৌদি কথ্য)'], ['مَرَّة', 'খুব (সৌদি কথ্য); একবার'], ['شْوَيّ', 'একটু (সৌদি কথ্য)'], ['يَلَّا', 'চলো (সৌদি কথ্য)'], ['بَسّ', 'শুধু; কিন্তু (সৌদি কথ্য)'],
    ['مِين', 'কে (সৌদি কথ্য)'], ['طَيِّب', 'আচ্ছা, ঠিক আছে (কথ্য)'], ['مَشْكُور', 'ধন্যবাদ (কথ্য)'], ['يِخَلِّيك', 'তোমাকে রাখুন (الله يِخَلِّيك = দয়া করে)'], ['بُكْرَة', 'আগামীকাল (কথ্য)'],
    ['بَدْرِي', 'তাড়াতাড়ি, সকাল সকাল (কথ্য)'], ['شَاهِي', 'চা (সৌদি কথ্য)'], ['مُويَة', 'পানি (সৌদি কথ্য)'], ['جَوَّال', 'মোবাইল ফোন (সৌদি)'], ['شَنْطَة', 'ব্যাগ (কথ্য)'], ['سَوَّى', 'করা, বানানো (কথ্য)'],
    ['تِسَوِّي', 'তুমি করছ (কথ্য)'], ['أَسَوِّي', 'আমি করি/বানাই (কথ্য)'], ['أَدَوِّرْ', 'খুঁজছি (কথ্য)'], ['دَوِّرْ', 'খোঁজো (কথ্য)'], ['رَفِيجِي', 'আমার বন্ধু (সৌদি কথ্য)'], ['رَفِيجَكْ', 'তোমার বন্ধু (সৌদি কথ্য)'],
    ['يُبَه', 'বাবা (সম্বোধনে, সৌদি কথ্য)'], ['يُمَّه', 'মা (সম্বোধনে, সৌদি কথ্য)'], ['لِين', 'পর্যন্ত (কথ্য)'], ['وَلَّا', 'নাকি, অথবা (কথ্য)'], ['عَشَان', 'জন্য, কারণ (কথ্য)'], ['كَفُو', 'শাবাশ (সৌদি কথ্য)'],
    ['أَبْشِر', 'অবশ্যই, সানন্দে (সৌদি কথ্য)'], ['أَبْشِرِي', 'অবশ্যই, সানন্দে (নারীকে, সৌদি কথ্য)'], ['هَلَا', 'স্বাগতম (কথ্য)'], ['آمِرْ', 'বলুন, কী সেবা করতে পারি (কথ্য)'], ['فَاضِي', 'খালি; অবসর (কথ্য)'],
    ['زَحْمَة', 'ভিড় (কথ্য)'], ['ضِعْت', 'হারিয়ে গেলাম (কথ্য)'], ['سِيدَا', 'সোজা (কথ্য)'], ['لِفّ', 'ঘোরো, মোড় নাও (কথ্য)'], ['قْرُوب', 'গ্রুপ (কথ্য)'], ['فْلُوس', 'টাকা (কথ্য)'], ['طَفَشْت', 'বিরক্ত/একঘেয়ে লাগল (সৌদি কথ্য)'],
    ['حِلُو', 'সুন্দর, মজার (কথ্য)'], ['حِلْوَة', 'সুন্দর, মজার (কথ্য)'], ['أَحْلَى', 'আরও সুন্দর; কী সুন্দর (কথ্য)'], ['جَزْمَة', 'জুতা (সৌদি কথ্য)'], ['الشَّمْسِيَّة', 'ছাতা (সৌদি কথ্য)'], ['طَاوْلَة', 'টেবিল (কথ্য)'],
    ['مَا عَلِيه', 'অসুবিধা নেই (কথ্য)'], ['عَلِيه', '(مَا عَلِيه = অসুবিধা নেই, কথ্য)'], ['تَمَام', 'ঠিক আছে, পুরোপুরি (কথ্য)'], ['بَعَد', '-ও (সৌদি কথ্য)'], ['الْجَايّ', 'আগামী (কথ্য)'], ['الْجَايَّة', 'আগামী (কথ্য)'],
    ['بِيت', 'বাড়ি (কথ্য উচ্চারণ)'], ['يُوم', 'দিন (কথ্য উচ্চারণ)'], ['كِلّ', 'প্রত্যেক, সব (কথ্য উচ্চারণ)'], ['خِير', 'কল্যাণ, ভালো (কথ্য উচ্চারণ)'], ['شَيّ', 'কিছু (কথ্য)'], ['وِيَّاك', 'তোমাকেও (কথ্য)'], ['وِيَّاكِ', 'তোমাকেও (নারীকে, কথ্য)']
  ];
  const PM = {}; P.forEach(e => (PM[NH(e[0])] = PM[NH(e[0])] || []).push(e));
  let DICT = null, loading = null, GT = null;
  /* হরকতসহ শব্দরূপের তালিকা: আগে এখানে খোঁজা হয়, তাই «ثَمَانِينَ» আর «ثُمَّ» গুলিয়ে যায় না */
  const SFX = t => String(t || '').replace(/\u0640(?=[\u0621-\u064A])/g, '').replace(/ٱ/g, 'ا');
  const load = () => DICT ? Promise.resolve(DICT) : (loading = loading || fetch('data/gloss.json').then(r => r.json()).then(d => (GT = d)).catch(() => {}).then(() => fetch('data/dict.json')).then(r => r.json()).then(d => (DICT = d)).catch(() => (DICT = {})));
  const PRE = ['وال', 'فال', 'بال', 'كال', 'ال', 'لل', 'و', 'ف', 'ب', 'ل', 'ك', 'س'];
  const SUF = ['كما', 'هما', 'كم', 'هم', 'هن', 'نا', 'ها', 'ه', 'ك', 'ي', 'ون', 'ين', 'ان', 'وا', 'ات', 'تم', 'تن', 'ت', 'ا'];
  function cands(n) {
    const out = [n], seen = new Set(out);
    const push = x => { if (x && x.length >= 2 && !seen.has(x)) { seen.add(x); out.push(x); } };
    for (let lvl = 0; lvl < 3; lvl++) {
      const cur = out.slice();
      for (const w of cur) {
        for (const p of PRE) if (w.startsWith(p) && w.length - p.length >= 2) push(p === 'لل' ? w.slice(2) : w.slice(p.length));
        for (const s of SUF) if (w.endsWith(s) && w.length - s.length >= 2) {
          const b = w.slice(0, -s.length); push(b);
          if (b.endsWith('ت')) push(b.slice(0, -1) + 'ة');
          if (s === 'ات') push(b + 'ة');
        }
        if (w.endsWith('ت')) push(w.slice(0, -1) + 'ة');
        if (/^[اتن]/.test(w) && w.length >= 3) push('ي' + w.slice(1));
      }
    }
    return out;
  }
  const sim = (a, b) => { a = HV(a).replace(/^[وف]َ/, '').replace(/^[بلك]ِ/, ''); b = HV(b); let s = 0; for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] === b[i]) s++; else break; return s; };
  const ST = t => String(t || '').replace(/[ًٌٍ]ا?$/, '').replace(/([^\u064B])ا$/, '$1').replace(/[\u064B-\u0650\u0652\u0670\u0640]/g, '').replace(/ٱ/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ت').replace(/[^\u0621-\u064A\u0651]/g, '');
  const fits = (raw, e) => { if (e[2] && e[2] !== 'অতীত' && e[2] !== 'আদেশ' && e[2] !== 'মাসদার') return true; const r = ST(raw), w = ST(e[0]).replace(/^ال/, ''); const r2 = r.replace(/ّ/g, ''), w2 = w.replace(/ّ/g, ''); return r2.includes(w2) || (w2.length > 3 && /^[يأتن]/.test(w2) && r2.includes(w2.slice(1))); };
  function lookup(raw) {
    const n = NH(raw); if (!n) return null;
    if (GT) { const h = GT.W[raw] !== undefined ? GT.W[raw] : GT.W[SFX(raw)]; if (h === -1) return null; if (h !== undefined) return { key: n, exact: true, list: [].concat(h).map(i => [GT.L[i][0], GT.L[i][1], GT.L[i][2] || '']) }; }
    for (const c of cands(n)) {
      const L = (PM[c] || []).concat((DICT && DICT[c]) || []).filter(e => fits(raw, e));
      if (L.length) {
        const imp = /^[ا]/.test(HV(raw).replace(/^[وف][َ]?/, ''));
        const sc = e => sim(raw, e[0]) - (e[2] === 'আদেশ' && !imp ? 3 : 0) + (e[2] === 'বর্তমান' && !imp && c !== n ? 1 : 0);
        let best = L.map((e, i) => [e, i]).sort((x, y) => sc(y[0]) - sc(x[0]) || x[1] - y[1]).map(x => x[0]);
        if (HV(best[0][0]) === HV(raw)) best = best.slice(0, 1);
        const seen = new Set(); return { key: c, exact: c === n, list: best.filter(e => { const k = e[1]; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 2) };
      }
    }
    return null;
  }
  /* শব্দগুলোকে আলাদা করে চাপার উপযোগী করা */
  const SKIP = 'button,.opt,select,textarea,input,.steps,.crumb,.utile,.itile,.lhead,.ubk,.nowr,.exb,.sh,.who,.nm,h3,h4,.kick,.bdi,.gl,.drill,.dcard,[data-nogloss]';
  const AW = /[\u0621-\u064A\u064B-\u065F\u0670]+/g;
  function wrap(root) {
    if (/^#?drill/.test(location.hash.slice(1))) return;
    root.querySelectorAll('.ar,[lang=ar],.passage .snt').forEach(el => {
      if (el.dataset.wd || el.closest(SKIP)) return; el.dataset.wd = '1';
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const ns = []; let t;
      while ((t = tw.nextNode())) if (AW.test(t.nodeValue) && !t.parentNode.closest('.w,' + SKIP)) ns.push(t);
      ns.forEach(t => {
        const f = document.createDocumentFragment(); let last = 0; t.nodeValue.replace(AW, (m, i) => { if (i > last) f.appendChild(document.createTextNode(t.nodeValue.slice(last, i))); const s = document.createElement('span'); s.className = 'w'; s.textContent = m; f.appendChild(s); last = i + m.length; return m; });
        if (last < t.nodeValue.length) f.appendChild(document.createTextNode(t.nodeValue.slice(last)));
        t.parentNode.replaceChild(f, t);
      });
    });
  }
  const app = document.getElementById('app');
  let q = false; new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; wrap(app); }, 0); }).observe(app, { childList: true, subtree: true });
  /* অর্থের ছোট কার্ড */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let pop = null, cur = null;
  function close() { if (pop) { pop.remove(); pop = null; } if (cur) { cur.classList.remove('on', 'lp'); cur = null; } }
  async function show(w, line) {
    close(); cur = w; w.classList.add('on');
    const word = w.textContent;
    const vo = line && line.dataset.g ? { g: line.dataset.g } : {};
    SAY(word, vo);
    await load(); if (cur !== w) return;
    const r = lookup(word);
    const lb = line && line.closest('.line,.bub,.qa,.kcard') && line.closest('.line,.bub,.qa,.kcard').querySelector('.bn,.bn-t');
    const body = r ? r.list.map(e => `<div class="gle">${NH(e[0]) !== NH(word) || !r.exact ? `<span class="ar" lang="ar">${esc(e[0])}</span>` : ''}${e[2] ? `<small>${esc(e[2])}</small>` : ''}<b>${esc(e[1])}</b></div>`).join('')
      : `<div class="gln">এই রূপটি শব্দকোষে পাওয়া যায়নি।</div>${lb ? `<div class="gls"><small>বাক্যের অর্থ</small>${esc(lb.textContent)}</div>` : ''}`;
    pop = document.createElement('div'); pop.className = 'gl'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<div class="glh"><span class="ar" lang="ar">${esc(word)}</span><button class="glb" data-gw aria-label="শব্দটি শুনুন">${typeof IC !== 'undefined' ? IC.spk : '♪'}</button><button class="glb glx" aria-label="বন্ধ">×</button></div>${body}${line ? '<button class="glline">পুরো বাক্য শুনি</button>' : ''}`;
    document.body.appendChild(pop);
    pop.querySelector('.glx').onclick = close;
    pop.querySelector('[data-gw]').onclick = () => SAY(word, vo);
    const lbtn = pop.querySelector('.glline'); if (lbtn) lbtn.onclick = () => { const d = line.dataset; close(); SAY(d.say, { pitch: d.pitch ? +d.pitch : 1, g: d.g }); };
    const rc = w.getBoundingClientRect(), pw = Math.min(300, innerWidth - 20); pop.style.width = pw + 'px';
    let x = rc.left + rc.width / 2 - pw / 2; x = Math.max(10, Math.min(innerWidth - pw - 10, x));
    const ph = pop.offsetHeight || 120; let y = rc.bottom + 8; if (y + ph > innerHeight - 70 && rc.top - ph - 8 > 60) { y = rc.top - ph - 8; pop.classList.add('up'); }
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
  }

  /* লম্বা চাপ: পুরো বাক্যের অর্থ */
  function trOf(el) { if (el.dataset.tr) return el.dataset.tr; const box = el.closest('.line,.bub,.qa,.phc,.qac,.wcard,.vcard,.kcard'); const b = box && box.querySelector('.bn,.bn-t,.wbn'); return b ? b.textContent.trim() : ''; }
  function showLine(el) {
    close(); cur = el; el.classList.add('lp');
    const tr = trOf(el), d = el.dataset;
    pop = document.createElement('div'); pop.className = 'gl gls2'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<div class="glh"><small class="glk">বাক্যের অর্থ</small><button class="glb" data-gl aria-label="বাক্যটি শুনুন">${typeof IC !== 'undefined' ? IC.spk : '♪'}</button><button class="glb glx" aria-label="বন্ধ">×</button></div><div class="ar glsa" lang="ar">${esc(d.say)}</div><div class="glsb">${tr ? esc(tr) : 'এই বাক্যের আলাদা অনুবাদ পাওয়া যায়নি।'}</div>`;
    document.body.appendChild(pop);
    pop.querySelector('.glx').onclick = close;
    pop.querySelector('[data-gl]').onclick = () => SAY(d.say, { pitch: d.pitch ? +d.pitch : 1, g: d.g });
    const rc = el.getBoundingClientRect(), pw = Math.min(360, innerWidth - 20); pop.style.width = pw + 'px';
    const x = Math.max(10, Math.min(innerWidth - pw - 10, rc.left + rc.width / 2 - pw / 2)); const ph = pop.offsetHeight || 160;
    let y = rc.bottom + 8; if (y + ph > innerHeight - 70 && rc.top - ph - 8 > 60) y = rc.top - ph - 8;
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
  }
  let lpT = 0, lpEl = null, lpX = 0, lpY = 0, lpFired = 0;
  const lpTarget = t => { const el = t.closest && t.closest('[data-say]'); return el && !el.matches('button,.spk') && !el.closest('.exb,.opt,button') && app.contains(el) ? el : null; };
  app.addEventListener('pointerdown', e => { const el = lpTarget(e.target); if (!el) return; lpEl = el; lpX = e.clientX; lpY = e.clientY; clearTimeout(lpT); lpT = setTimeout(() => { if (document.body.classList.contains('noar') && !el.classList.contains('peek')) el.classList.add('peek'); lpFired = Date.now(); lpEat = true; showLine(el); }, 520); });
  const lpCancel = () => { clearTimeout(lpT); };
  app.addEventListener('pointerup', lpCancel); app.addEventListener('pointercancel', lpCancel);
  app.addEventListener('pointermove', e => { if (Math.abs(e.clientX - lpX) + Math.abs(e.clientY - lpY) > 12) lpCancel(); });
  app.addEventListener('contextmenu', e => { const el = lpTarget(e.target); if (!el) return; e.preventDefault(); if (Date.now() - lpFired > 900) { clearTimeout(lpT); showLine(el); } });
  let lpEat = false;
  app.addEventListener('click', e => { if (lpEat) { lpEat = false; if (Date.now() - lpFired < 1500) { e.stopPropagation(); e.preventDefault(); } } }, true);
  document.addEventListener('click', e => { if (pop && !e.target.closest('.gl,.w') && Date.now() - lpFired > 700) close(); }, true);
  addEventListener('scroll', () => close(), { passive: true }); addEventListener('hashchange', close);
  window.WGL = { showLine, trOf, show, lookup, load, wrap, close, NH };
})();
