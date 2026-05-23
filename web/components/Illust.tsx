"use client";

/**
 * 일러스트 자리 placeholder.
 * 실제 일러스트가 들어오기 전까지 모든 굿즈·오브제·공간 일러스트는
 * 이 컴포넌트가 손그림 톤의 단순 라인 도형으로 자리를 잡아준다.
 * variant별로 다른 sketch를 보여주므로 사이트가 빈 박스로 보이지 않는다.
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
  | "house-pharmacy"
  | "house-shop"
  | "house-archive"
  | "paws-with-paper"
  | "paws-holding";

type Props = {
  variant: Variant;
  className?: string;
  tone?: "ink" | "lamp" | "vermilion";
};

const tones = {
  ink: "var(--ink)",
  lamp: "var(--lamp-warm)",
  vermilion: "var(--vermilion)",
};

export function Illust({ variant, className, tone = "ink" }: Props) {
  const stroke = tones[tone];
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (variant) {
    case "jinmyosu":
      return (
        <svg viewBox="0 0 120 100" className={className}>
          <g {...common}>
            <path d="M20 75 Q22 50 38 45 Q48 35 60 38 Q72 35 82 45 Q98 50 100 75" />
            <path d="M30 75 L30 88 M48 78 L48 90 M72 78 L72 90 M90 75 L90 88" />
            <path d="M52 32 Q60 22 68 32" />
            <circle cx="48" cy="50" r="2" fill={stroke} />
            <circle cx="72" cy="50" r="2" fill={stroke} />
            <path d="M55 60 Q60 64 65 60" />
            <path d="M38 38 Q40 30 44 30 M82 38 Q80 30 76 30" />
          </g>
        </svg>
      );
    case "bigyeokjincheonloe":
      return (
        <svg viewBox="0 0 120 120" className={className}>
          <g {...common}>
            <circle cx="60" cy="68" r="38" />
            <path d="M60 30 L60 18 Q60 12 66 10" />
            <path d="M66 10 Q70 8 70 4" strokeDasharray="2 3" />
            <path d="M38 55 Q40 50 45 50 M82 55 Q80 50 75 50" />
            <path d="M48 78 L52 82 M70 78 L74 82 M58 88 L62 92" />
          </g>
        </svg>
      );
    case "hyang":
      return (
        <svg viewBox="0 0 80 120" className={className}>
          <g {...common}>
            <line x1="40" y1="35" x2="40" y2="100" />
            <ellipse cx="40" cy="105" rx="14" ry="3" />
            <path d="M40 30 Q36 24 40 18 Q44 12 40 6" strokeDasharray="2 3" />
          </g>
        </svg>
      );
    case "bujeok":
      return (
        <svg viewBox="0 0 80 110" className={className}>
          <g {...common}>
            <rect x="14" y="14" width="52" height="82" />
            <path d="M40 30 L40 80 M30 45 L50 45 M28 60 L52 60 M32 75 L48 75" />
          </g>
        </svg>
      );
    case "jeompae":
      return (
        <svg viewBox="0 0 120 80" className={className}>
          <g {...common}>
            <rect x="14" y="20" width="28" height="44" />
            <rect x="46" y="28" width="28" height="44" />
            <rect x="78" y="20" width="28" height="44" />
            <path d="M22 32 L34 32 M22 42 L34 42 M54 40 L66 40 M86 32 L98 32" />
          </g>
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 120 90" className={className}>
          <g {...common}>
            <rect x="14" y="55" width="92" height="22" />
            <rect x="22" y="35" width="76" height="20" />
            <rect x="30" y="18" width="60" height="17" />
            <line x1="14" y1="66" x2="106" y2="66" />
            <line x1="22" y1="45" x2="98" y2="45" />
            <line x1="30" y1="27" x2="90" y2="27" />
          </g>
        </svg>
      );
    case "vessel":
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <g {...common}>
            <path d="M28 36 Q28 28 36 28 L64 28 Q72 28 72 36" />
            <path d="M28 36 Q22 50 30 76 Q34 84 50 84 Q66 84 70 76 Q78 50 72 36" />
            <ellipse cx="50" cy="36" rx="22" ry="3" />
            <path d="M40 50 Q50 56 60 50" />
          </g>
        </svg>
      );
    case "lantern":
      return (
        <svg viewBox="0 0 80 110" className={className}>
          <g {...common}>
            <line x1="40" y1="8" x2="40" y2="18" />
            <ellipse cx="40" cy="20" rx="14" ry="3" />
            <path d="M26 22 Q22 50 26 78 L54 78 Q58 50 54 22 Z" />
            <ellipse cx="40" cy="80" rx="14" ry="3" />
            <line x1="40" y1="83" x2="40" y2="98" />
            <path d="M34 100 L46 100 L43 106 L37 106 Z" />
          </g>
        </svg>
      );
    case "shrine":
      return (
        <svg viewBox="0 0 240 180" className={className}>
          <g {...common}>
            {/* 지붕 */}
            <path d="M30 80 L120 35 L210 80" />
            <path d="M40 80 L40 76 L200 76 L200 80" />
            {/* 기둥·벽 */}
            <line x1="60" y1="80" x2="60" y2="150" />
            <line x1="180" y1="80" x2="180" y2="150" />
            <line x1="60" y1="150" x2="180" y2="150" />
            {/* 문 */}
            <rect x="100" y="100" width="40" height="50" />
            <line x1="120" y1="100" x2="120" y2="150" />
            {/* 간판 */}
            <rect x="100" y="58" width="40" height="14" />
          </g>
          {/* 등불 */}
          <g>
            <circle cx="48" cy="92" r="6" fill="var(--lamp)" opacity="0.85" />
            <circle cx="192" cy="92" r="6" fill="var(--lamp)" opacity="0.85" />
          </g>
        </svg>
      );
    case "mountain-left":
      return (
        <svg viewBox="0 0 300 160" className={className}>
          <g {...common}>
            <path d="M0 140 L60 70 L100 110 L160 50 L220 130 L300 90 L300 160 L0 160 Z" />
            <path d="M30 130 Q60 100 90 130" strokeDasharray="2 4" />
          </g>
        </svg>
      );
    case "mountain-right":
      return (
        <svg viewBox="0 0 300 140" className={className}>
          <g {...common}>
            <path d="M0 120 L80 60 L140 100 L200 40 L260 90 L300 80 L300 140 L0 140 Z" />
          </g>
        </svg>
      );
    case "mountain-top":
      return (
        <svg viewBox="0 0 400 100" className={className}>
          <g {...common}>
            <path d="M0 80 L60 40 L100 70 L160 30 L210 60 L260 25 L320 65 L400 50" />
          </g>
        </svg>
      );
    case "house-pharmacy":
      return (
        <svg viewBox="0 0 140 130" className={className}>
          <g {...common}>
            <path d="M10 60 L70 20 L130 60" />
            <line x1="20" y1="58" x2="20" y2="120" />
            <line x1="120" y1="58" x2="120" y2="120" />
            <line x1="20" y1="120" x2="120" y2="120" />
            <rect x="50" y="80" width="40" height="40" />
            <rect x="48" y="48" width="44" height="14" />
            <line x1="70" y1="80" x2="70" y2="120" />
          </g>
        </svg>
      );
    case "house-shop":
      return (
        <svg viewBox="0 0 160 140" className={className}>
          <g {...common}>
            <path d="M10 55 L80 18 L150 55" />
            <line x1="20" y1="55" x2="20" y2="130" />
            <line x1="140" y1="55" x2="140" y2="130" />
            <line x1="20" y1="130" x2="140" y2="130" />
            <rect x="35" y="70" width="35" height="40" />
            <rect x="90" y="70" width="35" height="40" />
            <rect x="55" y="40" width="50" height="14" />
            <line x1="52" y1="70" x2="52" y2="110" />
            <line x1="107" y1="70" x2="107" y2="110" />
          </g>
        </svg>
      );
    case "house-archive":
      return (
        <svg viewBox="0 0 130 140" className={className}>
          <g {...common}>
            <path d="M10 55 L65 22 L120 55" />
            <line x1="18" y1="55" x2="18" y2="125" />
            <line x1="112" y1="55" x2="112" y2="125" />
            <line x1="18" y1="125" x2="112" y2="125" />
            <line x1="30" y1="70" x2="100" y2="70" />
            <line x1="30" y1="90" x2="100" y2="90" />
            <line x1="30" y1="110" x2="100" y2="110" />
            <line x1="40" y1="70" x2="40" y2="110" />
            <line x1="65" y1="70" x2="65" y2="110" />
            <line x1="88" y1="70" x2="88" y2="110" />
            <rect x="48" y="42" width="34" height="12" />
          </g>
        </svg>
      );
    case "paws-with-paper":
      return (
        <svg viewBox="0 0 240 220" className={className}>
          {/* 종이 */}
          <g
            transform="rotate(-2 120 110)"
            fill="var(--paper)"
            stroke={stroke}
            strokeWidth="1.4"
          >
            <rect x="60" y="40" width="120" height="120" />
          </g>
          {/* 앞발 두 짝 (아래에서 종이를 받침) */}
          <g fill={stroke}>
            <path d="M40 220 L40 180 Q40 160 60 160 Q80 160 80 180 L80 220 Z" opacity="0.95" />
            <ellipse cx="50" cy="172" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
            <ellipse cx="62" cy="170" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
            <ellipse cx="74" cy="172" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
            <path d="M160 220 L160 180 Q160 160 180 160 Q200 160 200 180 L200 220 Z" opacity="0.95" />
            <ellipse cx="170" cy="172" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
            <ellipse cx="182" cy="170" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
            <ellipse cx="194" cy="172" rx="4" ry="3" fill="var(--paper-light)" opacity="0.5" />
          </g>
        </svg>
      );
    case "paws-holding":
      return (
        <svg viewBox="0 0 240 200" className={className}>
          <g fill={stroke}>
            <path d="M40 200 L40 160 Q40 140 60 140 Q80 140 80 160 L80 200 Z" />
            <path d="M160 200 L160 160 Q160 140 180 140 Q200 140 200 160 L200 200 Z" />
          </g>
        </svg>
      );
  }
}
