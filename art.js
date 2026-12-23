/* কোডে আঁকা ছবি: প্রতিটি পাঠের বিষয়ের প্রতীক, বইয়ের মলাট ও সংলাপের দৃশ্য */
(function () {
  const P = {
    book: '<path d="M5 11c7-2 13-1 19 3 6-4 12-5 19-3v27c-7-2-13-1-19 3-6-4-12-5-19-3z"/><path d="M24 14v27"/>',
    pen: '<path d="M31 7l10 10-21 21H10V28z"/><path d="M27 11l10 10M10 38l6-6"/>',
    bag: '<rect x="7" y="16" width="34" height="24" rx="5"/><path d="M17 16v-4a3 3 0 013-3h8a3 3 0 013 3v4M7 26h34M21 26v4h6v-4"/>',
    alarm: '<circle cx="24" cy="26" r="13"/><path d="M24 18v9l6 3M8 13l6-5M40 13l-6-5M15 40l-3 4M33 40l3 4"/>',
    brush: '<path d="M15 7c-5 0-9 4-8 10 1 5 4 8 4 14 0 5 2 10 5 10s3-8 5-11c1-1 2-1 3 0 2 3 2 11 5 11s5-5 5-10c0-6 3-9 4-14 1-6-3-10-8-10-3 0-5 2-7 2s-4-2-8-2z"/><path d="M14 14c1-2 3-2 4-2"/>',
    shirt: '<path d="M17 7l-10 6 4 9 5-2v21h16V20l5 2 4-9-10-6c-1 3-4 5-7 5s-6-2-7-5z"/><path d="M24 12v8"/>',
    bed: '<path d="M5 11v28M5 31h38v8M43 31v-5a5 5 0 00-5-5H21v10"/><rect x="9" y="21" width="9" height="7" rx="2"/>',
    pot: '<path d="M8 22h32v12a6 6 0 01-6 6H14a6 6 0 01-6-6z"/><path d="M4 22h4M40 22h4M18 22v-2a6 6 0 0112 0v2"/><path d="M19 13c0-3 2-3 2-6M27 13c0-3 2-3 2-6"/>',
    plate: '<circle cx="25" cy="26" r="11"/><circle cx="25" cy="26" r="6"/><path d="M6 13v8a3 3 0 006 0v-8M9 21v19M43 13v27M43 13c-4 2-5 7-5 12h5"/>',
    meet: '<circle cx="15" cy="14" r="5"/><circle cx="33" cy="14" r="5"/><path d="M5 40v-6a10 10 0 0120 0v6M23 40v-6a10 10 0 0120 0v6"/>',
    guest: '<path d="M5 22L24 7l19 15"/><path d="M9 19v21h30V19"/><path d="M20 40V28h8v12"/><circle cx="26" cy="34" r=".6"/>',
    phone: '<path d="M14 6h6l3 9-4 3a22 22 0 0011 11l3-4 9 3v6a4 4 0 01-4 4C20 38 10 28 10 10a4 4 0 014-4z"/>',
    key: '<circle cx="15" cy="24" r="8"/><circle cx="15" cy="24" r="2"/><path d="M23 24h20M37 24v7M42 24v5"/>',
    bus: '<rect x="9" y="7" width="30" height="29" rx="5"/><path d="M9 22h30M14 36v5M34 36v5M15 12h18"/><circle cx="16" cy="29" r="2"/><circle cx="32" cy="29" r="2"/>',
    sign: '<path d="M24 6v36M16 42h16"/><path d="M24 10h14l4 4-4 4H24M24 22H10l-4 4 4 4h14"/>',
    board: '<rect x="5" y="8" width="38" height="24" rx="3"/><path d="M14 41l6-9M34 41l-6-9M11 16h12M11 23h20"/>',
    shelf: '<path d="M5 41h38"/><rect x="8" y="12" width="7" height="29" rx="1"/><rect x="17" y="8" width="7" height="33" rx="1"/><path d="M27 15l7-2 7 26-7 2z"/>',
    exam: '<path d="M11 5h19l8 8v30H11z"/><path d="M30 5v8h8M17 25l4 4 8-9M17 36h15"/>',
    apple: '<path d="M24 17c-6-4-16-2-16 10 0 10 7 15 11 15 2 0 3-1 5-1s3 1 5 1c4 0 11-5 11-15 0-12-10-14-16-10z"/><path d="M24 17c0-5 2-9 7-11"/>',
    hanger: '<path d="M24 17v-3a4 4 0 114-4"/><path d="M24 17L5 33a2 2 0 001 3h36a2 2 0 001-3z"/>',
    coins: '<ellipse cx="24" cy="11" rx="13" ry="5"/><path d="M11 11v8c0 3 6 5 13 5s13-2 13-5v-8M11 19v8c0 3 6 5 13 5s13-2 13-5v-8M11 27v8c0 3 6 5 13 5s13-2 13-5v-8"/>',
    tap: '<path d="M5 13h19a7 7 0 017 7v2h-7v-2H5z"/><path d="M11 13V8h7v5"/><path d="M27 29c-3 4-4 6-4 8a4 4 0 008 0c0-2-1-4-4-8z"/>',
    mosque: '<path d="M14 41V25a10 10 0 0120 0v16"/><path d="M24 15V8M8 41V17M40 41V17M4 41h40M20 41v-7a4 4 0 018 0v7M6 17h4M38 17h4"/>',
    quran: '<path d="M8 41l16-13 16 13"/><path d="M7 15c7-3 13-2 17 2 4-4 10-5 17-2v12c-7-3-13-2-17 2-4-4-10-5-17-2z"/><path d="M24 17v12"/>',
    case: '<rect x="5" y="15" width="38" height="25" rx="4"/><path d="M18 15v-4a2 2 0 012-2h8a2 2 0 012 2v4M5 26h38M22 26v4h4v-4"/>',
    pc: '<rect x="5" y="7" width="38" height="25" rx="3"/><path d="M17 41h14M24 32v9M11 13h12"/>',
    mobile: '<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 38h6M19 10h10"/>',
    steth: '<path d="M11 6v10a8 8 0 0016 0V6M8 6h6M24 6h6"/><path d="M19 24v6a8 8 0 0016 0v-4"/><circle cx="35" cy="22" r="4"/>',
    pill: '<g transform="rotate(-35 24 24)"><rect x="5" y="17" width="38" height="14" rx="7"/><path d="M24 17v14"/></g>',
    heart: '<path d="M24 41S6 30 6 17a9 9 0 0118-3 9 9 0 0118 3c0 13-18 24-18 24z"/><path d="M15 18a4 4 0 014-4"/>',
    test: '<rect x="10" y="8" width="28" height="35" rx="3"/><path d="M18 8V4h12v4M16 23l4 4 8-8M16 35h16"/>',
    review: '<path d="M7 24a17 17 0 0129-12l3 3"/><path d="M40 6v9h-9"/><path d="M41 24a17 17 0 01-29 12l-3-3"/><path d="M8 42v-9h9"/>'
  };
  const BY = { 0: 'book', 1: 'pen', 2: 'bag', 4: 'alarm', 5: 'brush', 6: 'shirt', 8: 'bed', 9: 'pot', 10: 'plate', 13: 'meet', 14: 'guest', 15: 'phone', 17: 'key', 18: 'bus', 19: 'sign', 22: 'board', 23: 'shelf', 24: 'exam', 26: 'apple', 27: 'hanger', 28: 'coins', 31: 'tap', 32: 'mosque', 33: 'quran', 35: 'case', 36: 'pc', 37: 'mobile', 39: 'steth', 40: 'pill', 41: 'heart' };
  const svg = (k, w) => `<svg viewBox="0 0 48 48" width="${w || 48}" height="${w || 48}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || P.book}</svg>`;
  const keyOfItem = (n, kind) => BY[n] || (kind === 'test' ? 'test' : kind === 'review' ? 'review' : 'book');

  /* ইউনিটের দৃশ্য (২০০×১২০) */
  const U = [
    /* ১ আমার সামগ্রী: পড়ার টেবিল, বই, কলমদানি, ব্যাগ */
    '<rect width="200" height="120" fill="#EAF4F0"/><rect x="18" y="16" width="44" height="34" rx="4" fill="#fff" stroke="#2E6B5E" stroke-width="2"/><path d="M40 16v34M18 33h44" stroke="#2E6B5E" stroke-width="2"/><circle cx="160" cy="28" r="12" fill="#fff" stroke="#2E6B5E" stroke-width="2"/><path d="M160 21v7l5 3" stroke="#2E6B5E" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="10" y="78" width="150" height="8" rx="3" fill="#B8875A"/><path d="M20 86v30M150 86v30" stroke="#8E6440" stroke-width="5"/><path d="M46 76c10-4 20-4 30 0 10-4 20-4 30 0v-22c-10-4-20-4-30 0-10-4-20-4-30 0z" fill="#fff" stroke="#3F6E94" stroke-width="2"/><path d="M76 54v22" stroke="#3F6E94" stroke-width="2"/><path d="M52 61h18M52 67h14M82 61h18M82 67h14" stroke="#9fb3c7" stroke-width="2"/><rect x="124" y="58" width="16" height="20" rx="3" fill="#C8A24A"/><path d="M128 58l-3-14M133 58v-16M137 58l4-13" stroke="#2E6B5E" stroke-width="3" stroke-linecap="round"/><rect x="160" y="70" width="34" height="44" rx="8" fill="#3F6E94"/><path d="M168 70v-5a4 4 0 014-4h10a4 4 0 014 4v5M160 88h34" stroke="#2b5070" stroke-width="3" fill="none"/>',
    /* ২ আমার দিন: সূর্যোদয়, পাহাড়, অ্যালার্ম ঘড়ি */
    '<defs><linearGradient id="u2s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3f3"/><stop offset="1" stop-color="#fdebc3"/></linearGradient></defs><rect width="200" height="120" fill="url(#u2s)"/><circle cx="120" cy="78" r="26" fill="#F2B544"/><path d="M120 40v-12M92 52l-8-8M148 52l8-8M84 78H72M168 78h-12" stroke="#F2B544" stroke-width="4" stroke-linecap="round"/><path d="M0 86c30-16 60-16 90 0s70 14 110-4v38H0z" fill="#7FB49A"/><path d="M0 100c40-12 80-10 120 2s60 6 80 0v18H0z" fill="#2E6B5E"/><circle cx="44" cy="62" r="22" fill="#fff" stroke="#3F6E94" stroke-width="4"/><path d="M44 50v13l8 5" stroke="#3F6E94" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M26 42l8-7M62 42l-8-7" stroke="#3F6E94" stroke-width="5" stroke-linecap="round"/><path d="M32 84l-4 6M56 84l4 6" stroke="#3F6E94" stroke-width="4" stroke-linecap="round"/>',
    /* ৩ আমার ঘর: বাড়ি, গাছ */
    '<rect width="200" height="120" fill="#E4EEF7"/><circle cx="170" cy="24" r="10" fill="#F2B544"/><path d="M0 100h200v20H0z" fill="#9CC49E"/><path d="M56 52l44-34 44 34z" fill="#A8553A"/><rect x="64" y="50" width="72" height="52" fill="#FBF6E9" stroke="#8a6a1f" stroke-width="2"/><rect x="92" y="70" width="16" height="32" rx="2" fill="#8E6440"/><circle cx="104" cy="87" r="1.6" fill="#F2B544"/><rect x="70" y="60" width="16" height="14" rx="2" fill="#bfe0f2" stroke="#8a6a1f" stroke-width="2"/><rect x="114" y="60" width="16" height="14" rx="2" fill="#bfe0f2" stroke="#8a6a1f" stroke-width="2"/><path d="M78 60v14M122 60v14" stroke="#8a6a1f" stroke-width="1.5"/><rect x="122" y="26" width="8" height="16" fill="#8a6a1f"/><rect x="164" y="70" width="6" height="32" fill="#8E6440"/><circle cx="167" cy="62" r="18" fill="#4E7A3A"/><circle cx="30" cy="80" r="12" fill="#6E9E58"/><rect x="28" y="88" width="4" height="14" fill="#8E6440"/>',
    /* ৪ আমার পরিবার: চারজন, বাড়ির আভাস */
    '<rect width="200" height="120" fill="#F3EAF4"/><path d="M60 50l40-30 40 30v60H60z" fill="#fff" opacity=".7"/><path d="M0 108h200v12H0z" fill="#d9c7dc"/><path d="M100 18c-6-6-16-2-16 6 0 8 16 16 16 16s16-8 16-16c0-8-10-12-16-6z" fill="#C9734F"/><circle cx="52" cy="54" r="10" fill="#F1C9A5"/><path d="M42 50a10 10 0 0120 0z" fill="#5a4636"/><path d="M36 108V82a16 16 0 0132 0v26z" fill="#3F6E94"/><path d="M90 46a11 11 0 0122 0v14H90z" fill="#7A4E7E"/><circle cx="101" cy="54" r="8" fill="#F1C9A5"/><path d="M84 108V80a17 17 0 0134 0v28z" fill="#7A4E7E"/><circle cx="140" cy="70" r="8" fill="#F1C9A5"/><path d="M132 67a8 8 0 0116 0z" fill="#5a4636"/><path d="M128 108V90a12 12 0 0124 0v18z" fill="#2E6B5E"/><circle cx="168" cy="78" r="7" fill="#F1C9A5"/><path d="M161 76a7 7 0 0114 0z" fill="#5a4636"/><path d="M158 108V96a10 10 0 0120 0v12z" fill="#C8A24A"/>',
    /* ৫ পথে: রাস্তা, বাস, পথনির্দেশক, সিগন্যাল */
    '<rect width="200" height="120" fill="#E4EEF7"/><path d="M0 74h200v46H0z" fill="#8d9a9f"/><path d="M0 74h200v4H0z" fill="#c2cbce"/><path d="M8 98h24M48 98h24M88 98h24M128 98h24M168 98h24" stroke="#fff" stroke-width="4"/><rect x="40" y="44" width="80" height="40" rx="8" fill="#C8A24A"/><rect x="48" y="52" width="16" height="12" rx="2" fill="#dff1fb"/><rect x="70" y="52" width="16" height="12" rx="2" fill="#dff1fb"/><rect x="92" y="52" width="16" height="12" rx="2" fill="#dff1fb"/><rect x="112" y="52" width="6" height="22" rx="2" fill="#dff1fb"/><circle cx="58" cy="86" r="7" fill="#333"/><circle cx="102" cy="86" r="7" fill="#333"/><path d="M40 72h80" stroke="#a5822f" stroke-width="3"/><path d="M156 30v50" stroke="#5a6468" stroke-width="4"/><path d="M156 34h26l6 6-6 6h-26zM156 50h-22l-6 6 6 6h22z" fill="#2E6B5E"/><rect x="14" y="26" width="14" height="34" rx="4" fill="#333"/><circle cx="21" cy="33" r="4" fill="#e05a4f"/><circle cx="21" cy="43" r="4" fill="#F2B544"/><circle cx="21" cy="53" r="4" fill="#4caf50"/><path d="M21 60v18" stroke="#333" stroke-width="3"/>',
    /* ৬ বিশ্ববিদ্যালয়ে: স্তম্ভওয়ালা ভবন, বই */
    '<rect width="200" height="120" fill="#FBF6E9"/><path d="M0 104h200v16H0z" fill="#d9cfb8"/><path d="M40 40l60-24 60 24z" fill="#A8553A"/><rect x="44" y="40" width="112" height="8" fill="#e8dcc0"/><path d="M54 48v44M74 48v44M94 48v44M114 48v44M134 48v44M150 48v44" stroke="#fff" stroke-width="9"/><path d="M54 48v44M74 48v44M94 48v44M114 48v44M134 48v44M150 48v44" stroke="#d8ccb0" stroke-width="1"/><rect x="40" y="92" width="120" height="6" fill="#e8dcc0"/><rect x="34" y="98" width="132" height="6" fill="#d8ccb0"/><circle cx="100" cy="31" r="5" fill="#FBF6E9"/><rect x="168" y="76" width="22" height="7" rx="1" fill="#2E6B5E"/><rect x="170" y="69" width="20" height="7" rx="1" fill="#3F6E94"/><rect x="167" y="62" width="21" height="7" rx="1" fill="#C8A24A"/><circle cx="18" cy="70" r="14" fill="#4E7A3A"/><rect x="16" y="78" width="4" height="26" fill="#8E6440"/>',
    /* ৭ বাজারে: ডোরাকাটা ছাউনির দোকান, ফলের ঝুড়ি */
    '<rect width="200" height="120" fill="#EAF4F0"/><path d="M0 104h200v16H0z" fill="#c9b99a"/><path d="M30 20h140l10 22H20z" fill="#fff"/><path d="M30 20h20l-4 22H20zM70 20h20l-2 22H66zM110 20h20l2 22h-20zM150 20h20l10 22h-26z" fill="#C9734F"/><path d="M20 42c0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0 0 6 13 6 13 0" fill="#C9734F"/><path d="M28 48v56M172 48v56" stroke="#8E6440" stroke-width="5"/><rect x="34" y="78" width="132" height="26" rx="3" fill="#B8875A"/><path d="M34 90h132" stroke="#8E6440" stroke-width="2"/><circle cx="48" cy="74" r="7" fill="#F29E38"/><circle cx="60" cy="72" r="7" fill="#F29E38"/><circle cx="54" cy="66" r="7" fill="#F5B04f"/><circle cx="88" cy="74" r="7" fill="#d9443a"/><circle cx="100" cy="73" r="7" fill="#d9443a"/><circle cx="94" cy="66" r="7" fill="#e85b50"/><path d="M126 76c6 6 22 6 28-6" stroke="#F2C744" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M128 70c6 6 20 6 26-4" stroke="#F5D25a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 60l3-4M100 60l-2-4" stroke="#4E7A3A" stroke-width="2"/>',
    /* ৮ মসজিদে: গম্বুজ, মিনার, চাঁদ-তারা */
    '<defs><linearGradient id="u8s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4f6e"/><stop offset="1" stop-color="#8fb0c9"/></linearGradient></defs><rect width="200" height="120" fill="url(#u8s)"/><path d="M160 18a10 10 0 1010 14 8 8 0 01-10-14z" fill="#F7E3A1"/><circle cx="30" cy="20" r="1.6" fill="#fff"/><circle cx="60" cy="12" r="1.2" fill="#fff"/><circle cx="120" cy="18" r="1.4" fill="#fff"/><circle cx="182" cy="50" r="1.2" fill="#fff"/><path d="M0 104h200v16H0z" fill="#2E6B5E"/><path d="M68 66a32 32 0 0164 0z" fill="#C8A24A"/><path d="M100 34v-8" stroke="#C8A24A" stroke-width="3"/><circle cx="100" cy="24" r="3" fill="#F7E3A1"/><rect x="62" y="64" width="76" height="40" fill="#FBF6E9"/><path d="M92 104V86a8 8 0 0116 0v18z" fill="#2E6B5E"/><path d="M72 76a5 5 0 0110 0v8H72zM118 76a5 5 0 0110 0v8h-10z" fill="#2E6B5E"/><rect x="36" y="40" width="12" height="64" fill="#FBF6E9"/><path d="M34 40h16l-8-14z" fill="#C8A24A"/><rect x="34" y="58" width="16" height="4" fill="#C8A24A"/><rect x="152" y="40" width="12" height="64" fill="#FBF6E9"/><path d="M150 40h16l-8-14z" fill="#C8A24A"/><rect x="150" y="58" width="16" height="4" fill="#C8A24A"/>',
    /* ৯ কাজ ও প্রযুক্তি: ল্যাপটপ, ফোন, গাছ */
    '<rect width="200" height="120" fill="#E9ECF4"/><rect x="0" y="88" width="200" height="32" fill="#B8875A"/><rect x="40" y="26" width="88" height="56" rx="5" fill="#33415c"/><rect x="45" y="31" width="78" height="46" rx="2" fill="#dff1fb"/><text x="84" y="64" font-size="26" text-anchor="middle" fill="#2E6B5E" font-family="serif">ع</text><path d="M30 82h108l-6 8H36z" fill="#8a96a8"/><rect x="146" y="50" width="22" height="38" rx="4" fill="#33415c"/><rect x="149" y="55" width="16" height="26" rx="1" fill="#C8A24A" opacity=".8"/><path d="M178 88v-14h14v14z" fill="#C9734F"/><path d="M185 74c0-8-8-12-10-18 6 2 10 8 10 18 0-10 4-16 10-18-2 6-10 10-10 18z" fill="#4E7A3A"/><rect x="8" y="60" width="26" height="28" rx="3" fill="#8E3B46"/><path d="M15 60v-4h12v4M8 72h26" stroke="#6e2c35" stroke-width="2.5" fill="none"/>',
    /* ১০ স্বাস্থ্য ও অনুভূতি: হৃদয়, ওষুধের বাক্স, স্টেথোস্কোপ */
    '<rect width="200" height="120" fill="#FBEDEA"/><path d="M0 104h200v16H0z" fill="#efd3cc"/><path d="M58 92S20 70 20 46a16 16 0 0138-8 16 16 0 0138 8c0 24-38 46-38 46z" fill="#e05a4f"/><path d="M38 44a8 8 0 018-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="106" y="54" width="60" height="46" rx="6" fill="#fff" stroke="#8E3B46" stroke-width="3"/><path d="M126 54v-6h20v6" stroke="#8E3B46" stroke-width="3" fill="none"/><path d="M144 66a10 10 0 1 0 0 18 8 8 0 1 1 0-18z" fill="#2E6B5E"/><path d="M174 20v18a10 10 0 01-20 0V20M150 20h8M170 20h8" stroke="#3F6E94" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M164 48v10a10 10 0 0020 0v-6" stroke="#3F6E94" stroke-width="3" fill="none"/><circle cx="184" cy="48" r="4" fill="#3F6E94"/>'
  ];

  /* প্রতিটি অংশের প্রতীক */
  const SI = {
    goals: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/><path d="M36 12l6-6M36 6v6h6"/>',
    remember: '<path d="M7 24a17 17 0 0129-12l3 3"/><path d="M40 6v9h-9"/><circle cx="24" cy="26" r="7"/><path d="M24 22v4l3 2"/>',
    know: '<path d="M3 24s8-14 21-14 21 14 21 14-8 14-21 14S3 24 3 24z"/><circle cx="24" cy="24" r="6"/>',
    do: '<path d="M16 26V10a3 3 0 016 0v12M22 20v-4a3 3 0 016 0v6M28 20a3 3 0 016 0v4M34 22a3 3 0 016 0v8c0 8-6 13-13 13h-3c-5 0-8-3-11-7l-6-8a3 3 0 015-4l4 4"/>',
    qa: '<path d="M6 10h24v16H16l-6 5v-5H6z"/><path d="M34 18h8v15h-4v5l-6-5H22v-3"/><path d="M15 15a3 3 0 115 2c-1 1-2 1-2 3M18 23v.5"/>',
    cmd: '<path d="M6 20v8h6l14 10V10L12 20z"/><path d="M33 17a9 9 0 010 14M38 12a16 16 0 010 24"/>',
    req: '<path d="M24 41S6 30 6 18a9 9 0 0118-3 9 9 0 0118 3c0 12-18 23-18 23z"/><path d="M17 22h14M24 15v14"/>',
    dlg: '<path d="M5 9h24v15H15l-6 5v-5H5z"/><path d="M33 17h10v15h-4v5l-6-5H21v-4"/>',
    read: '<path d="M5 11c7-2 13-1 19 3 6-4 12-5 19-3v27c-7-2-13-1-19 3-6-4-12-5-19-3z"/><path d="M24 14v27M10 18c3 0 6 1 9 2M10 25c3 0 6 1 9 2M29 20c3-1 6-2 9-2M29 27c3-1 6-2 9-2"/>',
    rule: '<path d="M8 8h13v6a3 3 0 006 0V8h13v13h-6a3 3 0 000 6h6v13H27v-6a3 3 0 00-6 0v6H8V27h6a3 3 0 000-6H8z"/>',
    rules: '<path d="M8 8h13v6a3 3 0 006 0V8h13v13h-6a3 3 0 000 6h6v13H27v-6a3 3 0 00-6 0v6H8V27h6a3 3 0 000-6H8z"/>',
    vocab: '<rect x="5" y="10" width="22" height="28" rx="3"/><rect x="21" y="6" width="22" height="28" rx="3"/><path d="M27 15h10M27 21h10M27 27h6"/>',
    words: '<rect x="5" y="10" width="22" height="28" rx="3"/><rect x="21" y="6" width="22" height="28" rx="3"/><path d="M27 15h10M27 21h10M27 27h6"/>',
    ex: '<rect x="8" y="6" width="26" height="36" rx="3"/><path d="M14 16h14M14 23h10"/><path d="M40 20L26 34l-5 1 1-5 14-14z"/>',
    write: '<path d="M31 7l10 10-21 21H10V28z"/><path d="M27 11l10 10M6 43h36"/>',
    apply: '<path d="M24 4c8 6 11 14 9 24l-4 6H19l-4-6c-2-10 1-18 9-24z"/><circle cx="24" cy="18" r="4"/><path d="M15 28l-6 6 2 6 8-4M33 28l6 6-2 6-8-4M21 40l3 5 3-5"/>',
    self: '<path d="M24 5l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"/>',
    ans: '<rect x="10" y="8" width="28" height="35" rx="3"/><path d="M18 8V4h12v4M16 23l4 4 8-8M16 35h16"/>',
    extra: '<path d="M5 9h24v15H15l-6 5v-5H5z"/><path d="M38 6v12M32 12h12"/><path d="M29 22h14v13h-4v5l-6-5h-8"/>',
    drill: '<rect x="17" y="4" width="14" height="24" rx="7"/><path d="M10 22a14 14 0 0028 0M24 36v7M17 43h14"/>'
  };

  /* সংলাপের চরিত্র: ভূমিকা অনুযায়ী আঁকা মানুষ */
  const SK = '#F1C7A0', SK2 = '#E2B08A';
  let pid = 0;
  const strip = t => String(t || '').replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/:$/, '').trim();
  const ROLES = [
    [/^الطلاب/, { group: 1 }],
    [/الطبيبة/, { bg: '#DCEBF3', hijab: '#3F6E94', coat: 1, steth: 1 }],
    [/الطبيب/, { bg: '#DCEBF3', hair: '#2b211c', beard: '#2b211c', coat: 1, steth: 1 }],
    [/الصيدلي/, { bg: '#E3F1E6', hair: '#3a2a20', coat: 1, cross: 1, glasses: 1 }],
    [/الجدة/, { bg: '#EFE6F3', hijab: '#8E8A99', glasses: 1, old: 1 }],
    [/الجد/, { bg: '#F3EBDD', hair: '#e9e6e0', beard: '#f3f1ec', long: 1, kufi: '#ffffff', glasses: 1, shirt: '#8A6A1F' }],
    [/الشيخ/, { bg: '#F3EBDD', beard: '#f3f1ec', long: 1, turban: 1, shirt: '#e9e2d0' }],
    [/^الام$|^امي/, { bg: '#E3F1EC', hijab: '#2E6B5E' }],
    [/الخالة|العمة/, { bg: '#F4E4E6', hijab: '#8E3B46' }],
    [/الجارة|البائعة|الموظفة|المعلمة|الصيدلانية/, { bg: '#F4ECDC', hijab: '#B08A2E' }],
    [/الاب/, { bg: '#E2EAF2', hair: '#2b211c', beard: '#2b211c', shirt: '#3F6E94' }],
    [/الاستاذ/, { bg: '#E6E9F0', hair: '#2b211c', beard: '#3a2a20', glasses: 1, suit: '#56607E' }],
    [/المدير/, { bg: '#E6E9F0', hair: '#4a3a30', suit: '#26344a', tie: '#A8553A' }],
    [/المحاسب/, { bg: '#EAF0E6', hair: '#2b211c', glasses: 1, shirt: '#ffffff', tie: '#4E7A3A' }],
    [/الامين/, { bg: '#EAEFF2', hair: '#2b211c', beard: '#2b211c', glasses: 1, shirt: '#2F7C8A' }],
    [/البائع/, { bg: '#F6E8DA', hair: '#2b211c', beard: '#2b211c', shirt: '#A8553A', apron: 1, cap: '#8A6A1F' }],
    [/السائق/, { bg: '#E8EEF0', hair: '#2b211c', shirt: '#56607E', cap: '#2E6B5E' }],
    [/الحارس/, { bg: '#E6E9F0', hair: '#2b211c', beard: '#2b211c', shirt: '#26344a', cap: '#26344a', badge: 1 }],
    [/الرجل|الجار/, { bg: '#F2EAE0', hair: '#2b211c', beard: '#2b211c', kufi: '#ffffff', shirt: '#7A6A55' }],
    [/مريم/, { bg: '#F7E6EE', hijab: '#B4567A' }],
    [/زينب/, { bg: '#EFE6F3', hijab: '#7A4E7E' }],
    [/حمزة/, { bg: '#FBF0D6', hair: '#3a2a20', shirt: '#E0A21C', kid: 1 }],
    [/احمد/, { bg: '#E3F1EC', hair: '#2b211c', shirt: '#2E6B5E' }],
    [/يوسف/, { bg: '#E2EAF2', hair: '#3a2a20', shirt: '#3F6E94' }],
    [/عمر/, { bg: '#F6E8DA', hair: '#2b211c', shirt: '#C2702E' }],
    [/خالد/, { bg: '#EAF0E6', hair: '#2b211c', shirt: '#4E7A3A' }],
    [/سليم/, { bg: '#E2EAF2', hair: '#4a3a30', shirt: '#dfe9f3', tie: '#3F6E94' }],
    [/كريم/, { bg: '#F2E6E9', hair: '#2b211c', shirt: '#8E3B46' }]
  ];
  const roleOf = (nm, g) => { const t = strip(nm); for (const [re, o] of ROLES) if (re.test(t)) return o; return g === 'f' ? { bg: '#F4ECDC', hijab: '#6B5B2E' } : { bg: '#ECEDEA', hair: '#2b211c', shirt: '#56607E' }; };
  function drawPerson(o, dx = 0, sc = 1) {
    const hy = o.kid ? 28 : 26, hr = o.kid ? 10.5 : 10.5;
    let b = '';
    const bodyC = o.coat ? '#ffffff' : o.suit || o.hijab || o.shirt || '#56607E';
    // শরীর
    b += `<path d="M10 66c0-14 9.5-21 22-21s22 7 22 21z" fill="${bodyC}" ${o.coat ? 'stroke="#c9d1d6" stroke-width="1"' : ''}/>`;
    if (o.coat) b += `<path d="M26 45l6 9 6-9" fill="${o.hijab ? o.hijab : '#9EC3DE'}"/><path d="M32 54v12" stroke="#c9d1d6" stroke-width="1"/>`;
    if (o.suit || o.tie) b += `<path d="M26.5 45l5.5 8 5.5-8z" fill="${o.suit ? '#ffffff' : (o.shirt || '#fff')}"/><path d="M31 47h2l1.4 9-2.4 3-2.4-3z" fill="${o.tie || '#A8553A'}"/>`;
    if (o.suit) b += `<path d="M26.5 45l3 10M37.5 45l-3 10" stroke="#0f1824" stroke-width="1" opacity=".5"/>`;
    if (o.apron) b += `<path d="M22 50h20v16H22z" fill="#F4EEDF"/><path d="M24 50l2-5M40 50l-2-5" stroke="#F4EEDF" stroke-width="2"/><path d="M27 56h10" stroke="#C8A24A" stroke-width="1.5"/>`;
    if (o.steth) b += `<path d="M27 46c-2 6 0 10 5 10s7-4 5-10" fill="none" stroke="#3a4650" stroke-width="1.6"/><circle cx="32" cy="57" r="2.4" fill="#8a96a0"/>`;
    if (o.cross) b += `<rect x="38" y="51" width="7" height="7" rx="1.5" fill="#2E8B57"/><path d="M41.5 52.5v4M39.5 54.5h4" stroke="#fff" stroke-width="1.4"/>`;
    if (o.badge) b += `<path d="M40 50l3 1v3c0 2-1.5 3-3 3.5-1.5-.5-3-1.5-3-3.5v-3z" fill="#C8A24A"/>`;
    // ঘাড় ও মাথা
    if (o.hijab) {
      b += `<path d="M18 ${hy + 2}c0-10 6.3-15.5 14-15.5S46 ${hy - 8} 46 ${hy + 2}c0 9-4 14-6 18H24c-2-4-6-9-6-18z" fill="${o.hijab}"/>`;
      b += `<ellipse cx="32" cy="${hy + 1}" rx="8.6" ry="10" fill="${SK}"/>`;
      b += `<path d="M23.4 ${hy - 3}c2-5 5-7 8.6-7s6.6 2 8.6 7c-3-2-6-3-8.6-3s-5.6 1-8.6 3z" fill="${o.hijab}" opacity=".85"/>`;
    } else {
      b += `<rect x="28" y="${hy + 7}" width="8" height="8" rx="3" fill="${SK2}"/>`;
      b += `<circle cx="${32 - hr}" cy="${hy + 1}" r="2.2" fill="${SK2}"/><circle cx="${32 + hr}" cy="${hy + 1}" r="2.2" fill="${SK2}"/>`;
      b += `<circle cx="32" cy="${hy}" r="${hr}" fill="${SK}"/>`;
      if (o.hair && !o.turban) b += `<path d="M21.4 ${hy + 1}c-.6-8 4-12.5 10.6-12.5S43.2 ${hy - 7} 42.6 ${hy + 1}c-1.2-4-3-6-5-6.6-3 1.6-8 2-12.6.6-2 1.2-3.2 3.4-3.6 6z" fill="${o.hair}"/>`;
    }
    // চোখ, ভ্রু, হাসি
    const ey = hy + 1;
    b += `<circle cx="28.2" cy="${ey}" r="1.25" fill="#2a1f19"/><circle cx="35.8" cy="${ey}" r="1.25" fill="#2a1f19"/>`;
    b += `<path d="M26.6 ${ey - 2.8}h3.2M34.2 ${ey - 2.8}h3.2" stroke="${o.old || (o.beard && o.long) ? '#9a948a' : '#3a2a20'}" stroke-width="1" stroke-linecap="round"/>`;
    b += `<circle cx="26.6" cy="${ey + 3}" r="1.4" fill="#f2a08c" opacity=".45"/><circle cx="37.4" cy="${ey + 3}" r="1.4" fill="#f2a08c" opacity=".45"/>`;
    if (o.beard) b += o.long
      ? `<path d="M21.6 ${hy + 1}c0 13 4 20 10.4 20S42.4 ${hy + 14} 42.4 ${hy + 1}c-1.6 4-5 6-10.4 6S23.2 ${hy + 5} 21.6 ${hy + 1}z" fill="${o.beard}" stroke="#d8d3c8" stroke-width=".6"/>`
      : `<path d="M21.8 ${hy + 1}c0 8 4 12.4 10.2 12.4S42.2 ${hy + 9} 42.2 ${hy + 1}c-1.4 3.6-4.6 5.4-10.2 5.4S23.2 ${hy + 4.6} 21.8 ${hy + 1}z" fill="${o.beard}"/>`;
    b += `<path d="M29.2 ${ey + 4.2}q2.8 2.4 5.6 0" fill="none" stroke="${o.beard && !o.long ? '#f6e3d3' : '#9a4a3a'}" stroke-width="1.2" stroke-linecap="round"/>`;
    if (o.glasses) b += `<g fill="none" stroke="#33404a" stroke-width="1"><circle cx="28.2" cy="${ey}" r="3"/><circle cx="35.8" cy="${ey}" r="3"/><path d="M31.2 ${ey}h1.6"/></g>`;
    // টুপি
    if (o.kufi) b += `<path d="M22 ${hy - 3}c0-5.6 4.4-8.4 10-8.4s10 2.8 10 8.4z" fill="${o.kufi}" stroke="#d6d0c4" stroke-width=".8"/><path d="M24 ${hy - 5}h16" stroke="#d6d0c4" stroke-width=".6" stroke-dasharray="1 1.4"/>`;
    if (o.turban) b += `<path d="M20.6 ${hy - 1}c0-8 5-11.4 11.4-11.4S43.4 ${hy - 9} 43.4 ${hy - 1}z" fill="#ffffff" stroke="#d6d0c4" stroke-width=".8"/><path d="M21.4 ${hy - 4}c6-3 15-3 21 0M22.6 ${hy - 7}c5-2.6 13-2.6 18.8 0" fill="none" stroke="#d6d0c4" stroke-width=".8"/>`;
    if (o.cap) b += `<path d="M21.4 ${hy - 2}c0-6.6 4.6-10 10.6-10s10.6 3.4 10.6 10z" fill="${o.cap}"/><path d="M31 ${hy - 2.4}h16c-.6 2-2.4 3-5 3H31z" fill="${o.cap}" opacity=".85"/>`;
    return `<g transform="translate(${dx} 0) ${sc !== 1 ? `translate(32 64) scale(${sc}) translate(-32 -64)` : ''}">${b}</g>`;
  }
  function personSVG(nm, g, w) {
    const o = roleOf(nm, g), id = 'pc' + (++pid);
    const inner = o.group
      ? drawPerson({ hair: '#2b211c', shirt: '#3F6E94' }, -11, .8) + drawPerson({ hair: '#3a2a20', shirt: '#C2702E' }, 11, .8) + drawPerson({ hair: '#2b211c', shirt: '#2E6B5E' }, 0, .9)
      : drawPerson(o);
    return `<svg class="pav" viewBox="0 0 64 64" width="${w || 56}" height="${w || 56}" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="32" cy="32" r="31"/></clipPath></defs><circle cx="32" cy="32" r="31" fill="${o.group ? '#E6EEF3' : o.bg}"/><g clip-path="url(#${id})">${inner}</g></svg>`;
  }
  window.ART = {
    person: personSVG,
    sec: (k, w) => `<svg viewBox="0 0 48 48" width="${w || 26}" height="${w || 26}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SI[k] || SI.read}</svg>`,
    ucover: (ui, ar, label) => `<span class="ubk"><svg class="usc" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${U[ui] || U[0]}</svg><span class="uband"><span class="un">${label}</span><span class="ar" lang="ar">${ar}</span></span></span>`,
    unit: ui => `<svg class="usc" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${U[ui] || U[0]}</svg>`,
    icon: (n, kind, w) => svg(keyOfItem(n, kind), w),
    /* বইয়ের মলাট: ডানদিকে বাঁধাই (আরবি বইয়ের মতো), ভেতরে পাতা */
    cover: (n, kind, ar, label) => `<span class="bk" aria-hidden="true"><span class="pg"></span><span class="cv"><span class="cvi">${svg(keyOfItem(n, kind), 40)}</span><span class="plate ar" lang="ar">${ar}</span><span class="cvn">${label}</span></span></span>`,
    /* সংলাপের দৃশ্য: বিষয়ের ছবি আর চরিত্রেরা পাশাপাশি */
    scene: (n, kind, people, cap) => `<div class="scene"><div class="scr"><span class="sci">${svg(keyOfItem(n, kind), 40)}</span><div class="scp">${people}</div></div>${cap ? `<div class="scc">${cap}</div>` : ''}</div>`
  };
})();
