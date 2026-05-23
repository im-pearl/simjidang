"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Seal() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <Link
      href="/map"
      aria-label="지도로 돌아가기"
      className="fixed top-5 left-5 z-[110] block h-11 w-11 select-none transition-transform duration-200 hover:-rotate-1 active:scale-95"
      style={{ transform: "rotate(-4deg)" }}
    >
      <div
        className="relative h-full w-full"
        style={{
          backgroundColor: "var(--vermilion)",
          boxShadow:
            "inset 0 0 0 1.5px rgba(232, 217, 166, 0.6), 0 1px 0 rgba(0,0,0,0.15)",
        }}
      >
        <span
          className="absolute inset-0 flex items-center justify-center font-display text-[16px] font-bold tracking-widest"
          style={{ color: "var(--cream-light)", letterSpacing: "0.04em" }}
        >
          심지
        </span>
        {/* 인쇄 흔적: 살짝 번진 가장자리 */}
        <span
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: "inset 0 0 6px rgba(0,0,0,0.25)",
            mixBlendMode: "multiply",
          }}
        />
      </div>
    </Link>
  );
}
