#!/usr/bin/env python3
"""Natural Earth 50m land(퍼블릭 도메인) → 태평양 영역 SVG path 데이터 생성.

출력: assets/map/pacific-paths.js  (PACIFIC.MAP = { cfg, land, dots })
- 경도 정규화: lon < 0 → lon + 360 (날짜변경선 문제 제거)
- bbox [lonMin,lonMax]×[latMin,latMax] Sutherland–Hodgman 클리핑
- RDP 단순화 (SVG 좌표계 기준 epsilon)
- 지도에 없는 작은 산호섬은 dots로 보강 (미드웨이, 웨이크, 타라와 등)
"""
import json, math, os, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TMP = os.path.join(ROOT, 'tools', 'tmp')
SRC_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson'
SRC_PATH = os.path.join(TMP, 'ne_50m_land.geojson')
OUT_PATH = os.path.join(ROOT, 'assets', 'map', 'pacific-paths.js')

CFG = dict(lonMin=95, lonMax=215, latMin=-42, latMax=52, width=1200, height=940)
EPS = 0.9            # RDP epsilon (SVG px). 1px = 0.1도 ≈ 11km
MIN_AREA = 3.0       # 이보다 작은 조각(px^2)은 버림
# 지도 데이터에 안 나오는 핵심 산호섬/작은 섬 (lat, lon, 반지름px)
DOT_ISLANDS = [
    (28.21, -177.37, 3.0),   # 미드웨이
    (19.28, 166.65, 2.5),    # 웨이크
    (1.42, 173.00, 2.5),     # 타라와
    (8.72, 167.73, 2.5),     # 콰절린
    (11.50, 162.34, 2.5),    # 에니웨톡
    (24.78, 141.32, 3.0),    # 이오지마
    (15.18, 145.75, 3.0),    # 사이판(50m에 있으면 중복 무해)
    (13.44, 144.79, 3.0),    # 괌
]

def fetch():
    os.makedirs(TMP, exist_ok=True)
    if not os.path.exists(SRC_PATH):
        print('downloading', SRC_URL)
        req = urllib.request.Request(SRC_URL, headers={'User-Agent': 'ww2-edu-map-builder/1.0'})
        with urllib.request.urlopen(req, timeout=120) as r, open(SRC_PATH, 'wb') as f:
            f.write(r.read())
    return json.load(open(SRC_PATH, encoding='utf-8'))

def norm_lon(lon):
    return lon + 360 if lon < 0 else lon

def project(lat, lon_norm):
    """lon_norm: 이미 [lonMin, lonMax] 좌표계(0~360 연속)로 정규화된 경도"""
    c = CFG
    x = (lon_norm - c['lonMin']) * c['width'] / (c['lonMax'] - c['lonMin'])
    y = (c['latMax'] - lat) * c['height'] / (c['latMax'] - c['latMin'])
    return (x, y)

# 날짜변경선 문제 해결: 원본 [-180,180] 공간에서 두 개의 창으로 나눠 클리핑.
#  - 창 A: lon [95, 180]   → shift 0
#  - 창 B: lon [-180, lonMax-360] → shift +360
# 각 창 내부는 경도가 연속이므로, 유라시아처럼 서경·동경을 모두 가진 링도
# 창 경계에서 자연스럽게 잘린다 (단순 +360 정규화 시 생기는 가로지르기 오염 방지).
WINDOWS = [
    {'lo': CFG['lonMin'], 'hi': 180.0, 'shift': 0.0},
    {'lo': -180.0, 'hi': CFG['lonMax'] - 360.0, 'shift': 360.0},
]

# --- Sutherland–Hodgman: 볼록 클립(임의 경도 창) ---
def clip_polygon(pts, lon_lo, lon_hi):
    def clip_edge(pts, inside, intersect):
        out = []
        n = len(pts)
        for i in range(n):
            cur, prv = pts[i], pts[i - 1]
            cin, pin = inside(cur), inside(prv)
            if cin:
                if not pin:
                    out.append(intersect(prv, cur))
                out.append(cur)
            elif pin:
                out.append(intersect(prv, cur))
        return out
    x0, x1, y0, y1 = lon_lo, lon_hi, CFG['latMin'], CFG['latMax']
    def ix_v(a, b, xv):  # 수직선 x=xv 교점
        t = (xv - a[0]) / (b[0] - a[0])
        return (xv, a[1] + t * (b[1] - a[1]))
    def ix_h(a, b, yv):
        t = (yv - a[1]) / (b[1] - a[1])
        return (a[0] + t * (b[0] - a[0]), yv)
    pts = clip_edge(pts, lambda p: p[0] >= x0, lambda a, b: ix_v(a, b, x0))
    if not pts: return []
    pts = clip_edge(pts, lambda p: p[0] <= x1, lambda a, b: ix_v(a, b, x1))
    if not pts: return []
    pts = clip_edge(pts, lambda p: p[1] >= y0, lambda a, b: ix_h(a, b, y0))
    if not pts: return []
    pts = clip_edge(pts, lambda p: p[1] <= y1, lambda a, b: ix_h(a, b, y1))
    return pts

# --- RDP 단순화 ---
def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    def perp_dist(p, a, b):
        if a == b:
            return math.hypot(p[0] - a[0], p[1] - a[1])
        t = ((p[0]-a[0])*(b[0]-a[0]) + (p[1]-a[1])*(b[1]-a[1])) / ((b[0]-a[0])**2 + (b[1]-a[1])**2)
        t = max(0, min(1, t))
        q = (a[0] + t*(b[0]-a[0]), a[1] + t*(b[1]-a[1]))
        return math.hypot(p[0]-q[0], p[1]-q[1])
    # 반복 구현 (재귀 깊이 회피)
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        s, e = stack.pop()
        dmax, idx = 0.0, -1
        for i in range(s + 1, e):
            d = perp_dist(pts[i], pts[s], pts[e])
            if d > dmax:
                dmax, idx = d, i
        if dmax > eps and idx > 0:
            keep[idx] = True
            stack.append((s, idx)); stack.append((idx, e))
    return [p for p, k in zip(pts, keep) if k]

def ring_area(pts):
    s = 0.0
    for i in range(len(pts)):
        x1, y1 = pts[i]; x2, y2 = pts[(i + 1) % len(pts)]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2

def main():
    gj = fetch()
    paths = []
    total_pts = 0
    for feat in gj['features']:
        geom = feat['geometry']
        polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
        for poly in polys:
            ring = poly[0]  # 외곽 링만 (구멍=호수는 무시)
            for win in WINDOWS:
                xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
                if max(xs) < win['lo'] or min(xs) > win['hi'] or \
                   max(ys) < CFG['latMin'] or min(ys) > CFG['latMax']:
                    continue
                clipped = clip_polygon([(lon, lat) for lon, lat in ring], win['lo'], win['hi'])
                if len(clipped) < 3:
                    continue
                svg = [project(lat, lon + win['shift']) for lon, lat in clipped]
                svg = rdp(svg, EPS)
                if len(svg) < 3 or ring_area(svg) < MIN_AREA:
                    continue
                d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in svg) + 'Z'
                paths.append(d)
                total_pts += len(svg)
    dots = []
    for lat, lon, r in DOT_ISLANDS:
        x, y = project(lat, norm_lon(lon))
        dots.append([round(x, 1), round(y, 1), r])
    out = (
        '// 자동 생성: tools/build_coastline.py\n'
        '// 출처: Natural Earth 50m land (퍼블릭 도메인, naturalearthdata.com)\n'
        'window.PACIFIC = window.PACIFIC || {};\n'
        'PACIFIC.MAP = {\n'
        f'  cfg: {json.dumps(CFG)},\n'
        f'  land: {json.dumps(paths, ensure_ascii=False)},\n'
        f'  dots: {json.dumps(dots)}\n'
        '};\n'
    )
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.write(out)
    kb = os.path.getsize(OUT_PATH) / 1024
    print(f'polygons={len(paths)} points={total_pts} size={kb:.0f}KB → {OUT_PATH}')

if __name__ == '__main__':
    main()
