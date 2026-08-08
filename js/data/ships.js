// 태평양 대작전 — 함선·항공기 도감 데이터 (동결: Claude 작성·검증. 빌더 수정 금지)
// 제원 확인: 미 해군 역사유산사령부(history.navy.mil), 위키백과 교차 확인. 제원은 시기에 따라 달라 대표값 사용.
window.PACIFIC = window.PACIFIC || {};

PACIFIC.SHIP_GROUPS = [
  { id: 'core', title: '이야기에 나오는 배들', tagline: '진주만과 미드웨이 이야기에 나오는 배들이에요' },
  { id: 'more', title: '더 만나볼 배들', tagline: '이야기에 함께한 또 다른 배들' },
  { id: 'aircraft', title: '하늘을 난 비행기들', tagline: '항공모함에서 날아오른 비행기들' },
  { id: 'rival', title: '상대편은 어땠을까?', tagline: '그때 일본 제국의 군대가 쓰던 것들이에요. 지금의 일본과는 달라요.' }
];

PACIFIC.COMPARES = [
  { id: 'soccer', label: '축구장', lengthM: 105, emoji: '⚽' },
  { id: 'bus', label: '학교 버스', lengthM: 11, emoji: '🚌' },
  { id: 'b63', label: '63빌딩(눕히면)', lengthM: 250, emoji: '🏢' }
];

PACIFIC.SHIPS = [
  // ===== 이야기의 주인공들 (core) =====
  {
    id: 'enterprise-cv6', group: 'core', country: 'us',
    name: '엔터프라이즈', nameEn: 'USS Enterprise (CV-6)', nickname: '빅 E',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-enterprise-cv6.png',
    photo: 'assets/img/ships/enterprise-cv6.jpg',
    photoAlt: '1945년 바다를 달리는 항공모함 엔터프라이즈',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 251,
    specList: [
      { label: '길이', value: '약 251미터', compare: '축구장 2개 반!' },
      { label: '빠르기', value: '32.5노트 (시속 약 60km)', compare: '바다 위의 자동차 빠르기' },
      { label: '함께 탄 사람', value: '약 2,200명', compare: '큰 학교 두 곳의 학생 수' },
      { label: '실은 비행기', value: '약 90대' }
    ],
    specAsOf: '1941년 무렵', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/e/enterprise-cv-6-vii.html',
    story: '태평양 전쟁의 거의 모든 큰 전투에 참가한 항공모함이에요.',
    funFacts: [
      '진주만 공격 날, 마침 바다에 나가 있어서 무사했어요.',
      '전투에 참가한 것을 나타내는 배틀 스타를 20개나 받았어요. 미국 배 중 가장 많아요.',
      '미드웨이에서 이 배의 비행기들이 큰 역할을 했어요.'
    ],
    fate: '전쟁이 끝날 때까지 살아남은 몇 안 되는 항공모함 중 하나예요.',
    ttsText: '엔터프라이즈는 별명이 빅 이인 항공모함이에요. 길이는 약 251미터로 축구장 두 개 반쯤 돼요. 진주만 공격 날 바다에 나가 있어서 무사했고, 태평양 전쟁의 거의 모든 큰 전투에 참가해 배틀 스타를 스무 개나 받았어요.'
  },
  {
    id: 'yorktown-cv5', group: 'core', country: 'us',
    name: '요크타운', nameEn: 'USS Yorktown (CV-5)',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-yorktown-cv5.png',
    photo: 'assets/img/ships/yorktown-cv5.jpg',
    photoAlt: '1937년의 항공모함 요크타운',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 251,
    specList: [
      { label: '길이', value: '약 251미터', compare: '축구장 2개 반!' },
      { label: '빠르기', value: '32.5노트 (시속 약 60km)' },
      { label: '함께 탄 사람', value: '약 2,200명' },
      { label: '실은 비행기', value: '약 90대' }
    ],
    specAsOf: '1941년 무렵', sourceUrl: 'https://www.history.navy.mil/content/history/nhhc/browse-by-topic/ships/aircraft-carriers/uss-yorktown.html',
    story: '산호해에서 다치고도 사흘 만에 급히 고쳐 미드웨이로 달려간 배예요.',
    funFacts: [
      '몇 달 걸릴 수리를 사흘 안에 바다에 나갈 수 있을 만큼만 급히 했어요. 수리공 1,400여 명이 밤낮없이 일했고, 남은 수리는 항해하면서 이어 갔어요.',
      '미드웨이에서 두 번이나 공격받고도 오래 버텼어요.'
    ],
    fate: '미드웨이 해전에서 끝내 가라앉았어요. 1998년, 깊은 바닷속에서 다시 발견되었어요.',
    ttsText: '요크타운은 산호해 해전에서 다치고도 사흘 만에 급히 고쳐 미드웨이로 달려간 항공모함이에요. 남은 수리는 항해하면서 이어 갔어요. 미드웨이에서 두 번이나 공격받고도 오래 버텼지만 끝내 가라앉았어요.'
  },
  {
    id: 'hornet-cv8', group: 'core', country: 'us',
    name: '호넷', nameEn: 'USS Hornet (CV-8)',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-hornet-cv8.png',
    photo: 'assets/img/ships/hornet-cv8.jpg',
    photoAlt: '1941년 바다를 달리는 항공모함 호넷',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 252,
    specList: [
      { label: '길이', value: '약 252미터', compare: '축구장 2개 반!' },
      { label: '빠르기', value: '32.5노트 (시속 약 60km)' },
      { label: '함께 탄 사람', value: '약 2,200명' },
      { label: '실은 비행기', value: '약 90대' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/content/history/nhhc/browse-by-topic/ships/aircraft-carriers/uss-hornet.html',
    story: '둘리틀 공습의 커다란 육군 폭격기들을 등에 태우고 날려 보낸 배예요.',
    funFacts: [
      '호넷은 영어로 말벌이라는 뜻이에요.',
      '갑판에 육군 폭격기 B-25를 16대나 실었어요. 항공모함이 그런 큰 폭격기를 실전에 날린 건 처음이었어요.',
      '미드웨이 해전에도 참가했어요.'
    ],
    fate: '1942년 10월 산타크루즈 해전에서 가라앉았어요. 태어난 지 1년이 조금 지났을 때였어요.',
    ttsText: '호넷은 말벌이라는 뜻의 항공모함이에요. 둘리틀 공습 때 커다란 육군 폭격기 열여섯 대를 등에 태우고 날려 보냈어요. 미드웨이 해전에도 참가했지만, 1942년 10월 산타크루즈 해전에서 가라앉았어요.'
  },
  {
    id: 'lexington-cv2', group: 'core', country: 'us',
    name: '렉싱턴', nameEn: 'USS Lexington (CV-2)', nickname: '레이디 렉스',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-lexington-cv2.png',
    photo: 'assets/img/ships/lexington-cv2.jpg',
    photoAlt: '1941년 샌디에이고를 떠나는 항공모함 렉싱턴',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 271,
    specList: [
      { label: '길이', value: '약 271미터', compare: '축구장 2개 반이 넘어요!' },
      { label: '빠르기', value: '33노트 (시속 약 61km)' },
      { label: '함께 탄 사람', value: '약 2,800명' },
      { label: '실은 비행기', value: '약 78대' }
    ],
    specAsOf: '1941년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/l/lexington-ii.html',
    story: '미국에서 가장 오래된 큰 항공모함 중 하나로, 사람들이 아끼던 배였어요.',
    funFacts: [
      '원래 순양전함으로 만들다가 도중에 항공모함으로 바뀌었어요.',
      '1929년 겨울, 가뭄으로 전기가 부족해진 터코마 시에 한 달 동안 배의 발전기로 전기를 보내 주었어요!'
    ],
    fate: '1942년 5월 산호해 해전에서 가라앉았어요. 선원들은 질서 있게 배를 떠나 대부분 구조되었어요.',
    ttsText: '렉싱턴은 별명이 레이디 렉스인 커다란 항공모함이에요. 1929년 겨울에는 전기가 부족해진 터코마 시에 배의 발전기로 전기를 보내 주기도 했어요. 1942년 5월 산호해 해전에서 가라앉았지만, 선원들은 대부분 구조되었어요.'
  },
  {
    id: 'arizona-bb39', group: 'core', country: 'us',
    name: '애리조나', nameEn: 'USS Arizona (BB-39)',
    type: '전함', typeEmoji: '🛡️',
    art: 'assets/img/art/ship-arizona-bb39.png',
    photo: 'assets/img/ships/arizona-bb39.jpg',
    photoAlt: '바다를 달리는 전함 애리조나',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 185,
    specList: [
      { label: '길이', value: '약 185미터', compare: '축구장 1개 반보다 길어요' },
      { label: '빠르기', value: '21노트 (시속 약 39km)' },
      { label: '함께 탄 사람', value: '약 1,500명' },
      { label: '큰 대포', value: '14인치 주포 12문', compare: '포탄 하나가 아이 몸무게의 20배!' }
    ],
    specAsOf: '1941년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/a/arizona-ii.html',
    story: '진주만에서 가장 큰 아픔을 겪은 전함이에요. 지금은 평화를 지키자는 약속의 상징이 되었어요.',
    funFacts: [
      '1916년에 태어난, 당시로선 아주 큰 전함이었어요.',
      '지금도 진주만 바닷속 그 자리에 잠들어 있고, 그 위에 하얀 기념관이 서 있어요.'
    ],
    fate: '1941년 12월 7일 진주만에서 1,177명의 선원과 함께 가라앉았어요. 우리는 그들을 기억해요.',
    ttsText: '애리조나는 1916년에 태어난 큰 전함이에요. 진주만 공격 때 1,177명의 선원과 함께 가라앉았어요. 지금도 진주만 바닷속 그 자리에 잠들어 있고, 그 위에 하얀 기념관이 서 있어요.'
  },
  {
    id: 'nevada-bb36', group: 'core', country: 'us',
    name: '네바다', nameEn: 'USS Nevada (BB-36)',
    type: '전함', typeEmoji: '🛡️',
    art: 'assets/img/art/ship-nevada-bb36.png',
    photo: 'assets/img/ships/nevada-bb36.jpg',
    photoAlt: '바다를 달리는 전함 네바다',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 178,
    specList: [
      { label: '길이', value: '약 178미터', compare: '축구장 1개 반보다 길어요' },
      { label: '빠르기', value: '20.5노트 (시속 약 38km)' },
      { label: '함께 탄 사람', value: '약 1,500명 (전시 기준)' },
      { label: '큰 대포', value: '14인치 주포 10문' }
    ],
    specAsOf: '1941년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/n/nevada-iii.html',
    story: '진주만 공격 속에서 유일하게 움직여 바다로 나아가려 한 전함이에요.',
    funFacts: [
      '진주만에서 폭탄을 맞으면서도 항구를 빠져나가려고 끝까지 달렸어요.',
      '고쳐진 뒤에는 지구 반대편 노르망디 상륙작전까지 가서 싸웠어요. 이오지마, 오키나와에도 갔지요.'
    ],
    fate: '여러 번 다쳤지만 고쳐지며 전쟁이 끝날 때까지 임무를 이어 갔어요.',
    ttsText: '네바다는 진주만 공격 속에서 유일하게 움직여 바다로 나아가려 한 전함이에요. 고쳐진 뒤에는 노르망디 상륙작전, 이오지마, 오키나와까지 가서 싸웠어요.'
  },
  {
    id: 'missouri-bb63', group: 'core', country: 'us',
    name: '미주리', nameEn: 'USS Missouri (BB-63)', nickname: '마이티 모',
    type: '전함', typeEmoji: '🛡️',
    art: 'assets/img/art/ship-missouri-bb63.png',
    photo: 'assets/img/ships/missouri-bb63.jpg',
    photoAlt: '1944년 바다를 달리는 전함 미주리',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 270,
    specList: [
      { label: '길이', value: '약 270미터', compare: '축구장 2개 반이 넘어요!' },
      { label: '빠르기', value: '33노트 (시속 약 61km)', compare: '전함인데 아주 빨라요' },
      { label: '함께 탄 사람', value: '약 2,700명 (전시 기준)' },
      { label: '큰 대포', value: '16인치 주포 9문', compare: '포탄이 30km 넘게 날아가요' }
    ],
    specAsOf: '1945년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/m/missouri-iv.html',
    story: '전쟁의 마지막 날, 갑판 위에서 평화의 약속이 이루어진 특별한 전함이에요.',
    funFacts: [
      '1945년 9월 2일, 이 배의 갑판에서 일본 제국의 항복 문서 서명식이 열렸어요.',
      '지금은 진주만에서 박물관이 되었어요. 애리조나 기념관 바로 옆을 지키고 있답니다.'
    ],
    fate: '전쟁의 끝을 지켜본 배로 역사에 남았어요. 지금도 진주만에서 만날 수 있어요.',
    ttsText: '미주리는 별명이 마이티 모인 크고 빠른 전함이에요. 1945년 9월 2일, 이 배의 갑판에서 전쟁을 끝내는 항복 문서 서명식이 열렸어요. 지금은 진주만에서 박물관이 되어 애리조나 기념관 옆을 지키고 있어요.'
  },
  {
    id: 'nautilus-ss168', group: 'core', country: 'us',
    name: '노틸러스', nameEn: 'USS Nautilus (SS-168)',
    type: '잠수함', typeEmoji: '🤿',
    art: 'assets/img/art/ship-nautilus-ss168.png',
    photo: 'assets/img/ships/nautilus-ss168.jpg',
    photoAlt: '물 위에 떠 있는 잠수함 노틸러스',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 113,
    specList: [
      { label: '길이', value: '약 113미터', compare: '축구장보다 길어요!' },
      { label: '빠르기', value: '물 위에서 17노트 (시속 약 31km)' },
      { label: '함께 탄 사람', value: '약 90명' },
      { label: '특별한 점', value: '갑판에 6인치 대포가 2문', compare: '잠수함인데 대포가 커요' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/n/nautilus-iv.html',
    story: '미드웨이 해전의 숨은 공로자예요. 이 잠수함 덕분에 미군이 일본 제국 함대를 찾아냈거든요.',
    funFacts: [
      '미드웨이에서 일본 제국 함대를 공격하려다 일본 제국 해군 구축함 아라시에게 쫓겼어요.',
      '쫓아온 구축함 아라시가 함대로 서둘러 돌아갔어요. 하늘의 미군 폭격기들이 그 길을 따라갔더니, 그 끝에 일본 제국 항공모함들이 있었어요!',
      '당시 미국에서 가장 큰 잠수함 중 하나였어요.'
    ],
    fate: '전쟁이 끝날 때까지 살아남아 많은 임무를 해냈어요.',
    ttsText: '노틸러스는 미드웨이 해전의 숨은 공로자인 잠수함이에요. 노틸러스를 쫓던 일본 제국 해군 구축함이 함대로 서둘러 돌아갔어요. 그 길을 미군 폭격기들이 따라갔더니, 그 끝에 일본 제국 항공모함들이 있었어요.'
  },

  // ===== 더 만나볼 배들 (more) =====
  {
    id: 'san-francisco-ca38', group: 'more', country: 'us',
    name: '샌프란시스코', nameEn: 'USS San Francisco (CA-38)',
    type: '중순양함', typeEmoji: '⚓',
    art: 'assets/img/art/ship-san-francisco-ca38.png',
    photo: 'assets/img/ships/san-francisco-ca38.jpg',
    photoAlt: '샌프란시스코만으로 들어오는 순양함 샌프란시스코',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 179,
    specList: [
      { label: '길이', value: '약 179미터', compare: '축구장 1개 반보다 길어요' },
      { label: '빠르기', value: '32.7노트 (시속 약 61km)' },
      { label: '함께 탄 사람', value: '약 900명' },
      { label: '큰 대포', value: '8인치 주포 9문' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/s/san-francisco-iii.html',
    story: '과달카날의 캄캄한 밤바다에서 싸운 순양함이에요.',
    funFacts: [
      '1942년 11월 과달카날 밤 해전에서 큰 상처를 입고도 끝까지 싸웠어요.',
      '전투에 참가한 것을 나타내는 배틀 스타를 17개나 받았어요.',
      '고향 샌프란시스코의 바닷가 언덕에 이 배의 기념물이 있어요.'
    ],
    fate: '큰 상처를 입었지만 고쳐져 전쟁이 끝날 때까지 임무를 이어 갔어요.',
    ttsText: '샌프란시스코는 과달카날의 캄캄한 밤바다에서 싸운 순양함이에요. 큰 상처를 입고도 임무를 이어 가 배틀 스타를 열일곱 개나 받았어요.'
  },
  {
    id: 'hammann-dd412', group: 'more', country: 'us',
    name: '해먼', nameEn: 'USS Hammann (DD-412)',
    type: '구축함', typeEmoji: '🚤',
    art: 'assets/img/art/ship-hammann-dd412.png',
    photo: 'assets/img/ships/hammann-dd412.jpg',
    photoAlt: '완성된 직후의 구축함 해먼',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 106,
    specList: [
      { label: '길이', value: '약 106미터', compare: '축구장과 비슷해요' },
      { label: '빠르기', value: '35노트 (시속 약 65km)', compare: '작지만 아주 빨라요!' },
      { label: '함께 탄 사람', value: '약 240명 (전시 기준)' },
      { label: '대포', value: '5인치 포 4문' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/research/histories/ship-histories/danfs/h/hammann-i.html',
    story: '미드웨이에서 다친 요크타운의 곁을 끝까지 지킨 작은 구축함이에요.',
    funFacts: [
      '구축함은 큰 배들을 지키는 작고 빠른 경호원 같은 배예요.',
      '다친 요크타운을 구하는 작업을 돕느라 바로 옆에 붙어 있었어요.'
    ],
    fate: '1942년 6월 6일, 다친 요크타운을 돕던 중 어뢰에 맞아 함께 바다에 잠들었어요.',
    ttsText: '해먼은 미드웨이에서 다친 요크타운의 곁을 끝까지 지킨 작은 구축함이에요. 요크타운을 구하는 작업을 돕다가 어뢰에 맞아 함께 바다에 잠들었어요.'
  },

  // ===== 하늘의 친구들 (aircraft) =====
  {
    id: 'sbd-dauntless', group: 'aircraft', country: 'us',
    name: 'SBD 돈틀리스', nameEn: 'Douglas SBD Dauntless',
    type: '급강하폭격기', typeEmoji: '💨',
    art: 'assets/img/art/ship-sbd-dauntless.png',
    photo: 'assets/img/ships/sbd-dauntless.jpg',
    photoAlt: '미드웨이 해전에서 바다 위를 나는 돈틀리스 폭격기들',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 10,
    specList: [
      { label: '길이', value: '약 10미터', compare: '학교 버스 1대와 비슷해요' },
      { label: '빠르기', value: '최고 시속 약 400km' },
      { label: '타는 사람', value: '2명 (조종사, 뒤에 사수)' },
      { label: '싣는 폭탄', value: '최대 약 1톤' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/content/history/museums/nnam/explore/collections/aircraft/d/douglas-sbd-dauntless.html',
    story: '하늘 높은 곳에서 화살처럼 내리꽂히며 폭탄을 떨어뜨리는 급강하폭격기예요.',
    funFacts: [
      '돈틀리스는 "겁이 없다"는 뜻이에요.',
      '미드웨이에서 일본 제국 항공모함들을 공격한 게 바로 이 비행기들이에요.',
      '급강하할 때는 거의 수직으로 떨어져요. 롤러코스터보다 아찔해요!'
    ],
    fate: '미드웨이를 비롯한 여러 전투에서 일본 제국 항공모함을 공격한 폭격기예요.',
    ttsText: '에스비디 돈틀리스는 하늘 높은 곳에서 화살처럼 내리꽂히며 폭탄을 떨어뜨리는 급강하폭격기예요. 미드웨이에서 일본 제국 항공모함들을 공격했어요.'
  },
  {
    id: 'f4f-wildcat', group: 'aircraft', country: 'us',
    name: 'F4F 와일드캣', nameEn: 'Grumman F4F Wildcat',
    type: '전투기', typeEmoji: '🐱',
    art: 'assets/img/art/ship-f4f-wildcat.png',
    photo: 'assets/img/ships/f4f-wildcat.jpg',
    photoAlt: '하늘을 나는 와일드캣 전투기',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 9,
    specList: [
      { label: '길이', value: '약 8.8미터', compare: '학교 버스보다 조금 짧아요' },
      { label: '빠르기', value: '최고 시속 약 510km' },
      { label: '타는 사람', value: '1명' },
      { label: '무기', value: '기관총 6정' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/content/history/museums/nnam/explore/collections/aircraft/f/f4f-3a-wildcat.html',
    story: '들고양이라는 이름처럼 통통하지만 아주 튼튼한 전투기예요.',
    funFacts: [
      '제로센보다 느렸지만, 튼튼한 몸과 두 대씩 짝지어 싸우는 작전으로 맞섰어요.',
      '조종사를 지키는 두꺼운 방호판과 튼튼한 몸을 가지고 있어서, 한 번 맞아도 잘 버텼어요.'
    ],
    fate: '전쟁 초반, 미국이 어려운 시기를 버티는 데 쓰인 전투기예요.',
    ttsText: '에프포에프 와일드캣은 들고양이라는 이름처럼 통통하지만 튼튼한 전투기예요. 제로센보다 느렸지만, 두 대씩 짝지어 싸우는 작전으로 맞섰어요.'
  },
  {
    id: 'tbd-devastator', group: 'aircraft', country: 'us',
    name: 'TBD 데버스테이터', nameEn: 'Douglas TBD Devastator',
    type: '뇌격기', typeEmoji: '🐟',
    art: 'assets/img/art/ship-tbd-devastator.png',
    photo: 'assets/img/ships/tbd-devastator.jpg',
    photoAlt: '항공모함 엔터프라이즈 갑판 위의 데버스테이터들',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 11,
    specList: [
      { label: '길이', value: '약 10.7미터', compare: '학교 버스 1대와 비슷해요' },
      { label: '빠르기', value: '최고 시속 약 330km', compare: '그때 기준으로도 느린 편이었어요' },
      { label: '타는 사람', value: '3명' },
      { label: '무기', value: '어뢰(물속 폭탄) 1발' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/content/history/museums/nnam/explore/collections/aircraft/t/tbd-1-devastator.html',
    story: '바다에 낮게 붙어 날며 어뢰를 떨어뜨리는 비행기예요. 뇌격기라고 불러요.',
    funFacts: [
      '어뢰를 쏘려면 적 앞에서 낮고 똑바로 날아야 해서 아주 위험했어요.',
      '미드웨이에서 데버스테이터 조종사들은 위험을 알면서도 먼저 공격에 나섰어요.'
    ],
    fate: '미드웨이에서 많은 대원들이 목숨을 잃었어요. 우리는 그들을 기억해요.',
    ttsText: '티비디 데버스테이터는 바다에 낮게 붙어 날며 어뢰를 떨어뜨리는 뇌격기예요. 미드웨이에서 조종사들은 위험을 알면서도 먼저 공격에 나섰지만 많은 대원이 목숨을 잃었어요.'
  },
  {
    id: 'b25-mitchell', group: 'aircraft', country: 'us',
    name: 'B-25 미첼', nameEn: 'North American B-25 Mitchell',
    type: '육군 폭격기', typeEmoji: '🎖️',
    art: 'assets/img/art/ship-b25-mitchell.png',
    photo: 'assets/img/ships/b25-mitchell.jpg',
    photoAlt: '항공모함 호넷에서 이륙하는 B-25 폭격기',
    photoCredit: '미 해군 기록 사진 (퍼블릭 도메인)',
    lengthM: 16,
    specList: [
      { label: '길이', value: '약 16미터', compare: '학교 버스 1대 반!' },
      { label: '빠르기', value: '최고 시속 약 440km' },
      { label: '타는 사람', value: '5명' },
      { label: '특별한 점', value: '해군이 아닌 육군 비행기예요' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://www.history.navy.mil/about-us/leadership/director/directors-corner/h-grams/h-gram-004/h-004-4.html',
    story: '원래 땅에서만 뜨는 육군 폭격기인데, 둘리틀 공습에서 항공모함에서 처음으로 실전 출격했어요.',
    funFacts: [
      '둘리틀 공습 때 호넷의 짧은 갑판에서 아슬아슬하게 이륙했어요.',
      '너무 커서 항공모함에 다시 내릴 수는 없었어요. 그래서 도쿄를 지나 중국까지 날아가는 편도 비행이었지요.'
    ],
    fate: '전쟁 내내 세계 곳곳에서 쓰인 폭격기예요.',
    ttsText: '비이십오 미첼은 원래 땅에서만 뜨는 육군 폭격기예요. 둘리틀 공습 때 항공모함 호넷에서 처음으로 실전 출격했어요. 배에 다시 내릴 수 없어서 중국까지 날아가는 편도 비행이었어요.'
  },

  // ===== 상대편은 어땠을까? (rival) =====
  {
    id: 'akagi', group: 'rival', country: 'jp',
    name: '아카기', nameEn: 'Akagi (赤城)',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-akagi.png',
    photo: 'assets/img/ships/akagi.jpg',
    photoAlt: '일본 제국 해군의 항공모함 아카기',
    photoCredit: '당시 기록 사진 (퍼블릭 도메인)',
    lengthM: 261,
    specList: [
      { label: '길이', value: '약 261미터', compare: '축구장 2개 반!' },
      { label: '빠르기', value: '31노트 (시속 약 58km)' },
      { label: '함께 탄 사람', value: '약 1,600명' },
      { label: '실은 비행기', value: '약 66대' }
    ],
    specAsOf: '1941년', sourceUrl: 'https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Akagi',
    story: '진주만 공격 함대의 대장 배(기함)였던 큰 항공모함이에요.',
    funFacts: [
      '이름은 일본의 아카기산에서 왔어요. "붉은 성"이라는 뜻이에요.',
      '연기가 갑판을 방해하지 않도록 굴뚝이 아래로 휘어져 있었어요.'
    ],
    fate: '미드웨이 해전에서 폭격으로 크게 부서진 뒤, 일본 제국 해군이 배를 가라앉혔어요.',
    ttsText: '아카기는 진주만 공격 함대의 대장 배였던 일본 제국의 큰 항공모함이에요. 미드웨이 해전에서 폭격으로 크게 부서진 뒤, 일본 제국 해군이 배를 가라앉혔어요.'
  },
  {
    id: 'hiryu', group: 'rival', country: 'jp',
    name: '히류', nameEn: 'Hiryū (飛龍)',
    type: '항공모함', typeEmoji: '🛫',
    art: 'assets/img/art/ship-hiryu.png',
    photo: 'assets/img/ships/hiryu.jpg',
    photoAlt: '일본 제국 해군의 항공모함 히류',
    photoCredit: '당시 기록 사진 (퍼블릭 도메인)',
    lengthM: 227,
    specList: [
      { label: '길이', value: '약 227미터', compare: '축구장 2개가 넘어요' },
      { label: '빠르기', value: '34노트 (시속 약 63km)', compare: '항공모함 중 아주 빨라요' },
      { label: '함께 탄 사람', value: '약 1,100명' },
      { label: '실은 비행기', value: '약 57대' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://en.wikipedia.org/wiki/Japanese_aircraft_carrier_Hiry%C5%AB',
    story: '"나는 용"이라는 이름의 빠른 항공모함이에요. 미드웨이에서 마지막까지 남아 반격했어요.',
    funFacts: [
      '미드웨이에서 혼자 남아 요크타운에 두 번이나 반격을 했어요.',
      '이름 그대로 함대에서 가장 날쌘 항공모함 중 하나였어요.'
    ],
    fate: '미드웨이 해전에서 폭격으로 크게 부서진 뒤, 일본 제국 해군이 배를 가라앉혔어요.',
    ttsText: '히류는 나는 용이라는 이름의 빠른 일본 제국 항공모함이에요. 미드웨이에서 혼자 남아 반격했지만, 폭격으로 크게 부서진 뒤 일본 제국 해군이 배를 가라앉혔어요.'
  },
  {
    id: 'zero-a6m', group: 'rival', country: 'jp',
    name: '제로센', nameEn: 'Mitsubishi A6M Zero (零戦)',
    type: '전투기', typeEmoji: '🌀',
    art: 'assets/img/art/ship-zero-a6m.png',
    photo: 'assets/img/ships/zero-a6m.jpg',
    photoAlt: '항공모함 아카기 갑판 위의 제로센 전투기',
    photoCredit: '당시 기록 사진 (퍼블릭 도메인)',
    lengthM: 9,
    specList: [
      { label: '길이', value: '약 9미터', compare: '학교 버스보다 조금 짧아요' },
      { label: '빠르기', value: '최고 시속 약 530km' },
      { label: '타는 사람', value: '1명' },
      { label: '특별한 점', value: '아주 가볍고 멀리 날아요' }
    ],
    specAsOf: '1942년', sourceUrl: 'https://en.wikipedia.org/wiki/Mitsubishi_A6M_Zero',
    story: '전쟁 초반 하늘을 주름잡던, 가볍고 빙글빙글 잘 도는 전투기예요.',
    funFacts: [
      '몸을 가볍게 만들어서 누구보다 잘 돌고 멀리 날 수 있었어요.',
      '초기형에는 조종사를 지키는 판과, 연료통에 불이 붙는 것을 막는 장치가 없었어요. 그래서 한 번 공격받으면 불이 쉽게 났어요.',
      '미국 조종사들은 제로센과 빙글빙글 도는 싸움을 피하는 작전을 만들었어요.'
    ],
    fate: '전쟁 후반에는 미국의 새 전투기들에게 점점 밀리게 되었어요.',
    ttsText: '제로센은 전쟁 초반 하늘을 주름잡던 일본 제국의 가벼운 전투기예요. 잘 돌고 멀리 날았어요. 하지만 초기형에는 조종사를 지키는 판과 연료통에 불이 붙는 것을 막는 장치가 없어서, 한 번 공격받으면 불이 쉽게 났어요.'
  },
  {
    id: 'yamato', group: 'rival', country: 'jp',
    name: '야마토', nameEn: 'Yamato (大和)',
    type: '전함', typeEmoji: '🛡️',
    art: 'assets/img/art/ship-yamato.png',
    photo: 'assets/img/ships/yamato.jpg',
    photoAlt: '시운전 중인 전함 야마토',
    photoCredit: '당시 기록 사진 (퍼블릭 도메인)',
    lengthM: 263,
    specList: [
      { label: '길이', value: '약 263미터', compare: '축구장 2개 반!' },
      { label: '빠르기', value: '27노트 (시속 약 50km)' },
      { label: '함께 탄 사람', value: '약 2,500명' },
      { label: '큰 대포', value: '46cm 주포 9문', compare: '역사상 가장 큰 배 대포!' }
    ],
    specAsOf: '1941년', sourceUrl: 'https://yamato-museum.com/en/',
    story: '역사상 가장 큰 전함이에요. 하지만 시대는 이미 항공모함의 것이 되어 있었어요.',
    funFacts: [
      '대포알 하나 무게가 약 1.5톤! 작은 자동차만큼 무거워요.',
      '너무 크고 귀해서 오히려 큰 전투에 잘 나서지 못했어요.'
    ],
    fate: '1945년 4월, 오키나와로 가던 길에 미군 비행기들의 공격으로 가라앉았어요.',
    ttsText: '야마토는 역사상 가장 큰 전함이에요. 대포알 하나가 작은 자동차만큼 무거웠어요. 하지만 시대는 이미 항공모함의 것이 되어 있었고, 1945년 4월 오키나와로 가던 길에 가라앉았어요.'
  }
];
