"use client";

import Link from "next/link";
import { Lantern } from "@/components/Lantern";
import { Illust } from "@/components/Illust";

export default function Entry() {
  return (
    <main className="dark-grain relative min-h-screen overflow-hidden">
      {/* 배경 안개 — 깊이감 */}
      <div
        className="pointer-events-none absolute inset-0 mist opacity-30"
        aria-hidden
      />

      {/* 등불 두 개 */}
      <div className="pointer-events-none absolute top-0 left-[18%] z-10">
        <Lantern />
      </div>
      <div
        className="pointer-events-none absolute top-0 right-[20%] z-10"
        style={{ animationDelay: "1.2s" }}
      >
        <Lantern />
      </div>

      {/* 신당 */}
      <div className="absolute inset-x-0 bottom-[18%] flex items-end justify-center">
        <div className="relative animate-fade-in" style={{ opacity: 0 }}>
          <Illust
            variant="shrine"
            tone="ink"
            className="h-[280px] w-auto"
          />
          {/* 신당 안의 빛 */}
          <div
            className="absolute left-1/2 top-[58%] h-12 w-20 -translate-x-1/2 rounded-full lamp-pool opacity-70 animate-lamp-glow"
            aria-hidden
          />
        </div>
      </div>

      {/* 간판 — "심지" */}
      <div className="absolute inset-x-0 bottom-[44%] flex justify-center">
        <h1
          className="animate-fade-in font-display text-[44px] font-bold tracking-[0.3em] text-[color:var(--cream-light)]"
          style={{ opacity: 0, animationDelay: "0.6s" }}
        >
          심지
        </h1>
      </div>

      {/* 입장하기 */}
      <div className="absolute inset-x-0 bottom-[10%] flex justify-center">
        <Link
          href="/map"
          className="group animate-fade-in"
          style={{ opacity: 0, animationDelay: "1.4s" }}
        >
          <span
            className="font-display text-[15px] tracking-[0.4em] text-[color:var(--cream-light)]/70 transition-colors duration-300 group-hover:text-[color:var(--cream-light)]"
          >
            입장하기
          </span>
          <span
            className="mx-auto mt-2 block h-px w-12 origin-center scale-x-0 bg-[color:var(--cream-light)]/40 transition-transform duration-500 group-hover:scale-x-100"
            aria-hidden
          />
        </Link>
      </div>
    </main>
  );
}
