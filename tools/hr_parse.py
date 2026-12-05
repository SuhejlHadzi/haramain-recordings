import json, re, html, collections, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from surahs import S, ALIAS, key

IMAM_PAT = [  # order matters (Ahmad Hudhaify before Hudhaify)
 ('hudhaify-ahmad', r"ahm[ae]d\s*(?:al[\s-]*)?hu?dh?a[iy]f[iy]|ahm[ae]d\s*al\s*hudhaify"),
 ('binhumaid', r"(?:bin\s*)?humaid|ibn\s*humaid|saleh\s*bin\s*hameed"),
 ('sudais', r"sudais|sudays"),
 ('khayyat-usama', r"khay+a+t"),
 ('muaiqly', r"mu'?a[iy]q(?:a)?l[iy]|maa?hi?r|muaiqly|ma'?aiqly"),
 ('juhany', r"juhan[iy]"),
 ('ghazzawi', r"ghaz+awi"),
 ('baleelah', r"bal[ei]+lah?|band[ae]r"),
 ('dosari', r"daw?s+ar[iy]|dos+ar[iy]|yas+i?e?r"),
 ('turki', r"turki|badr"),
 ('shamsaan', r"shams+a+n|waleed"),
 ('hudhaify', r"hu?dh?a[iy]f[iy]|hudaify|hudhaifi"),
 ('thubaity', r"thu?b[ae]?a?[iy]ty|thuabity|thubayti"),
 ('alalsheikh', r"a[al]e?\s*(?:ash[\s-]*)?sheikh|aal\s*al\s*sheikh"),
 ('qasim', r"qa+sim"),
 ('budair', r"buda[iy]e?r"),
 ('buayjan', r"bu'?ayja+n"),
 ('muhanna', r"muhanna"),
 ('barhaji', r"b[au]rhaji|bahraji"),
 ('quraafi', r"qu?ra+f[iy]|qarafi"),
 ('maghamsi', r"maghamsi"),
]
def find_imam(name):
    n = name.lower()
    for iid, pat in IMAM_PAT:
        if re.search(pat, n): return iid
    return None

MONTHS = {m.lower(): i for i, m in enumerate(['January','February','March','April','May','June','July','August','September','October','November','December'], 1)}
for k, v in list(MONTHS.items()): MONTHS[k[:3]] = v
MONTHS['sept'] = 9

def parse_date(t):
    m = re.search(r"(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\.?,?\s+(\d{4})", t)
    if m and m.group(2).lower() in MONTHS:
        return '%s-%02d-%02d' % (m.group(3), MONTHS[m.group(2).lower()], int(m.group(1)))
    m = re.search(r"([A-Za-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})", t)
    if m and m.group(1).lower() in MONTHS:
        return '%s-%02d-%02d' % (m.group(3), MONTHS[m.group(1).lower()], int(m.group(2)))
    return None

UNMATCHED_S = collections.Counter()
def parse_surahs(s):
    """'Suras Nur 35-38 & Munafiqun 9-11' -> [[24,'35-38'],[63,'9-11']]"""
    s = html.unescape(s).replace('’',"'").strip()
    s = re.sub(r"^(?:Salaah:\s*)?(?:Suras?|Surahs?|Surat)\s+", '', s, flags=re.I)
    s = re.sub(r"\bfrom verse\s+", '', s, flags=re.I)
    s = re.sub(r"\b(?:Ayaa?h|Ayat|Ayaat|verses?)\b", '', s, flags=re.I)
    if re.search(r'download|kbps', s, re.I): return []
    parts = re.split(r"\s*(?:,\s*&|,|&|\band\b)\s*", s)
    out = []
    for p in parts:
        p = p.strip().strip('.')
        if not p: continue
        th = re.match(r"^(?:Surah\s+)?([A-Za-z'\- ]+?)\s+(?:through|to)\s+([A-Za-z'\- ]+)$", p, flags=re.I)
        if th:
            a, b = ALIAS.get(key(th.group(1))), ALIAS.get(key(th.group(2)))
            if a and b and a <= b:
                out.extend([[n, ''] for n in range(a, b+1)]); continue
        sn = re.match(r"^(\d{1,3}):(\d+(?:\s*[-–]\s*\d+)?)$", p)
        if sn and 1 <= int(sn.group(1)) <= 114:
            out.append([int(sn.group(1)), sn.group(2).replace(' ','').replace('–','-')]); continue
        bare = re.match(r"^(\d+(?:\s*[-–]\s*\d+)?)$", p)
        if bare and out:
            out.append([out[-1][0], bare.group(1).replace(' ','').replace('–','-')]); continue
        m = re.match(r"^(?:Surah\s+)?((?:\d{1,3}:)?)([A-Za-z'\- ]+?)\s*((?:\d+\s*[-–:]\s*)?\d+(?:\s*[-–]\s*\d+)?)?$", p)
        if not m:
            m2 = re.match(r"^(\d+)\s*[-–]\s*(\d+)$", p)
            if m2 and out:   # continuation like '& 50-60' of the previous surah
                out.append([out[-1][0], m2.group(1)+'-'+m2.group(2)]); continue
            UNMATCHED_S[p] += 1; continue
        name, rng = m.group(2).strip(), (m.group(3) or '').replace(' ', '').replace('–','-')
        rng = re.sub(r'^\d{1,3}:', '', rng)
        n = ALIAS.get(key(name))
        if not n:
            UNMATCHED_S[name] += 1; continue
        out.append([n, rng])
    return out

def strip(c):
    c = re.sub(r'<(script|style)[\s\S]*?</\1>', ' ', c)
    t = re.sub(r'<br\s*/?>|</div>|</p>', '\n', c)
    t = re.sub(r'<[^>]+>', ' ', t)
    return html.unescape(re.sub(r'[ \t\xa0]+', ' ', t))

UNK_IMAM = collections.Counter()
def parse_entry(e):
    title = e['title']['$t'].strip()
    content = e.get('content', {}).get('$t', '')
    url = [l['href'] for l in e['link'] if l['rel'] == 'alternate'][0].replace('http://', 'https://')
    labels = [c['term'] for c in e.get('category', [])]
    tl = title.lower()
    city = 'mk' if tl.startswith('makkah') else ('md' if tl.startswith('mad') else None)
    kind = None
    for k in ['taraweeh', 'tahajjud', 'jumuah', 'fajr', 'maghrib', 'isha', 'eid', 'istisqa']:
        if k in tl: kind = k; break
    date = parse_date(title.split('~')[-1]) if '~' in title else parse_date(re.sub(r'.*Ramadan\s*-\s*', '', title))
    if not date: date = parse_date(title)
    night = None; rday = None
    m = re.search(r'Night\s+(\d+)', title)
    if m: night = int(m.group(1))
    m = re.search(r'(\d+)(?:st|nd|rd|th)\s+Ramadan', title)
    if m: rday = int(m.group(1))
    # tokens in document order
    toks = []
    for m in re.finditer(r"<a[^>]+href=[\"']([^\"']+\.mp3)[\"'][^>]*>|<iframe[^>]+src=[\"'][^\"']*youtube\.com/embed/([\w-]{6,})|(?P<txt>[^<]+)", content):
        if m.group(1): toks.append(('mp3', m.group(1)))
        elif m.group(2): toks.append(('yt', m.group(2)))
        else:
            tx = html.unescape(m.group('txt')).strip()
            if tx: toks.append(('t', tx))
    text = strip(content)
    # surah text: first (...) or 'Salaah: ...' or first line for Taraweeh
    sur_txt = ''
    pm = re.search(r'\(([^()]*(?:Sura|Surah|Suras|Surahs)[^()]*)\)', text)
    if pm: sur_txt = pm.group(1)
    else:
        sm = re.search(r"Salaah:\s*([^\n]+)", text)
        if sm: sur_txt = sm.group(1).strip()
        else:
            fm = re.search(r"^\s*((?:Suras?|Surahs?)\s+[^\n]+)", text, flags=re.M)
            if fm: sur_txt = fm.group(1).strip()
    sur_txt = re.sub(r'\s+', ' ', sur_txt).strip()
    sur = parse_surahs(sur_txt) if sur_txt else []
    # parts
    parts = []; label = ''; cur_imam = None; yt = None
    post_imams = []
    for tk, v in toks:
        if tk == 't':
            lm = re.search(r"((?:1st|First|Next|2nd|3rd|Last|Final)\s+\d+\s+Raka?'?a?h?s?|Witr|Du'?a'?\s*(?:al[\s-]*)?(?:Khatm|Qunoot)[^\n]*?|Khutbah|Salaah|Salah)\b[^\n]*?(?:led by\s+)?(Sheikh\s+[A-Za-z' ]+)?$", v, flags=re.I)
            sh = re.search(r"Sheikh\s+([A-Za-z'][A-Za-z' ]+)", v)
            if sh:
                iid = find_imam(sh.group(1))
                if iid: cur_imam = iid; post_imams.append(iid)
                else: UNK_IMAM[sh.group(1).strip()] += 1
            if lm:
                lab = lm.group(1)
                if re.match(r'khutbah', lab, re.I): label = 'Khutbah'
                elif re.match(r'sala', lab, re.I): label = 'Prayer'
                elif re.match(r'witr', lab, re.I): label = 'Witr'
                elif re.match(r'du', lab, re.I): label = 'Duʿa'
                else:
                    label = re.sub(r"Raka?'?a?h?s?", 'rakʿahs', lab, flags=re.I)
                    label = label.replace('First', '1st')
        elif tk == 'mp3':
            if parts and parts[-1]['u'] == v: continue
            if any(p['u'] == v for p in parts): continue
            parts.append({'im': cur_imam, 'u': v, 'l': label})
        elif tk == 'yt' and not yt:
            yt = v
    # imams from labels as fallback
    lab_imams = []
    for lb in labels:
        if 'Sheikh' in lb or 'المعيقلي' in lb or 'الجهني' in lb or 'غزاوي' in lb:
            iid = find_imam(re.sub(r'[^\x00-\x7f]', ' ', lb).replace('Sheikh', ''))
            if iid: lab_imams.append(iid)
    for p in parts:
        if not p['im']:
            p['im'] = (post_imams[0] if post_imams else (lab_imams[0] if lab_imams else None))
    imams = []
    for p in parts:
        if p['im'] and p['im'] not in imams: imams.append(p['im'])
    if not imams: imams = lab_imams
    return ({'title': title, 'c': city, 'p': kind, 'd': date, 'night': night, 'rday': rday,
                 'st': sur_txt, 's': sur, 'parts': parts, 'im': imams, 'yt': yt, 'post': url,
                 'pub': e['published']['$t']})

