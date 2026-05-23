"use client";

import Link from "next/link";
import { useState } from "react";
import { products, categoryLabels } from "@/data/products";
import { Illust } from "@/components/Illust";
import { won } from "@/lib/format";

const illustMap: Record<string, React.ComponentProps<typeof Illust>["variant"]> = {
  "jinmyosu-keyring": "jinmyosu",
  "bigyeok-bathbomb": "bigyeokjincheonloe",
  "hyang-stick": "hyang",
  "bujeok-paper": "bujeok",
  "simji-notebook": "book",
  "gift-set-small": "vessel",
};

type Filter = "all" | "protect" | "release" | "record" | "gift";
const filters: Filter[] = ["all", "protect", "release", "record", "gift"];

export default function ShopPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <main
      className="min-h-screen px-6 pb-24 pt-16 sm:px-12"
      style={{ backgroundColor: "var(--paper-light)" }}
    >
      <header className="mx-auto mb-10 max-w-6xl">
        <h1 className="font-display text-3xl text-ink">진열방</h1>
        <p className="mt-2 text-sm text-ink-soft">물건을 보는 곳.</p>
      </header>

      <nav className="mx-auto mb-10 flex max-w-6xl gap-4 border-b border-ink-soft/20 pb-3 text-sm">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={
              "transition-colors " +
              (filter === f
                ? "text-ink font-bold"
                : "text-ink-soft hover:text-ink")
            }
            style={{
              borderBottom:
                filter === f ? "2px solid var(--vermilion)" : "2px solid transparent",
              paddingBottom: 6,
              marginBottom: -14,
            }}
          >
            {categoryLabels[f]}
          </button>
        ))}
      </nav>

      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/shop/${p.slug}`} className="group block">
              <div
                className="paper-grain flex aspect-square items-center justify-center transition-transform duration-300 group-hover:-translate-y-1"
                style={{ boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}
              >
                <Illust
                  variant={illustMap[p.slug] ?? "bujeok"}
                  className="h-2/3 w-auto"
                  tone="ink"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-base text-ink">{p.name}</h3>
                <p className="text-sm text-ink-soft">{won(p.price)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
