# Reference: dinotaeng.com

simji 과제용 레퍼런스. 출처는 dinotaeng.com — **그대로 따라가면 안 되는** 사이트지만 "작은 일러스트 세계 위에 오브젝트가 메뉴로 작동" 하는 구조는 직접적인 참고가 됨.

---

## 1. 사이트가 작동하는 방식 (요약)

- 메인 화면은 **하나의 큰 일러스트 풍경** (마을 지도, 탑뷰).
- 그 풍경 위에 작은 **이소메트릭 건물/오브젝트**들이 흩어져 있고, 각 오브젝트가 메뉴 진입점.
- 메뉴 항목은: Contact, History, Notice, Character, Download, Project, Shop.
- 각 오브젝트는 **idle 상태**와 **active(hover) 상태** 두 장의 이미지 페어로 되어 있음 (예: `img_main_project-pc.webp` + `img_main_project_active-pc.webp`).
- hover 시 active 이미지로 swap — 색이 살짝 진해지거나 그림자가 들어가거나 하는 정도의 **미세한 변화**. 큰 모션 아님.
- 클릭하면 해당 페이지로 라우팅 (`/project/`, `/character/`, `/shop/...`).

### project 페이지의 연출

- 5개의 큰 일러스트 집/건물이 세로로 쭉 나열됨 (각각이 큰 캔버스를 차지).
- 사이사이에 식물/구름 SVG가 데코로 깔림 (`bg_cloud-2/3/4.svg`, `img_project_plant_*-pc.webp`).
- 각 집에는 클릭 가능한 영역이 있고, 클릭하면 **popup modal** 이 뜸 (`bg_project_popup_top/bottom-pc.webp`로 위/아래 프레임 구성).
- 또 별도로 ballpark / for rent 같은 sub-area도 idle/active 페어로 존재.

### history(브랜드 스토리) 페이지

- "1f / 2층으로" 같은 **층 개념**으로 페이지를 구분 — 박물관/갤러리 메타포.
- 한 장면씩 보여주는 **시퀀셜 슬라이드** 구조 (이전/다음 버튼).
- simji의 Archive 섹션에 박물관 층/방 메타포 가져오기 좋음.

### shop

- 일반 e-com 그리드 (히어로 배너 + NEW/BEST 그리드).
- 일러스트 톤은 유지하지만 레이아웃은 평범한 쇼핑몰.
- **simji에서는 따라가지 말 것** — 브리프에 "일반 쇼핑몰처럼 상품 그리드만 먼저 보여주면 안 됨"이라고 명시됨.

---

## 2. simji가 가져갈 패턴

| dinotaeng | simji 적용 |
| --- | --- |
| 메인 = 큰 풍경 일러스트 1장 | 메인 = 박물관 방 일러스트 1장 (낮 → 밤) |
| 오브젝트 = idle/active 이미지 페어 | 안내데스크 / 진열장 / 서랍장 / 관리인 책상 각각 낮/밤 페어 |
| hover로 oscillate (subtle) | hover로 미세 발광·흔들림 — 진묘수 깜빡, 진천뢰 굴림 |
| 풍경 위에 식물·구름 데코 SVG | 박물관 안에 먼지·빛 입자·전시 안내 카드 같은 작은 데코 |
| popup modal로 상세 진입 | Shop 아이템 상세, Archive 기록 카드를 작은 modal로 |
| 페이지 전환에 "층" 메타포 | Archive를 "수장고 / 1층 / 2층" 식 구조로 |

## 3. simji가 **거부**해야 하는 dinotaeng 요소

- **밝은 마을 톤** — dinotaeng은 낮의 파스텔 마을. simji는 "낮의 박물관 → 밤의 박물관"이므로 채도 낮은 박물관 회색/베이지에서 시작해야 함. dinotaeng 채도/명도를 그대로 쓰면 즉시 "다이노탱처럼" 된다.
- **탑뷰 마을 지도** — simji는 박물관 내부 1실(室). 한 방을 보여줌. 위에서 내려다보는 마을 지도가 아니라, 정면 또는 약간 사선의 **실내 공간**.
- **여러 캐릭터의 마을** — simji는 등장 유물 2종(진묘수, 진천뢰)만. 추가 캐릭터로 채우면 컨셉 무너짐.
- **일반 그리드 쇼핑몰 UI** — Shop은 "밤의 진열장"이어야 함.

---

## 4. 폴더 구조

```
reference/
├── notes.md                  ← 이 파일
├── main/                     ← 메인 풍경 + 메뉴 오브젝트 idle/active 페어
│   ├── bg_main-pc-transparent.webp   (탑뷰 마을 배경 — 컨셉/구도 참고용. 그대로 X)
│   ├── img_main_contact-pc.webp / _active           (Contact 오브젝트)
│   ├── img_main_history-pc.webp / _active           (History 오브젝트)
│   ├── img_main_notice-pc.webp / _active            (Notice 오브젝트)
│   ├── img_main_character-pc.webp / _active         (Character 오브젝트 — simji엔 없음)
│   ├── img_main_download-pc.webp / _active          (Download 오브젝트)
│   ├── img_main_project-pc.webp / _active           (Project 오브젝트 = 작은 건물 클러스터)
│   └── img_main_shop-pc.webp / _active              (Shop 오브젝트)
│   👉 simji 메뉴 오브젝트 idle/active 페어 구조 그대로 차용 가능
│
├── project/                  ← 큰 일러스트 건물 5채 + 식물/팝업 프레임
│   ├── img_project_house_default-1~5-pc.webp        (수채화풍 큰 건물 — 박물관 외관 톤 참고)
│   ├── img_project_plant_1~2-pc.webp                (장식용 식물)
│   ├── img_project_ballpark/forrent + _active       (sub-area hover 페어)
│   └── bg_project_popup_top/bottom-pc.webp          (상세 modal 프레임)
│
├── history/                  ← 브랜드 스토리 시퀀셜 장면 9컷
│   └── history_01~09.png     (Archive 슬라이드/카드 구성 참고)
│
├── shop/                     ← 쇼핑몰 배너/상품
│   ├── banner_01~04.png      (히어로 배너 — 일러스트 톤만 참고)
│   ├── section_banner_01~03.png
│   └── product_01~06.png     (상품 컷 스타일)
│
├── character/                ← 캐릭터 인트로 썸네일
│   └── DT_CHARACTER_INTRO_PC/MO_thumb.webp
│
└── common/                   ← 데코 / 로고 / UI
    ├── logo_dinotaeng.svg
    ├── bg_cloud-2/3/4.svg                          (장식용 구름 — simji에선 먼지/빛입자로 변환)
    ├── btn-skip.webp                               (인트로 skip 버튼 패턴 — simji 인트로에도 필요)
    ├── bg_header_search-input-green/blue.webp
    └── img_header_quokka-pc.webp
```

---

## 5. simji 인트로 구현 시 dinotaeng에서 빌려올 것

1. **"메뉴 = 풍경 안의 오브젝트"** 구조 (idle/active 페어).
2. **인트로 skip 버튼** — `btn-skip.webp` 같은 우상단 skip 패턴 (인트로 길어지므로 필수).
3. **장식 SVG 레이어** — 구름 SVG처럼 박물관 안에 떠다니는 먼지/빛입자를 별도 레이어로.
4. **page transition을 "공간 이동"으로 metaphorize** — dinotaeng의 "1f → 2f" 처럼, simji는 "전시실 → 수장고 → 관리인실" 식 라벨링 가능.
5. **상세는 modal 프레임으로** — 라우팅 없이 박물관 안에서 modal이 떠오르는 식.

---

## 6. 톤 매핑 (가장 중요한 차이)

```
dinotaeng                          simji
─────────────                      ─────────────
낮의 마을                          낮의 박물관 → 밤의 박물관 (transition이 본체)
파스텔 그린/스카이                  off-white/베이지 → 네이비/머스타드 램프
캐릭터 다수                         유물 2종 (진묘수, 진천뢰)
탑뷰 지도                           실내 1실 정면/사선
귀여움 = 채도 높은 파스텔          귀여움 = 어두운 밤 + 따뜻한 작은 조명
```

simji는 dinotaeng의 **인터랙션 패턴(작은 오브젝트가 메뉴)** 만 가져오고, **톤·구도·세계관**은 완전히 박물관 쪽으로 끌고 가야 함.

> **추가 reference (2026-05-13)**: `reference/joguman/notes.md` 에 **joguman.com 분석** 정리됨.
> 구조(정면 단면도 한 방 + 가구=메뉴 + 낮↔밤 모드)는 simji와 거의 동일.
> **simji v2 톤** = 조구만식 굵은 외곽선 + flat fill만 차용, 거실 톤·키치한 마스코트 농담은 거부.
> 새 팔레트 — 낮: ivory `#F5EBDA` / 밤: navy `#273249` + yellow `#FFCA51`.

---

## 7. 모션 곡선·duration (실측, viewport 1440×900)

Playwright로 dinotaeng 라이브 사이트의 computed style을 추출해 잡은 값. `reference/motion/` 폴더에 캡처 페어가 같이 있음.

### 7.1 메인 메뉴 hover swap — **instant**

| 항목 | 값 |
| --- | --- |
| transition-duration | `0s` |
| transition-timing-function | `ease` (의미 없음, duration 0이라 무시됨) |
| transition-property | `all` |

- 구조: idle img + active img 두 장이 같은 위치에 `position: absolute`로 stack. CSS `:hover`로 active를 노출하는 방식 (visibility/opacity로 토글된다고 추정 — 둘 다 computed opacity가 1이지만 실제 시각은 swap).
- **simji 시사점**: dinotaeng은 hover 시 fade가 아니라 **딱딱 끊어지는 즉시 swap**임. simji가 "진묘수 깜빡" 같은 미세 모션을 넣으려면 dinotaeng보다 한 발 더 들어가는 것 — opacity 또는 keyframes로 micro-bobble (예: `transform: translateY(-2px)` + `0.15s ease-out`)을 직접 추가해야 함.
- **예외**: 다운로드(`menu-download`)만 active 페어가 없음. hover 시각 변화 X.
- 캡처: `reference/motion/main/01a~07b_*.png` (7 메뉴 × idle/hover 페어 = 14컷) + `00_main_idle_full.png` (전체 컨텍스트).

### 7.2 /project/ 구름 parallax — **mousemove 추적, 0.4s cubic-bezier**

| 항목 | 값 |
| --- | --- |
| element | `.pj_cloud` (position: fixed, 컨테이너) |
| transition | `0.4s cubic-bezier(0.61, 0.6, 0.33, 1)` |
| 자식 | `.pj_cloud-1 / -2 / -3` 각자 다른 `translate3d` |

- **핵심 발견**: /project/는 docHeight = winHeight = 900. **스크롤 페이지가 아님.** 한 viewport 안에서 모든 게 일어남.
- parallax는 **스크롤이 아니라 mousemove 기반**. 마우스 위치에 따라 세 구름이 서로 다른 속도로 translateX.
- 측정한 transform 변화:
  ```
  mouse (200, 200)   → cloud-1: +1277.87, cloud-2: -4.63,    cloud-3: +636.62
  mouse (720, 450)   → cloud-1: +889.92,  cloud-2: -392.58,  cloud-3: +248.67
  mouse (1240, 800)  → cloud-1: +764.79,  cloud-2: -517.71,  cloud-3: +123.54
  ```
  → 마우스가 오른쪽으로 갈수록 모든 구름이 왼쪽으로 같은 방향으로 이동 (각 구름의 이동량 비율은 약 **3:1:1** 정도 — cloud-1이 가장 빠름 = "가까운 layer", cloud-2/3이 더 느림).
- 식물(`.plant.plant-1/-2`)과 집(`.active-1~5`) 이미지는 **transform 없음, parallax 참여 안 함**. dinotaeng의 식물은 정적 데코일 뿐. notes §1에서 "식물 parallax"라고 추측한 부분은 **틀린 가정**이었음.
- cubic-bezier(0.61, 0.6, 0.33, 1)은 시작이 빠르고 끝이 천천히 멈추는 곡선 (out-quart에 가까움). 마우스 따라 부드럽게 따라오다가 도착할 때 살짝 미끄러지는 느낌.
- **simji 시사점**:
  - 박물관 안 "먼지·빛입자"를 parallax로 만들려면 똑같이 mousemove에 묶고 0.4s 정도의 ease-out 곡선. 단 박물관은 실내라 layer를 너무 많이 두면 어색하므로 2~3 layer가 한계.
  - 만약 실제로 식물·유물에 parallax를 넣고 싶다면 dinotaeng 흉내가 아니라 **simji가 명시적으로 추가**해야 함 (= 차별화 포인트로 활용 가능).
- 캡처: `reference/motion/project/01_mouse_left_top.png`, `02_mouse_center.png`, `03_mouse_right_bottom.png`.

### 7.3 페이지 전환 — **0.3s ease-out, -webkit-transform**

| 항목 | 값 |
| --- | --- |
| element | `.page-enter` (라우트 root wrapper) |
| transition | `-webkit-transform 0.3s ease-out` |

- 새 라우트로 진입할 때 page-enter wrapper에 transform 적용 후 0.3s ease-out으로 0,0으로 복귀하는 형태. 즉 짧고 단순한 슬라이드/페이드 인.
- ease-out이라 시작 빠르고 끝이 천천히 멈춤 → "도착감" 강조.
- **simji 시사점**: "전시실 → 수장고 → 관리인실" 메타포를 쓴다면 0.3s는 너무 짧음 (공간 이동 느낌이 안 산다). 0.6~0.8s에 `cubic-bezier(0.65, 0, 0.35, 1)` (ease-in-out 강화) 정도로 늘리고, 페이지 전환 사이에 "암전" 한 컷을 끼우는 게 박물관 톤에 맞음.

### 7.4 history 페이지 Swiper — **stationary 0ms / 클릭 시 swiper-default**

| 항목 | 값 |
| --- | --- |
| element | `.swiper-wrapper` (`swiper swiper-container-horizontal`) |
| stationary | `transition-duration: 0ms` (inline) — 평소엔 멈춰 있음 |
| 클릭 시 | Swiper.js가 동적으로 `transition-duration` inject (기본 300ms, easing은 기본 ease) |

- 1f에 9개 슬라이드(`Snow in Marshville`, `Sunshine in Marshville`, ...)가 가로로 배치. Prev/Next 버튼 + 라벨 버튼 클릭으로 swipe.
- 1f / 2f는 별도 URL (`/history/1f/` ↔ `/history/2f/`)로 라우트 전환 → 위 §7.3 `.page-enter` 모션이 같이 발화.
- 캡처: `reference/motion/history/00_history_1f_initial.png`, `01_history_1f_slide2.png`, `02_history_2f_initial.png`.

### 7.5 shop은 모션이 거의 없는 정적 그리드

- docHeight 4995. 일반 e-com 쇼핑몰의 긴 스크롤 페이지. hover나 parallax 같은 별도 인터랙션 모션은 발견 안 됨.
- 캡처: `reference/motion/shop/00_shop_hero_viewport.png`, `01_shop_mid_scroll.png`, `02_shop_lower_scroll.png`.
- **simji 시사점**: "밤의 진열장"으로 가려면 shop은 dinotaeng의 정적 그리드와 정반대로 — 작은 spotlight가 카드별로 따라오는 hover 모션(0.2~0.3s ease-out opacity + box-shadow) 정도를 의도적으로 넣어야 박물관 톤이 유지됨.

---

## 8. simji 모션 디자인 권장값 (위 실측 기반)

| 모션 | dinotaeng 실측 | simji 권장 |
| --- | --- | --- |
| 메뉴 오브젝트 idle ↔ hover | instant swap | `200ms ease-out` + 미세 translateY/scale (밤 분위기에서 "발광"하는 듯) |
| 박물관 안 데코 parallax | `0.4s cubic-bezier(0.61, 0.6, 0.33, 1)` | 같은 곡선·duration 차용 ok, layer 2~3 |
| 페이지(전시실) 전환 | `0.3s ease-out -webkit-transform` | `0.6~0.8s cubic-bezier(0.65, 0, 0.35, 1)` + 중간 암전 0.2s |
| 낮→밤 톤 전환 (브리프 핵심) | (dinotaeng에 없음) | `1.2~1.6s ease-in-out` 색공간 보간, 별도 트리거 |
| Archive 슬라이드 | swiper 기본 300ms ease | `450ms cubic-bezier(0.22, 0.61, 0.36, 1)` (out-quart) |

---

## 9. 캡처 인덱스 (`reference/motion/`)

캡처 조건: Playwright headless Chromium, viewport **1440×900** (dinotaeng PC breakpoint의 하한). 모든 png는 deviceScaleFactor 1, CSS 픽셀 기준. fullPage 표시가 없으면 viewport-only.

### 9.1 `main/` — 메인 7 메뉴 hover swap

| 파일 | 크기 | 종류 | 메모 |
| --- | --- | --- | --- |
| `00_main_idle_full.png` | 1425×1054 fullPage | 컨텍스트 | 메인 전체 풍경, 메뉴 7개 위치 식별용 |
| `01a_contact_idle.png` / `01b_contact_hover.png` | element crop | idle / hover 페어 | 좌측 중앙, 작은 변화 |
| `02a_history_idle.png` / `02b_history_hover.png` | element crop | idle / hover 페어 | hover에서 음영 추가 — 가장 두드러진 변화 |
| `03a_notice_idle.png` / `03b_notice_hover.png` | element crop | idle / hover 페어 | 중앙 상단 |
| `04a_character_idle.png` / `04b_character_hover.png` | element crop | idle / hover 페어 | 우상단 |
| `05a_download_idle.png` / `05b_download_hover.png` | element crop | idle 동일 | **active 페어 없음 — 시각 변화 X** |
| `06a_project_idle.png` / `06b_project_hover.png` | element crop | idle / hover 페어 | 좌측 하단, 큰 영역 |
| `07a_shop_idle.png` / `07b_shop_hover.png` | element crop | idle / hover 페어 | 우측 하단 |

→ 페어 비교 시 swap이 instant(=duration 0s)임이 픽셀 단위로 확인됨. simji는 여기에 200ms ease-out + micro motion 추가.

### 9.2 `project/` — mousemove parallax (스크롤 페이지 아님)

| 파일 | 마우스 위치 | cloud-1 / -2 / -3 translateX (px) |
| --- | --- | --- |
| `01_mouse_left_top.png` | (200, 200) | +1277.87 / −4.63 / +636.62 |
| `02_mouse_center.png` | (720, 450) | +889.92 / −392.58 / +248.67 |
| `03_mouse_right_bottom.png` | (1240, 800) | +764.79 / −517.71 / +123.54 |

→ cloud-1이 가장 멀리, cloud-2/3이 절반 이하 — 약 3:1:1 속도비. 식물·집은 transform 변화 없음(=parallax 비참여).

### 9.3 `shop/` — 정적 그리드, viewport 3개 위치만

| 파일 | scrollY | 구간 |
| --- | --- | --- |
| `00_shop_hero_viewport.png` | 0 | hero 배너 + 상단 NEW |
| `01_shop_mid_scroll.png` | 1600 | section 배너 중간 |
| `02_shop_lower_scroll.png` | 3200 | 하단 BEST 그리드 |

→ docHeight 4995 → **3200~4995 구간(맨 아래)은 미캡처**. shop은 모션 자체가 없어 sample 3컷으로 충분하지만, 끝부분 필요하면 추가 캡처.

### 9.4 `history/` — Swiper + 층 라우팅

| 파일 | 상태 |
| --- | --- |
| `00_history_1f_initial.png` | 1f 진입 직후, 첫 슬라이드 |
| `01_history_1f_slide2.png` | 1f Next 버튼 클릭 후 (swiper translateX 593.75 → 356.25) |
| `02_history_2f_initial.png` | `/history/2f/` 라우트 전환 후 |

→ 1f→2f는 별도 URL 라우트라 §7.3 `.page-enter` 0.3s ease-out 전환이 동반됨.

### 9.5 부재 / 의도적 미캡처

- **인트로**: dinotaeng은 별도 인트로 시퀀스 없음 (홈이 바로 메인 풍경). 캡처 불필요.
- **modal popup**: `/project/`의 집을 클릭하면 `bg_project_popup_top/bottom-pc.webp` 프레임 modal이 뜨지만 이번 라운드에선 미캡처. simji Archive 카드 modal 톤이 정리되면 추가 캡처 권장.
- **모바일/태블릿**: 1440 PC 한 종만 잡음. simji가 반응형 가져갈 단계에서 375/768 viewport로 재캡처 필요.

