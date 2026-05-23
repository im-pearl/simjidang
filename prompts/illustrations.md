# 심지 일러스트 프롬프트 모음

심지 사이트에 들어갈 일러스트 전체. 이미지 생성 모델(Midjourney v6 / Nano Banana / DALL·E 3 / Imagen 등)에 그대로 넣을 수 있게 KO·EN·NEG 3블록으로 묶어둠.

## 공통 STYLE ANCHOR

모든 프롬프트에 이 한 줄을 먼저 깔고 시작한다 (영문 모델 권장).

```
[STYLE]
hand-drawn ink illustration, slightly clumsy and warm folk-art tone,
weathered pen line with subtle ink bleed, off-white hanji paper background
with faint fiber texture, restrained palette limited to deep ink black,
hanji cream (#E8D9A6), and one vermilion accent (#B83A2F), no gradients,
no glossy material, no 3D rendering, no vector cleanness,
not AI-illustration look, intentionally retro and a little awkward.
Korean folk modernist sensibility — between an old Asian apothecary and
a small museum. Single object centered with breathing space.

[NEGATIVE]
no photorealism, no glossy, no neon, no pastel, no kawaii,
no manga eyes, no cute character faces, no glassmorphism,
no shiny material, no studio lighting, no white pure background,
no vector flat fill, no gradient mesh, no AI smooth look.
```

> 참고: 손글씨 명조·단청 청록 등은 사이트 CSS에서 처리. 일러스트 자체는 **먹 검정 + 한지 노랑 + 주사 빨강** 안에서만 그린다.

---

## 1. 오브제 일러스트 (`/public/illust/objects/*.png`)

진열방·기록실·처방전 모두 같은 파일을 공유. 모두 **정면, 단일 오브제, 한지 배경, 정사각형**.

### 1.1 진묘수 (`jinmyosu.png`)

```
[KO]
백제 무령왕릉 출토 수호 신수 진묘수. 사각형 단단한 몸체,
짧고 굵은 네 다리, 등 위에 작은 뿔 또는 갈기, 정면을 응시.
풍화된 청동의 질감, 검은 윤곽선, 한지 노랑 배경.
유물 도록 같은 차분함 + 손맛 있는 어설픔.

[EN]
A jinmyosu, the guardian beast unearthed from the Baekje tomb of King
Muryeong. Squat squarish body, four short thick legs, small horn or mane
on its back, facing forward. Weathered bronze texture rendered in ink line,
black outline, cream hanji background. Calm like a museum catalogue but
hand-drawn with a slight awkwardness.

[NEG]
no cute mascot, no cartoon eyes, no chibi style, no shiny metal,
no scary horror beast, no sharp teeth focus
```

### 1.2 비격진천뢰 (`bigyeokjincheonloe.png`)

```
[KO]
조선 시대 시한 폭발 무기 비격진천뢰. 둥근 검은 철구체,
위쪽에 짧은 도화선, 표면에 작은 돌기. 정면 또는 살짝 사선.
유물 사진처럼 차분하되 손그림으로 부드럽게.
한지 배경, 검은 윤곽선.

[EN]
A bigyeok-jincheonloe, a time-delayed gunpowder bomb from Joseon-era Korea.
A round iron sphere, short fuse on top, small studs across the surface.
Front view or slight three-quarter. Calm like an artifact photo, drawn
in soft ink line on cream hanji background, black outline.

[NEG]
no explosion, no flames, no smoke, no danger sign,
no military realism, no shiny metal, no neon highlights
```

### 1.3 향 (`hyang.png`)

```
[KO]
조용한 향 한 가닥. 가는 막대가 작은 받침에 꽂혀 있고
끝에서 가는 연기가 한 줄 천천히 올라감.
한지 배경, 검은 윤곽선의 손그림. 명상적이고 정적.

[EN]
A single incense stick in a small ceramic holder, with one thin curl
of smoke rising slowly from its tip. Cream hanji background,
black hand-drawn outline. Meditative and still.

[NEG]
no flames, no orange glow, no aromatherapy ad,
no spa vibe, no flowers around
```

### 1.4 부적 (`bujeok.png`)

```
[KO]
네모난 노란 한지 위에 검은 먹으로 그려진 부적 한 장.
세로 직사각형, 가운데 단순화된 문양(글자 형태가 아닌 추상 도형으로),
가장자리 살짝 풍화. 정면.

[EN]
A single bujeok talisman drawn in black ink on yellow hanji paper.
Vertical rectangle, simplified abstract symbol in the center (not actual
characters — abstract shape that suggests a symbol), edges slightly
weathered. Front view, flat presentation.

[NEG]
no actual Chinese characters, no Hanja, no calligraphy script,
no Sanskrit, no occult symbols, no horror, no zodiac,
no gold foil, no shiny
```

### 1.5 점패 (`jeompae.png`)

```
[KO]
조선 시대 점복 도구. 작은 직사각형 나무 또는 뼈 패 세 개가
나란히 놓여 있다. 가운데 하나는 살짝 들려 있어 부드러운 그림자.
표면은 닳은 베이지, 가장자리에 어두운 먹 윤곽.

[EN]
Three small rectangular Joseon-era divination tablets made of bone or
worn wood, laid side by side. The middle one is slightly lifted with
a soft shadow underneath. Worn beige surface, dark ink outlines on edges.

[NEG]
no playing cards, no tarot, no dice, no gambling chips,
no mystical glow, no symbols on faces
```

### 1.6 책더미 (`book.png`)

```
[KO]
조선 책가도 풍의 책더미. 세 단으로 쌓인 옛 책 (가로로 누운 양장 한지책).
가장 위에 작은 책 한 권, 가운데 단에 두 권, 아래 단에 세 권.
표지는 한지 베이지 + 먹 검정 띠, 책등은 살짝 다른 색감.
정면, 단순한 윤곽선.

[EN]
A stack of old books in the Joseon chaekgado style. Three tiers of
horizontally laid bound hanji books: one on top, two in the middle, three
at the bottom. Covers in beige hanji with dark ink bands, spines hinted
with subtle color variation. Front view, simple ink outline.

[NEG]
no modern books, no titles, no spines reading, no library,
no gold lettering, no leather binding
```

### 1.7 청동 기명 (`vessel.png`)

```
[KO]
삼국 시대 청동 그릇. 둥근 입구, 좁은 목, 넓어지는 몸체, 작은 굽.
풍화된 회녹색 청동의 질감, 검은 윤곽선. 정면.

[EN]
A bronze ritual vessel from the Three Kingdoms era. Round mouth, narrow
neck, widening body, small base. Weathered grey-green bronze texture
rendered in soft ink hatching, with black outline. Front view.

[NEG]
no shiny gold, no museum lighting, no pedestal,
no information label, no patina overly bright
```

### 1.8 등불 (`lantern.png`)

```
[KO]
한지를 씌운 작은 청사초롱. 위에 매다는 줄, 아래에 짧은 술.
한지 부분은 따뜻한 등불 노랑(#D4A847), 윤곽은 검은 먹, 술은 주사 빨강.
정면.

[EN]
A small Korean cheongsa-chorong lantern wrapped in hanji paper.
String at the top, short tassel at the bottom. Hanji panel glows in
warm lamp yellow (#D4A847), outlined in black ink, tassel in vermilion
(#B83A2F). Front view.

[NEG]
no electric bulb, no chinese new year lantern, no red paper, no string lights
```

---

## 2. 굿즈 일러스트 (`/public/illust/products/*.png`)

오브제와 형태는 같지만 **굿즈로서의 디테일**(키링 고리·배스밤 한지 포장·향 갑·부적 한 장·노트 표지·작은 함)을 추가.

### 2.1 진묘수 키링 (`jinmyosu-keyring.png`)

```
[KO]
1.1의 진묘수 + 위에 작은 금속 고리와 짧은 가죽끈, 끝에 둥근 키링 고리.
풍화된 청동, 손바닥에 올릴 만한 크기로 표현 (3cm 정도).
한지 배경.

[EN]
The jinmyosu from prompt 1.1, with a small metal ring and short leather
loop attached at the top, ending in a round keyring clasp. Hand-sized,
weathered bronze. Cream hanji background.

[NEG] (1.1과 동일)
```

### 2.2 비격진천뢰 배스밤 (`bigyeok-bathbomb.png`)

```
[KO]
1.2의 비격진천뢰 형태 + 거친 한지 띠가 가운데를 한 번 감싸고 있고,
띠 위에 작은 빨간 처방전 라벨이 붙어 있음 (라벨에는 글자 없음,
빨간 도장 모양만).

[EN]
The bigyeok-jincheonloe shape from prompt 1.2, wrapped once around the
middle with a rough hanji band. A small red prescription label is stuck
on the band (no text — only a red stamp shape).

[NEG] (1.2와 동일)
```

### 2.3 향 (`hyang-stick.png`)

```
[KO]
얇은 한지 갑에 정리된 향 한 갑. 갑은 정면에서 보이는 직사각형,
바닥에 그림자 한 줄. 오른쪽 옆에 향 한 가닥 빠져나와 있다.

[EN]
A pack of incense sticks in a thin hanji box. The box is shown as a
rectangle from the front with a single soft shadow line beneath. One
incense stick is pulled slightly out to the right.

[NEG]
no spa, no aromatherapy branding, no flowers
```

### 2.4 부적 (`bujeok-paper.png`)

```
[KO]
1.4의 부적 한 장이 작게 접힌 모습. 한 번 접힌 자국이 보이고,
빨간 도장이 모서리에 살짝 찍혀 있다.

[EN]
The bujeok talisman from prompt 1.4, folded once. Soft crease visible in
the middle, a small red seal stamp slightly imprinted at one corner.

[NEG] (1.4와 동일)
```

### 2.5 심지 처방록 (`simji-notebook.png`)

```
[KO]
양장 노트 한 권 정면. 표지는 짙은 먹 검정, 가운데에 빨간 사각 인장
하나(인장 안에는 글자 없음 — 그저 빨간 사각형). 책등이 살짝 보임.

[EN]
A hardcover notebook, front view. Dark ink-black cover with a single
red square seal in the center (no text inside the seal — just a red
square). A slight glimpse of the spine on the side.

[NEG]
no logo, no title text, no embossing, no leather feel
```

### 2.6 작은 처방함 (`gift-set-small.png`)

```
[KO]
작은 오동나무 함 한 개. 정면, 뚜껑이 살짝 비스듬히 열려 안의 한지
포장이 살짝 보임. 나무 결은 부드럽고, 손맛 있는 가는 윤곽선.

[EN]
A small paulownia-wood gift box, front view, lid slightly ajar so a hint
of hanji wrapping is visible inside. Soft wood grain, gentle hand-drawn
outline.

[NEG]
no ribbon, no bow, no commercial gift wrap, no holiday vibe
```

---

## 3. 공간·배경 일러스트 (`/public/illust/scenes/*.png`)

### 3.1 입구 신당 (`entry-shrine.png`)

```
[KO]
어두운 밤. 산속의 작은 신당 또는 한약방 입구. 한 칸짜리 목조 건물,
앞에 두 개의 작은 등불이 매달려 있고 따뜻한 노란 빛 웅덩이가 발 밑에
번진다. 간판은 비어 있음 (글자 없음 — 글자는 사이트가 처리).
주변은 깊은 먹빛 어둠, 바닥에 옅은 안개. 정면 또는 살짝 사선.
손그림 톤, 손맛 있는 윤곽선.

[EN]
A small wooden Korean shrine or apothecary entrance, deep in the
mountains at night. Single-room timber structure with two small lanterns
hanging in front, warm yellow lamp pools spilling onto the ground.
Signboard is left BLANK — no text (text will be added in CSS).
Surrounding darkness in deep ink, thin mist along the floor.
Front or slight three-quarter view. Hand-drawn ink illustration,
warm and slightly clumsy line.

[NEG]
no temple, no Buddhist statues, no chinese architecture cliché,
no neon, no electric lights, no actual letters on the signboard,
no people, no characters
```

### 3.2 지도 — 산수 배경 (`map-background.png`)

```
[KO]
조선 산수화 톤. 가로로 길게 펼쳐진 산봉우리 실루엣 세 줄
(뒤·중간·앞). 사이사이에 옅은 안개. 작은 새 두 마리가 위쪽에 떠 있다.
하늘은 한지 노랑, 산은 옅은 먹. 단순화된 손그림.

[EN]
A horizontal Joseon-style sansu (landscape) composition. Three tiers of
mountain silhouettes (back, middle, front) with thin mist between them.
Two small birds drifting in the upper area. Sky in cream hanji color,
mountains in soft ink. Simplified hand-drawn, not a full painting.

[NEG]
no village, no people, no temples, no waterfall realism,
no chinese landscape painting density
```

### 3.3 처방소 (배경은 그대로 검정. 별도 일러스트 필요 없음)

처방소는 어두운 한 칸 + 발 + 종이만 등장한다. 배경 일러스트 불필요.

### 3.4 안내자 앞발 한 쌍 (`paws.png`)

```
[KO]
화면 아래에서 위로 올라오는 두 앞발만. 검은 실루엣에 가까운
단순한 형태, 발바닥 패드만 한지 노랑으로 살짝 보임.
얼굴·꼬리·털 디테일 없음. 손그림 윤곽, 부드럽고 굼뜬 형태.
배경은 투명.

[EN]
Two cat-like front paws rising from the bottom edge of the frame.
Nearly black silhouette, simple shape, only the soft pad on the underside
slightly tinted in cream hanji. NO face, NO tail, NO fur details visible —
only the paws. Hand-drawn outline, soft and slow-looking form.
Transparent background.

[NEG]
no face, no cat head, no tail, no whiskers, no fur texture,
no cute mascot, no eyes, no expression, no full body
```

---

## 4. 책가도 보조 일러스트 (선택)

기록실 책가도의 빈 칸을 채우는 정물. 위 오브제와 같은 톤.

### 4.1 작은 꽃 한 송이 (`flower.png`)

```
[KO]
청자 작은 화병에 꽂힌 매화 한 가지. 가지에 작은 흰 꽃 두세 송이,
짧은 잎. 정면. 한지 배경.

[EN]
A single plum blossom branch in a small celadon vase. Two or three small
white flowers on the branch with short leaves. Front view, cream hanji bg.

[NEG]
no bouquet, no full bloom, no japanese ikebana
```

### 4.2 글귀 칸용 — 짧은 한 줄 (사이트에서 텍스트로 처리하므로 일러스트 불필요)

---

## 5. 인장 (사이트에서 CSS로 생성하므로 일러스트 불필요)

좌상단 인장과 처방전 우상단 인장은 사이트가 빨간 사각 + 명조 텍스트로
직접 만든다. 이미지 생성 모델 통과시키지 말 것 (한자/한글이 흐트러진다).

---

## 6. 작업 우선순위

1. **반드시 필요**: 1.1 진묘수, 1.2 비격진천뢰, 1.4 부적, 1.6 책더미 → 처방·진열방·기록실 모두에 즉시 등장
2. **다음**: 1.3 향, 1.5 점패, 1.7 청동 기명, 1.8 등불, 3.1 입구 신당, 3.2 지도 배경, 3.4 앞발
3. **마지막**: 2.x 굿즈 별도 컷 (오브제와 같이 써도 무방하면 생략 가능)

## 7. 출력 규격

- **포맷**: PNG, transparent background 권장 (배경은 사이트가 한지 톤으로 깔고 있음). 단 3.1과 3.2는 배경 포함 가능.
- **크기**: 정사각형 1024×1024 또는 1200×1200. 책가도 큰 칸은 1600×1200.
- **해상도**: 2x retina 대응을 위해 의도된 표시 크기의 두 배 권장.
- **파일명**: 위 괄호 안 파일명 그대로. 사이트의 `Illust` 컴포넌트가 이 이름을 참조하도록 갈아끼울 예정.
