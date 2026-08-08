## 사이클 2 필수 5조건 확인

1. **(a) 이행** — “딱 한 번”은 사라졌고 B-25 사건·도감·TTS가 “처음으로 실전 출격”으로 통일됐습니다. 중국 주민에 대한 일본 제국군의 보복 공격과 사망도 명시됐습니다.
2. **(b) 부분 이행** — 11개 사건 모두 `sources`가 있고 13개 URL 전부 HTTPS이며 NHHC·NPS·미 육군·NARA·미 국무부 등 기관 형식도 적절합니다. 그러나 사실별 연결과 CREDITS 정정은 미완료입니다.
3. **(c) 미이행** — 미화 표현, 퀴즈의 국가 지칭, 고부하 문장과 TTS 풀이 누락이 남았습니다.
4. **(d) 이행** — 비교 버튼은 재생성하지 않고 `aria-pressed`만 갱신하며, TTS 준비 이벤트도 카드를 다시 만들지 않습니다.
5. **(e) 이행** — 항공기 막대는 실제 비율로 계산되고 최소 너비가 제거됐습니다. 해안선 3.30:1, 포커스 6.64:1, 작은 붉은 글씨 5.89:1로 목표 대비를 충족합니다.

### [심각도: 중요] 출처는 추가됐지만 “사실별 추적성”과 CREDITS 정정이 완료되지 않음

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:20), [CREDITS.md](/Users/taehyeong/Documents/GitHub/ww2/CREDITS.md:57)
- 근거: 모든 `sources`가 `{label, url}`뿐이며 사이클 2에서 요구한 `supports` 또는 `claim`이 한 건도 없습니다. 특히 징검다리 작전은 타라와 자료 하나로 콰절린·사이판까지 뒷받침하고 있고, 종전 사건의 원폭·항복 원인 논쟁도 어느 출처가 어느 문장을 지원하는지 알 수 없습니다. CREDITS는 NHHC 해설·NPS 해설·미 육군 공식사까지 모두 “기관 1차 자료”라고 부르는데, 공식 기관이 작성한 자료와 역사학적 1차 자료는 같은 개념이 아닙니다.
- 제안: 각 출처에 `supports: ['dateLabel', 'more[0]', ...]`를 추가하고 콰절린·사이판 및 종전 원인 자료를 보강하세요. CREDITS는 “공식 기관 역사 자료·해설”로 고치고 실제 외교 문서처럼 명확한 1차 자료만 별도로 표시하세요.

### [심각도: 중요] 미화 표현과 전시 국가 지칭이 여전히 남음

- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:5), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:263), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:233), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:258), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:18)
- 근거: “이야기의 주인공들”, 무기를 가리키는 “하늘의 친구들”, “용감하게 버틴”, “앞장서 싸운”, “상처를 이겨내고”, “친구 곁을 끝까지 지킨 배”, “고마운 전투기”가 화면과 TTS에 남아 있습니다. 무기에 인격·용기·감사의 가치를 부여하는 표현입니다. 전시 국가 지칭도 퀴즈 선택지의 “일본이 알려 주었어요”가 그대로라 반영 기록과 다릅니다. 그 밖의 단독 “일본”은 도시·본토·산 이름 등 지리 표현으로 대체로 적절했습니다.
- 제안: 그룹명과 함선 문안을 임무·결과·인명 피해 중심으로 중립화하고, 퀴즈 선택지는 “일본 제국이 알려 주었어요”로 통일하세요.

### [심각도: 중요] 핵심 고부하 문장과 TTS 풀이 누락이 그대로 남음

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:142), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:157), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:206), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:47)
- 근거: 니미츠·항공모함 3척·위치·응급수리를 한 단계에 몰아넣은 문장이 변경되지 않았습니다. 화면에서 설명한 “뇌격기”와 “급강하폭격기” 풀이가 TTS에서는 다시 빠집니다. 노틸러스 TTS도 잠수함→구축함→폭격기→항공모함 인과를 한 문장에 담고 있습니다. “배틀 스타”는 정답을 고른 뒤에야 설명돼 문제에 바로 진입한 어린이에게는 여전히 낯선 용어입니다.
- 제안: 용어 대신 행동을 먼저 설명하고 TTS에도 화면과 같은 풀이를 넣으세요. 노틸러스 TTS는 두 문장 이상으로 분리하고, 퀴즈 질문 자체에 “전투 참가를 나타내는 표시”를 포함하세요.

### [심각도: 중요] 징검다리 사건의 새 위치 라벨과 표식이 중복·불일치

- 파일: [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:10), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:194), [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:431)
- 근거: 사건 본표식과 콰절린 보조표식이 모두 `8.72, 167.73`에 있어 같은 자리에 겹칩니다. 본표식 라벨은 “마셜 제도”지만 사건은 길버트 제도의 타라와, 마셜 제도의 콰절린, 마리아나 제도의 사이판을 함께 다룹니다. 새 범례의 색·선 종류는 데이터와 일치하지만 이 위치 라벨은 사건 범위를 대표하지 못합니다.
- 제안: 다중 지점 사건에서는 별도 본표식을 제거하고 세 보조표식만 쓰거나, 대표 라벨을 “태평양 여러 섬”으로 바꾸고 본표식 좌표를 겹치지 않는 위치에 두세요.

### [심각도: 중요] 세로 화면에서 새 섬·사건 라벨이 카드 뒤에 가림

- 파일: [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:91), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:252), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:585), [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:206)
- 근거: `viewForEvent()`는 표식을 전체 지도 중앙에 놓지만 모바일·iPad 세로에서는 불투명 사건 카드가 지도 하단 약 절반을 덮습니다. CSS 계산상 390×844에서는 중앙 표식이 약 y=325인데 카드 영역은 대략 y=129~551이며, 768×1024도 중앙 표식이 카드 안에 들어갑니다. 새 위치 라벨을 추가했어도 핵심 대상 뷰포트에서 보이지 않습니다.
- 제안: 세로 화면에서는 카드와 지도를 문서 흐름으로 분리하거나, 보이는 지도 영역의 중앙으로 목표 좌표를 위쪽 이동하세요. 390×844와 768×1024에서 현재 표식·라벨이 카드 밖에 있는지 회귀 검사를 추가하세요.

### [심각도: 사소] 미드웨이 해전 기간과 “사흘” 부제가 불일치

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:113)
- 근거: 날짜는 6월 4~7일인데 부제는 “전쟁의 흐름을 바꾼 사흘”입니다. 날짜를 포함 계산하면 나흘이며, NHHC도 4~7일 또는 더 넓게 3~7일로 표기합니다. [NHHC 미드웨이 해전](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html)
- 제안: “전쟁의 흐름을 바꾼 해전”처럼 기간을 세지 않는 부제로 바꾸세요.

### [심각도: 사소] 사진 재수집 도구가 기존 크레딧을 여전히 지울 수 있음

- 파일: [tools/fetch_photos.py](/Users/taehyeong/Documents/GitHub/ww2/tools/fetch_photos.py:97)
- 근거: 기존 이미지가 있으면 크레딧 배열에 넣지 않고 건너뛴 뒤, 마지막에 새 배열로 `photo-credits.json`을 덮어씁니다. 전부 존재하는 현재 저장소에서 재실행하면 빈 크레딧 파일이 생성될 수 있습니다.
- 제안: 기존 JSON을 읽어 병합하고 임시 파일에서 원자적으로 교체하세요.

## 최종 판정

**조건부**입니다. 현재 상태 그대로는 최종 배포 승인이 아닙니다.

배포 전 필수 항목은 다음과 같습니다.

1. 사건 출처를 사실별로 연결하고 CREDITS의 “기관 1차 자료” 표현 정정
2. 남은 미화 문안과 퀴즈의 “일본/일본 제국” 지칭 수정
3. 미드웨이·노틸러스·배틀 스타의 고부하 문장과 TTS 풀이 보완
4. 징검다리 표식 중복·대표 라벨 및 세로 화면 표식 가림 수정
5. 미드웨이 “사흘” 기간 오류 수정

JS 문법, 상대경로, 데이터·이미지 자산, 스키마, 비교 포커스, TTS 준비 포커스, 막대 비율과 대비는 정적 검증을 통과했습니다. 실브라우저 회귀 검사는 이번 세션의 브라우저 접근 권한 제한으로 재실행하지 못했습니다.
---
## 사이클 3 수정 반영 (Claude 데이터 + terra 코드)

### 데이터 (Claude 직접)
1. **사실별 출처 추적성**: 11개 사건의 모든 sources에 `supports` 배열 추가(어느 문장·수치를 뒷받침하는지). 징검다리 작전은 타라와 하나 → 타라와(길버트)·콰절린(마셜)·사이판(마리아나) 3개 기관 자료로 보강. CREDITS는 "기관 1차 자료" → "공식 기관 역사 자료·해설"로 정정하고 1차 자료(국무부 외교문서)와 공식 해설을 구분 명시.
2. **미화·지칭**: 그룹명 "이야기의 주인공들"→"이야기에 나오는 배들", "하늘의 친구들"→"하늘을 난 비행기들". 샌프란시스코("앞장서 싸운/상처를 이겨내고"), 해먼("친구 곁을 끝까지 지킨 배"), 와일드캣("고마운 전투기") 임무·사실 중심으로 중립화. 퀴즈 선택지 "일본이 알려 주었어요"→"일본 제국이 알려 주었어요".
3. **고부하 문장·TTS**: 니미츠 문장을 "항공모함 세 척을 숨겨 두었어요 / 엔터프라이즈·호넷·급히 고친 요크타운이었어요"로 분산. 미드웨이 step4를 행동 우선("어뢰를 싣고 낮게 난 비행기…")으로 재작성하고 TTS에도 동일 반영. 노틸러스 TTS 2문장 이상 분리. 퀴즈 배틀 스타 질문에 "(전투 참가 표시)" 삽입.
4. **미드웨이 부제**: "전쟁의 흐름을 바꾼 사흘"(6/4~7은 나흘) → "전쟁의 흐름을 바꾼 해전".
5. **fetch_photos.py**: 기존 크레딧 병합 + 임시파일 원자적 교체로 재실행 시 유실 방지, 저자 절단 제거.

### 코드 (terra)
- 징검다리 다중지점: 본 좌표를 세 섬 중앙(7,158)으로 이동(콰절린 겹침 해소) + 위치 라벨 "태평양 여러 섬" + 다중지점 본표식 처리.
- 세로 화면(모바일/iPad) 사건 표식·라벨이 카드에 가리는 문제: 세로 레이아웃에서 목표 좌표를 보이는 지도 영역 중앙으로 상향.

(재검증: 헤드리스 시나리오 + 데이터 무결성 전수 — 커밋/후속 기록 참조)
