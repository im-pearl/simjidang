"use client";

import clsx from "clsx";

type Props = { className?: string; small?: boolean };

export function Lantern({ className, small }: Props) {
  return (
    <div className={clsx("relative", className)}>
      {/* 줄 */}
      <div
        className="mx-auto w-px"
        style={{
          height: small ? "16px" : "28px",
          backgroundColor: "var(--ink-soft)",
        }}
      />
      {/* 등불 본체 — 흔들림 */}
      <div className="origin-top animate-lamp-sway">
        {/* 등불 빛 웅덩이 */}
        <div
          className="absolute inset-x-0 -bottom-12 mx-auto rounded-full lamp-pool animate-lamp-glow"
          style={{
            width: small ? "90px" : "140px",
            height: small ? "90px" : "140px",
            top: small ? "12px" : "22px",
          }}
        />
        {/* 등불 모양 */}
        <svg
          viewBox="0 0 60 80"
          className="relative mx-auto"
          width={small ? 30 : 46}
          height={small ? 40 : 62}
        >
          <ellipse cx="30" cy="8" rx="10" ry="2" fill="var(--wood)" />
          <path
            d="M22 10 Q18 40 22 60 L38 60 Q42 40 38 10 Z"
            fill="var(--lamp-warm)"
            stroke="var(--ink)"
            strokeWidth="1.2"
            opacity="0.95"
          />
          <ellipse cx="30" cy="62" rx="10" ry="2" fill="var(--wood)" />
          <line
            x1="30"
            y1="65"
            x2="30"
            y2="74"
            stroke="var(--ink)"
            strokeWidth="1.2"
          />
          <path
            d="M26 76 L34 76 L32 80 L28 80 Z"
            fill="var(--vermilion)"
            opacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
