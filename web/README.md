# simji-web

심지 브랜드 웹사이트. Next.js 15 (App Router) + TypeScript + Tailwind + Framer Motion + Zustand.

브랜드 스펙은 `../simji-brand-spec.md`, 일러스트 프롬프트는 `../prompts/illustrations.md`.

## 개발

```bash
cd web
npm install
npm run dev          # http://localhost:3000
npm run build        # 프로덕션 빌드
npm run typecheck    # 타입만 검사
```

## 폴더 구조

```
app/
  page.tsx             # / 입구
  map/page.tsx         # /map 지도
  cheobang/page.tsx    # /cheobang 처방소
  shop/                # /shop 진열방
    page.tsx
    [slug]/page.tsx
  archive/             # /archive 기록실
    page.tsx
    [slug]/page.tsx
  layout.tsx           # 인장·함 글로벌
  globals.css          # 디자인 토큰·텍스처
components/
  Seal.tsx             # 좌상단 인장
  Ham.tsx              # 우하단 함 (장바구니)
  Lantern.tsx          # 등불
  Illust.tsx           # placeholder SVG 일러스트
  Prescription.tsx     # 처방전 카드
data/
  products.ts          # 상품 (진열방·함)
  objects.ts           # 오브제 (기록실)
  matching.ts          # 처방 매칭 로직
lib/
  cart.ts              # 함 zustand store (localStorage 영구)
  format.ts            # 원 표기
```

## 데이터 수정

- 상품 추가: `data/products.ts`의 `products` 배열에 push.
- 오브제 추가: `data/objects.ts`. `relatedProduct`로 진열방 상품과 연결.
- 처방 매칭 룰 추가: `data/matching.ts`의 `matching`.

## 일러스트 교체

현재 모든 일러스트는 `components/Illust.tsx`의 inline SVG placeholder. 실제 일러스트가 생성되면:

1. `public/illust/objects/*.svg` 에 파일 배치 (변환 후).
2. `Illust.tsx`의 각 `case`를 `<img src="/illust/objects/X.svg" />` 또는 `<Image>`로 교체.
3. 또는 `Illust` 전체를 새 컴포넌트로 갈아치움.

프롬프트는 `../prompts/illustrations.md`.

## 안 한 것 (선택)

- 결제 연동 (Toss / Stripe). 함의 "셈하기" 버튼은 안내문만.
- 사운드 (Howler). 종이 부스럭·등불 흔들림 사운드.
- 모바일 최적화. 현재 데스크탑 우선.
- 한지 노이즈 외 추가 텍스처.
