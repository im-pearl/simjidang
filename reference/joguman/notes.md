# Reference: joguman.com (조구만 스튜디오)

simji 톤 후보. **dinotaeng보다 simji에 훨씬 가까운 reference** — 정면 단면도 한 방, 가구 = 메뉴, **낮↔밤 모드 토글**까지 구조가 거의 동일.

캡처 기준: viewport 1440×900, 2026-05-13.

---

## 1. 사이트가 작동하는 방식

- 메인 = **하나의 방을 정면에서 바라본 단면도**. 위쪽 벽 + 아래쪽 바닥 두 영역. (simji가 잡은 구도와 **정확히 동일**)
- 방 안에 가구·소품 8개가 흩어져 있고, 각각 hover/click 시 메뉴 진입점.
- 캐릭터(브라키오사우루스 = '조구만')는 한가운데 서 있되 **메뉴가 아니라 데코 + 마스코트**. simji의 진묘수·진천뢰와 같은 역할.
- 우상단 램프 클릭 시 **낮 → 밤 모드 토글**. body에 `.dark` class 추가 + 색 전체 swap.

### 메뉴 매핑 (data-item 속성으로 식별)

| 사물 | 라우트 | 위치 (x, y) | 크기 |
| --- | --- | --- | --- |
| `book` 책장+카메라 | `/projects/` | 340, 353 | 180×300 |
| `camera` (책장 위) | `/content/` | 352, 317 | 90×77 |
| `laptop` 노트북 | `/downloads/` | 423, 603 | 148×125 |
| `flask` 플라스크 | `/laboratory/` | 260, 648 | 80×97 |
| `game` 게임패드 | game.joguman.com | 1030, 628 | 100×90 |
| `phone` 스마트폰 | `/contact/` | 1223, 688 | 115×95 |
| `frame` 액자(벽) | `/characters/` | 1099, 328 | 122×113 |
| `lamp-light/dark` 램프 | (모드 토글) | 867, 421 | 146×243 |

→ **8 메뉴 중 1개는 모드 토글**. 즉 라우트 메뉴는 7개. dinotaeng도 7개. 우리 simji는 4개로 합칠 예정 — 적절.

---

## 2. 톤·컬러 실측

### Day 모드
- 벽 (`main` BG): `#FFFAF0` — 따뜻한 아이보리 (ivory / floralwhite)
- 바닥: 하늘색 — 약 `#9DC4D8` (시각적 추정; 별도 SVG로 그려짐)
- 캐릭터: 진한 초록 + 검은 외곽선
- 가구: 원목 갈색 + 검은 외곽선, flat fill
- 액센트: 책등의 빨강·노랑·청록·머스타드 (한정된 5–7색)

### Dark 모드 (램프 클릭 시)
- 전체 배경 (`body`): `#232221` — 깊은 따뜻한 차콜
- 바닥/벽 경계 사라짐 — 통일된 어두운 톤
- 가구·캐릭터 색은 그대로 유지 (검은 외곽선 + 같은 fill)
- 램프만 노란 점광 + 바닥 빛 웅덩이로 강조
- 일부 가구에 `transform: matrix(1,0,0,1,-136,0)` 식 가로 이동 — 모드 전환 시 위치 살짝 변함

### 페이지 BG
- 벽 색: `#FFFAF0` (day) / `#232221` (dark)
- 외곽선: 검정 (#000 또는 매우 진한 회색)

---

## 3. 일러스트 스타일

- **모든 사물·캐릭터가 inline SVG**. PNG·webp 일체 없음. (== 무한 scalable + 색 swap 자유)
- **굵은 검은 외곽선** + **flat solid fill** — 그라데이션·텍스처 거의 없음.
- 외곽선은 손그림 느낌으로 약간씩 떨림 (vector line이 perfectly straight 아님).
- 그림자 X. 입체감 X. 평면 일러스트.
- 색 팔레트는 한 사물당 2–4색 한정.
- 책장 큰 SVG는 **78 path**, 캐릭터(브라키오)는 24 path — path는 충분히 많지만 색 면적은 단순.

**즉 "단색 일러스트"의 정확한 정의**: outlined cartoon, flat fill, 4–6색 한정 팔레트, SVG 기반.

---

## 4. 인터랙션 (hover/click)

### Hover
- `home-item` 자체에 CSS transition은 **0s** (즉각).
- hover 시 변화:
  1. **사물 자체의 일러스트가 바뀜** — 예: 노트북 hover 시 화면에 작은 풍경 이미지가 등장.
  2. **말풍선 라벨이 옆에서 등장** — 메뉴 이름 (예: 노트북 옆 "다운로드").
  3. **커서가 작은 캐릭터 아이콘으로 바뀜** (커스텀 cursor — body에 `cursor: none` + JS로 그림).
- 즉 hover는 fade 없이 instant swap이지만 **변화의 정도는 dinotaeng보다 훨씬 큼** (illustration 자체가 변하고 label까지 같이 등장).

### Click
- `/projects/`, `/contact/` 등 별도 라우트로 이동.
- 페이지 전환 모션은 살짝 있음 (Lenis smooth scroll lib 감지됨 — class `lenis`).

### Mode toggle (램프)
- 클릭 시 body에 `.dark` class add/remove.
- 모든 색이 CSS transition으로 swap.
- 캐릭터의 SVG 내부 path들도 일부 visibility/transform 바뀜 — Dark에서 캐릭터가 **다른 포즈** (light 모드엔 평범하게 서 있고, dark 모드엔 손에 뭔가 들고 있음).
  - SVG 안에 `.hand`, `.gun`, `.fire`, `.brow` 등의 sub-class path 존재 → 모드에 따라 일부 show/hide.
  - **simji에 적용 가능한 매우 좋은 패턴**: 유물의 낮/밤 포즈 다르게.

---

## 5. simji가 가져갈 패턴 (**최우선**)

| joguman | simji 적용 |
| --- | --- |
| 정면 단면도 한 방, 위 벽 + 아래 바닥 | 이미 그대로 가는 중. ✅ |
| 가구·소품 = 메뉴 (small object as link) | About/Archive/Contact + Shop 4개로 압축. ✅ |
| 캐릭터 = 데코 + 마스코트 (메뉴 아님) | 진묘수·도자기·진천뢰 = 데코+ambient. ✅ |
| **모든 일러스트 inline SVG** | **PNG에서 SVG로 변경 권장**. 색 swap·scaling·낮밤 transition 자유. |
| **굵은 검은 외곽선 + flat fill + 한정 팔레트** | 톤 anchor를 이걸로 교체. (이전 수채화 anchor 폐기) |
| 모드 토글 anchor = 램프 | simji의 Contact 옆 전화기? 또는 별도 램프 추가? — 결정 필요 |
| Hover 시 illustration swap + 라벨 말풍선 | 우리 메뉴에 그대로 적용 가능. |
| 캐릭터의 낮↔밤 다른 포즈 | 유물 3종 ambient를 낮(정적)/밤(흔들→총총총)으로 차별화. ✅ 이미 잡힌 방향. |

---

## 6. simji가 **거부**해야 할 joguman 요소

- **너무 키치한 IP 마스코트 톤** — 조구만 캐릭터는 가볍게 익살스러움 (브라키오가 총 들고 있는 dark mode 같은 농담). simji는 박물관·유물 컨셉이라 **차분한 키치**여야 함. 진묘수가 농담 도구처럼 보이면 안 됨.
- **다양한 색의 책등·소품** — joguman은 컬러풀. simji는 박물관 톤이라 한 톤 더 muted (deep red, navy, mustard, faded green — 그래도 채도 낮추기).
- **하늘색 바닥** — joguman은 outdoor 느낌의 sky blue 바닥. simji는 실내 마루 (warm beige / dark teal-brown).
- **사용자가 모드 토글** — joguman은 user-triggered. simji는 자동 인트로 (한 번 밤이면 끝). ✅ 이미 결정.
- **outline의 손그림 떨림** — joguman은 wobble 느낌. simji는 박물관 메타포라 살짝 더 정돈된 라인이 어울림 (외곽선 두께는 굵게 유지, 떨림은 줄임).

---

## 7. 톤 v2 — 단색 일러스트 anchor (제안)

기존 수채화 anchor 폐기. 새 anchor:

```
[STYLE]
SVG 기반 평면 카툰 일러스트.
- 굵은 검은 외곽선 (line weight 2–3px, 일정)
- Flat solid fill, 한 사물당 2–4색 한정
- 그림자·그라데이션 X, 텍스처 X
- 외곽선은 손그림처럼 살짝 자연스럽되 과한 떨림은 없음
- 박물관/유물 메타포에 맞는 muted earthy 팔레트
참고 톤: 조구만 스튜디오 × 김혜령 × Korean modernist 그림책.
```

### 권장 팔레트 (낮)
- 벽: `#FFFAF0` (cream) 또는 `#F2EDE3` (offwhite)
- 바닥: `#E2D5BC` (warm beige) 또는 `#D5C9B1`
- 외곽선: `#1A1A1A` (검정)
- 안내 데스크 / 책장 / 페데스탈 원목: `#C9A876` warm tan
- 진묘수: muted jade `#7FA89B` + 도자기 cream 베이스
- 도자기: pale celadon `#B5D6CC`
- 진천뢰: deep iron `#3F3530` + 심지 노랑 `#E8C26A`

### 권장 팔레트 (밤)
- 벽+바닥 통일: `#1F1B2E` 또는 `#232221` (joguman 차콜)
- 외곽선: 그대로 검정 또는 한 톤 옅게 `#2A2A2A`
- 가구 fill color는 그대로 유지 (joguman 패턴) — 단지 환경 BG만 바뀜
- 램프·스포트라이트 빛: `#E8C26A` 따뜻한 노랑

→ **즉 사물별 일러스트는 day/night가 같은 fill. 환경(벽·바닥)만 swap**. AI 이미지 생성 부담이 절반 이하로 줄어듦.

---

## 8. 다음 작업 영향

위 톤 v2로 가면:
1. 기존 9개 prompt 모두 anchor 갈아끼움 (style 줄만 교체)
2. **모든 sprite는 SVG로 출력 가능한지 시도** — Nano Banana는 SVG 직접 출력은 안 하지만, "PNG flat illustration with bold black outline, transparent background"로 뽑은 뒤 vector trace로 SVG화 가능 (또는 그냥 PNG로 쓰되 SVG처럼 보이게).
3. **낮/밤 별도 sprite 4장 → 1장으로 통합**. 사물 fill은 그대로, 환경만 CSS background로 토글.
4. 새 anchor를 `CONCEPT.md` §1·§6에 반영, prompt 9개 + Night edit 4개도 재작성.

---

## 9. 캡처 인덱스

### `/` (메인 캡처)

| 파일 | 내용 |
| --- | --- |
| `00_top.png` | viewport top (= 풀 메인 화면) |
| `01_full.png` | fullPage (footer 포함) |
| `02_hover_laptop.png` | 노트북 hover — 화면 변화 + "다운로드" 말풍선 + 커스텀 커서 |
| `03_hover_bookshelf.png` | 책장 hover |
| `04_dark_mode.png` | 램프 클릭 후 밤 모드 — 차콜 배경 + 램프 빛 웅덩이 + 캐릭터 포즈 변화 |

### `sections/` — Day mode 8 home-item hover 페어 (각각 illustration swap + 말풍선)

| 파일 | 사물 → 메뉴 |
| --- | --- |
| `hover_book.png` | 책장 → /projects/ |
| `hover_camera.png` | 책장 위 카메라 → /content/ |
| `hover_flask.png` | 플라스크 → /laboratory/ |
| `hover_game.png` | 게임패드 → game.joguman.com |
| `hover_phone.png` | 스마트폰 → /contact/ |
| `hover_frame.png` | 액자 → /characters/ |
| `hover_lamp.png` | 램프 (mode toggle) |
| (이전 라운드 `02_hover_laptop.png` = 노트북 → /downloads/) |

→ **공통 패턴**: hover 시 (1) 사물 일러스트 자체 swap (예: 노트북 화면에 풍경, 책장에 책 추가, 카메라 플래시, 플라스크 색 변화 등), (2) 옆에 한글 메뉴명 말풍선, (3) 커서가 작은 캐릭터 아이콘으로.

### `sections/` — Dark mode hover 3종 (밤에는 다른 일러스트 변화)

| 파일 | 내용 |
| --- | --- |
| `dark_idle.png` | 밤 모드 메인 idle (캐릭터가 손에 뭔가 들고 있음 — light 모드와 다른 포즈) |
| `dark_hover_book.png` | 밤 모드 책장 hover |
| `dark_hover_phone.png` | 밤 모드 폰 hover |
| `dark_hover_frame.png` | 밤 모드 액자 hover |

### `sections/` — Sub-page fullPage 캡처 (라우트 진입 후 페이지 레이아웃 참고)

| 파일 | 내용 |
| --- | --- |
| `page_projects_top.png` / `page_projects_full.png` | /projects/ — 프로젝트 카드 그리드, 큰 일러스트 헤더 |
| `page_characters_top.png` / `page_characters_full.png` | /characters/ — 각 캐릭터 카드 디스플레이 |
| `page_contact.png` | /contact/ — 폼 레이아웃, 명함 톤 |
| `page_laboratory.png` | /laboratory/ — 실험실 컨셉 페이지 |
| `page_content.png` | /content/ — 콘텐츠 리스트 |
| `page_downloads.png` | /downloads/ — 다운로드 그리드 |

→ **공통 패턴**: 각 sub-page는 상단 큰 일러스트(브랜드 아이덴티티) + 콘텐츠 영역. 페이지 전환 모션은 Lenis smooth scroll로 부드럽게.

### `sections/` — 메뉴 드로어 + 모바일

| 파일 | 내용 |
| --- | --- |
| `menu_drawer_open.png` / `menu_drawer_dark.png` | 햄버거 메뉴 드로어 (좌측에서 슬라이드 인). dark 모드에서 캐릭터가 메뉴 옆에 등장 |
| `mobile_home.png` | 모바일(390px) — 데스크탑과 같은 단면도 구조지만 캐릭터·사물 크기·간격 재조정. 위에서 아래로 단일 viewport. |

→ **모바일 패턴**: PC와 동일한 단면도 구도를 모바일에서도 유지 (simji는 PC 전용 결정했으니 참고만).
