# 수정 지시서 (사이클 2) — luna (홈·도감·퀴즈·공통)

사이클 1 수정은 잘 반영됐습니다. sol 2차 검수(docs/reviews/cycle2-sol.md)에서 추가 지적이 나왔습니다.

## 소유 파일 (이것만 수정)
- `index.html`, `fleet.html`, `quiz.html`, `css/common.css`, `css/fleet.css`, `css/quiz.css`, `js/common.js`, `js/fleet.js`, `js/quiz.js`
- `map.*`, `js/data/**`, `assets/**`는 **절대 수정 금지**.

## 수정 항목

### L6. [중요] 크기 비교 버튼 클릭 시 포커스 유실
- 현재 비교 대상/함선 버튼 클릭 시 `renderCompareButtons()`가 `innerHTML` 전체 교체로 포커스가 `body`로 떨어짐.
- 수정: 비교 버튼을 **재생성하지 말고** 기존 노드의 `aria-pressed`(및 선택 스타일 클래스)만 토글. 막대/문장만 갱신. 부득이 재생성하면 같은 `data-*`의 새 버튼에 포커스 복원.

### L7. [중요] 항공기 크기 비교 막대 비율이 실제와 불일치
- `css/fleet.css`의 막대 `min-width`(약 50px) 때문에 제로센(9m) 막대가 실제 비율(63빌딩 대비 3.6%)보다 훨씬 크게 보여 문장("약 28대")과 모순.
- 수정: 막대 `min-width` 제거(또는 1~2px). 아주 작은 값은 **끝점 마커나 막대 밖 작은 아이콘/점**으로 표현해 "매우 작다"가 시각적으로 드러나게. 390/768/1280px에서 제로센·SBD vs 63빌딩 조합이 문장과 일치하는지 확인.

### L8. [중요] 대비 추가 개선 (지도 토큰·붉은 글씨·포커스)
- `css/common.css` 토큰을 다음으로 조정:
  - `--land-line`: `#8A7A52` (바다 대비 약 3.4:1 — 지도 육지/바다 경계 식별)
  - 신설 `--imperial-text: #9E4A3F` (작은 붉은 글씨 전용, paper에서 약 5.7:1). **화살표용 `--imperial`(#B85C50)은 그대로 두고**, 텍스트에 쓰이던 곳(예: `.detail-kicker`, 붉은 소제목)만 `--imperial-text`로 교체.
- 포커스 표시: 현재 `#F2A65A` 단일 outline은 대비 부족. **navy 계열 + 흰(paper) 이중 윤곽**(`outline: 3px solid var(--navy); box-shadow: 0 0 0 5px var(--paper);` 형태)으로 바꿔 모든 배경에서 보이게. `:focus-visible` 기준.

### L9. [중요] 미화 표현 중립화 (홈)
- `index.html`의 카드/문안 중 무기·배에 용기·최고 등 가치를 부여한 표현이 있으면 임무·사실 중심으로 교체.
- 구체 교체(있으면): "미드웨이의 주인공" → "미드웨이 이야기에 나오는 배", "최고의/전설의" 류 수식어 제거. 홈 히어로 안내문은 사실 위주 유지.

### L10. [사소] 도감 배경 선택자 오타
- `css/fleet.css`의 `.fleet-page` → 실제 body 클래스 `.page-fleet`로 수정(의도한 도감 배경이 적용되도록).

## 유지·주의
- 홈 4카드, 도감 4그룹 18카드·상세(모달 focus trap+inert)·출처링크, 퀴즈 7문항·배지·localStorage, TTS 계약, 반응형, reduced-motion, 사이클1 수정 회귀 금지.

## 게이트
- `node --check js/common.js js/fleet.js js/quiz.js`, 절대경로 0건, 대비값(paper/sea/land에서 4.5:1 텍스트·3:1 그래픽) 자체 계산 보고, `.page-fleet` 적용 확인.

## 완료 보고: 1) 항목별 1줄 2) 게이트(대비 계산 포함) 3) 요청사항
