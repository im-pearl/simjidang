"use client";

/**
 * 일러스트 자리 placeholder.
 * 톤: 굵은 검정 외곽선(약 3.5px) + 평면 채색 (cream / brown / gold / vermilion / orange).
 * 옛 점집 간판·인쇄물 풍의 따뜻한 키치. 데드팬 정면 응시 허용.
 * 실제 일러스트가 들어오면 이 컴포넌트를 <img>로 교체.
 */

type Variant =
  | "jinmyosu"
  | "bigyeokjincheonloe"
  | "hyang"
  | "bujeok"
  | "jeompae"
  | "book"
  | "vessel"
  | "lantern"
  | "shrine"
  | "mountain-left"
  | "mountain-right"
  | "mountain-top"
  | "house-oracle"
  | "house-shop"
  | "house-archive"
  | "paws-with-paper"
  | "paws-holding";

type Props = {
  variant: Variant;
  className?: string;
  tone?: "ink" | "lamp" | "vermilion"; // 보존되나 stroke는 항상 ink
};

const INK = "var(--ink)";
const CREAM = "var(--cream)";
const CREAM_LIGHT = "var(--cream-light)";
const VERM = "var(--vermilion)";
const ORANGE = "var(--orange)";
const GOLD = "var(--gold)";
const BROWN = "var(--brown)";
const SW = 3.5; // 외곽선 두께 (3~4px)

export function Illust({ variant, className }: Props) {
  const common = {
    stroke: INK,
    strokeWidth: SW,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (variant) {
    case "jinmyosu":
      return (
        <svg viewBox="0 0 140 120" className={className}>
          {/* 몸체 */}
          <path
            d="M22 88 Q24 56 42 50 Q54 38 70 42 Q86 38 98 50 Q116 56 118 88 L118 96 L22 96 Z"
            fill={BROWN}
            {...common}
          />
          {/* 다리 */}
          <rect x="30" y="92" width="14" height="20" fill={BROWN} {...common} />
          <rect x="56" y="92" width="14" height="20" fill={BROWN} {...common} />
          <rect x="74" y="92" width="14" height="20" fill={BROWN} {...common} />
          <rect x="100" y="92" width="14" height="20" fill={BROWN} {...common} />
          {/* 뿔 */}
          <path d="M58 36 Q62 22 70 22 Q78 22 82 36" fill={GOLD} {...common} />
          {/* 갈기 */}
          <path
            d="M40 50 Q42 42 48 44 M92 50 Q98 42 100 44"
            fill="none"
            {...common}
          />
          {/* 눈 */}
          <circle cx="54" cy="58" r="3.5" fill={INK} />
          <circle cx="86" cy="58" r="3.5" fill={INK} />
          {/* 입 */}
          <path d="M62 72 Q70 76 78 72" fill="none" {...common} />
        </svg>
      );
    case "bigyeokjincheonloe":
      return (
        <svg viewBox="0 0 140 140" className={className}>
          {/* 본체 */}
          <circle cx="70" cy="80" r="44" fill={INK} {...common} />
          {/* 돌기 */}
          <circle cx="48" cy="70" r="3" fill={GOLD} />
          <circle cx="92" cy="68" r="3" fill={GOLD} />
          <circle cx="58" cy="100" r="3" fill={GOLD} />
          <circle cx="84" cy="98" r="3" fill={GOLD} />
          {/* 도화선 */}
          <path
            d="M70 36 L70 22 Q70 14 78 12"
            fill="none"
            stroke={BROWN}
            strokeWidth={SW}
            strokeLinecap="round"
          />
          {/* 도화선 끝 빛 */}
          <circle cx="80" cy="10" r="5" fill={GOLD} {...common} />
        </svg>
      );
    case "hyang":
      return (
        <svg viewBox="0 0 100 140" className={className}>
          {/* 받침 */}
          <ellipse cx="50" cy="118" rx="22" ry="6" fill={BROWN} {...common} />
          {/* 향대 */}
          <rect x="48" y="48" width="4" height="70" fill={INK} />
          {/* 연기 */}
          <path
            d="M50 44 Q42 36 50 28 Q58 20 50 12"
            fill="none"
            stroke={ORANGE}
            strokeWidth={SW}
            strokeLinecap="round"
          />
          {/* 끝 불씨 */}
          <circle cx="50" cy="46" r="3" fill={GOLD} />
        </svg>
      );
    case "bujeok":
      return (
        <svg viewBox="0 0 90 120" className={className}>
          <rect x="10" y="10" width="70" height="100" fill={GOLD} {...common} />
          {/* 추상 도형 */}
          <path
            d="M45 28 L45 90 M30 50 L60 50 M28 70 L62 70 M34 84 L56 84"
            fill="none"
            stroke={INK}
            strokeWidth={SW}
            strokeLinecap="round"
          />
          {/* 모서리 인장 */}
          <rect x="62" y="14" width="14" height="14" fill={VERM} {...common} />
        </svg>
      );
    case "jeompae":
      return (
        <svg viewBox="0 0 140 90" className={className}>
          <rect x="14" y="22" width="32" height="50" fill={CREAM_LIGHT} {...common} />
          <rect x="54" y="30" width="32" height="50" fill={CREAM_LIGHT} {...common} />
          <rect x="94" y="22" width="32" height="50" fill={CREAM_LIGHT} {...common} />
          {/* 추상 마크 */}
          <circle cx="70" cy="55" r="5" fill={GOLD} />
          <rect x="24" y="38" width="12" height="3" fill={INK} />
          <rect x="104" y="38" width="12" height="3" fill={INK} />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 140 100" className={className}>
          {/* 아래단 (큰) */}
          <rect x="14" y="68" width="112" height="22" fill={BROWN} {...common} />
          <rect x="14" y="68" width="112" height="6" fill={GOLD} />
          {/* 가운데단 */}
          <rect x="24" y="44" width="92" height="22" fill={CREAM} {...common} />
          <rect x="24" y="44" width="92" height="5" fill={VERM} />
          {/* 위단 */}
          <rect x="38" y="22" width="64" height="20" fill={BROWN} {...common} />
          <rect x="38" y="22" width="64" height="5" fill={GOLD} />
        </svg>
      );
    case "vessel":
      return (
        <svg viewBox="0 0 120 120" className={className}>
          {/* 몸체 */}
          <path
            d="M32 42 Q24 60 34 90 Q40 100 60 100 Q80 100 86 90 Q96 60 88 42 Z"
            fill={BROWN}
            {...common}
          />
          {/* 입구 */}
          <ellipse cx="60" cy="42" rx="28" ry="6" fill={GOLD} {...common} />
          {/* 굽 */}
          <rect x="48" y="100" width="24" height="6" fill={BROWN} {...common} />
        </svg>
      );
    case "lantern":
      return (
        <svg viewBox="0 0 90 130" className={className}>
          {/* 줄 */}
          <line x1="45" y1="6" x2="45" y2="22" stroke={INK} strokeWidth="2" />
          {/* 윗 받침 */}
          <ellipse cx="45" cy="24" rx="18" ry="4" fill={BROWN} {...common} />
          {/* 한지 패널 */}
          <path
            d="M28 26 Q22 62 28 96 L62 96 Q68 62 62 26 Z"
            fill={GOLD}
            {...common}
          />
          {/* 한지 가운데 디테일 */}
          <line x1="45" y1="34" x2="45" y2="88" stroke={BROWN} strokeWidth="2" />
          {/* 아래 받침 */}
          <ellipse cx="45" cy="98" rx="18" ry="4" fill={BROWN} {...common} />
          {/* 술 */}
          <line x1="45" y1="100" x2="45" y2="116" stroke={INK} strokeWidth="2" />
          <path
            d="M37 118 L53 118 L49 126 L41 126 Z"
            fill={VERM}
            {...common}
          />
        </svg>
      );
    case "shrine":
      return (
        <svg viewBox="0 0 260 200" className={className}>
          {/* 지붕 */}
          <path
            d="M30 86 L130 36 L230 86 L230 96 L30 96 Z"
            fill={INK}
            {...common}
          />
          {/* 벽 */}
          <rect x="60" y="96" width="140" height="76" fill={BROWN} {...common} />
          {/* 문 */}
          <rect x="108" y="116" width="44" height="56" fill={INK} {...common} />
          <line x1="130" y1="116" x2="130" y2="172" stroke={GOLD} strokeWidth="2" />
          {/* 간판 */}
          <rect x="102" y="64" width="56" height="18" fill={VERM} {...common} />
          {/* 등불 */}
          <circle cx="50" cy="104" r="8" fill={GOLD} {...common} />
          <circle cx="210" cy="104" r="8" fill={GOLD} {...common} />
        </svg>
      );
    case "mountain-left":
      return (
        <svg viewBox="0 0 320 180" className={className}>
          {/* 뒤쪽 산 (옅은 톤) */}
          <path
            d="M0 130 L70 60 L120 100 L180 40 L240 110 L320 80 L320 180 L0 180 Z"
            fill={CREAM}
            {...common}
          />
        </svg>
      );
    case "mountain-right":
      return (
        <svg viewBox="0 0 320 160" className={className}>
          <path
            d="M0 120 L80 50 L150 90 L210 30 L270 80 L320 70 L320 160 L0 160 Z"
            fill={BROWN}
            {...common}
          />
        </svg>
      );
    case "mountain-top":
      return (
        <svg viewBox="0 0 420 110" className={className}>
          <path
            d="M0 80 L60 40 L100 70 L160 30 L210 60 L260 25 L320 65 L420 50"
            fill="none"
            {...common}
          />
        </svg>
      );
    case "house-oracle":
      // 신당 (oracle). 건물 정면 앞에 정좌한 검정 고양이.
      return (
        <svg viewBox="0 0 160 170" className={className}>
          {/* 지붕 */}
          <path d="M10 66 L80 22 L150 66 L150 78 L10 78 Z" fill={INK} {...common} />
          {/* 벽 */}
          <rect x="24" y="78" width="112" height="60" fill={BROWN} {...common} />
          {/* 문 */}
          <rect x="62" y="94" width="36" height="44" fill={INK} {...common} />
          {/* 간판 */}
          <rect x="56" y="50" width="48" height="14" fill={VERM} {...common} />
          {/* 정좌 고양이 — 건물 정면 앞 마당 */}
          <g>
            {/* 몸체 (정좌) */}
            <path
              d="M70 162 Q70 144 80 142 Q90 144 90 162 Z"
              fill={INK}
              {...common}
            />
            {/* 머리 */}
            <circle cx="80" cy="140" r="7" fill={INK} {...common} />
            {/* 두 귀 */}
            <path
              d="M75 134 L74 128 L79 132 Z M85 134 L86 128 L81 132 Z"
              fill={INK}
              {...common}
            />
            {/* 눈 (골드 두 점, 데드팬) */}
            <circle cx="77.5" cy="140" r="1.1" fill={GOLD} />
            <circle cx="82.5" cy="140" r="1.1" fill={GOLD} />
          </g>
        </svg>
      );
    case "house-shop":
      return (
        <svg viewBox="0 0 180 150" className={className}>
          {/* 지붕 */}
          <path d="M10 60 L90 18 L170 60 L170 72 L10 72 Z" fill={INK} {...common} />
          {/* 벽 */}
          <rect x="24" y="72" width="132" height="66" fill={BROWN} {...common} />
          {/* 진열창 둘 */}
          <rect x="40" y="86" width="36" height="38" fill={GOLD} {...common} />
          <rect x="104" y="86" width="36" height="38" fill={GOLD} {...common} />
          {/* 간판 */}
          <rect x="62" y="44" width="56" height="14" fill={VERM} {...common} />
        </svg>
      );
    case "house-archive":
      return (
        <svg viewBox="0 0 150 150" className={className}>
          {/* 지붕 */}
          <path d="M10 60 L75 24 L140 60 L140 72 L10 72 Z" fill={INK} {...common} />
          {/* 벽 */}
          <rect x="22" y="72" width="106" height="66" fill={BROWN} {...common} />
          {/* 책장 칸 */}
          <line x1="22" y1="92" x2="128" y2="92" stroke={INK} strokeWidth="2" />
          <line x1="22" y1="112" x2="128" y2="112" stroke={INK} strokeWidth="2" />
          <line x1="56" y1="72" x2="56" y2="138" stroke={INK} strokeWidth="2" />
          <line x1="94" y1="72" x2="94" y2="138" stroke={INK} strokeWidth="2" />
          {/* 작은 책 색 점들 */}
          <rect x="28" y="78" width="22" height="10" fill={GOLD} />
          <rect x="62" y="98" width="26" height="10" fill={VERM} />
          <rect x="100" y="118" width="22" height="14" fill={GOLD} />
          {/* 간판 */}
          <rect x="50" y="44" width="50" height="14" fill={VERM} {...common} />
        </svg>
      );
    case "paws-with-paper":
      return (
        <svg viewBox="0 0 260 240" className={className}>
          {/* 종이 */}
          <g transform="rotate(-2 130 110)">
            <rect
              x="64"
              y="40"
              width="130"
              height="130"
              fill={CREAM}
              {...common}
            />
          </g>
          {/* 발 */}
          <path
            d="M36 240 L36 192 Q36 168 60 168 Q84 168 84 192 L84 240 Z"
            fill={INK}
            {...common}
          />
          <ellipse cx="48" cy="180" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="60" cy="178" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="72" cy="180" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <path
            d="M176 240 L176 192 Q176 168 200 168 Q224 168 224 192 L224 240 Z"
            fill={INK}
            {...common}
          />
          <ellipse cx="188" cy="180" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="200" cy="178" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="212" cy="180" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
        </svg>
      );
    case "paws-holding":
      return (
        <svg viewBox="0 0 260 220" className={className}>
          <path
            d="M36 220 L36 170 Q36 148 60 148 Q84 148 84 170 L84 220 Z"
            fill={INK}
            {...common}
          />
          <ellipse cx="48" cy="158" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="60" cy="156" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="72" cy="158" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <path
            d="M176 220 L176 170 Q176 148 200 148 Q224 148 224 170 L224 220 Z"
            fill={INK}
            {...common}
          />
          <ellipse cx="188" cy="158" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="200" cy="156" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
          <ellipse cx="212" cy="158" rx="4.5" ry="3.5" fill={CREAM_LIGHT} />
        </svg>
      );
  }
}
