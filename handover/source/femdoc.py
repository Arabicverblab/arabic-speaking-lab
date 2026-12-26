# মেয়েদের রূপের তালিকা: পাঠ, বইয়ের রূপ, নতুন রূপ
import json, sys
src = open('/home/user/w/docgen.py', encoding='utf8').read()
exec(src[:src.index("D = Document()")].replace("L = json.load(open('/home/user/w/swaps.json', encoding='utf8'))", "L=[]"))
exec(src[src.index("D = Document()"):src.index("    for row in T.rows:\n")] + "    for row in T.rows:\n        for i, w in enumerate(widths): row.cells[i].width = Cm(w)\n")
import re
def mix(p, t, size=11, bold=False, color=None):
    for s in re.split(r'([\u0600-\u06FF][\u0600-\u06FF\s]*[\u0600-\u06FF])', t):
        if s:
            a = bool(re.match(r'[\u0600-\u06FF]', s)); run(p, s, ar=a, size=size + 4 if a else size, bold=bold, color=color)
def para(t, size=11, bold=False, color=None, after=4):
    p = D.add_paragraph(); p.paragraph_format.space_after = Pt(after); mix(p, t, size, bold, color); return p
def head(t, size=15):
    p = para(t, size, True, '2E6B5E', 6); p.paragraph_format.space_before = Pt(14); p.paragraph_format.keep_with_next = True
d = json.load(open('/home/user/w/femlist.json', encoding='utf8')); R = d['R']
names = json.load(open('/home/user/w/lnames.json', encoding='utf8'))
ST = dict(know='শব্দ', do='আমি করি', qa='প্রশ্ন-উত্তর', cmd='আদেশ-নিষেধ', req='অনুরোধ', sw='শব্দ বদল', dlg='সংলাপ', story='গল্প', duo='দুজন একসাথে', sa='সংলাপ, সৌদি রূপ')
fu = [r for r in R if r[1] != 'sa']; sa = [r for r in R if r[1] == 'sa']
para('মেয়ে শিক্ষার্থীর জন্য বদলানো আরবি', 19, True, '2E6B5E', 2)
para(f'৩০ পাঠে ফুসহার {bn(len(fu))}টি লাইন আর সৌদি রূপের {bn(len(sa))}টি লাইন। বইয়ের রূপ যেমন ছিল তেমনই আছে; «আমি মেয়ে» বাছলে ডান পাশের রূপটা আসে। একই লাইন এক পাঠে একাধিকবার থাকলে এখানে একবার।', 11, False, '5B6B73', 8)
head('আগে এগুলো দেখলে ভালো')
NT = [
 ('নাম', 'শিক্ষার্থী নিজে فَاطِمَةُ। তার বন্ধু ইউসুফের জায়গায় زَيْنَبُ, উমারের জায়গায় عَائِشَةُ। ৯ নম্বর পাঠে ছোট ভাই ইউসুফের জায়গায় ছোট বোন مَرْيَمُ।'),
 ('شَبْعَى ، نَعْسَى', 'মূল কায়দার রূপ রেখেছি। شَبْعَانَةٌ আর نَعْسَانَةٌ রূপও চলে; আপনি যেটা পড়াতে চান বললে সেটা বসবে।'),
 ('পাঠ ২৪', 'মেয়েদের হিফজের হালকায় শিক্ষিকা الْمُعَلِّمَةُ هُدَى।'),
 ('পাঠ ২৮ ও ২৯', 'মেয়ে রোগীর ডাক্তার الدُّكْتُورَةُ سَلْمَى।'),
 ('পাঠ ২৩', '«বাড়িতে নামাজ» প্রশ্নের উত্তরে أُصَلِّي فِي الْبَيْتِ مَعَ أُمِّي; মসজিদের জামাতের ছবি ও সংলাপ আহমাদের।'),
 ('পাঠ ৩০', 'لَا تَحْزَنِي؛ اللَّهُ مَعَنَا শুধু সাধারণ বাক্য হিসেবে বদলেছে। আয়াতের পাঠে কোনো অক্ষর বদলানো হয়নি।'),
 ('সৌদি রূপ', 'আপনার চোখে একবার দেখা দরকার; উচ্চারণ অঞ্চলভেদে একটু আলাদা হয়।'),
]
table(['কোথায়', 'কী করেছি'], [['', ''] for _ in NT], [3.6, 14.1], [])
for i, (a, b) in enumerate(NT): mix(D.tables[-1].rows[i + 1].cells[0].paragraphs[0], a, 11, True); mix(D.tables[-1].rows[i + 1].cells[1].paragraphs[0], b, 11)
head('যেগুলো আহমাদেরই আছে, আর কেন')
KP = [
 ('পাঠ ৬, সংলাপ', 'ছেলেদের জুব্বা কেনা ও পরা'),
 ('পাঠ ১৬, একসঙ্গে আদেশ', 'আদেশগুলো দলকে বলা; মেয়ে দলের রূপ আলাদা করে দেওয়া আছে'),
 ('পাঠ ২২, সংলাপ', 'মসজিদে পুরুষদের ওজুর জায়গা'),
 ('পাঠ ২৩, সংলাপ ও জামাতের ছবি', 'আহমাদ বাবার সঙ্গে মসজিদে যায়'),
 ('পাঠ ২৫, সংলাপ', 'সালিমের অফিস'),
 ('গল্প, পাঠ ৬, ১০, ১১, ১৩, ১৫, ২০ থেকে ২৪, ২৮', 'গল্পটা আহমাদের নিজের; মেয়েটি পড়বে «আহমাদ বলছে» হিসেবে'),
 ('গল্প, পাঠ ১৪, ১৬, ১৮, ১৯, ২৫, ২৬', 'গল্প অন্য কারও কথা; ছেলে-মেয়ে সবার জন্য এক'),
]
table(['কোথায়', 'কারণ'], [['', ''] for _ in KP], [6.6, 11.1], [])
for i, (a, b) in enumerate(KP): mix(D.tables[-1].rows[i + 1].cells[0].paragraphs[0], a, 11, True); mix(D.tables[-1].rows[i + 1].cells[1].paragraphs[0], b, 11)
for n in range(1, 31):
    rs = [r for r in R if r[0] == n]
    if not rs: continue
    head(f'পাঠ {bn(n)}: {names[n - 1]}')
    for s in ST:
        q = [r for r in rs if r[1] == s]
        if not q: continue
        p = para(ST[s], 12, True, '3F6E94', 3); p.paragraph_format.keep_with_next = True; p.paragraph_format.space_before = Pt(6)
        if s == 'sa': table(['বইয়ের রূপ', 'মেয়েদের রূপ'], [[r[2], r[3]] for r in q], [8.85, 8.85], [0, 1])
        else: table(['বইয়ের রূপ', 'মেয়েদের রূপ', 'অর্থ'], [[r[2], r[3], r[4]] for r in q], [6.4, 6.4, 4.9], [0, 1])
        for row in D.tables[-1].rows[1:]:
            for r_ in row.cells[0].paragraphs[0].runs: r_.font.size = Pt(15); r_.font.color.rgb = RGBColor.from_string('546E7A'); [z.set(qn('w:val'), '30') for z in r_._r.iter(qn('w:szCs'))]
            for r_ in row.cells[1].paragraphs[0].runs: r_.font.size = Pt(17); r_.font.color.rgb = RGBColor.from_string('1B1B1B'); [z.set(qn('w:val'), '34') for z in r_._r.iter(qn('w:szCs'))]
D.save(sys.argv[1]); print(len(fu), len(sa))
