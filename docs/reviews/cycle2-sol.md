### [심각도: 중요] 둘리틀 공습 수정이 데이터 사이에서 충돌하고 중국 민간인 피해를 지나치게 완곡하게 표현

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:73), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:357)

- 근거: 사건 설명은 “항공모함에서 처음으로 실전 출격”이라고 올바르게 고쳤지만, B-25 도감은 여전히 “딱 한 번 항공모함에서 날아올랐다”고 단정합니다. 공습 전 호넷에서 B-25 두 대의 시험 이륙이 있었습니다. 또한 “중국 사람들이 큰 피해를 입기도 했어요”는 조직적인 보복 공격으로 많은 주민이 목숨을 잃었다는 사실을 선택적·가벼운 피해처럼 만듭니다. 미 해군 자료는 시험 이륙과 중국 지역에 대한 대규모 보복을 모두 설명합니다. [NHHC 둘리틀 공습 해설](https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-004/h-004-4.html)

- 수정 제안: 도감의 story·TTS를 “둘리틀 공습에서 B-25가 항공모함에서 처음으로 실전 출격했어요”로 통일하세요. 중국 관련 문장은 “공습 뒤 일본 제국군은 미군을 도운 중국 지역을 보복 공격했고, 많은 주민이 목숨을 잃었어요” 정도로 구체화하되 참혹한 세부 묘사는 생략하면 8세에게도 적절합니다.

### [심각도: 중요] 사실별 출처 추적성이 사실상 미반영 상태

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:11), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:35), [CREDITS.md](/Users/taehyeong/Documents/GitHub/ww2/CREDITS.md:51), [README.md](/Users/taehyeong/Documents/GitHub/ww2/README.md:36)

- 근거: 11개 사건 중 `sources`나 `sourceUrl`이 있는 사건은 0개입니다. 함선도 18개 중 13개가 여전히 위키백과이고, 렉싱턴 링크는 제원 자료가 아니라 사진 모음 페이지이며, 야마토 링크는 상세 제원 페이지가 아닌 박물관 영문 홈입니다. 그런데 CREDITS는 각 `sourceUrl`을 “1차 출처”라고 단정합니다. 1차에서 가장 중요한 이월 항목이 아직 해결되지 않았습니다.

- 수정 제안: 이번 배포 전에 모든 사건에 `sources: [{label, url, supports: ['dateLabel', 'more[1]', ...]}]`처럼 어떤 문장·수치를 뒷받침하는지 표시하세요. 함선의 13개 위키백과 링크도 공식 함력·박물관·공식 항공기 자료로 교체해야 합니다. 지도 카드에는 보호자용 “자료 보기”를 제공하면 좋습니다.

- 남은 숙제 판단: **이번에 꼭 고쳐야 합니다.** 단순 참고문헌 자동 생성이나 별도 CMS는 다음으로 미뤄도 되지만, 11개 사건의 사실별 출처 연결은 분량이 작고 이번 검수에서 문안 충돌이 다시 발견된 만큼 더 미루기 어렵습니다.

### [심각도: 중요] 전쟁 미화 문안이 상당수 남아 있음

- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:6), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:158), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:284), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:336), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:362), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:256), [index.html](/Users/taehyeong/Documents/GitHub/ww2/index.html:49)

- 근거: “용감한 전함”, “상처투성이가 되어도 포기하지 않는 배”, “미드웨이의 주인공”, “태평양 전쟁 최고의 폭격기”, “그 용기를 우리는 기억해요”, “명작 폭격기”, “용감하게 버틴 이야기”가 남아 있습니다. 특히 무기 자체에 용기·의지·도덕적 가치를 부여하고 미국 측 장비에만 집중되어 있어 README의 “전쟁을 미화하지 않는다”는 원칙과 충돌합니다.

- 수정 제안: 무기는 임무와 결과로 설명하세요. 예를 들어 “네바다는 진주만에서 움직일 수 있었던 유일한 전함”, “SBD는 미드웨이에서 일본 제국 항공모함을 공격한 폭격기”처럼 바꾸면 됩니다. 사람의 용기를 다룰 때만 인명 피해와 함께 제한적으로 사용하고, 그룹명도 “이야기에 나오는 배들·비행기들”로 중립화하세요.

### [심각도: 중요] ‘일본’과 ‘일본 제국’ 지칭 통일이 미완료이고 미국 측 시점 표현이 남음

- 파일: [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:18), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:206), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:287), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:48)

- 근거: 퀴즈의 “일본 함대/일본이 알려 주었어요”, 노틸러스·SBD 설명의 “일본 구축함/일본 항공모함”은 모두 전시 군대를 가리키지만 “일본 제국” 구분을 적용하지 않았습니다. 진주만 심화의 “우리 편 비행기”도 한국 어린이 화자를 미국 측에 놓습니다. 실제 레이더 담당자는 도착 예정이던 미군 B-17로 오인했습니다. [NPS 오파나 레이더 기록](https://www.nps.gov/perl/learn/historyculture/opana-mobile-radar-site.htm)

- 수정 제안: 군대·함선은 “일본 제국 함대/일본 제국 해군 구축함”으로, 지리·현대 국가는 “일본”으로 통일하세요. “우리 편 비행기”는 “미국 비행기” 또는 “도착 예정이던 미군 B-17”로 바꾸세요.

### [심각도: 중요] [확인 필요] 8세 어휘 수정이 괄호 풀이에 머물렀고 TTS에는 풀이가 빠짐

- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:139), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:154), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:209), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:434), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:47)

- 근거: “니미츠 제독+항공모함 3척+미드웨이 북동쪽+응급수리”, “뇌격기+어뢰+급강하폭격기+항공모함 3척”을 한 단계의 두 문장에 몰아넣었습니다. 노틸러스 문장은 잠수함·구축함·폭격기·항공모함의 인과를 한 번에 따라가야 합니다. 제로센 문장은 방호판·연료탱크 장치·피격 결과가 한 문장에 중첩됩니다. 화면의 괄호 풀이도 TTS에서는 삭제되어 청각 이용자의 어휘 부하가 더 큽니다. 퀴즈의 “배틀 스타” 역시 직접 진입한 어린이에게 설명이 없습니다.

- 수정 제안: “먼저 어뢰를 싣고 낮게 난 비행기들이 공격했지만 큰 피해를 입었어요. 그 뒤 높은 곳에서 내려오며 폭탄을 떨어뜨린 비행기들이 항공모함 세 척을 맞혔어요”처럼 용어보다 행동을 먼저 설명하세요. 제로센은 “초기형에는 조종사를 지키는 판과 연료통의 불을 막는 장치가 없었어요. 그래서 공격받으면 불이 쉽게 났어요”로 나누고 TTS에도 같은 풀이를 넣으세요.

- 남은 숙제 판단: 위의 구체적인 장문과 TTS 누락은 **이번에 꼭 수정**해야 합니다. 전체 문안 재작성과 초등 2학년 3~5명의 실제 소리 내어 읽기 시험은 다음 사이클로 미뤄도 됩니다.

### [심각도: 중요] 동적 화면 포커스 수정이 크기 비교와 TTS 준비 경로에는 적용되지 않음

- 파일: [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:215), [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:270), [js/common.js](/Users/taehyeong/Documents/GitHub/ww2/js/common.js:139), [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:840)

- 근거: 크기 비교 버튼을 누르면 `renderCompareButtons()`가 현재 포커스된 버튼까지 `innerHTML`로 교체하므로 포커스가 `body`로 떨어집니다. 또한 음성 목록이 늦게 결정되면 `pacific:tts-ready`에서 지도 카드 전체를 다시 만들기 때문에 카드 안 버튼·`summary`의 포커스와 펼침 상태가 사라질 수 있습니다. WAI는 포커스된 DOM 요소를 제거할 때 논리적인 새 위치로 포커스를 옮겨야 한다고 설명합니다. [WAI 키보드 인터페이스 지침](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)

- 수정 제안: 비교 버튼은 재생성하지 말고 기존 노드의 `aria-pressed`만 갱신하세요. 재생성이 필요하면 같은 `data-*`의 새 버튼에 포커스를 복원하세요. 지도에서는 이미 `bindTts()`가 버튼 표시 상태를 갱신하므로 별도의 `renderCard()` 이벤트 처리기를 제거하세요.

### [심각도: 중요] 항공기 크기 비교 문장은 고쳤지만 막대 그림은 여전히 잘못된 비율

- 파일: [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:244), [css/fleet.css](/Users/taehyeong/Documents/GitHub/ww2/css/fleet.css:409)

- 근거: 제로센과 63빌딩의 실제 길이 비율은 `9/250=3.6%`지만 막대에 `min-width: 50px`이 적용됩니다. 항공기 막대가 실제 3.6%가 되려면 트랙이 약 1,389px보다 넓어야 하므로, 현재 모든 목표 뷰포트에서 실제보다 크게 표시됩니다. 문장의 “약 28대”와 시각 자료가 서로 모순됩니다.

- 수정 제안: 막대의 `min-width`를 없애고 작은 값은 끝점 마커나 막대 밖 아이콘으로 보이게 하세요. 390·768·1280px에서 제로센/SBD와 63빌딩 조합의 계산 너비를 자동 검증하세요.

### [심각도: 중요] 텍스트 대비는 일부 고쳤지만 지도·포커스·일부 붉은 글씨 대비는 여전히 기준 미달

- 파일: [css/common.css](/Users/taehyeong/Documents/GitHub/ww2/css/common.css:73), [css/common.css](/Users/taehyeong/Documents/GitHub/ww2/css/common.css:328), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:133), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:285), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:350)

- 근거: 계산상 육지 `#EFE7C8`와 바다 `#CDE8F4`는 약 1.03:1, 해안선 `#D6CBA3`와 바다는 약 1.27:1입니다. 지도에서 육지와 바다 구분이 핵심인데 WAI의 의미 있는 그래픽 3:1 기준에 크게 못 미칩니다. 포커스 윤곽선 `#F2A65A`도 paper에서 약 1.99:1, sea에서 약 1.59:1입니다. `--imperial` 글씨는 paper에서 약 4.41:1이라 1rem인 `detail-kicker`는 4.5:1에 미달합니다. [WCAG 비텍스트 대비](https://www.w3.org/WAI/WCAG22/understanding/non-text-contrast.html), [WCAG 텍스트 대비](https://www.w3.org/TR/WCAG22/)

- 수정 제안: 해안선이나 육지 외곽에 3:1 이상의 어두운 경계를 사용하고, 포커스는 navy+paper의 이중 윤곽선으로 바꾸세요. 붉은 화살표용 토큰과 작은 글씨용 더 어두운 `--imperial-text`를 분리하는 편이 안전합니다.

### [심각도: 중요] 지도 화살표가 색에만 의존하고 범례·대체 설명이 없음

- 파일: [map.html](/Users/taehyeong/Documents/GitHub/ww2/map.html:38), [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:182), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:153)

- 근거: 파랑과 벽돌색이 어느 편인지 화면에 범례가 없고 SVG 설명도 “이야기를 따라 움직이는 태평양 지도”뿐입니다. 점선/실선은 이동·공격을 구분하지만 어느 군대인지는 색만으로 구분합니다. 이는 색을 유일한 정보 전달 수단으로 사용하지 말라는 기준과 맞지 않습니다. [WCAG 색상 사용](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)

- 수정 제안: “파랑=미국·연합군, 벽돌색=일본 제국군, 점선=이동, 실선=공격” 범례를 추가하고, 현재 사건의 이동 방향을 SVG `desc` 또는 카드 내 짧은 텍스트로 제공하세요.

### [심각도: 사소] 아카기·히류의 자침 처리가 여전히 생략됨

- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:388), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:412)

- 근거: “폭격으로 크게 부서진 뒤 가라앉았다”는 문장은 자연 침몰처럼 읽힙니다. 두 배 모두 폭격으로 회복 불가능한 피해를 입은 뒤 일본 제국 해군 구축함의 어뢰로 자침됐습니다. [NHHC 미드웨이 해전 기록](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html)

- 수정 제안: fate와 TTS를 “폭격으로 크게 부서진 뒤, 일본 제국 해군이 배를 가라앉혔어요”로 통일하세요. 8세 문안에서는 ‘자침’이라는 용어를 쓰지 않아도 됩니다.

### [심각도: 사소] 사진 크레딧 오타와 재수집 시 출처 기록 유실 가능성

- 파일: [CREDITS.md](/Users/taehyeong/Documents/GitHub/ww2/CREDITS.md:13), [tools/fetch_photos.py](/Users/taehyeong/Documents/GitHub/ww2/tools/fetch_photos.py:102), [tools/fetch_photos.py](/Users/taehyeong/Documents/GitHub/ww2/tools/fetch_photos.py:126)

- 근거: 이오지마 촬영자 정보가 `magaz`에서 잘렸습니다. 수집기가 저자 문자열을 120자로 자르기 때문입니다. 더 큰 문제는 기존 이미지가 있으면 크레딧 배열에 넣지 않고 건너뛴 뒤 `photo-credits.json`을 덮어쓰므로, 재실행하면 기존 출처 기록이 빈 배열로 사라질 수 있다는 점입니다.

- 수정 제안: 저자 문자열 임의 절단을 제거하고 기존 JSON을 불러와 병합하거나, 건너뛴 파일도 메타데이터를 유지하세요. 임시 파일에 쓴 후 원자적으로 교체하는 편이 안전합니다.

### [심각도: 사소] 도감 페이지 배경 선택자 오타

- 파일: [css/fleet.css](/Users/taehyeong/Documents/GitHub/ww2/css/fleet.css:1), [fleet.html](/Users/taehyeong/Documents/GitHub/ww2/fleet.html:15)

- 근거: CSS는 `.fleet-page`를 사용하지만 실제 body 클래스는 `.page-fleet`입니다. 따라서 의도한 도감 전용 방사형 배경이 한 번도 적용되지 않습니다.

- 수정 제안: 선택자를 `.page-fleet`으로 고치고 셸 클래스와 CSS 선택자 일치 여부를 정적 게이트에 추가하세요.

## 총평: 2차 배포 가능 여부

**조건부 가능**입니다.

치명 오류는 없고 JS 문법, 사건·함선·퀴즈 스키마, ID·순서, 이미지 경로와 상대경로 검증은 통과했습니다. 다만 배포 전에 반드시 처리해야 할 조건은 다음입니다.

1. 둘리틀의 “딱 한 번” 오류와 중국 민간인 피해 문안 수정
2. 11개 사건의 사실별 출처 필드 추가 및 CREDITS의 허위 “1차 출처” 설명 정정
3. 남은 전쟁 미화·국가 지칭과 핵심 고부하 문장/TTS 수정
4. 비교 UI와 TTS 준비 시 포커스 유실 수정
5. 항공기 비교 막대 비율과 지도·포커스 대비 수정

전체 어휘 재작성과 실제 어린이 읽기 시험, 크레딧 수집 도구 및 CSS 오타는 다음 유지보수 배치로 넘길 수 있지만, 위 다섯 조건을 충족하지 않은 현재 상태 그대로의 2차 배포는 권하지 않습니다.
---
## 사이클 2 수정 반영 (Claude 데이터 + terra/luna 코드)

### 데이터 (Claude 직접)
- 둘리틀: B-25 도감 "딱 한 번"→"처음으로 실전 출격"으로 사건 설명과 통일. 중국 민간인 피해를 "일본 제국군의 보복 공격으로 많은 주민이 목숨을 잃었어요"로 구체화.
- 사실별 출처: **11개 사건 모두 `sources` 필드 추가**(NHHC·NPS·미 육군 공식사·국립문서기록관리청·국무부). 미국 함선·항공기 14종 `sourceUrl`을 NHHC 공식(DANFS·해군항공박물관)으로 교체. 일본 상대편 4종은 위키/박물관 유지하되 CREDITS에 "1차 기관 자료 아님" 정직 표기.
- 미화 중립화: 네바다 "용감한 전함/포기하지 않는 배"→임무 서술, SBD "미드웨이의 주인공/최고의 폭격기"→기능 서술, TBD "그 용기를 우리는 기억"→"많은 대원이 목숨을 잃었어요/우리는 그들을 기억", B-25 "명작"→중립.
- 일본 제국 지칭 통일: 노틸러스·SBD·퀴즈의 "일본 함대/구축함/항공모함"→"일본 제국 …". 진주만 "우리 편 비행기"→"도착할 예정이던 미군 비행기"(한국 화자를 미국 측에 놓지 않음).
- 어휘 분해: 제로센("초기형에는 …판과 … 장치가 없었어요. 그래서 …불이 쉽게 났어요"), 노틸러스 인과 2문장 분리, 퀴즈 배틀 스타 설명 추가.
- 아카기·히류: "폭격으로 크게 부서진 뒤, 일본 제국 해군이 배를 가라앉혔어요"(자침 명확화, '자침' 용어는 미사용).
- CREDITS: 이오지마 촬영자 잘림 복원, "1차 출처" 과장 표현 정정. fetch_photos.py 저자 절단 제거.

### 코드 (terra/luna) — 별도 보고서 docs 하단/커밋 참조
- terra: TTS 준비 시 카드 재생성 제거(포커스 유지), 지도 육지/바다 대비 강화, 화살표 범례+방향 desc, 대양 사건 섬 라벨, 사건 sources "자료 보기" 링크.
- luna: 크기비교 aria-pressed만 토글(포커스 유지), 항공기 막대 min-width 제거(비율 정확), --land-line/--imperial-text 대비, 포커스 이중 윤곽, .page-fleet 오타 수정.

(재검증 결과는 커밋 메시지 및 이후 헤드리스 테스트 기록 참조)
