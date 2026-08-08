# 빌드 지시서 — terra (태평양 전선 지도 담당)

당신은 이 프로젝트의 지도 인터랙션 구현자입니다. 반드시 먼저 `docs/SPEC.md` 전체를 정독하세요.
SPEC은 동결 계약입니다. SPEC §7이 당신의 핵심 명세입니다.

## 소유 파일 (이 파일들만 생성·수정 가능)
- `map.html`, `css/map.css`, `js/map.js`

## 절대 금지
- `js/data/**`, `assets/**`, `css/common.css`, `js/common.js`, 다른 페이지 파일 수정 금지
- git 명령 실행 금지, 서버 실행 금지, 패키지 설치 금지, 새 파일 추가 금지(소유 3개 파일만)
- 역사 문안 창작 금지 — 카드 텍스트는 `PACIFIC.EVENTS`의 문자열 그대로 사용
- 절대경로(`/...`) 금지 (SPEC §2)

## 병렬 개발 주의
`css/common.css`와 `js/common.js`는 다른 구현자가 동시에 만들고 있어 아직 없을 수 있습니다.
- map.html은 SPEC §4 셸 구조를 그대로 따르고(common.css/common.js 로드 포함), 내비 마크업은 SPEC §4의 것을 정확히 복사하세요.
- `PACIFIC.tts`, `PACIFIC.util.bindTts`는 SPEC §5 계약대로 존재한다고 믿고 사용하되, `PACIFIC.util?.bindTts` 형태로 방어해 없어도 크래시 나지 않게 하세요.
- 지도 페이지 전용 스타일은 전부 `css/map.css`에. 공통 토큰(CSS 변수)은 var(--...)로 사용만 하세요.

## 구현 범위 — SPEC §7 전체
1. **지도 렌더**: `PACIFIC.MAP`(cfg/land/dots)로 SVG 구성, project() 함수(§7.1 공식 그대로)
2. **스토리 모드**: 3장 탭 + 진행표시(n/11) + 고정 위치 [◀이전][다음▶] .btn-big + 키보드 ←/→ + 사건 카드(이미지·날짜·story 2문장·더 알아보기 접기·읽어주기·자세히 보기)
3. **viewBox 애니메이션**: rAF 보간 600ms, 진행 중 취소 가능, reduced-motion 시 즉시 점프
4. **화살표**: quadratic bezier + stroke-dasharray 그리기 애니메이션 + 화살촉, color 토큰 매핑(navy/imperial), kind별 스타일(attack 실선/move 점선 권장)
5. **마커**: 파스텔 원+이모지, 현재 사건 강조, 줌 무관 화면 크기 유지(역스케일), extraMarkers 지원
6. **심화 모드**: detail 있는 사건(진주만 3단계, 미드웨이 5단계)의 스텝 UI(§7.3)
7. **탐험 모드**: 토글, 전체 뷰, 휠/핀치 줌+드래그 팬(범위 제한), 마커 클릭→카드(§7.4)
8. **war-end 특수**: parentCard '어른과 함께 읽어요' 접기 + 마지막 다음→엔딩 화면(§7.5)
9. **반응형**: 카드가 모바일·태블릿 세로=하단 시트, 데스크톱·가로=우측 패널 (SPEC §3 브레이크포인트)

## 데이터 (이미 존재, 소비만)
- `assets/map/pacific-paths.js` → `PACIFIC.MAP` (§7.1 형식)
- `js/data/events.js` → `PACIFIC.CHAPTERS`(3), `PACIFIC.EVENTS`(11, order 1~11)
- 이벤트 이미지 `assets/img/events/*.jpg`는 모두 존재함

## 품질 게이트 (스스로 확인 후 보고)
- `node --check js/map.js` 통과
- `href="/` `src="/` 패턴 0건, `url(/` 0건
- 11개 사건 순회·심화 8스텝·탐험 모드 전환 로직에 명백한 결함 없음 (코드 워크스루로 자체 검증)
- `prefers-reduced-motion` 전 지점 처리, 키보드 ←/→, 터치 타겟 ≥48px
- 콘솔 에러를 낼 코드 없음

## 완료 보고 (최종 메시지에 이 형식으로)
1. 구현 요약 (파일별 1~2줄)
2. 게이트 자체 확인 결과
3. 요청사항: SPEC 계약 중 변경이 필요하다고 판단한 것 (구현하지 말고 여기 적기)
