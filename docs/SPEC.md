# 태평양 대작전 — 동결 스펙 (SPEC) v1.0

> 이 문서는 **동결 계약**이다. 빌더(terra/luna)는 이 문서와 다르게 구현할 수 없고,
> 여기 명시된 파일 소유권을 넘는 파일을 수정할 수 없다.
> 변경이 필요하면 구현하지 말고 최종 보고서의 "요청사항" 섹션에 적는다.

## 0. 프로젝트 개요
- **제품명**: 태평양 대작전 — 진주만에서 미드웨이까지
- **대상**: 8세 한국 어린이(초등 저학년). 보호자가 함께 보는 상황 포함.
- **목적**: 2차 세계대전 태평양 전선(진주만·미드웨이 중심)과 미 해군을 배우는 교육 사이트.
- **배포**: GitHub Pages 프로젝트 사이트 → `https://taehyeonglim.github.io/ww2/` (**/ww2/ 서브패스**)
- **기술**: 순수 정적 HTML/CSS/JS(ES2020), 프레임워크·빌드도구·번들러 금지. ES 모듈 금지(로컬 file:// 열람 호환) — 일반 `<script>` 태그만.

## 1. 파일 구조와 소유권 (변경 금지)

| 파일 | 소유자 | 비고 |
|---|---|---|
| `index.html`, `fleet.html`, `quiz.html` | **luna** | |
| `css/common.css`, `css/fleet.css`, `css/quiz.css` | **luna** | |
| `js/common.js`, `js/fleet.js`, `js/quiz.js` | **luna** | |
| `map.html`, `css/map.css`, `js/map.js` | **terra** | |
| `js/data/events.js`, `js/data/ships.js`, `js/data/quiz-data.js` | **Claude(동결)** | 빌더 수정 절대 금지 |
| `assets/**` (이미지, pacific-paths.js) | **Claude(동결)** | 빌더 수정 절대 금지 |
| `docs/**`, `CREDITS.md`, `README.md`, `.gitignore` | **Claude(동결)** | |

- terra는 `css/common.css`·`js/common.js`를 **읽고 사용하되 수정 금지**. luna가 만든 계약(§3~§5)을 신뢰한다.
- 두 빌더 모두 새 파일 생성은 자기 소유 영역에서만 (예: terra가 `css/map-extra.css` 추가 금지 — 소유 3파일 안에서 해결).

## 2. 절대 금지 사항 (전 빌더 공통)
1. **절대경로 금지**: `href="/..."`, `src="/..."`, CSS `url(/...)` 전면 금지. HTML에서는 `./assets/...`, CSS 파일 안에서는 `../assets/...` (CSS는 css/ 폴더 기준 상대경로).
2. 외부 리소스는 **Google Fonts(§4 셸에 포함된 것)만** 허용. 다른 CDN·라이브러리·폰트·아이콘팩 금지.
3. `js/data/*.js`, `assets/**` 수정 금지. 역사 문안·수치를 **창작·수정·요약하지 말 것** — 화면에는 데이터 파일의 문자열을 그대로 사용.
4. `alert()`/`confirm()`/`prompt()` 금지. `console.error` 유발 코드 금지(최종 상태에서 콘솔 에러 0).
5. localStorage 키는 `pacific.` 접두사만 사용 (퀴즈: `pacific.quiz.best`).
6. `innerHTML`에 데이터 문자열을 넣을 때는 그대로 넣어도 된다(데이터는 신뢰 소스, HTML 태그 없음). 단 사용자 입력을 받는 기능은 없다 — 입력폼 추가 금지.

## 3. 디자인 토큰 (luna가 `css/common.css` 최상단에 그대로 정의)

```css
:root {
  /* 색 — 파스텔, 차분하고 따뜻하게 */
  --sea: #CDE8F4;          /* 바다 배경 */
  --sea-deep: #A8D4E8;     /* 바다 진한 부분/테두리 */
  --land: #EFE7C8;         /* 육지 */
  --land-line: #D6CBA3;    /* 해안선 */
  --paper: #FFFDF7;        /* 카드·페이지 배경 */
  --ink: #33415C;          /* 본문 텍스트 */
  --ink-soft: #6B7A99;     /* 보조 텍스트 */
  --navy: #2C5F8A;         /* 미군 표시(파랑) */
  --imperial: #B85C50;     /* 일본 제국군 표시(붉은 벽돌색, 선명한 빨강 금지) */
  --accent: #F2A65A;       /* 포인트 주황 */
  --good: #7FB069;         /* 정답/긍정 */
  --star: #F6C453;         /* 별·배지 */
  /* 모양 */
  --radius-lg: 24px; --radius-md: 16px; --radius-sm: 10px;
  --shadow-card: 0 4px 14px rgba(51,65,92,.12);
  /* 타이포 */
  --font-display: 'Jua', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  --font-body: 'Gowun Dodum', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif;
  /* 터치·레이어 */
  --tap: 48px;             /* 최소 터치 타겟 */
  --z-nav: 50; --z-panel: 60; --z-modal: 100; --z-toast: 120;
}
```

- 브레이크포인트: 모바일 `<600px`, 태블릿 `600–1023px`, 데스크톱 `≥1024px`. 아이패드 가로(1024×768)·세로(768×1024)가 1순위 타깃.
- 본문 글자 크기 기본 `18px` 이상, 카드 제목은 `--font-display`.
- 공통 클래스(luna가 common.css에 정의, terra도 사용 가능):
  - `.btn` 기본 버튼(최소 높이 var(--tap)), `.btn-primary`(accent 배경), `.btn-ghost`(외곽선), `.btn-big`(높이 56px+, 글자 1.25rem — 이전/다음 등 주요 진행 버튼)
  - `.card`(paper 배경, radius-lg, shadow-card), `.chip`(작은 라운드 라벨)
  - `.btn-tts`(읽어주기 버튼: 🔊 아이콘+텍스트, `hidden` 속성 시 숨김)

## 4. 공통 HTML 셸 (모든 페이지 동일 구조, luna가 기준 구현)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{페이지명} · 태평양 대작전</title>
  <meta name="description" content="8세 어린이를 위한 태평양 전쟁 역사 학습 사이트">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Jua&family=Gowun+Dodum&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./css/common.css">
  <link rel="stylesheet" href="./css/{page}.css">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚓</text></svg>">
</head>
<body class="page-{name}">
  <a class="skip-link" href="#main">본문 바로가기</a>
  <header class="site-nav">
    <a class="nav-home" href="./index.html"><span class="nav-logo" aria-hidden="true">⚓</span> 태평양 대작전</a>
    <nav class="nav-links" aria-label="주요 메뉴">
      <a href="./map.html" class="nav-link" data-page="map">🗺️ 지도</a>
      <a href="./fleet.html" class="nav-link" data-page="fleet">🚢 도감</a>
      <a href="./quiz.html" class="nav-link" data-page="quiz">⭐ 퀴즈</a>
    </nav>
  </header>
  <main id="main"> …페이지 내용… </main>
  <footer class="site-footer">
    <p>어린이 역사 공부를 위해 만든 사이트예요. 사진 출처는 <a href="https://github.com/taehyeonglim/ww2/blob/main/CREDITS.md">여기</a>에 있어요.</p>
  </footer>
  <!-- 스크립트 순서: 데이터 → common → 페이지 -->
  <script src="./js/data/{필요한 데이터}.js"></script>
  <script src="./js/common.js"></script>
  <script src="./js/{page}.js"></script>
</body>
</html>
```

- 현재 페이지 링크에는 `aria-current="page"` (common.js `initNav()`가 body class 보고 자동 부여).
- map.html은 추가로 `<script src="./assets/map/pacific-paths.js"></script>`를 데이터보다 먼저 로드.
- index.html은 페이지 전용 css/js 없이 common.css 내 스타일로 해결 (별도 파일 만들지 말 것 — index 스타일은 common.css의 `.page-home` 스코프 섹션에).

## 5. 전역 네임스페이스·공통 JS 계약 (`js/common.js`, luna 구현)

- 전역은 `window.PACIFIC` 하나만. 모든 파일 첫 줄: `window.PACIFIC = window.PACIFIC || {};`
- 데이터 파일이 제공(이미 작성됨, 수정 금지):
  - `PACIFIC.MAP` (해안선·투영 설정, assets/map/pacific-paths.js)
  - `PACIFIC.CHAPTERS`, `PACIFIC.EVENTS` (events.js)
  - `PACIFIC.SHIP_GROUPS`, `PACIFIC.SHIPS`, `PACIFIC.COMPARES` (ships.js)
  - `PACIFIC.QUIZ`, `PACIFIC.QUIZ_BADGE` (quiz-data.js)
- common.js가 제공해야 하는 것:

```js
PACIFIC.tts = {
  available: false,          // ko-* 보이스 확인 후 true (voiceschanged 이벤트 처리 필수)
  speak(text, onEnd),        // 호출 시 이전 발화 speechSynthesis.cancel() 후 새로 재생
  stop()                     // cancel
};
// available 확정(true/false) 시점에 document에 CustomEvent 'pacific:tts-ready' 발행
// 페이지 이동(beforeunload/pagehide)에서 stop() 자동 호출
PACIFIC.util = {
  initNav(),                 // aria-current 부여. common.js 로드 시 자동 실행
  bindTts(rootEl)            // rootEl 안의 .btn-tts[data-tts]에 클릭=speak(data-tts) 바인딩,
                             // available=false면 해당 버튼들에 hidden 부여.
                             // 재생 중 버튼에 .is-speaking 클래스 토글
};
```

- terra(map.js)는 `PACIFIC.util.bindTts(카드요소)`와 `PACIFIC.tts`만 사용한다. 다른 common 내부에 의존 금지.
- `.btn-tts` 마크업 계약: `<button class="btn btn-tts" data-tts="읽을 문장" aria-label="읽어주기">🔊 읽어주기</button>`

## 6. 데이터 스키마 (이미 작성 완료된 파일의 형태 — 빌더는 소비만)

### 6.1 `js/data/events.js`
```js
PACIFIC.CHAPTERS = [ { id:'ch1', title:'1장. 기습과 반격', tagline:'...' }, ... ];  // 3개
PACIFIC.EVENTS = [ {
  id, chapter, order,            // order: 1~11 전체 순서
  dateLabel, dateSub?,           // 표시용 날짜(하와이/한국 시각 구분 등)
  title, subtitle, emoji,        // 마커·카드 표시
  lat, lon,                      // WGS84. lon은 -180~180 (투영 함수가 정규화)
  zoom,                          // 1(전체)~5(최대 확대) 스토리 모드 목표 줌
  img, imgAlt, imgCredit,        // 카드 이미지(상대경로), 대체텍스트, 출처 한 줄
  story: [문장,...],             // 기본 화면: 최대 2문장만 노출
  more: [문장,...],              // "더 알아보기" 접기 내용
  ttsText,                       // 읽어주기 전용 문장(약어·숫자 풀어씀)
  arrows: [ {from:[lat,lon], to:[lat,lon], curve, color:'navy'|'imperial', kind:'attack'|'move'} ],
  extraMarkers?: [ {lat,lon,emoji,label} ],   // 징검다리 작전의 중간 섬들
  detail?: [ {step, title, text:[...], ttsText, arrows?:[...]} ],  // 심화(진주만 3단계, 미드웨이 5단계)
  parentCard?: { title, text:[...] }          // '어른과 함께 읽어요' (war-end에만)
} ];
```

### 6.2 `js/data/ships.js`
```js
PACIFIC.SHIP_GROUPS = [ {id:'core',title:'이야기의 주인공들'}, {id:'more',title:'더 만나볼 배들'},
                        {id:'aircraft',title:'하늘의 친구들'}, {id:'rival',title:'상대편은 어땠을까?'} ];
PACIFIC.SHIPS = [ {
  id, group, country:'us'|'jp',
  name, nameEn, nickname?,        // 함번 포함 영문명 필수 (예: USS Enterprise (CV-6))
  type, typeEmoji,
  art,                            // 카드용 일러스트 (assets/img/art/...)
  photo, photoAlt, photoCredit,   // 상세용 실제 사진 (assets/img/ships/...)
  lengthM,                        // 크기 비교용 숫자(미터)
  specList: [ {label, value, compare?} ],   // 제원표 (compare: 8세 눈높이 비유)
  specAsOf, sourceUrl,            // "1941년 기준", 출처 URL
  story,                          // 한 줄 소개
  funFacts: [문장,...],           // 2~3개
  fate,                           // 마지막 이야기(차분한 톤)
  ttsText
} ];
PACIFIC.COMPARES = [ {id:'soccer',label:'축구장',lengthM:105,emoji:'⚽'},
                     {id:'bus',label:'학교 버스',lengthM:11,emoji:'🚌'},
                     {id:'b63',label:'63빌딩(눕히면)',lengthM:250,emoji:'🏢'} ];
```

### 6.3 `js/data/quiz-data.js`
```js
PACIFIC.QUIZ = [ { id, question, img?, imgAlt?, choices:[3개], answer:0|1|2,
                   explain,        // 정답 시 설명(칭찬+지식)
                   encourage,      // 오답 시 격려+정답 안내
                   ttsText } ];    // 7문항
PACIFIC.QUIZ_BADGE = { name:'평화 탐험가', emoji:'🕊️', message:'...' };
```

## 7. 지도 페이지 사양 (`map.html` — terra)

### 7.1 지도 데이터·투영
- `assets/map/pacific-paths.js` 가 제공:
```js
PACIFIC.MAP = {
  cfg: { lonMin:95, lonMax:215, latMin:-42, latMax:52, width:1200, height:940 },
  land: [ 'M…Z', ... ],     // SVG path 문자열 배열 (이미 투영·클리핑된 SVG 좌표계)
  dots: [ [x, y, r], ... ]  // 지도에 없는 작은 산호섬(미드웨이 등) 보조 점 (SVG 좌표)
};
```
- 마커·화살표 배치용 투영 함수는 terra가 map.js에 구현:
```js
function project(lat, lon) {
  const c = PACIFIC.MAP.cfg;
  const L = lon < 0 ? lon + 360 : lon;          // 날짜변경선 정규화
  return [ (L - c.lonMin) * c.width  / (c.lonMax - c.lonMin),
           (c.latMax - lat) * c.height / (c.latMax - c.latMin) ];
}
```
- SVG 구성: `<svg viewBox="0 0 1200 940">` 안에 바다(rect, --sea) → land path(--land 채움, --land-line 테두리) → dots → 화살표 레이어 → 마커 레이어 순.

### 7.2 스토리 모드 (기본)
- 상단: 3개 장(chapter) 탭 + 진행 표시 `{현재}/{전체 11}` (읽기 쉬운 크기).
- 하단(모바일·태블릿 세로) 또는 우측(데스크톱·태블릿 가로): **사건 카드** — 이미지(4:3, lazy), 날짜, 제목, story 문장(최대 2), `더 알아보기` 접기(more), `.btn-tts`, 심화 있으면 `자세히 보기` 버튼.
- 진행: `[◀ 이전]` `[다음 ▶]` `.btn-big` — 화면 하단 고정 위치(카드 안 아님), 항상 같은 자리. 키보드 ←/→ 지원.
- 사건 전환 시: viewBox를 해당 사건 중심·zoom으로 **부드럽게 보간**(rAF, 600ms 내). 진행 중 다시 누르면 **이전 애니메이션 취소** 후 새 목표로. `prefers-reduced-motion: reduce`면 즉시 점프.
- 화살표: quadratic bezier(제어점은 curve 값으로 수직 오프셋), `stroke-dasharray` 진행 애니메이션(1s 내), 끝에 화살촉 marker. reduced-motion이면 애니메이션 없이 완성선 표시. 색: `color` 필드 → 토큰 매핑(navy/imperial).
- 마커: `<g>`에 파스텔 원(지름 화면기준 40px 내외) + 이모지 텍스트. 현재 사건 마커는 살짝 큰 강조(펄스는 reduced-motion 시 생략). **줌과 무관하게 화면상 크기 유지**(그룹에 역스케일 적용).
- 자동 진행·타이머 금지. 스토리 모드에서는 드래그 팬 금지(진행 버튼으로만 이동).
- `extraMarkers`(징검다리 작전): 해당 사건 표시 중에만 중간 섬 마커+순차 화살표 표시.

### 7.3 심화 모드 (detail 있는 사건: 진주만 3단계, 미드웨이 5단계)
- `자세히 보기` → 카드가 심화 스텝 UI로 전환: 스텝 제목, text(≤2문장), 스텝 전용 화살표 overlay, `1/5` 표시, 스텝 이전/다음, `돌아가기` 버튼.
- 심화 진입/이탈 시에도 지도 애니메이션 규칙 동일.

### 7.4 탐험 모드
- 우상단 토글 `🔍 탐험 모드`: 전체 지도 뷰로 리셋, 11개 마커 전부 표시, 휠/핀치 줌·드래그 팬 허용(뷰박스 한계는 지도 범위 밖 30% 이내), 마커 클릭 → 해당 사건 카드 표시(진행 버튼은 숨김, `스토리로 돌아가기` 표시).

### 7.5 마지막 사건(war-end) 특수 처리
- `parentCard`가 있으면 카드 하단에 `👨‍👧 어른과 함께 읽어요` 접기 섹션 렌더 (기본 접힘).
- 마지막 사건 다음(`다음` 한 번 더) → **엔딩 화면**: 평화 메시지 + 🕊️ + `퀴즈 풀러 가기`(./quiz.html), `도감 보러 가기`(./fleet.html) 링크 카드.

## 8. 도감 페이지 사양 (`fleet.html` — luna)
- 그룹 순서: core → more → aircraft → rival. 각 그룹 제목 + 카드 그리드(모바일 2열, 태블릿 3열, 데스크톱 4열).
- 카드: art 일러스트(정사각 비율 박스, lazy), 이름, nickname 칩, typeEmoji+type. 전체가 버튼(≥ --tap).
- 카드 클릭 → **상세 뷰**: 데스크톱 모달(.card, 배경 딤, ESC/딤클릭/닫기버튼) / 모바일·태블릿 전체 시트. 내용: photo(가로, lazy, photoCredit 캡션 작게), nameEn, story, specList 표(label/value/compare — compare는 `.chip` 강조), funFacts(⭐ 불릿), fate(차분한 스타일 인용 박스), `.btn-tts`(data-tts=ttsText), sourceUrl 작은 링크("출처 보기"), specAsOf 명시.
- rival 그룹 헤더에 한 줄: "그때 일본 제국의 군대가 쓰던 것들이에요. 지금의 일본과는 달라요."
- **크기 비교 놀이터** (`#compare` 앵커, 페이지 하단 섹션):
  - 함선 선택: lengthM 있는 항목의 가로 스크롤 칩 리스트(기본: 엔터프라이즈).
  - 비교 대상: `PACIFIC.COMPARES` 3개 **큰 버튼**(⚽축구장/🚌학교 버스/🏢63빌딩).
  - 표시: 두 개의 가로 막대(함선=navy, 대상=accent)를 같은 스케일로 렌더 + 자동 문장: "엔터프라이즈는 학교 버스 약 23대를 이은 길이예요!" (`Math.round(ship/target)` ≥2일 때 "약 N개", <2일 때 "축구장 약 2.4개" 소수1). 이모지를 막대 안에 반복 배치(최대 30개, 넘치면 생략).

## 9. 퀴즈 페이지 사양 (`quiz.html` — luna)
- 시작 화면: 제목, "7문제를 풀고 평화 탐험가 배지를 받아요!", `시작하기` .btn-big.
- 문항 화면: 진행 점(●●○…), 질문(큰 글씨), img 있으면 표시, 선택지 3개 세로 `.btn-big`(전체 폭).
- 선택 즉시 채점: 정답 → 버튼 --good 강조 + explain 카드. 오답 → 선택 버튼 흔들림(reduced-motion 시 색만)+ 정답 버튼 --good 표시 + encourage 카드. 채점 후 선택지 비활성, `다음 문제` 버튼 표시.
- 완료 화면: 점수(N/7), `PACIFIC.QUIZ_BADGE` 렌더(🕊️ 큰 이모지+이름+message), 7/7이면 축하 강조(별 뿌림은 CSS로, reduced-motion 시 정적), `다시 풀기`, `지도로 가기` 링크. localStorage `pacific.quiz.best`에 최고 점수 저장·표시("최고 기록: N/7").
- 문제 순서는 데이터 순서 고정(랜덤 금지 — 아이가 반복하며 익히는 것이 목적).

## 10. 홈 페이지 사양 (`index.html` — luna, 스타일은 common.css 내 .page-home 스코프)
- 히어로: 마스코트 이미지(`assets/img/art/mascot-mari.png`, 갈매기 '마리'), 제목 "태평양 대작전", 부제 "진주만에서 미드웨이까지", 안내문 1문장: "옛날, 넓은 태평양 바다에서 있었던 진짜 이야기를 만나 보세요."
- 큰 카드 4개(2×2 그리드, 모바일 1열): 🗺️ 전쟁 이야기 지도(./map.html) / 🚢 군함 도감(./fleet.html) / ⭐ 역사 퀴즈(./quiz.html) / 📏 크기 비교(./fleet.html#compare). 각 카드: 이모지 크게, 제목, 한 줄 설명.
- 하단 안내 카드(작게): "이 이야기에는 슬픈 장면도 있어요. 궁금한 것은 어른과 함께 이야기해 보세요." + 히어로 일러스트(`assets/img/art/hero.png`)는 히어로 섹션 배경 혹은 카드 위 배너로.

## 11. 자산 규칙 (Claude 관리 — 빌더는 경로 그대로 사용)
- 사진: `assets/img/ships/{id}.jpg` (id는 ships.js의 id와 동일), 사건: `assets/img/events/{event-id}.jpg`
- 일러스트: `assets/img/art/ship-{id}.png`, `assets/img/art/mascot-mari.png`, `assets/img/art/hero.png`
- 모든 `<img>`: `alt` 필수, `loading="lazy"`(첫 화면 히어로 제외), `width`/`height` 속성 또는 CSS aspect-ratio로 CLS 방지.
- 데이터 파일의 img 경로가 진실이다 — 빌더는 경로를 하드코딩하지 말고 데이터에서 읽는다(마스코트·히어로 등 데이터 밖 자산은 §10·§11 경로 사용).

## 12. 접근성·품질 기준 (검수 게이트)
- 콘솔 에러 0, 네트워크 404 0 (로컬·라이브 모두)
- 터치 타겟 ≥48px, 본문 대비비 4.5:1 이상
- 키보드만으로 스토리 진행·퀴즈 풀이 가능, 모달 ESC 닫기
- `prefers-reduced-motion` 전면 존중(§7, §9 명시 지점)
- TTS: ko 보이스 없으면 `.btn-tts` 숨김, 페이지 이동 시 정지
- iPad(768×1024, 1024×768)·데스크톱(1280+)·모바일(390×844)에서 레이아웃 깨짐 없음
- `lang="ko"`, 시맨틱 랜드마크(header/main/footer/nav), 이미지 alt

## 13. 지원 브라우저
최신 Chrome / Edge / Safari(데스크톱), iPad Safari, Android Chrome. IE·구형 브라우저 미지원.

## 14. QA 시나리오 (검수자가 수행)
1. 홈 → 4카드 각각 이동/복귀
2. 지도: 1→11 스토리 완주(진행표시 확인), 진주만·미드웨이 심화 완주, 더 알아보기/어른과 함께 읽어요 펼침, 탐험 모드 팬·줌·마커 클릭, 엔딩 화면 링크
3. 도감: 4그룹 렌더, 카드 상세 열기/닫기(ESC 포함), 출처 링크, 크기 비교 3대상×함선 변경
4. 퀴즈: 7문항 완주(정답/오답 각각), 배지 화면, 다시 풀기, 최고 기록 갱신 확인
5. 읽어주기: 지원 브라우저에서 재생/전환 시 정지, 미지원 시 버튼 숨김
6. 뷰포트 3종 + reduced-motion 모드 확인, 콘솔·네트워크 패널 확인
