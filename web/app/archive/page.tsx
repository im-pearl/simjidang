"use client";

import { useState } from "react";
import { objects } from "@/data/objects";
import { getChapter, StoryChapter } from "@/data/story";
import { Illust } from "@/components/Illust";
import { StoryModal } from "@/components/StoryModal";

const illustMap: Record<string, React.ComponentProps<typeof Illust>["variant"]> = {
  jinmyosu: "jinmyosu",
  bigyeokjincheonloe: "bigyeokjincheonloe",
  hyang: "hyang",
  bujeok: "bujeok",
  jeompae: "jeompae",
  book: "book",
  vessel: "vessel",
  lantern: "lantern",
};

type CellSpec = { slug: string; col: string; row: string };

const layout: CellSpec[] = [
  { slug: "jinmyosu", col: "col-start-1 col-span-2", row: "row-start-1 row-span-2" },
  { slug: "book", col: "col-start-3 col-span-1", row: "row-start-1 row-span-1" },
  { slug: "hyang", col: "col-start-4 col-span-1", row: "row-start-1 row-span-1" },
  { slug: "bigyeokjincheonloe", col: "col-start-1 col-span-1", row: "row-start-3 row-span-2" },
  { slug: "vessel", col: "col-start-2 col-span-2", row: "row-start-3 row-span-2" },
  { slug: "lantern", col: "col-start-4 col-span-1", row: "row-start-2 row-span-2" },
  { slug: "bujeok", col: "col-start-2 col-span-1", row: "row-start-5 row-span-1" },
  { slug: "jeompae", col: "col-start-3 col-span-2", row: "row-start-5 row-span-1" },
];

export default function ArchivePage() {
  const [active, setActive] = useState<StoryChapter | null>(null);

  return (
    <main
      className="min-h-screen px-6 pb-24 pt-16 sm:px-12"
      style={{ backgroundColor: "var(--cream-light)" }}
    >
      <header className="mx-auto mb-10 max-w-5xl">
        <h1 className="font-display text-3xl text-ink">기록실</h1>
        <p className="mt-2 text-sm text-ink-soft">의미를 읽는 곳.</p>
      </header>

      {/* 한 줄 컨셉 */}
      <section className="mx-auto mb-12 max-w-3xl">
        <p className="font-display text-xl leading-loose text-ink sm:text-2xl">
          심지는 오래된 유물의 신묘한 힘을 빌려
          <br />
          마음을 처방하는 작은 상점이다.
        </p>
        <p className="mt-6 text-sm text-ink-soft">
          물건 하나를 누르면 그 이야기가 펼쳐진다.
        </p>
      </section>

      {/* 책가도 = 챕터 메뉴 */}
      <div
        className="mx-auto grid max-w-5xl grid-cols-4 gap-2 p-3"
        style={{
          gridAutoRows: "minmax(140px, 1fr)",
          backgroundColor: "var(--wood)",
        }}
      >
        {layout.map((cell) => {
          const obj = objects.find((o) => o.slug === cell.slug);
          if (!obj) return null;
          const chapter = getChapter(obj.slug);

          if (!chapter) {
            // 챕터 없는 정물 칸 (현재 없음 — 모든 오브제에 챕터 매핑됨)
            return (
              <div key={cell.slug} className={`${cell.col} ${cell.row}`}>
                <div className="cream-grain relative flex h-full w-full items-center justify-center p-3">
                  <Illust
                    variant={illustMap[obj.slug] ?? "book"}
                    className="h-[70%] w-auto"
                    tone="ink"
                  />
                </div>
              </div>
            );
          }

          return (
            <button
              key={cell.slug}
              onClick={() => setActive(chapter)}
              className={`group relative block h-full text-left ${cell.col} ${cell.row}`}
            >
              <div
                className="cream-grain relative flex h-full w-full items-center justify-center p-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)" }}
              >
                <Illust
                  variant={illustMap[obj.slug] ?? "book"}
                  className="h-[70%] w-auto"
                  tone="ink"
                />
                {/* 클릭 가능 표시 — 작은 빨간 점 (인장 모티브) */}
                <span
                  className="absolute top-2 right-2 h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                  style={{ backgroundColor: "var(--vermilion)" }}
                />
                {/* hover 등불 빛 */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(232,184,92,0.22), transparent 70%)",
                  }}
                />
                {/* hover 챕터 제목 */}
                <div className="absolute bottom-2 left-2 font-display text-[12px] text-ink-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {chapter.heading}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {active && <StoryModal chapter={active} onClose={() => setActive(null)} />}
    </main>
  );
}
