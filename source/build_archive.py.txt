"""Build data/archive.json from archive.org metadata of the collections linked on haramain.info."""
import json, re, sys, os, collections
sys.path.insert(0, '/home/claude/tools')
from surahs import S
L = json.load(open('links.json'))
SKIP = {'HaramainKalbani', 'HaramainTaleb'}   # former imams tied to public controversy, kept off the site
# collection id -> (kind, city, roster imam id or None, display name, hijri year)
IM = {
 'HaramainQuraafi': ('md', 'quraafi', 'Abdullah Quraafy'), 'HaramainTurki': ('mk', 'turki', 'Badr Al Turki'),
 'HaramainBurhaji': ('md', 'barhaji', 'Muhammad Barhaji'), 'HaramainBaUthman': ('md', None, 'Salaah Ba Uthmaan'),
 'HaramainBaUthmaan': ('md', None, 'Salaah Ba Uthmaan'), 'HaramainDossary': ('mk', 'dosari', 'Yasir Dossary'),
 'HaramainMaahir': ('mk', 'muaiqly', "Maher Al Mu'ayqali"), 'HaramainMaher': ('mk', 'muaiqly', "Maher Al Mu'ayqali"),
 'HaramainBuayjaan': ('md', 'buayjan', 'Abdullah Buayjaan'), 'HaramainHameed': ('md', 'hameed-ahmad', 'Ahmad Taleb Hameed'),
 'HaramainBaleelah': ('mk', 'baleelah', 'Bander Baleelah'), 'HaramainThubaiti': ('md', 'thubaity', 'Abdul Bari Ath Thubaity'),
 'HaramainQasim': ('md', 'qasim', 'Abdul Muhsin Al Qasim'), 'HaramainSudais': ('mk', 'sudais', 'Abdul Rahman Sudais'),
 'HaramainHanif': ('md', None, 'Abdul Wadood Hanif'), 'HaramainJuhany': ('mk', 'juhany', 'Abdullah Juhany'),
 'HaramainKhayaaat': ('mk', 'khayyat-abdullah', 'Abdullah Khayyat'), 'HaramainKhulayfee': ('mk', 'khulayfi', 'Abdullah Al Khulayfi'),
 'HaramainHudhayfeee': ('md', 'hudhaify-ahmad', 'Ahmad Ali Hudhaify'), 'HaramainHudhayfee': ('md', 'hudhaify', 'Ali Hudhaify'),
 'HaramainAliJaber': ('mk', 'jaber', 'Ali Jaber'), 'HaramainGhazzawi': ('mk', 'ghazzawi', 'Faysal Ghazzawi'),
 'HaramainSheikh': ('md', 'alalsheikh', 'Hussain Aal Sheikh'), 'HaramainAkhdhar': ('md', 'akhdar', 'Ibraheem Al Akhdar'),
 'HaramainHafiz': ('md', None, 'Imad Zuhair Hafiz'), 'HaramainGhamdi': ('mk', 'ghamdi', 'Khalid Al Ghamdi'),
 'HaramainMuhanna': ('md', 'muhanna', 'Khalid Al Muhanna'), 'HaramainKQari': ('md', None, 'Mahmood Khalil Qaree'),
 'HaramainAyub': ('md', 'ayyub', 'Muhammad Ayyub'), 'HaramainMQari': ('md', None, 'Muhammad Khalil Qaree'),
 'HaramainSubbayil': ('mk', 'subayyil-muhammad', 'Muhammad Al Subayyil'), 'HaramainGhamdii': ('md', None, 'Saad Al Ghamdi'),
 'HaramainBudair': ('md', 'budair', 'Salaah Al Budair'), 'HaramainHumaid': ('mk', 'binhumaid', 'Saleh Bin Humaid'),
 'HaramainShuraim': ('mk', 'shuraim', 'Saud Ash Shuraim'), 'HaramainKhayaat': ('mk', 'khayyat-usama', 'Usaamah Khayaat'),
}
NAME2NUM = {}
for n, ar, tr, en, ay, al in S:
    for a in [tr] + list(al):
        NAME2NUM[re.sub(r'[^a-z]', '', a.lower())] = n
def surah_of(f):
    m = re.match(r'(\d{3})', os.path.basename(f['name']))
    t = (f.get('title') or '')
    if m and 1 <= int(m.group(1)) <= 114 and (t.lower().startswith('sur') or not t): return int(m.group(1))
    k = re.sub(r'[^a-z]', '', re.sub(r'^sura[th]?\s*', '', t.lower()))
    return NAME2NUM.get(k)
def secs(v):
    try: return round(float(v))
    except Exception:
        try:
            p = [float(x) for x in str(v).split(':')]; s = 0
            for x in p: s = s * 60 + x
            return round(s)
        except Exception: return 0
cols = []
for o in L:
    cid = o['id']
    if cid in SKIP: continue
    d = json.load(open('meta/%s.json' % cid))
    fs = [f for f in d.get('files', []) if f['name'].lower().endswith('.mp3') and f.get('source') == 'original']
    if o['w'] == 'TextList1':
        city, im, name = IM[cid]; kind = 'imam'; year = None
        title = 'Sheikh ' + name
    elif o['w'] == 'LinkList2':
        kind = 'adhan'; city = 'mk' if 'Makkah' in cid else 'md'; im = None; year = None
        title = 'Adhan and takbeerat · ' + ('Masjid al-Haram' if city == 'mk' else 'The Prophet’s Mosque')
    else:
        kind = 'taraweeh'; city = 'mk' if cid.startswith('Makkah') else 'md'; im = None
        year = int(re.search(r'14\d\d', cid).group(0)); title = 'Taraweeh %d' % year
    tracks = []; seen = {}
    for f in fs:
        ln = secs(f.get('length'))
        if kind == 'adhan':
            parts = f['name'].split('/')
            grp = parts[0].title() if len(parts) > 1 else ''
            who = (f.get('artist') or (parts[1] if len(parts) > 2 else '')).replace('Sheikh ', '').strip()
            tracks.append([f['name'], 0, ln, who, grp.replace('Adhaan', 'Adhan').replace('Salaah', 'prayer')])
            continue
        n = surah_of(f)
        if not n:
            if (f.get('title') or '').lower() in ('bismillah', 'introduction') or f['name'].startswith('000'): continue
            continue
        key = (n, round(ln / 4))
        if key in seen: continue
        seen[key] = 1
        tracks.append([f['name'], n, ln])
    if kind != 'adhan':
        tracks.sort(key=lambda t: (t[1], t[0]))
        # one file per surah: keep the longest when several versions remain
        best = {}
        for t in tracks:
            if t[1] not in best or t[2] > best[t[1]][2]: best[t[1]] = t
        tracks = [best[k] for k in sorted(best)]
    if not tracks: continue
    c = {'id': cid, 'k': kind, 'c': city, 't': title, 'h': round(sum(t[2] for t in tracks) / 3600, 1), 'f': tracks}
    if year:
        c['y'] = year
        from hijridate import Hijri
        c['g'] = Hijri(year, 9, 1).to_gregorian().year
    if kind == 'imam': c['im'] = im; c['nm'] = name
    cols.append(c)
# merge the two Maher and the two Ba Uthmaan collections into separate entries but tag older one
out = {'base': 'https://archive.org/download/', 'cols': cols}
s = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
open('/home/claude/site/data/archive.json', 'w').write(s)
print(len(cols), 'collections', sum(len(c['f']) for c in cols), 'tracks', round(sum(c['h'] for c in cols)), 'h', len(s) // 1024, 'KB')
print(collections.Counter(c['k'] for c in cols))
