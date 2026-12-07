"""Keeps the site current. Run by .github/workflows/update.yml (scheduled every half hour; GitHub may run it less often).
1. Reads the newest haramain.info posts (Blogger JSON feed) and adds any new recordings to data/recordings.json.
2. Reads the Haramain Recordings YouTube channel feed and writes data/live.json (newest videos), and attaches
   each video to its recording when the post has none yet."""
import json, re, os, sys, urllib.request, datetime, concurrent.futures, xml.etree.ElementTree as ET
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from hr_parse import parse_entry, find_imam
from hijridate import Gregorian
DATA = os.path.join(ROOT, 'data', 'recordings.json')
LIVE = os.path.join(ROOT, 'data', 'live.json')
AUDIO = 'https://mirrors.quranicaudio.com/haramain/'
POST = 'https://www.haramain.info/'
CHANNEL = 'UC37tvO47bp_cKH1f4_VQCOA'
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

def videos():
    try:
        x = get('https://www.youtube.com/feeds/videos.xml?channel_id=' + CHANNEL)
    except Exception as e:
        print('youtube feed failed', e); return None
    ns = {'a': 'http://www.w3.org/2005/Atom', 'yt': 'http://www.youtube.com/xml/schemas/2015'}
    out = []
    for e in ET.fromstring(x).findall('a:entry', ns):
        v = {'yt': e.find('yt:videoId', ns).text, 't': e.find('a:title', ns).text, 'pub': e.find('a:published', ns).text}
        v.update(parse_video_title(v['t']))
        out.append(v)
    return out

def main():
    recs = json.load(open(DATA))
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
    if vids is not None:
        for v in vids:
            if v.get('adhan') or not all(k in v for k in ('d', 'c', 'p')): continue
            rid = '%s-%s-%s' % (v['c'], v['d'], v['p'])
            if rid in byid and not byid[rid].get('yt'): byid[rid]['yt'] = v['yt']; ytset += 1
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
