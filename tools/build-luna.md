# 빌드 지시서 — luna (홈·도감·퀴즈·공통 담당)

당신은 이 프로젝트의 프론트엔드 구현자입니다. 반드시 먼저 `docs/SPEC.md` 전체를 정독하세요.
SPEC은 동결 계약입니다. SPEC과 이 지시서가 요구하지 않은 것을 창작하지 마세요.

## 소유 파일 (이 파일들만 생성·수정 가능)
- `index.html`, `fleet.html`, `quiz.html`
- `css/common.css`, `css/fleet.css`, `css/quiz.css`
- `js/common.js`, `js/fleet.js`, `js/quiz.js`

## 절대 금지
- `js/data/**`, `assets/**`, `map.html`, `css/map.css`, `js/map.js`, `docs/**` 수정 금지
- git 명령 실행 금지, 서버 실행 금지, 패키지 설치 금지, 새 파일 추가 금지(소유 9개 파일만)
- 역사 문안 창작 금지 — 화면 텍스트는 데이터 파일(PACIFIC.*)의 문자열을 그대로 사용
- 절대경로(`/...`) 금지 — HTML은 `./`, CSS는 `../` 상대경로 (SPEC §2)

## 구현 범위
1. **css/common.css**: SPEC §3의 디자인 토큰 블록을 그대로 최상단에 + 공통 셸 스타일(내비/푸터/버튼/카드/칩/skip-link) + `.page-home` 스코프의 홈 스타일 전부 (SPEC §4, §10)
2. **js/common.js**: SPEC §5 계약 전부 — `PACIFIC.tts`(voiceschanged 처리, ko 보이스 감지, speak/stop, pacific:tts-ready 이벤트, pagehide 시 stop), `PACIFIC.util.initNav()`, `PACIFIC.util.bindTts(rootEl)`(.is-speaking 토글 포함)
3. **index.html**: SPEC §10 (히어로+마스코트, 카드 4개, 하단 안내 카드)
4. **fleet.html + css/fleet.css + js/fleet.js**: SPEC §8 전부 (4그룹 그리드, 상세 모달/시트, ESC/딤 닫기, specList 표, funFacts, fate, 출처 링크, `#compare` 크기 비교 놀이터 — 막대 스케일 + 자동 문장 + 이모지 반복)
5. **quiz.html + css/quiz.css + js/quiz.js**: SPEC §9 전부 (시작→7문항→완료 배지, 즉시 채점, 격려 톤, localStorage `pacific.quiz.best`, 진행 점)

## 데이터 (이미 존재, 소비만)
- `js/data/ships.js` → `PACIFIC.SHIP_GROUPS`, `PACIFIC.SHIPS`(18개), `PACIFIC.COMPARES`
- `js/data/quiz-data.js` → `PACIFIC.QUIZ`(7문항), `PACIFIC.QUIZ_BADGE`
- 이미지 파일 중 `assets/img/art/*.png` 일부는 아직 생성 중일 수 있음 — **존재 여부를 확인하지 말고 데이터의 경로를 그대로 사용**하세요.

## 품질 게이트 (스스로 확인 후 보고)
- `node --check js/common.js js/fleet.js js/quiz.js` 통과
- HTML에 `href="/` 또는 `src="/` 패턴 0건
- 세 HTML 모두 SPEC §4 셸 구조·내비 마크업 동일, `aria-current` 로직 동작
- 터치 타겟 ≥48px, `prefers-reduced-motion` 처리, 이미지 `alt`+`loading="lazy"`+aspect-ratio(CLS 방지)
- 콘솔 에러를 낼 코드 없음 (존재하지 않는 요소 참조 등)

## 완료 보고 (최종 메시지에 이 형식으로)
1. 구현 요약 (파일별 1~2줄)
2. 게이트 자체 확인 결과
3. 요청사항: SPEC 계약 중 변경이 필요하다고 판단한 것 (구현하지 말고 여기 적기)
