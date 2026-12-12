"""Keeps the site current. Run by .github/workflows/update.yml (scheduled every half hour; GitHub may run it less often).
1. Reads the newest haramain.info posts (Blogger JSON feed) and adds any new recordings to data/recordings.json.
2. Reads the Haramain Recordings YouTube channel feed and writes data/live.json (newest videos), and attaches
   each video to its recording when the post has none yet.
3. Keeps every video seen on that channel and on the adhan channel (أذان الحرمين) in data/videos.json, so the
   Dhuhr and Asr videos and every adhan stay on the site after they leave the feeds (a feed holds only 15)."""
import json, re, os, sys, urllib.request, datetime, concurrent.futures, xml.etree.ElementTree as ET
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from hr_parse import parse_entry, find_imam
from hijridate import Gregorian
DATA = os.path.join(ROOT, 'data', 'recordings.json')
LIVE = os.path.join(ROOT, 'data', 'live.json')
AUDIO = 'https://mirrors.quranicaudio.com/haramain/'
POST = 'https://www.haramain.info/'
CHANNEL = 'UC37tvO47bp_cKH1f4_VQCOA'  # Haramain Recordings: every prayer and adhan, English titles
ADHAN_CHANNEL = 'UCE4C2YvEcGwnaz_vQHdNpsw'  # أذان الحرمين: every adhan and iqamah of both mosques, Arabic titles
VIDS = os.path.join(ROOT, 'data', 'videos.json')
UA = {'User-Agent': 'Mozilla/5.0 (HaramainRecordingsSite updater)'}
ORDER = {'tahajjud': -1, 'fajr': 0, 'jumuah': 1, 'eid': 1, 'istisqa': 1, 'dhuhr': 1, 'asr': 1, 'maghrib': 2, 'isha': 3, 'taraweeh': 4}

def get(url, timeout=40):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

FEEDS = ('https://www.blogger.com/feeds/2770201362269837489/posts/default',  # the blog's own feed: fresh, and https works from CI
         'https://www.haramain.info/feeds/posts/default', 'http://www.haramain.info/feeds/posts/default')
def feed():
    for base in FEEDS:
        try:
            got = json.loads(get(base + '?alt=json&max-results=150'))['feed'].get('entry', [])
            if got:
                print('feed', base, len(got), 'posts, newest', got[0].get('published', {}).get('$t', ''))
                return got
        except Exception as e:
            print('feed failed', base, e)
    return []

FN = re.compile(r'/Sheikh([A-Za-z_]+?)_([A-Za-z0-9]+)-(\d{4}-\d{2}-\d{2})\.mp3$')
def label_from(t, fallback):
    if re.search(r'khatm', t, re.I): return 'Duʿa of khatm'
    if re.search(r'witr', t, re.I): return 'Witr'
    m = re.search(r'(First|Middle|Next|Last)(\d+)Raka', t, re.I)
    if m: return '%s %s rakʿahs' % (m.group(1).title(), m.group(2))
    if re.search(r'khutbah', t, re.I): return 'Khutbah'
    if re.search(r'sala+h', t, re.I): return 'Prayer'
    return fallback or ''

def size(u):
    try:
        req = urllib.request.Request(u, method='HEAD', headers=UA)
        with urllib.request.urlopen(req, timeout=30) as r:
            return int(r.headers.get('Content-Length') or 0)
    except Exception:
        return 0

def to_record(r, ids):
    parts = []
    for p in r['parts']:
        m = FN.search(p['u']); im = p['im']; lab = p['l']
        if m:
            im = find_imam(m.group(1).replace('_', ' ')) or im
            lab = label_from(m.group(2), lab)
        parts.append({'im': im, 'l': lab, 'u': p['u']})
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for p, sz in zip(parts, ex.map(size, [p['u'] for p in parts])):
            if sz > 0: p['t'] = round(sz / 16000)
    if r['p'] in ('fajr', 'maghrib', 'isha', 'istisqa') and len(parts) == 1: parts[0]['l'] = ''
    ims = []
    for p in parts:
        if p['im'] and p['im'] not in ims: ims.append(p['im'])
    rid = '%s-%s-%s' % (r['c'], r['d'], r['p']) + ('-n%d' % r['night'] if r['night'] else '')
    y, mo, d = map(int, r['d'].split('-')); h = Gregorian(y, mo, d).to_hijri()
    o = {'id': rid, 'c': r['c'], 'p': r['p'], 'd': r['d'], 'h': [h.day, h.month, h.year], 'im': ims, 's': r['s'], 'parts': []}
    for p in parts:
        q = {'im': p['im'], 'u': p['u'].replace(AUDIO, '') if p['u'].startswith(AUDIO) else p['u']}
        if p['l']: q['l'] = p['l']
        if p.get('t'): q['t'] = p['t']
        o['parts'].append(q)
    if not r['s'] and r['st'] and not re.search('download', r['st'], re.I): o['st'] = r['st']
    if r['night']: o['n'] = r['night']
    if r['rday']: o['rd'] = r['rday']
    if r['yt']: o['yt'] = r['yt']
    o['post'] = r['post'].replace(POST, '').replace('.html', '')
    return o

MONTHS = {m: i for i, m in enumerate(['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'], 1)}
def parse_video_title(t):
    o = {}
    m = re.search(r'(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})', t)
    if m and m.group(2).lower()[:3] in MONTHS:
        o['d'] = '%s-%02d-%02d' % (m.group(3), MONTHS[m.group(2).lower()[:3]], int(m.group(1)))
    tl = t.lower()
    if 'makkah' in tl or 'haram' in tl: o['c'] = 'mk'
    elif 'mad' in tl or 'nabawi' in tl: o['c'] = 'md'
    for k, v in [('taraweeh', 'taraweeh'), ('tahajjud', 'tahajjud'), ('jumu', 'jumuah'), ('fajr', 'fajr'), ('dhuhr', 'dhuhr'), ('zuhr', 'dhuhr'),
                 ("'asr", 'asr'), (' asr', 'asr'), ('maghrib', 'maghrib'), ("'isha", 'isha'), ('isha', 'isha'), ('eid', 'eid'), ('istisqa', 'istisqa')]:
        if k in tl: o['p'] = v; break
    if re.search(r'adh?aan|azan|athan', tl): o['adhan'] = 1
    sm = re.search(r'Sheikh\s+(.+)$', t)
    if sm:
        o['who'] = sm.group(1).strip()
        im = find_imam(o['who'])
        if im and not o.get('adhan'): o['im'] = im
    return o

AR_PR = {'الفجر': 'fajr', 'الظهر': 'dhuhr', 'العصر': 'asr', 'المغرب': 'maghrib', 'العشاء': 'isha', 'الجمعة': 'jumuah'}
AR_MON = {'يناير': 1, 'فبراير': 2, 'مارس': 3, 'أبريل': 4, 'ابريل': 4, 'إبريل': 4, 'مايو': 5, 'يونيو': 6, 'يوليو': 7, 'أغسطس': 8, 'اغسطس': 8,
          'سبتمبر': 9, 'أكتوبر': 10, 'اكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12}
AR_HM = {'محرم': 1, 'صفر': 2, 'ربيع الأول': 3, 'ربيع الاول': 3, 'ربيع الآخر': 4, 'ربيع الاخر': 4, 'ربيع الثاني': 4, 'جمادى الأولى': 5, 'جمادى الاولى': 5,
         'جمادى الآخرة': 6, 'جمادى الأخرة': 6, 'جمادى الاخرة': 6, 'جمادى الثانية': 6, 'رجب': 7, 'شعبان': 8, 'رمضان': 9, 'شوال': 10, 'ذو القعدة': 11, 'ذو الحجة': 12}
AR_WD = ('الأحد', 'الاحد', 'الاثنين', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الاربعاء', 'الخميس', 'الجمعة', 'السبت')
def parse_ar_title(t):
    """'أذان العشاء للمؤذن عبدالمجيد السريحي السبت 3 رجب 1448هـ' -> prayer, muadhin, date. The mosque comes from the muadhin, on the page."""
    o = {}
    s = re.sub(r'[\u200e\u200f\u200d#]', ' ', t).replace('_', ' ')
    s = re.sub(r'\s+', ' ', s)
    m = re.search(r'(أذان|إقامة|اقامة)\s+(?:صلاة\s+)?(الفجر|الظهر|العصر|المغرب|العشاء|الجمعة)', s)
    if not m: return o
    o['p'] = AR_PR[m.group(2)]; o['adhan'] = 1 if m.group(1) == 'أذان' else 2  # 2: the iqamah
    if re.match(r'\s*(?:الأول|الاول)', s[m.end():]): o['first'] = 1
    m2 = re.search(r'للمؤذن\s+(.+?)\s+(?:' + '|'.join(AR_WD) + r')(?:\s|$)', s)
    if m2:
        who = m2.group(1).strip()
        for _ in range(3): who = re.sub(r'^(?:أ\.\s*د\.|أ\.د\.|د\.|الشيخ|الدكتور)\s*', '', who).strip()
        o['who'] = who
    m3 = re.search(r'\|\s*(\d{1,2})\s+(\S+)\s+(\d{4})', s)
    if m3 and m3.group(2) in AR_MON:
        o['d'] = '%s-%02d-%02d' % (m3.group(3), AR_MON[m3.group(2)], int(m3.group(1)))
    else:
        m4 = re.search(r'(\d{1,2})\s+(' + '|'.join(sorted(AR_HM, key=len, reverse=True)) + r')\s+(\d{4})', s)
        if m4:
            try:
                from hijridate import Hijri
                g = Hijri(int(m4.group(3)), AR_HM[m4.group(2)], int(m4.group(1))).to_gregorian()
                o['d'] = '%04d-%02d-%02d' % (g.year, g.month, g.day)
            except Exception: pass
    if 'النبوي' in s: o['c'] = 'md'
    elif 'الحرام' in s or 'المكي' in s: o['c'] = 'mk'
    return o

def feed_videos(channel, arabic=False):
    try:
        x = get('https://www.youtube.com/feeds/videos.xml?channel_id=' + channel)
    except Exception as e:
        print('youtube feed failed', channel, e); return None
    ns = {'a': 'http://www.w3.org/2005/Atom', 'yt': 'http://www.youtube.com/xml/schemas/2015'}
    out = []
    for e in ET.fromstring(x).findall('a:entry', ns):
        v = {'yt': e.find('yt:videoId', ns).text, 't': e.find('a:title', ns).text, 'pub': e.find('a:published', ns).text}
        v.update(parse_ar_title(v['t']) if arabic else parse_video_title(v['t']))
        out.append(v)
    return out

def videos():
    return feed_videos(CHANNEL)

def store_videos(lists):
    """Adds new videos to data/videos.json and never drops one: newest first, one per line."""
    try: old = json.load(open(VIDS))
    except Exception: old = []
    have = {v['yt'] for v in old}; add = []
    for ch, vids in lists:
        for v in vids or []:
            if v['yt'] in have or not v.get('p'): continue
            w = {k: v[k] for k in ('yt', 't', 'pub', 'd', 'c', 'p', 'adhan', 'first', 'who', 'im') if v.get(k)}
            if not w.get('d'): w['d'] = v['pub'][:10]
            w['ch'] = ch; add.append(w); have.add(v['yt'])
    if not add: print('no new channel videos'); return 0
    allv = add + old
    allv.sort(key=lambda v: v.get('pub', ''), reverse=True)
    open(VIDS, 'w').write('[\n' + ',\n'.join(json.dumps(v, ensure_ascii=False, separators=(',', ':')) for v in allv) + '\n]\n')
    print('channel videos added', len(add), 'kept', len(allv))
    return len(add)

# corrections asked for by Haramain: the post named the wrong imam (the prayer's own video shows who led)
CORRECTIONS = {'mk-2026-12-05-isha': 'muaiqly'}

def main():
    recs = json.load(open(DATA))
    for r in recs:
        im = CORRECTIONS.get(r['id'])
        if im and r['im'] != [im]:
            r['im'] = [im]
            for p in r['parts']: p['im'] = im
            print('corrected', r['id'], im)
    byid = {r['id']: r for r in recs}
    added = 0; ytset = 0
    newest = max(r['d'] for r in recs)
    since = (datetime.date.fromisoformat(newest) - datetime.timedelta(days=10)).isoformat()
    for e in feed():
        try:
            r = parse_entry(e)
        except Exception as ex:
            print('skip post', ex); continue
        if not (r['c'] and r['p'] and r['d'] and r['parts']) or r['d'] < since: continue
        rid = '%s-%s-%s' % (r['c'], r['d'], r['p']) + ('-n%d' % r['night'] if r['night'] else '')
        if rid in byid:
            if r['yt'] and byid[rid].get('yt') != r['yt']:  # the post names the video; when Haramain Info replaces a video, follow the post
                byid[rid]['yt'] = r['yt']; byid[rid].pop('v', None); byid[rid].pop('tb', None); ytset += 1
            continue
        o = to_record(r, byid); byid[o['id']] = o; recs.append(o); added += 1
        print('added', o['id'])
    vids = videos()
    store_videos([('r', vids), ('a', feed_videos(ADHAN_CHANNEL, arabic=True))])
    if vids is not None:
        for v in vids:
            if v.get('adhan') or not all(k in v for k in ('d', 'c', 'p')): continue
            rid = '%s-%s-%s' % (v['c'], v['d'], v['p'])
            if rid in byid and not byid[rid].get('yt'): byid[rid]['yt'] = v['yt']; ytset += 1
            if rid in byid and v.get('im') and byid[rid]['im'] and v['im'] not in byid[rid]['im'] and rid not in CORRECTIONS:
                print('CHECK: the video says', v['im'], 'the post says', byid[rid]['im'], 'for', rid)  # add to CORRECTIONS once confirmed
            v['rec'] = rid if rid in byid else None
        try: old = json.load(open(LIVE)).get('videos')
        except Exception: old = None
        if old != vids[:30]:  # write only when the list changed, so the repo is not committed every run for a timestamp
            live = {'updated': datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0, tzinfo=None).isoformat() + 'Z', 'videos': vids[:30]}
            json.dump(live, open(LIVE, 'w'), ensure_ascii=False, separators=(',', ':'))
        else:
            print('videos unchanged')
    recs.sort(key=lambda x: (x['d'], ORDER.get(x['p'], 1), x['c']), reverse=True)
    lines = ',\n'.join(json.dumps(o, ensure_ascii=False, separators=(',', ':')) for o in recs)
    open(DATA, 'w').write('[\n' + lines + '\n]\n')
    print('records', len(recs), 'added', added, 'videos attached', ytset)

if __name__ == '__main__':
    main()
