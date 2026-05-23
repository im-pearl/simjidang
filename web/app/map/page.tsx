"use client";

import Link from "next/link";
import { useState } from "react";
import { Illust } from "@/components/Illust";

type Place = {
  slug: string;
  name: string;
  desc: string;
  href: string;
  variant: "house-pharmacy" | "house-shop" | "house-archive";
  position: { top: string; left: string };
};

const places: Place[] = [
  {
    slug: "cheobang",
    name: "처방소",
    desc: "마음을 묻는 곳",
    href: "/cheobang",
    variant: "house-pharmacy",
    position: { top: "38%", left: "20%" },
  },
  {
    slug: "shop",
    name: "진열방",
    desc: "물건을 보는 곳",
    href: "/shop",
    variant: "house-shop",
    position: { top: "55%", left: "60%" },
  },
  {
    slug: "archive",
    name: "기록실",
    desc: "의미를 읽는 곳",
    href: "/archive",
    variant: "house-archive",
    position: { top: "22%", left: "70%" },
  },
];

export default function MapPage() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: "var(--paper-light)" }}
    >
      {/* 산수 배경 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[6%] left-0 right-0 opacity-25">
          <Illust variant="mountain-top" className="h-32 w-full" tone="ink" />
        </div>
        <div className="absolute top-[20%] -left-12 opacity-50">
          <Illust variant="mountain-left" className="h-64 w-[600px]" tone="ink" />
        </div>
        <div className="absolute top-[55%] -right-12 opacity-50">
          <Illust variant="mountain-right" className="h-56 w-[520px]" tone="ink" />
        </div>

        {/* 안개 */}
        <div className="absolute inset-0 mist" aria-hidden />
        <div
          className="absolute inset-0 animate-mist-drift"
          style={{
            background:
              "radial-gradient(ellipse at 50% 80%, rgba(240,228,188,0.6), transparent 60%)",
          }}
          aria-hidden
        />
      </div>

      {/* 세 건물 */}
      {places.map((p) => {
        const isHovered = hovered === p.slug;
        const isDimmed = hovered !== null && !isHovered;
        return (
          <Link
            key={p.slug}
            href={p.href}
            className="absolute z-10 flex flex-col items-center transition-all duration-500"
            style={{
              top: p.position.top,
              left: p.position.left,
              transform: "translate(-50%, -50%)",
              opacity: isDimmed ? 0.35 : 1,
              filter: isHovered ? "none" : isDimmed ? "blur(2px)" : "blur(0.5px)",
            }}
            onMouseEnter={() => setHovered(p.slug)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className="relative transition-transform duration-300"
              style={{ transform: isHovered ? "translateY(-4px)" : "none" }}
            >
              <Illust variant={p.variant} className="h-32 w-auto" tone="ink" />
              {isHovered && (
                <div
                  className="pointer-events-none absolute inset-x-0 -bottom-8 mx-auto h-16 w-32 rounded-full lamp-pool"
                  aria-hidden
                />
              )}
            </div>
            <div className="mt-2 text-center">
              <div
                className="inline-block px-3 py-1 font-display text-sm"
                style={{
                  backgroundColor: "var(--paper)",
                  color: "var(--ink)",
                  boxShadow: "0 1px 0 rgba(0,0,0,0.15)",
                }}
              >
                {p.name}
              </div>
              <div
                className="mt-2 text-xs text-ink-soft transition-opacity duration-300"
                style={{ opacity: isHovered ? 1 : 0 }}
              >
                {p.desc}
              </div>
            </div>
          </Link>
        );
      })}

      {/* 멀리 떠 있는 새 한 마리 */}
      <svg
        className="absolute top-[18%] left-[45%] opacity-40"
        width="40"
        height="14"
        viewBox="0 0 40 14"
      >
        <path
          d="M2 8 Q10 0 18 8 Q26 0 38 8"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </main>
  );
}
