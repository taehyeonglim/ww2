// 태평양 대작전 — 사건 데이터 (동결: 이 파일의 문안·수치는 Claude가 검증·작성함. 빌더 수정 금지)
// 날짜·사실 확인: 미 해군 역사유산사령부(history.navy.mil), 위키백과 교차 확인
window.PACIFIC = window.PACIFIC || {};

PACIFIC.CHAPTERS = [
  { id: 'ch1', title: '1장. 기습과 반격', tagline: '진주만에서 미드웨이까지 — 우리 이야기의 본편이에요' },
  { id: 'ch2', title: '2장. 전쟁의 흐름', tagline: '그 뒤, 넓은 태평양에서 벌어진 일들' },
  { id: 'ch3', title: '3장. 끝과 평화', tagline: '전쟁이 끝나고 평화가 왔어요' }
];

PACIFIC.EVENTS = [
  {
    id: 'pearl-harbor', chapter: 'ch1', order: 1,
    dateLabel: '1941년 12월 7일 (하와이 시각)', dateSub: '한국 시각으로는 12월 8일이에요',
    title: '진주만 공습', subtitle: '조용한 일요일 아침의 기습',
    emoji: '💥', lat: 21.35, lon: -157.95, zoom: 3,
    img: 'assets/img/events/pearl-harbor.jpg',
    imgAlt: '진주만에서 연기를 올리며 불타는 전함 애리조나',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 진주만 공습', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1941/pearl-harbor-raid.html', supports: [ 'dateLabel', 'story', 'detail' ] }, { label: '미 국립공원관리청 — 오파나 레이더', url: 'https://www.nps.gov/perl/learn/historyculture/opana-mobile-radar-site.htm', supports: [ 'detail[1] 레이더 오인' ] } ],
    story: [
      '일요일 아침, 일본 제국의 비행기들이 갑자기 하와이 진주만을 공격했어요.',
      '미국 배들이 불타고, 약 2,400명이 목숨을 잃었어요.'
    ],
    more: [
      '진주만은 미국 해군 배들이 모여 쉬는 큰 항구예요.',
      '일본 제국의 항공모함(비행기를 싣는 큰 배) 6척이 몰래 다가와 비행기 350여 대를 날려 보냈어요.',
      '전함 애리조나는 이날 가라앉아 지금도 그 자리에 기념관이 있어요.',
      '다행히 미국 항공모함들은 그날 항구에 없어서 무사했어요.',
      '이 일로 미국은 전쟁에 나서게 되었어요.'
    ],
    ttsText: '1941년 12월 7일 일요일 아침, 일본 제국의 비행기들이 갑자기 하와이 진주만을 공격했어요. 미국 배들이 불타고, 약 2,400명이 목숨을 잃었어요. 이 일로 미국은 전쟁에 나서게 되었어요.',
    arrows: [
      { from: [44.9, 147.6], to: [35, -175], curve: 0.25, color: 'imperial', kind: 'move' },
      { from: [35, -175], to: [23, -158.5], curve: 0.2, color: 'imperial', kind: 'attack' }
    ],
    detail: [
      {
        step: 1, title: '몰래 다가온 함대',
        text: ['일본 제국의 항공모함 6척이 안개 낀 북쪽 바다로 몰래 하와이에 다가왔어요.', '함대가 오는 것을 아무도 알지 못했어요.'],
        ttsText: '일본 제국의 항공모함 여섯 척이 안개 낀 북쪽 바다로 몰래 하와이에 다가왔어요. 함대가 오는 것을 아무도 알지 못했어요.',
        arrows: [
          { from: [44.9, 147.6], to: [35, -175], curve: 0.25, color: 'imperial', kind: 'move' },
          { from: [35, -175], to: [26, -158], curve: 0.15, color: 'imperial', kind: 'move' }
        ]
      },
      {
        step: 2, title: '아침의 기습',
        text: ['이른 아침, 레이더가 비행기들을 발견했지만 도착할 예정이던 미군 비행기인 줄 알았어요.', '곧 비행기 350여 대가 두 번에 나눠 항구를 덮쳤고, 많은 군인이 목숨을 잃었어요.'],
        ttsText: '이른 아침, 레이더가 비행기들을 발견했지만 도착할 예정이던 미군 비행기인 줄 알았어요. 곧 비행기 350여 대가 두 번에 나눠 항구를 덮쳤고, 많은 군인이 목숨을 잃었어요.',
        arrows: [ { from: [26, -158], to: [21.4, -157.95], curve: 0.1, color: 'imperial', kind: 'attack' } ]
      },
      {
        step: 3, title: '미국, 전쟁에 나서다',
        text: ['다음 날, 미국은 일본 제국에 전쟁을 선포했어요.', '슬픔에 빠진 사람들은 서로 힘을 모으기 시작했어요.'],
        ttsText: '다음 날, 미국은 일본 제국에 전쟁을 선포했어요. 슬픔에 빠진 사람들은 서로 힘을 모으기 시작했어요.',
        arrows: []
      }
    ]
  },
  {
    id: 'doolittle', chapter: 'ch1', order: 2,
    dateLabel: '1942년 4월 18일',
    title: '둘리틀 공습', subtitle: '항공모함에서 날아오른 커다란 폭격기',
    emoji: '✈️', lat: 35.0, lon: 154.0, zoom: 3,
    img: 'assets/img/events/doolittle.jpg',
    imgAlt: '항공모함 호넷의 갑판에서 이륙하는 B-25 폭격기',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 둘리틀 공습(H-004-4)', url: 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-004/h-004-4.html', supports: [ 'story', 'more 실전 출격', 'more 중국 보복' ] } ],
    story: [
      '진주만 공격을 받은 미국이 처음으로 일본 본토를 공격한 날이에요.',
      '항공모함 호넷에서 커다란 육군 폭격기 16대가 날아올라 도쿄를 비롯한 여러 도시를 공격했어요.'
    ],
    more: [
      'B-25는 원래 땅에서만 뜨는 육군 비행기인데, 이때 항공모함에서 처음으로 실전 출격을 했어요.',
      '너무 커서 항공모함에 다시 내릴 수는 없었어요. 그래서 중국까지 날아가는 편도 비행이었어요.',
      '둘리틀 중령이 맨 앞에서 이끌었어요.',
      '공습 뒤, 일본 제국군은 미군을 도운 중국 지역을 보복 공격했고 많은 주민이 목숨을 잃었어요. 전쟁은 여러 곳에 아픔을 남겨요.'
    ],
    ttsText: '1942년 4월 18일, 항공모함 호넷에서 커다란 육군 폭격기 열여섯 대가 날아올라 도쿄를 비롯한 일본의 여러 도시를 공격했어요. 폭격기가 너무 커서 배에 다시 내릴 수 없었기 때문에, 중국까지 날아가는 편도 비행이었어요.',
    arrows: [
      { from: [35.0, 154.0], to: [35.68, 139.69], curve: 0.15, color: 'navy', kind: 'attack' },
      { from: [35.68, 139.69], to: [30.2, 120.2], curve: 0.15, color: 'navy', kind: 'move' }
    ]
  },
  {
    id: 'coral-sea', chapter: 'ch1', order: 3,
    dateLabel: '1942년 5월 4일 ~ 8일',
    title: '산호해 해전', subtitle: '서로 보지 않고 싸운 첫 해전',
    emoji: '⚔️', lat: -15.5, lon: 156.0, zoom: 3,
    img: 'assets/img/events/coral-sea.jpg',
    imgAlt: '산호해에서 연기에 휩싸인 항공모함 렉싱턴',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 산호해 해전', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/coral-sea.html', supports: [ 'dateLabel', 'story', 'more' ] } ],
    story: [
      '호주 근처 산호해에서 양쪽 항공모함들이 처음으로 맞붙었어요.',
      '배들은 서로 보지도 못한 채, 비행기로만 싸웠어요.'
    ],
    more: [
      '역사상 처음으로 배와 배가 대포를 쏘지 않고 싸운 해전이에요.',
      '미국은 큰 항공모함 렉싱턴을 잃었고, 요크타운도 다쳤어요.',
      '하지만 일본 제국 함대가 남쪽으로 더 내려오는 것을 막아냈어요.',
      '뉴기니의 포트모르즈비를 지켜낸 거예요.'
    ],
    ttsText: '1942년 5월, 호주 근처 산호해에서 양쪽 항공모함들이 처음으로 맞붙었어요. 배들은 서로 보지도 못한 채 비행기로만 싸웠어요. 미국은 렉싱턴을 잃었지만, 일본 제국 함대가 남쪽으로 내려오는 것을 막아냈어요.',
    arrows: [
      { from: [-4.2, 152.2], to: [-9.5, 147.2], curve: 0.2, color: 'imperial', kind: 'move' },
      { from: [-20, 158], to: [-15.5, 156], curve: 0.15, color: 'navy', kind: 'move' }
    ]
  },
  {
    id: 'midway', chapter: 'ch1', order: 4,
    dateLabel: '1942년 6월 4일 ~ 7일',
    title: '미드웨이 해전', subtitle: '전쟁의 흐름을 바꾼 해전',
    emoji: '⭐', lat: 28.21, lon: -177.37, zoom: 3,
    img: 'assets/img/events/midway.jpg',
    imgAlt: '미드웨이 해전에서 공격받는 항공모함 요크타운',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 미드웨이 해전', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1942/midway.html', supports: [ 'dateLabel', 'detail 5단계', 'more' ] } ],
    story: [
      '작은 섬 미드웨이 근처에서, 태평양 전쟁에서 가장 중요한 해전이 벌어졌어요.',
      '미국이 이기면서 전쟁의 흐름이 바뀌기 시작했어요.'
    ],
    more: [
      '일본 제국은 미드웨이 섬을 빼앗고 미국 항공모함을 없애려 했어요.',
      '하지만 미국은 비밀 암호를 풀어 그 계획을 미리 알고 있었어요.',
      '자세한 이야기는 "자세히 보기"에서 다섯 단계로 볼 수 있어요.'
    ],
    ttsText: '1942년 6월, 작은 섬 미드웨이 근처에서 태평양 전쟁에서 가장 중요한 해전이 벌어졌어요. 미국이 이기면서 전쟁의 흐름이 바뀌기 시작했어요.',
    arrows: [
      { from: [33, 155], to: [30, -178.5], curve: 0.2, color: 'imperial', kind: 'move' },
      { from: [21.35, -157.95], to: [31.5, -172], curve: -0.2, color: 'navy', kind: 'move' }
    ],
    detail: [
      {
        step: 1, title: '암호의 뜻을 찾다',
        text: ['하와이의 암호 해독팀이 여럿이 힘을 합쳐 일본 제국 함대의 비밀 암호를 풀었어요.', '암호 속 "AF"는 미드웨이 섬이라는 뜻이었어요.'],
        ttsText: '하와이의 암호 해독팀이 여럿이 힘을 합쳐 일본 제국 함대의 비밀 암호를 풀었어요. 암호 속 에이에프는 미드웨이 섬이라는 뜻이었어요.',
        arrows: []
      },
      {
        step: 2, title: '미리 기다리다',
        text: ['니미츠 제독(해군의 대장)은 항공모함 세 척을 미드웨이 북동쪽에 몰래 숨겨 두었어요.', '엔터프라이즈, 호넷, 그리고 사흘 만에 급히 고친 요크타운이었어요.'],
        ttsText: '니미츠 제독은 항공모함 세 척을 미드웨이 북동쪽에 몰래 숨겨 두었어요. 엔터프라이즈, 호넷, 그리고 사흘 만에 급히 고친 요크타운이었어요.',
        arrows: [ { from: [21.35, -157.95], to: [31.5, -172], curve: -0.2, color: 'navy', kind: 'move' } ]
      },
      {
        step: 3, title: '서로를 찾다',
        text: ['6월 4일 새벽, 정찰기(적을 찾는 비행기)들이 넓은 바다에서 서로의 함대를 찾아냈어요.', '양쪽 모두 비행기를 하늘로 띄웠어요.'],
        ttsText: '6월 4일 새벽, 정찰기들이 넓은 바다에서 서로의 함대를 찾아냈어요. 양쪽 모두 비행기를 하늘로 띄웠어요.',
        arrows: [
          { from: [30, -178.5], to: [28.21, -177.37], curve: 0.1, color: 'imperial', kind: 'attack' },
          { from: [31.5, -172], to: [30, -178.5], curve: 0.1, color: 'navy', kind: 'attack' }
        ]
      },
      {
        step: 4, title: '여러 공격이 이어지다',
        text: ['먼저 어뢰를 싣고 바다에 낮게 난 비행기(뇌격기)들이 공격했지만 큰 피해를 입었어요.', '그 뒤 높은 곳에서 내리꽂으며 폭탄을 떨어뜨린 비행기(급강하폭격기)들이 일본 제국 항공모함 3척을 맞혔어요.'],
        ttsText: '먼저 어뢰를 싣고 바다에 낮게 난 비행기들이 공격했지만 큰 피해를 입었어요. 그 뒤 높은 곳에서 내리꽂으며 폭탄을 떨어뜨린 비행기들이 일본 제국 항공모함 세 척을 맞혔어요.',
        arrows: [ { from: [31.5, -172], to: [30, -178.5], curve: 0.15, color: 'navy', kind: 'attack' } ]
      },
      {
        step: 5, title: '전쟁의 흐름이 바뀌다',
        text: ['일본 제국은 항공모함 4척을 모두 잃었고, 미국은 요크타운을 잃었어요.', '이날부터 일본 제국의 진격이 멈추기 시작했어요.'],
        ttsText: '일본 제국은 항공모함 네 척을 모두 잃었고, 미국은 요크타운을 잃었어요. 이날부터 일본 제국의 진격이 멈추기 시작했어요.',
        arrows: []
      }
    ]
  },
  {
    id: 'guadalcanal', chapter: 'ch2', order: 5,
    dateLabel: '1942년 8월 7일부터 6개월',
    title: '과달카날 상륙', subtitle: '연합군의 첫 대규모 반격',
    emoji: '🏝️', lat: -9.45, lon: 160.05, zoom: 3.5,
    img: 'assets/img/events/guadalcanal.jpg',
    imgAlt: '과달카날 섬에서 잠시 쉬고 있는 미국 해병대원들',
    imgCredit: '미 해병대 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 육군 공식사 — 과달카날: 첫 공세', url: 'https://history.army.mil/html/books/005/5-3/index.html', supports: [ 'dateLabel', 'story 첫 반격', 'more 영국령' ] } ],
    story: [
      '미국 해병대가 일본 제국군이 차지한 섬에 상륙했어요.',
      '태평양에서 연합군이 처음으로 크게 반격에 나선 싸움이에요.'
    ],
    more: [
      '과달카날은 원래 영국령 솔로몬제도의 섬이었어요.',
      '섬의 비행장은 "헨더슨 비행장"이라는 이름이 붙었어요.',
      '낮에는 하늘에서, 밤에는 바다에서 크고 작은 전투가 여섯 달 동안 계속됐어요.',
      '순양함 샌프란시스코도 이곳의 밤 해전에서 힘껏 싸웠어요.',
      '1943년 2월, 일본 제국군이 물러나면서 싸움이 끝났어요.'
    ],
    ttsText: '1942년 8월, 미국 해병대가 일본 제국군이 차지한 섬, 과달카날에 상륙했어요. 태평양에서 연합군이 처음으로 크게 반격에 나선 싸움이었고, 여섯 달 동안 힘든 전투가 이어졌어요.',
    arrows: [ { from: [-17, 168], to: [-9.6, 160.2], curve: 0.15, color: 'navy', kind: 'attack' } ]
  },
  {
    id: 'island-hopping', chapter: 'ch2', order: 6,
    dateLabel: '1943년 ~ 1944년',
    title: '징검다리 작전', subtitle: '중요한 섬을 골라 차례차례',
    emoji: '🐾', lat: 7.0, lon: 158.0, zoom: 2,
    img: 'assets/img/events/island-hopping.jpg',
    imgAlt: '타라와 섬 해변에 상륙하는 미군',
    imgCredit: '미군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 타라와 전투(길버트 제도)', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1943/tarawa.html', supports: [ 'more 타라와', 'more 피해' ] }, { label: '미 육군 공식사 — 마셜 제도(콰절린)', url: 'https://history.army.mil/html/books/072/72-40/index.html', supports: [ 'more 콰절린' ] }, { label: '미 해군 역사유산사령부 — 사이판 전투(마리아나)', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/battle-saipan.html', supports: [ 'more 사이판', 'more 비행장' ] } ],
    story: [
      '태평양에는 섬이 너무 많아서 전부 싸울 수는 없었어요.',
      '그래서 미국은 중요한 섬을 골라 징검다리처럼 차례차례 나아갔어요.'
    ],
    more: [
      '1943년 11월 타라와, 1944년 2월 콰절린, 1944년 6월 사이판 순서로 나아갔어요.',
      '건너뛴 섬의 일본 제국군은 보급(먹을 것과 무기를 받는 일)이 끊겨 힘을 잃었어요.',
      '작은 섬에서 벌어진 상륙 싸움에서도 양쪽 모두 많은 사람이 다치고 목숨을 잃었어요.',
      '사이판을 얻자 일본까지 날아갈 수 있는 큰 비행장이 생겼어요.'
    ],
    ttsText: '태평양에는 섬이 너무 많아서 전부 싸울 수는 없었어요. 그래서 미국은 중요한 섬을 골라 징검다리처럼 차례차례 나아갔어요. 타라와, 콰절린, 사이판 순서였어요. 작은 섬에서 벌어진 싸움에서도 많은 사람이 목숨을 잃었어요.',
    arrows: [
      { from: [-9.45, 160.05], to: [1.42, 173.0], curve: 0.15, color: 'navy', kind: 'move' },
      { from: [1.42, 173.0], to: [8.72, 167.73], curve: 0.15, color: 'navy', kind: 'move' },
      { from: [8.72, 167.73], to: [15.18, 145.75], curve: 0.15, color: 'navy', kind: 'move' }
    ],
    extraMarkers: [
      { lat: 1.42, lon: 173.0, emoji: '1️⃣', label: '타라와 (1943년 11월)' },
      { lat: 8.72, lon: 167.73, emoji: '2️⃣', label: '콰절린 (1944년 2월)' },
      { lat: 15.18, lon: 145.75, emoji: '3️⃣', label: '사이판 (1944년 6월)' }
    ]
  },
  {
    id: 'philippine-sea', chapter: 'ch2', order: 7,
    dateLabel: '1944년 6월 19일 ~ 20일',
    title: '필리핀해 해전', subtitle: '하늘을 가득 메운 비행기들',
    emoji: '🛩️', lat: 13.5, lon: 137.0, zoom: 3,
    img: 'assets/img/events/philippine-sea.jpg',
    imgAlt: '필리핀해 해전에서 공격을 피하는 일본 제국 항공모함',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 필리핀해 해전', url: 'https://www.history.navy.mil/content/history/nhhc/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/battle-philippine-sea.html', supports: [ 'dateLabel', 'more 300대' ] } ],
    story: [
      '사이판 근처 바다에서 역사상 가장 큰 항공모함 대결이 벌어졌어요.',
      '미국의 새 비행기와 레이더가 큰 힘을 발휘했어요.'
    ],
    more: [
      '이틀 동안 일본 제국은 300대가 넘는 많은 비행기와 항공모함 3척을 잃었어요.',
      '미국의 새 전투기 헬캣은 튼튼하고 빨랐어요.',
      '레이더(멀리 있는 것을 미리 찾아내는 기계) 덕분에 적이 오는 것을 미리 알 수 있었어요.',
      '이 해전 뒤, 일본 제국의 항공모함들은 힘을 잃었어요.'
    ],
    ttsText: '1944년 6월, 사이판 근처 바다에서 역사상 가장 큰 항공모함 대결이 벌어졌어요. 미국의 새 비행기와 레이더가 큰 힘을 발휘했고, 일본 제국은 300대가 넘는 많은 비행기를 잃었어요.',
    arrows: [
      { from: [8, 130], to: [13.5, 137], curve: 0.15, color: 'imperial', kind: 'attack' },
      { from: [15.18, 145.75], to: [14, 139], curve: 0.1, color: 'navy', kind: 'move' }
    ]
  },
  {
    id: 'leyte-gulf', chapter: 'ch2', order: 8,
    dateLabel: '1944년 10월 23일 ~ 26일',
    title: '레이테만 해전', subtitle: '역대 최대 규모의 해전 중 하나',
    emoji: '🌊', lat: 10.8, lon: 125.4, zoom: 3.5,
    img: 'assets/img/events/leyte-gulf.jpg',
    imgAlt: '레이테만 해전 중 연기가 오르는 미국 함선',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 레이테만 해전', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1944/battle-of-leyte-gulf.html', supports: [ 'dateLabel', 'more 최대 규모' ] } ],
    story: [
      '미국이 필리핀을 되찾으러 오자, 일본 제국 해군이 남은 힘을 모두 모아 맞섰어요.',
      '나흘 동안 바다 여러 곳에서 동시에 큰 전투가 벌어졌어요.'
    ],
    more: [
      '역대 최대 규모의 해전 중 하나로 꼽혀요.',
      '작은 호위 항공모함들이 큰 전함 함대에 맞서 용감하게 버틴 이야기도 유명해요.',
      '이 해전에서 일본 제국 해군은 큰 배 대부분을 잃었어요.',
      '필리핀 사람들에게 자유가 한 걸음 다가왔어요.'
    ],
    ttsText: '1944년 10월, 미국이 필리핀을 되찾으러 오자 일본 제국 해군이 남은 힘을 모두 모아 맞섰어요. 나흘 동안 바다 여러 곳에서 동시에 큰 전투가 벌어졌고, 일본 제국 해군은 큰 배 대부분을 잃었어요.',
    arrows: [
      { from: [14, 120], to: [10.8, 125.4], curve: 0.2, color: 'imperial', kind: 'attack' },
      { from: [7, 134], to: [10.5, 125.8], curve: -0.15, color: 'navy', kind: 'attack' }
    ]
  },
  {
    id: 'iwo-jima', chapter: 'ch3', order: 9,
    dateLabel: '1945년 2월 19일 ~ 3월 26일',
    title: '이오지마 전투', subtitle: '화산섬 꼭대기에 오른 깃발',
    emoji: '🏴', lat: 24.78, lon: 141.32, zoom: 4,
    img: 'assets/img/events/iwo-jima.jpg',
    imgAlt: '이오지마 수리바치산 정상에 처음 세워진 성조기',
    imgCredit: '미 해병대 루 로워리 촬영 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 이오지마 전투', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/iwo-jima.html', supports: [ 'dateLabel', 'more 첫 게양' ] } ],
    story: [
      '일본에 가까운 작은 화산섬 이오지마에서 아주 힘든 싸움이 벌어졌어요.',
      '양쪽 모두 많은 군인이 목숨을 잃은, 슬프고 치열한 전투였어요.'
    ],
    more: [
      '섬 꼭대기 수리바치산에 깃발을 세운 일은 아주 유명해요. 지금 보는 사진은 처음 세운 깃발이고, 널리 알려진 사진은 조금 뒤에 다시 세운 더 큰 깃발이에요.',
      '이 섬의 비행장은 다친 비행기들이 내려앉는 쉼터가 되어 많은 조종사를 구했어요.',
      '전쟁이 얼마나 아픈 일인지 다시 생각하게 해 주는 전투예요.'
    ],
    ttsText: '1945년 2월, 일본에 가까운 작은 화산섬 이오지마에서 아주 힘든 싸움이 벌어졌어요. 양쪽 모두 많은 군인이 목숨을 잃은 슬프고 치열한 전투였어요.',
    arrows: [ { from: [15.18, 145.75], to: [24.6, 141.4], curve: 0.15, color: 'navy', kind: 'attack' } ]
  },
  {
    id: 'okinawa', chapter: 'ch3', order: 10,
    dateLabel: '1945년 4월 1일 ~ 6월 22일',
    title: '오키나와 전투', subtitle: '전쟁의 아픔이 가장 컸던 섬',
    emoji: '🕯️', lat: 26.33, lon: 127.8, zoom: 4,
    img: 'assets/img/events/okinawa.jpg',
    imgAlt: '오키나와 바다에 모인 미군 상륙함들',
    imgCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 해군 역사유산사령부 — 오키나와 전투', url: 'https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/okinawa.html', supports: [ 'dateLabel', 'story 주민 피해' ] } ],
    story: [
      '일본 본토 바로 앞의 큰 섬, 오키나와에서 마지막 큰 전투가 벌어졌어요.',
      '군인뿐 아니라 섬에 살던 많은 주민들도 다치고 목숨을 잃었어요.'
    ],
    more: [
      '석 달 가까이 이어진 싸움에 미국은 배 1,300척이 넘는 큰 함대를 보냈어요.',
      '전쟁은 군인만이 아니라 평범한 사람들에게도 큰 아픔을 줘요.',
      '그래서 어른들은 "전쟁은 다시 없어야 한다"고 말해요.'
    ],
    ttsText: '1945년 4월, 일본 본토 바로 앞의 큰 섬 오키나와에서 마지막 큰 전투가 벌어졌어요. 군인뿐 아니라 섬에 살던 많은 주민들도 다치고 목숨을 잃었어요. 전쟁은 평범한 사람들에게도 큰 아픔을 줘요.',
    arrows: [ { from: [20, 132], to: [26.1, 127.9], curve: 0.15, color: 'navy', kind: 'attack' } ]
  },
  {
    id: 'war-end', chapter: 'ch3', order: 11,
    dateLabel: '1945년 8월 15일 · 9월 2일',
    title: '전쟁의 끝, 그리고 평화', subtitle: '미주리함 위에서 끝난 전쟁',
    emoji: '🕊️', lat: 35.44, lon: 139.76, zoom: 4,
    img: 'assets/img/events/war-end.jpg',
    imgAlt: '전함 미주리 갑판 위에서 열린 항복 문서 조인식',
    imgCredit: '미군 기록 사진 (퍼블릭 도메인)',
    sources: [ { label: '미 국립문서기록관리청 — 2차대전 종전', url: 'https://prologue.blogs.archives.gov/2015/08/27/seventy-years-ago-the-end-of-world-war-ii/', supports: [ 'dateLabel 8·15/9·2', 'parentCard' ] }, { label: '미 국무부 역사관 — 소련 대일 선전포고(1945)', url: 'https://history.state.gov/historicaldocuments/frus1945v06/d402', supports: [ 'parentCard 소련 참전' ] } ],
    story: [
      '1945년 8월 15일, 일본 제국이 항복을 받아들이며 전쟁이 멈췄어요.',
      '그날, 일본 제국의 지배를 받던 우리나라는 해방을 맞았어요. 바로 광복절이에요!'
    ],
    more: [
      '그때 한국은 일본 제국의 식민 지배를 받고 있었어요. 그래서 8월 15일은 우리에게 아주 소중한 날이에요.',
      '9월 2일, 도쿄만에 떠 있는 전함 미주리의 갑판에서 항복 문서에 서명하는 식이 열렸어요.',
      '전쟁이 끝나고, 세계의 사람들은 "다시는 이런 전쟁을 하지 말자"고 약속했어요.',
      '그 약속을 지키는 것이 지금 우리의 숙제예요.'
    ],
    ttsText: '1945년 8월 15일, 일본 제국이 항복을 받아들이며 전쟁이 멈췄어요. 그날, 일본 제국의 지배를 받던 우리나라는 해방을 맞았어요. 바로 광복절이에요. 9월 2일에는 전함 미주리 갑판에서 항복 문서에 서명하는 식이 열렸어요.',
    arrows: [],
    parentCard: {
      title: '어른과 함께 읽어요',
      text: [
        '전쟁이 끝나기 직전, 미국은 히로시마(8월 6일)와 나가사키(8월 9일)에 원자폭탄이라는 아주 강한 폭탄을 떨어뜨렸어요. 군인이 아닌 사람들까지 아주 많이 목숨을 잃었어요.',
        '8월 8일에는 소련이 일본 제국에 전쟁을 선포했고, 다음 날 만주로 쳐들어갔어요.',
        '원자폭탄, 소련의 참전, 그리고 점점 어려워진 전쟁 상황이 겹치면서 일본 제국은 항복을 결정했어요. 무엇이 가장 큰 이유였는지는 지금도 학자들이 연구하고 있어요.',
        '전쟁의 끝에도 많은 아픔이 있었다는 것을, 아이와 함께 천천히 이야기해 보세요.'
      ]
    }
  }
];
