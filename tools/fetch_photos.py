#!/usr/bin/env python3
"""위키미디어 커먼즈에서 퍼블릭 도메인 역사 사진 수집.

- 후보 정확 제목 우선 → 실패 시 검색(File 네임스페이스)
- 라이선스 검증: PD/CC0/CC BY 계열만 허용 (extmetadata)
- 1200px 축소본 다운로드 → assets/img/{kind}/{slug}.jpg
- 출처 기록 → tools/tmp/photo-credits.json (이후 CREDITS.md 생성용)
"""
import json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'ww2-kids-edu-site/1.0 (contact: limtaehyeong@gmail.com) python-urllib'}
OK_LICENSE = re.compile(r'public domain|\bpd\b|pd-us|cc0|cc by(?!-nc)', re.I)

TARGETS = [
    # (kind, slug, [정확 제목 후보], 검색어, [가점 키워드])
    ('ships','enterprise-cv6', ['USS Enterprise (CV-6) in Puget Sound, September 1945.jpg'], 'USS Enterprise CV-6 underway 1945', ['CV-6','Enterprise']),
    ('ships','yorktown-cv5', ['USS Yorktown (CV-5) Jul 1937.jpg'], 'USS Yorktown CV-5 1937', ['CV-5','Yorktown']),
    ('ships','hornet-cv8', ['USS Hornet (CV-8) at Pearl Harbor, 26 October 1941.jpg'], 'USS Hornet CV-8 1941 underway', ['CV-8','Hornet']),
    ('ships','lexington-cv2', ['USS Lexington (CV-2) leaving San Diego on 14 October 1941 (80-G-416362).jpg'], 'USS Lexington CV-2 1941', ['CV-2','Lexington']),
    ('ships','arizona-bb39', ['USS Arizona (BB-39) - 80-G-463589.jpg'], 'USS Arizona BB-39 underway 1930s', ['BB-39','Arizona']),
    ('ships','nevada-bb36', ['USS Nevada (BB-36) underway at sea during the later 1930s.jpg'], 'USS Nevada BB-36 underway', ['BB-36','Nevada']),
    ('ships','missouri-bb63', ['USS Missouri (BB-63) underway, August 1944.jpg'], 'USS Missouri BB-63 1944 underway', ['BB-63','Missouri']),
    ('ships','nautilus-ss168', ['USS Nautilus (SS-168) off Mare Island Navy Yard, 1930.jpg'], 'USS Nautilus SS-168', ['SS-168','Nautilus']),
    ('ships','san-francisco-ca38', ['USS San Francisco (CA-38) enters San Francisco Bay, December 1942.jpg'], 'USS San Francisco CA-38 1942', ['CA-38']),
    ('ships','hammann-dd412', ['USS Hammann (DD-412) off the Mare Island Navy Yard, 1942.jpg'], 'USS Hammann DD-412', ['DD-412','Hammann']),
    ('ships','sbd-dauntless', ['SBD-3 Dauntless bombers of VS-8 over the burning Japanese cruiser Mikuma on 6 June 1942 (80-G-17054).jpg'], 'SBD Dauntless Mikuma Midway 1942', ['SBD','Dauntless']),
    ('ships','f4f-wildcat', ['F4F-3 Wildcats of VF-3 in flight, 1942.jpg'], 'F4F-3 Wildcat 1942 flight', ['F4F','Wildcat']),
    ('ships','tbd-devastator', ['Douglas TBD-1 Devastators of VT-6 aboard USS Enterprise (CV-6), 1942.jpg'], 'TBD Devastator VT-6 Enterprise 1942', ['TBD','Devastator']),
    ('ships','b25-mitchell', ['Army B-25 (Doolittle Raid).jpg'], 'B-25 Doolittle Hornet takeoff 1942', ['B-25','Doolittle']),
    ('ships','akagi', ['Japanese aircraft carrier Akagi 1941.jpg'], 'Japanese aircraft carrier Akagi', ['Akagi']),
    ('ships','hiryu', ['Japanese aircraft carrier Hiryu 1939.jpg'], 'Japanese aircraft carrier Hiryu', ['Hiryu']),
    ('ships','zero-a6m', ['A6M2 Zero fighters on carrier Akagi 1941.jpg'], 'A6M2 Zero carrier 1941', ['A6M','Zero']),
    ('ships','yamato', ['Yamato sea trials 2.jpg'], 'Yamato sea trials 1941', ['Yamato']),
    ('events','pearl-harbor', ['The USS Arizona (BB-39) burning after the Japanese attack on Pearl Harbor - NARA 195617 - Edit.jpg'], 'Pearl Harbor attack 1941 Arizona burning', ['Pearl Harbor']),
    ('events','doolittle', ['USS Hornet (CV-8) launching B-25 (Doolittle Raid).jpg'], 'Doolittle Raid B-25 takes off Hornet April 1942', ['Doolittle','Hornet']),
    ('events','coral-sea', ['USS Lexington (CV-2) burning and sinking on 8 May 1942 (NH 51382).jpg'], 'USS Lexington Coral Sea 8 May 1942', ['Lexington','Coral Sea']),
    ('events','midway', ['USS Yorktown (CV-5) is hit by a torpedo on 4 June 1942.jpg'], 'Battle of Midway Yorktown June 1942', ['Yorktown','Midway']),
    ('events','guadalcanal', ['Marines rest in the field on Guadalcanal.jpg'], 'Marines Guadalcanal August 1942 landing', ['Guadalcanal']),
    ('events','island-hopping', ['Tarawa beach HD-SN-99-03001.JPEG'], 'Tarawa landing LVT November 1943', ['Tarawa']),
    ('events','philippine-sea', ['Zuikaku and two destroyers under attack, 20 June 1944.jpg'], 'Battle of the Philippine Sea June 1944 carrier attack', ['Philippine Sea','Zuikaku']),
    ('events','leyte-gulf', ['USS Princeton (CVL-23) burning on 24 October 1944 (80-G-287970).jpg'], 'Battle of Leyte Gulf October 1944', ['Leyte']),
    ('events','iwo-jima', ['LVTs approach Iwo Jima;fig14.jpg'], 'Iwo Jima landing craft February 1945 Suribachi', ['Iwo Jima']),
    ('events','okinawa', ['US Tenth Army lands on Okinawa-01.04.1945.jpg'], 'Okinawa landing April 1945', ['Okinawa']),
    ('events','war-end', ['Surrender of Japan - USS Missouri.jpg'], 'Surrender Japan USS Missouri ceremony September 1945', ['Missouri','Surrender']),
]

def api(params):
    params = dict(params, format='json')
    url = API + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)

def strip_html(s):
    return re.sub(r'<[^>]+>', '', s or '').strip()

def imageinfo(title):
    d = api({'action':'query','titles':title,'prop':'imageinfo',
             'iiprop':'url|extmetadata|size','iiurlwidth':'1200'})
    pages = d.get('query',{}).get('pages',{})
    for pid, p in pages.items():
        if pid == '-1' or 'imageinfo' not in p:
            return None
        ii = p['imageinfo'][0]
        em = ii.get('extmetadata',{})
        lic = em.get('LicenseShortName',{}).get('value','') or em.get('License',{}).get('value','')
        return {
            'title': p.get('title',title),
            'thumb': ii.get('thumburl') or ii.get('url'),
            'page': ii.get('descriptionurl',''),
            'license': strip_html(lic),
            'artist': strip_html(em.get('Artist',{}).get('value','')),
            'width': ii.get('width',0),
        }
    return None

def search(q, boost, limit=8):
    d = api({'action':'query','list':'search','srnamespace':'6','srsearch':q,'srlimit':str(limit)})
    hits = d.get('query',{}).get('search',[])
    scored = []
    for h in hits:
        t = h['title']
        if not re.search(r'\.(jpe?g|png)$', t, re.I):
            continue
        score = sum(3 for b in boost if b.lower() in t.lower())
        scored.append((score, t))
    scored.sort(key=lambda x: -x[0])
    return [t for _, t in scored]

def download(url, path):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=120) as r, open(path,'wb') as f:
        f.write(r.read())

def main():
    # 기존 크레딧을 불러와 병합 (재실행 시 기존 출처 기록 유실 방지)
    creds_path = os.path.join(ROOT,'tools','tmp','photo-credits.json')
    credits_by_slug = {}
    if os.path.exists(creds_path):
        try:
            for c in json.load(open(creds_path, encoding='utf-8')):
                credits_by_slug[c['slug']] = c
        except Exception:
            pass
    failures = []
    for kind, slug, exact, query, boost in TARGETS:
        dest_dir = os.path.join(ROOT,'assets','img',kind)
        os.makedirs(dest_dir, exist_ok=True)
        dest = os.path.join(dest_dir, slug + '.jpg')
        if os.path.exists(dest):
            print('skip', slug); continue  # 기존 크레딧은 credits_by_slug에 보존됨
        candidates = ['File:'+t for t in exact]
        found = None
        for t in candidates:
            info = imageinfo(t)
            if info and OK_LICENSE.search(info['license']):
                found = info; break
        if not found:
            for t in search(query, boost):
                info = imageinfo(t)
                if info and OK_LICENSE.search(info['license']) and info['width'] >= 500:
                    found = info; break
                time.sleep(0.2)
        if not found:
            failures.append(slug); print('FAIL', slug); continue
        try:
            download(found['thumb'], dest)
        except Exception as e:
            failures.append(slug); print('DL-FAIL', slug, e); continue
        credits_by_slug[slug] = dict(kind=kind, slug=slug, **found)
        print(f"OK {slug} ← {found['title']} [{found['license']}]")
        time.sleep(0.3)
    os.makedirs(os.path.join(ROOT,'tools','tmp'), exist_ok=True)
    credits = sorted(credits_by_slug.values(), key=lambda c: (c['kind'], c['slug']))
    # 임시 파일에 쓴 후 원자적 교체 (중단 시 기존 파일 보존)
    tmp = creds_path + '.tmp'
    with open(tmp,'w',encoding='utf-8') as f:
        json.dump(credits, f, ensure_ascii=False, indent=1)
    os.replace(tmp, creds_path)
    print(f"\nDONE total={len(credits)} newFail={len(failures)} {failures}")

if __name__ == '__main__':
    main()
