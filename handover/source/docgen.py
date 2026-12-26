import json, os
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
bn = lambda v: str(v).translate(str.maketrans('0123456789', '০১২৩৪৫৬৭৮৯'))
L = json.load(open('/home/user/w/swaps.json', encoding='utf8'))
NOTE = {'أُطْفِئُ الْهَاتِفَ.': 'ফোনের জন্য أُغْلِقُ-ও বেশি চলে', 'أَشْطُفُ الْكُوبَ.': '', 'أَخْتَارُ الْقَمِيصَ الْأَزْرَقَ.': ''}
NOTE.update(json.load(open('/home/user/w/swnotes.json', encoding='utf8')) if os.path.exists('/home/user/w/swnotes.json') else {})
D = Document(); s = D.sections[0]; s.page_width, s.page_height = Cm(21), Cm(29.7); s.left_margin = s.right_margin = Cm(1.6); s.top_margin = s.bottom_margin = Cm(1.6)
def run(p, t, ar=False, size=11, bold=False, color=None):
    r = p.add_run(t); r.font.size = Pt(size); r.bold = bold; rp = r._r.get_or_add_rPr(); f = OxmlElement('w:rFonts')
    for a in ('w:ascii', 'w:hAnsi', 'w:cs'): f.set(qn(a), 'Traditional Arabic' if ar else 'Nirmala UI')
    rp.insert(0, f)
    c = OxmlElement('w:szCs'); c.set(qn('w:val'), str(int(size * 2))); rp.append(c)
    if bold: rp.append(OxmlElement('w:bCs'))
    if ar: rp.append(OxmlElement('w:rtl')); l = OxmlElement('w:lang'); l.set(qn('w:bidi'), 'ar-SA'); rp.append(l)
    if color: r.font.color.rgb = RGBColor.from_string(color)
    return r
def bidi(p): p._p.get_or_add_pPr().append(OxmlElement('w:bidi'))
def shade(c, h):
    t = c._tc.get_or_add_tcPr(); x = OxmlElement('w:shd'); x.set(qn('w:val'), 'clear'); x.set(qn('w:color'), 'auto'); x.set(qn('w:fill'), h); t.append(x)
def table(heads, rows, widths, ars):
    T = D.add_table(rows=1, cols=len(heads)); T.autofit = False; tp = T._tbl.tblPr; b = OxmlElement('w:tblBorders')
    for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement('w:' + e); x.set(qn('w:val'), 'single'); x.set(qn('w:sz'), '4'); x.set(qn('w:color'), 'C9D1D6'); b.append(x)
    tp.append(b)
    for i, h in enumerate(heads):
        c = T.rows[0].cells[i]; shade(c, '2E6B5E'); run(c.paragraphs[0], h, size=11, bold=True, color='FFFFFF')
    h = OxmlElement('w:tblHeader'); T.rows[0]._tr.get_or_add_trPr().append(h)
    for k, r in enumerate(rows):
        cs = T.add_row().cells; T.rows[-1]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
        for i, v in enumerate(r):
            shade(cs[i], 'EAF4F0' if k % 2 == 0 else 'FFFFFF'); p = cs[i].paragraphs[0]; p.paragraph_format.space_before = p.paragraph_format.space_after = Pt(4)
            if i in ars: bidi(p); run(p, v, ar=True, size=18 if i == ars[0] else 14, color='1B1B1B' if i == ars[0] else '546E7A')
            else: run(p, v, size=11)
    for i, w in enumerate(widths): T.columns[i].width = Cm(w)
    for row in T.rows:
        for i, w in enumerate(widths): row.cells[i].width = Cm(w)
    D.add_paragraph()
def head(t, ar=None):
    p = D.add_paragraph(style='Heading 2'); p.paragraph_format.keep_with_next = True; run(p, t, size=14, bold=True, color='2E6B5E')
    if ar: run(p, '  '); run(p, ar, ar=True, size=18, bold=True, color='2E6B5E')
p = D.add_paragraph(style='Title'); run(p, 'বইয়ে নেই, আমার যোগ করা আরবি', size=20, bold=True, color='2E6B5E')
p = D.add_paragraph(); run(p, 'Arabic Speaking Lab, ছবি দেখে বলার পাঠ। পাঠ ' + bn(L[0]['n']) + ' থেকে ' + bn(L[-1]['n']) + ', মোট ' + bn(sum(len(x['sw']) for x in L)) + 'টি বাক্য। প্রতিটি বইয়ের একটি বাক্যে শুধু শব্দ বদলে বানানো, আর শব্দগুলো ওই পাঠ বা আগের পাঠে শেখানো। কোনোটি বদলাতে চাইলে পাঠ আর নম্বর বললেই হবে।')
for x in L:
    head(x['t'], x['ar']); table(['নং', 'আমার বাক্য', 'অর্থ', 'বইয়ের মূল বাক্য'], [[bn(i + 1), a, b + ('\n(' + NOTE[a] + ')' if NOTE.get(a) else ''), c] for i, (a, b, c) in enumerate(x['sw'])], [1.1, 6.6, 5.2, 4.9], [1, 3])
head('ছবির গায়ে লেখা আরবি')
table(['নং', 'লেখা', 'কোথায়'], [[bn(i + 1), a, b] for i, (a, b) in enumerate(json.load(open('/home/user/w/labels.json', encoding='utf8')))], [1.1, 6.6, 10.1], [1])
head('কুইজের বাড়তি ভুল বিকল্প')
p = D.add_paragraph(); run(p, 'অনুরোধের জবাব বাছাইয়ে পাঠের নিজের ভুল বিকল্প কম পড়লে এই দুটি আসে, আর প্রতিবারই ভুল উত্তর হিসেবে:')
table(['নং', 'বাক্য', 'অর্থ'], [['১', 'وَعَلَيْكُمُ السَّلَامُ.', 'ওয়া আলাইকুমুস সালাম।'], ['২', 'عَفْوًا.', 'স্বাগতম (ধন্যবাদের জবাবে)।']], [1.1, 6.6, 10.1], [1])
O = '/mnt/project-files/speaking-lab-picture-sample/amar-jog-kora-arabi.docx'
D.save(O); print(O, os.path.getsize(O) // 1024, 'KB')
