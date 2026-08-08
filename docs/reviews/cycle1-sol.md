### [심각도: 중요] 진주만 공격의 사전 경보를 “아무도 몰랐다”로 단정
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:39)
- 근거: “아무도 눈치채지 못했어요”는 공격 징후도 전혀 감지되지 않은 것처럼 읽힙니다. 실제로 오파나 레이더가 07:02에 공격대 약 180기를 발견해 보고했지만, 담당 장교가 B-17 편대로 오인했습니다. [미국 국립공원관리청 오파나 레이더 기록](https://www.nps.gov/perl/learn/historyculture/opana-mobile-radar-site.htm)
- 수정 제안: “레이더가 비행기들을 발견해 보고했지만, 공격대인 줄 알아차리지 못했어요”로 교체하세요.

### [심각도: 중요] 둘리틀 공습을 ‘최초의 도쿄 보복’으로 과도하게 단순화
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:68), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:85)
- 근거: B-25의 항공모함 이륙은 공습 전에 이미 호넷에서 시험되었으므로 “항공모함에서 뜨는 건 처음”은 “첫 실전 출격”으로 한정해야 합니다. 공격 대상도 도쿄뿐 아니라 요코스카·요코하마·나고야·고베 등이었고, 이후 중국 민간인들이 일본군의 대규모 보복 피해를 입었는데 현재 문안은 “미국은 답을 보여 주고 싶었어요”, “용기를 주었어요”만 강조합니다. [미 해군 둘리틀 공습 기록](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/halsey-doolittle-raid.html?pubDate=20250521), [NHHC 보복 피해 해설](https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-004/h-004-4.html), [스미스소니언 중국 민간인 피해 자료](https://airandspace.si.edu/stories/editorial/special-delivery-doolittle-raiders)
- 수정 제안: “B-25가 항공모함에서 처음으로 실전 출격해 일본 여러 도시를 공격했다”로 고치고, 보호자용 문안에 “공습 뒤 미군을 도운 중국 주민들이 일본군의 잔혹한 보복 피해를 입었다”를 추가하세요.

### [심각도: 중요] 요크타운 수리를 사흘 만에 ‘완료’했다고 서술
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:139), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:61)
- 근거: 손상 수리는 약 3개월이 필요하다고 추정됐으며, 작업자들은 사흘 동안 완전 수리가 아니라 출항 가능한 수준의 응급 수리를 했습니다. [미 해군 요크타운 함력](https://www.history.navy.mil/content/history/nhhc/browse-by-topic/ships/aircraft-carriers/uss-yorktown.html)
- 수정 제안: “사흘 안에 출항할 수 있도록 응급 수리했고, 남은 수리는 항해 중에도 이어졌어요”로 모든 story·funFacts·TTS 문안을 통일하세요.

### [심각도: 중요] 과달카날을 미국이 ‘되찾은 섬’처럼 표현
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:167)
- 근거: 과달카날은 미국 영토가 아니라 영국령 솔로몬제도 보호령이었습니다. 과달카날 작전은 보통 태평양에서 연합군의 첫 대규모 공세로 설명되므로 “처음으로 되찾은 섬”은 소유 관계와 솔로몬제도 주민을 지웁니다. [미 육군 공식사 《Guadalcanal: The First Offensive》](https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/G%20Pdf/CMH_Pub_5-3.pdf?ver=cZWR0mMJARWo2fa9ke_qGA%3D%3D)
- 수정 제안: 부제를 “연합군의 첫 대규모 반격”으로 바꾸고, “당시 영국령 솔로몬제도의 섬이었어요”를 한 문장 추가하세요.

### [심각도: 중요] 소련 참전 날짜와 일본 항복 원인을 한 문장으로 단정
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:324)
- 근거: 소련은 8월 8일 선전포고를 전달했지만 전쟁 상태와 만주 침공은 현지 시각 8월 9일 시작됐습니다. 또한 원자폭탄과 소련 참전 중 무엇이 항복의 결정적 원인이었는지는 역사학계의 오랜 논쟁인데, 현재 문안은 이를 단일하고 확정된 인과처럼 읽히게 합니다. [미 국무부 소련 선전포고 문서](https://history.state.gov/historicaldocuments/frus1945v06/d402), [NHHC 일본 항복 해설](https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-053/h-053-2.html)
- 수정 제안: “8월 8일 소련이 선전포고했고, 9일 만주 침공이 시작됐어요. 원자폭탄, 소련 참전과 당시 전쟁 상황이 겹친 가운데 일본 지도부가 항복을 결정했어요”로 나누세요.

### [심각도: 중요] [확인 필요] 필리핀해 해전의 항공기 손실 ‘400대 이상’
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:217)
- 근거: 공식 자료도 집계 범위에 따라 300여 대부터 400여 대까지 서로 다릅니다. NHHC의 최근 재구성은 공중전·대공포·지상 파괴·침몰 항모 탑재기를 포함해 약 314대로 계산하므로, 현재의 “이틀 동안 400대 이상”은 집계 범위를 제시하지 않으면 단정하기 어렵습니다. [NHHC H-032-1](https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-032/h-032-1.html)
- 수정 제안: 한 기준을 선택해 출처와 범위를 명시하거나, 아동 문안은 “300대가 넘는 많은 비행기”처럼 보수적으로 쓰세요.

### [심각도: 중요] 야마토 승조원 수와 제원 기준 연도가 불일치
- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:441)
- 근거: `specAsOf`는 1941년인데 승조원은 “약 3,000명”입니다. 야마토 박물관 공식 자료는 준공 당시 2,500명, 최종 출격 당시 3,332명으로 구분합니다. [야마토 박물관 공식 제원](https://yamato-museum.com/yamato-data/)
- 수정 제안: 1941년 기준을 유지한다면 “약 2,500명”으로 고치거나, “1945년 최종 출격 기준 약 3,300명”으로 연도와 수치를 함께 변경하세요.

### [심각도: 중요] 제로센의 방호판을 ‘얇았다’고 설명
- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:416)
- 근거: 초기 제로센의 핵심 문제는 조종사 방호판이 얇았던 것이 아니라 방호판과 자동 밀봉 연료탱크가 사실상 생략됐다는 점입니다. [스미스소니언 A6M Zero 해설](https://airandspace.si.edu/stories/editorial/mitsubishi-a6m-zero-fighter)
- 수정 제안: “초기형은 무게를 줄이려고 조종사를 지키는 방호판과 불이 번지는 것을 막는 연료탱크 장치를 넣지 않았어요”로 수정하세요.

### [심각도: 중요] 사실별 출처를 추적할 수 없는 데이터 구조
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:1), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:1), [README.md](/Users/taehyeong/Documents/GitHub/ww2/README.md:36)
- 근거: `events.js`에는 사실 출처 필드가 전혀 없고, `ships.js`의 18개 `sourceUrl`은 모두 위키백과입니다. README의 “NHHC 자료 기준으로 검증”이라는 설명과 달리 어느 수치가 어떤 공식 자료에서 왔는지 재검증할 수 없습니다.
- 수정 제안: 각 사건·함선에 `sources: [{claim, label, url}]`를 추가하고 NHHC·NPS·박물관 등 1차 기관 자료를 우선 연결하세요.

### [심각도: 중요] 전쟁을 영웅담으로 만드는 문안이 톤 원칙과 충돌
- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:6), [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:154), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:47)
- 근거: “최고의 영웅 배”, “영웅 대접”, “전설”, “주인공”, “친구를 지킨 용감한 배”, “그 용기를 우리는 기억해요”, “머리로 이긴 거예요”가 반복됩니다. 이는 README의 “승리의 기쁨보다 아픔과 평화를 중심에 둔다”는 원칙과 정면으로 충돌합니다.
- 수정 제안: 그룹명을 “이야기에 나오는 배들/항공기들”로 바꾸고, 영웅·전설·용감 같은 평가어는 임무·결과·인명 피해를 설명하는 중립 문장으로 교체하세요.

### [심각도: 중요] ‘폴짝폴짝’ 표현이 섬 전투의 피해를 놀이처럼 만듦
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:188)
- 근거: “중요한 섬만 골라 폴짝폴짝”은 작전 개념은 쉽게 설명하지만 타라와 등 상륙전의 성격을 지나치게 가볍게 만듭니다. 타라와에서는 미 해병대만 1,009명이 전사하고 2,101명이 부상했습니다. [NHHC 타라와 전투 기록](https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1943/tarawa.html)
- 수정 제안: 부제는 “중요한 섬을 골라 차례로 나아가다”로 바꾸고, “작은 섬에서도 많은 사람이 다치고 목숨을 잃었어요”를 짧게 덧붙이세요.

### [심각도: 중요] ‘일본’과 ‘일본 제국’ 지칭 원칙이 화면·TTS·퀴즈마다 달라짐
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:102), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:413), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:18)
- 근거: 군대·함대·전투기를 가리킬 때 일부 문안은 “일본 제국”, 일부 TTS와 퀴즈는 “일본 함대/일본 해군/일본 전투기”라고 합니다. SPEC §8의 “그때 일본 제국…지금의 일본과는 달라요”라는 구분을 지속적으로 적용하지 못합니다.
- 수정 제안: 전시 국가·군대는 “당시 일본 제국/일본 제국군”, 지리와 현대 국가는 “일본”으로 통일하고 TTS 문자열도 같은 기준으로 고치세요.

### [심각도: 중요] [확인 필요] 초등 저학년에게 높은 어휘·문장 부하
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:130), [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:200)
- 근거: “제독·암호 해독팀·뇌격기·급강하폭격기·중순양함·보급·전시 기준·식민 지배·선포”가 설명 없이 나오며, 한 문장에 인물·함선 3척·위치·행동을 함께 넣은 사례가 있습니다. 8세 실제 독자 테스트 전에는 단정하기 어렵지만, SPEC의 초등 저학년 대상과 2문장 제한 취지에 비해 인지 부하가 높습니다.
- 수정 제안: 한 문장에는 한 사실만 두고, 첫 등장 어휘에 괄호 풀이 또는 작은 용어 카드를 제공한 뒤 초등 2학년 3~5명으로 소리 내어 읽기 테스트를 하세요.

### [심각도: 중요] 크기 비교에서 항공기가 ‘63빌딩 0.0개’로 표시됨
- 파일: [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:145), [fleet.html](/Users/taehyeong/Documents/GitHub/ww2/fleet.html:36)
- 근거: `lengthM`이 있는 모든 항목을 “함선 선택”에 넣고 1 미만 비율을 `toFixed(1)`로 처리합니다. 그 결과 와일드캣·제로센은 63빌딩과 비교하면 “약 0.0개 길이”가 되며, 항공기도 함선이라고 표시됩니다.
- 수정 제안: 항공기를 별도 그룹으로 표시하고, 0.1 미만이면 역비율인 “63빌딩은 제로센 약 28대 길이”로 전환하거나 작은 비교 대상을 추가하세요.

### [심각도: 중요] [확인 필요] 심화 모드에 사건 이동과 단계 이동 버튼이 동시에 노출
- 파일: [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:461)
- 근거: 심화 카드의 “이전 단계/다음 단계” 외에 화면 하단의 “이전/다음” 사건 버튼도 계속 표시됩니다. 하단 버튼을 누르면 `setStoryIndex()`가 `detailIndex`를 초기화해 심화가 즉시 종료되므로, 어린이가 두 종류의 진행 방향을 혼동할 가능성이 큽니다.
- 수정 제안: 심화 중에는 고정 사건 버튼을 숨기거나 “이전 사건/다음 사건”으로 명시하고 심화 종료 확인 동작을 두세요.

### [심각도: 중요] 전역 화살표 키가 버튼·탭의 키보드 조작을 가로챔
- 파일: [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:527), [map.html](/Users/taehyeong/Documents/GitHub/ww2/map.html:38)
- 근거: `document`의 키다운 처리가 입력 요소만 제외하므로, 장 탭·TTS·`summary`·링크 등에 포커스가 있어도 ←/→가 사건 또는 심화 단계를 바꿉니다. 동시에 `role="tab"`에는 연결된 `tabpanel`, `aria-controls`, 로빙 `tabindex`와 탭 자체의 화살표 이동이 없어 [WAI-ARIA 탭 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)과도 충돌합니다.
- 수정 제안: `button, a, summary, [role=tab]` 등 상호작용 요소에서는 전역 단축키를 무시하고, 장 선택은 완전한 탭 패턴으로 구현하거나 `tab` 역할을 제거한 일반 버튼 그룹으로 바꾸세요.

### [심각도: 중요] 모달의 포커스가 배경으로 빠져나갈 수 있음
- 파일: [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:62), [fleet.html](/Users/taehyeong/Documents/GitHub/ww2/fleet.html:57)
- 근거: 열 때 닫기 버튼에 포커스를 두고 ESC 및 원래 카드 복귀는 구현했지만, Tab 포커스 순환과 배경 `inert` 처리가 없습니다. `aria-modal="true"`인 동안 키보드 사용자가 배경 메뉴·카드·비교 버튼으로 이동할 수 있어 [WAI-ARIA 모달 대화상자 패턴](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)을 충족하지 못합니다.
- 수정 제안: 모달 내부 첫·마지막 포커스 요소 사이에서 Tab을 순환시키고, 열려 있는 동안 `main`, header, footer에 `inert`를 적용한 뒤 닫을 때 복구하세요.

### [심각도: 중요] 동적 화면 교체 후 키보드 포커스가 사라짐
- 파일: [js/quiz.js](/Users/taehyeong/Documents/GitHub/ww2/js/quiz.js:34), [js/map.js](/Users/taehyeong/Documents/GitHub/ww2/js/map.js:562), [js/fleet.js](/Users/taehyeong/Documents/GitHub/ww2/js/fleet.js:145)
- 근거: 퀴즈의 시작·다음·재시작, 지도 장/심화 전환, 비교 선택 때 포커스된 요소를 `innerHTML` 또는 `clear()`로 제거하지만 새 화면의 제목·첫 버튼으로 포커스를 옮기지 않습니다. 키보드와 화면낭독기 사용자는 현재 위치를 잃습니다. [WAI-ARIA 키보드 인터페이스 지침](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
- 수정 제안: 전환 뒤 새 제목에 `tabindex="-1"`을 주어 포커스하거나 첫 유효 버튼으로 이동하고, 비교 칩은 전체 재생성 대신 기존 노드의 `aria-pressed`만 갱신하세요.

### [심각도: 중요] 보조 텍스트 색상이 SPEC의 4.5:1 대비 기준 미달
- 파일: [css/common.css](/Users/taehyeong/Documents/GitHub/ww2/css/common.css:1), [css/map.css](/Users/taehyeong/Documents/GitHub/ww2/css/map.css:27), [css/fleet.css](/Users/taehyeong/Documents/GitHub/ww2/css/fleet.css:40)
- 근거: `--ink-soft: #6B7A99`는 `--paper: #FFFDF7`에서 약 4.24:1이고, sea·land 배경에서는 약 3.38:1·3.48:1입니다. 내비게이션·푸터·날짜 보조문·사진 출처 등 작은 일반 텍스트에 널리 사용되어 SPEC §12와 [WCAG 2.2 1.4.3의 4.5:1 기준](https://www.w3.org/TR/WCAG22/#contrast-minimum)을 위반합니다.
- 수정 제안: `--ink-soft`를 더 어둡게 조정하고 실제 사용 배경별 대비를 자동 검사하는 테스트를 추가하세요.

### [심각도: 사소] 이오지마 사진과 ‘유명한 깃발 사진’ 설명이 서로 다름
- 파일: [js/data/events.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/events.js:264), [CREDITS.md](/Users/taehyeong/Documents/GitHub/ww2/CREDITS.md:13)
- 근거: 사용된 이미지는 루 로워리가 촬영한 첫 번째 게양이고, 널리 알려진 조 로젠설의 사진은 약 17분 뒤 두 번째 게양입니다. 현재 alt는 첫 번째라고 밝히지만 본문은 바로 이 사진이 유명해졌다고 오해하게 합니다. [NHHC 첫 번째 게양 사진 기록](https://www.history.navy.mil/content/history/nhhc/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/NH-104000/NH-104150.html)
- 수정 제안: “지금 보는 것은 첫 번째 게양 사진이고, 널리 알려진 사진은 잠시 뒤의 두 번째 게양이에요”라는 캡션을 추가하세요.

### [심각도: 사소] 함선 설명의 날짜·침몰 원인·훈장 용어가 부정확
- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:91), [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:47)
- 근거: 호넷은 취역 후 “딱 1년”이 아니라 1년이 조금 지나 침몰했습니다. 아카기와 히류는 폭격으로 치명상을 입은 뒤 일본 구축함에 의해 자침됐으며, 엔터프라이즈의 20개는 일반적인 “훈장”이 아니라 20개의 battle star입니다. [NHHC 호넷 함력](https://www.history.navy.mil/content/history/nhhc/browse-by-topic/ships/aircraft-carriers/uss-hornet.html), [NHHC 미드웨이 기록](https://www.history.navy.mil/research/library/online-reading-room/title-list-alphabetically/b/battle-of-midway-japanese-plans-chapter-5-of-the-campaigns-of-the-pacific-war.html), [NHHC 엔터프라이즈 함력](https://www.history.navy.mil/research/histories/ship-histories/danfs/e/enterprise-cv-6-vii.html)
- 수정 제안: 각각 “1년이 조금 지난 뒤”, “폭격으로 크게 파손된 뒤 자침”, “전투 참가를 나타내는 배틀 스타 20개”로 고치세요.

### [심각도: 사소] [확인 필요] 와일드캣의 ‘날아다니는 방패’ 별명 출처 불명
- 파일: [js/data/ships.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/ships.js:294)
- 근거: 공식 자료는 와일드캣의 튼튼한 구조·방호판·자동 밀봉 연료탱크를 설명하지만 “Flying Shield/날아다니는 방패”라는 통용 별명은 확인되지 않습니다. [스미스소니언 F4F 설명](https://www.si.edu/object/eastern-division-fm-1-grumman-f4f-4-wildcat%3Anasm_A19610122000), [미 해군 F4F-3A 자료](https://www.history.navy.mil/content/history/museums/nnam/explore/collections/aircraft/f/f4f-3a-wildcat.html)
- 수정 제안: 별명의 1차 출처를 추가하거나 “튼튼한 구조와 조종사 방호판이 있었어요”라는 검증 가능한 설명으로 바꾸세요.

### [심각도: 사소] 퀴즈 이미지 대체텍스트가 지나치게 일반적
- 파일: [js/data/quiz-data.js](/Users/taehyeong/Documents/GitHub/ww2/js/data/quiz-data.js:4)
- 근거: 불타는 애리조나 사진을 “진주만의 모습”, 엔터프라이즈 사진을 “항공모함의 모습”이라고만 설명합니다. 이미지가 전달하는 사건과 정답 단서가 화면낭독기 사용자에게 제공되지 않습니다.
- 수정 제안: 각각 “진주만 공습으로 불타는 전함 애리조나”, “바다를 항해하는 항공모함 엔터프라이즈”처럼 사진의 핵심 대상을 구체적으로 쓰세요.

### [심각도: 사소] CREDITS 표의 저자명이 중복되고 한 행이 깨짐
- 파일: [CREDITS.md](/Users/taehyeong/Documents/GitHub/ww2/CREDITS.md:9)
- 근거: `Unknown authorUnknown author`, `UnknownUnknown`이 반복되고 진주만 사진 행은 저자 정보가 다음 줄로 분리되어 Markdown 표가 깨질 수 있습니다. 출처 문서의 신뢰도와 재사용성이 떨어집니다.
- 수정 제안: 중복 문자열을 “촬영자 미상”으로 정리하고 진주만 행을 한 줄로 복원한 뒤 Markdown 렌더링을 확인하세요.

## 총평

치명 결함은 없지만, 역사 문안의 몇몇 단정과 영웅화 표현, 그리고 키보드·포커스 결함은 아동용 학습 사이트의 신뢰성과 사용성에 직접 영향을 주므로 배포 2차 전에 수정해야 합니다. 반면 정적 검토상 JS 문법, 47개 데이터 자산 경로, 사건 순서·ID, 마지막 사건 종료, 퀴즈 재시작, TTS 미지원 처리, reduced-motion 및 GitHub Pages 상대경로·대소문자는 정상입니다. 수정 우선순위는 역사 팩트와 전쟁 미화 문안 교정, 크기 비교 오류, 키보드·모달·포커스, 색상 대비 순서가 적절합니다.