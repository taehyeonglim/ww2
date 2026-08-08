#!/usr/bin/env bash
# 정적 품질 게이트 — 빌드/수정 후 매번 실행 (토큰 0 검증)
cd "$(dirname "$0")/.." || exit 1
FAIL=0
note() { echo "  $1"; }
fail() { echo "❌ $1"; FAIL=1; }
pass() { echo "✅ $1"; }

echo "=== 게이트 1: JS 문법 ==="
for f in js/*.js js/data/*.js assets/map/*.js; do
  [ -f "$f" ] || continue
  if node --check "$f" 2>/dev/null; then :; else fail "문법 오류: $f"; fi
done
[ $FAIL -eq 0 ] && pass "모든 JS 문법 통과"

echo "=== 게이트 2: 절대경로 금지 ==="
ABS=$(grep -n 'href="/[^/]\|src="/[^/]' *.html 2>/dev/null; grep -n 'url(/' css/*.css 2>/dev/null)
if [ -n "$ABS" ]; then fail "절대경로 발견:"; echo "$ABS"; else pass "절대경로 0건"; fi

echo "=== 게이트 3: 동결 파일 무결성 (빌더 수정 금지 확인) ==="
FROZEN_DIFF=$(git status --porcelain js/data/ assets/ docs/SPEC.md 2>/dev/null | grep -v '^??' )
if [ -n "$FROZEN_DIFF" ]; then fail "동결 파일이 수정됨:"; echo "$FROZEN_DIFF"; else pass "동결 파일 무결"; fi

echo "=== 게이트 4: 필수 파일 존재 ==="
for f in index.html map.html fleet.html quiz.html css/common.css css/map.css css/fleet.css css/quiz.css js/common.js js/map.js js/fleet.js js/quiz.js; do
  [ -f "$f" ] || fail "누락: $f"
done
[ $FAIL -eq 0 ] && pass "필수 파일 12개 존재"

echo "=== 게이트 5: HTML 참조 자산 존재 ==="
MISS=0
for html in *.html; do
  for ref in $(grep -o 'src="\./[^"]*"' "$html" | sed 's/src="\.\///;s/"//'); do
    [ -f "$ref" ] || { fail "$html → 없는 파일: $ref"; MISS=1; }
  done
done
[ $MISS -eq 0 ] && pass "HTML 참조 자산 모두 존재"

echo "=== 게이트 6: 데이터 참조 이미지 존재 ==="
node - << 'EOF'
global.window = global;
require('./assets/map/pacific-paths.js');
require('./js/data/events.js');
require('./js/data/ships.js');
require('./js/data/quiz-data.js');
const fs = require('fs');
let miss = [];
const chk = p => { if (p && !fs.existsSync(p)) miss.push(p); };
PACIFIC.EVENTS.forEach(e => chk(e.img));
PACIFIC.SHIPS.forEach(s => { chk(s.photo); chk(s.art); });
PACIFIC.QUIZ.forEach(q => chk(q.img));
if (miss.length) { console.log('❌ 데이터가 참조하는 없는 파일:', miss); process.exit(1); }
console.log('✅ 데이터 참조 이미지', PACIFIC.SHIPS.length*2 + PACIFIC.EVENTS.length, '건 모두 존재');
EOF
[ $? -ne 0 ] && FAIL=1

echo "=== 게이트 7: 셸 구조 일관성 ==="
for html in index.html map.html fleet.html quiz.html; do
  [ -f "$html" ] || continue
  grep -q 'class="site-nav"' "$html" || fail "$html: site-nav 없음"
  grep -q 'lang="ko"' "$html" || fail "$html: lang=ko 없음"
  grep -q 'id="main"' "$html" || fail "$html: main id 없음"
done
pass "셸 구조 확인 완료 (위 ❌ 없으면 통과)"

echo ""
if [ $FAIL -eq 0 ]; then echo "🎉 전체 게이트 통과"; else echo "💥 게이트 실패 — 위 항목 수정 필요"; exit 1; fi
