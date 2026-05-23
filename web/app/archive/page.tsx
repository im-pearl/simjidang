"use client";

import Link from "next/link";
import { objects } from "@/data/objects";
import { Illust } from "@/components/Illust";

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

// 책가도 칸 배치 — col-start/row-start로 비대칭 그리드
type CellSpec = {
  slug: string;
  col: string;
  row: string;
};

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
  return (
    <main
      className="min-h-screen px-6 pb-20 pt-16 sm:px-12"
      style={{ backgroundColor: "var(--paper-light)" }}
    >
      <header className="mx-auto mb-10 max-w-5xl">
        <h1 className="font-display text-3xl text-ink">기록실</h1>
        <p className="mt-2 text-sm text-ink-soft">의미를 읽는 곳.</p>
      </header>

      {/* 책가도 */}
      <div
        className="mx-auto max-w-5xl grid grid-cols-4 gap-2 p-3"
        style={{
          gridAutoRows: "minmax(140px, 1fr)",
          backgroundColor: "var(--wood)",
        }}
      >
        {layout.map((cell) => {
          const obj = objects.find((o) => o.slug === cell.slug);
          if (!obj) return null;
          const clickable = !obj.decorative;
          const Wrapper = clickable
            ? ({ children }: { children: React.ReactNode }) => (
                <Link
                  href={`/archive/${obj.slug}`}
                  className={`group relative block h-full ${cell.col} ${cell.row}`}
                >
                  {children}
                </Link>
              )
            : ({ children }: { children: React.ReactNode }) => (
                <div className={`relative h-full ${cell.col} ${cell.row}`}>
                  {children}
                </div>
              );

          return (
            <Wrapper key={cell.slug}>
              <div
                className="paper-grain relative flex h-full w-full items-center justify-center p-3 transition-all duration-300"
                style={
                  clickable
                    ? { boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)" }
                    : {
                        backgroundColor: "var(--paper-deep)",
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)",
                      }
                }
              >
                <Illust
                  variant={illustMap[obj.slug] ?? "book"}
                  className="h-[70%] w-auto"
                  tone="ink"
                />
                {/* 클릭 가능 표시 — 작은 빨간 점 (인장 모티브) */}
                {clickable && (
                  <span
                    className="absolute top-2 right-2 h-2 w-2 rounded-full"
                    style={{ backgroundColor: "var(--vermilion)" }}
                  />
                )}
                {clickable && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(232,184,92,0.18), transparent 70%)",
                    }}
                  />
                )}
                {clickable && (
                  <div
                    className="absolute bottom-2 left-2 font-display text-[11px] text-ink-soft transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  >
                    {obj.name}
                  </div>
                )}
              </div>
            </Wrapper>
          );
        })}
      </div>
    </main>
  );
}
