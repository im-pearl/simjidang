"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/data/products";
import { won } from "@/lib/format";

export function Ham() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lines = useCart((s) => s.lines);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  if (pathname === "/") return null;
  if (!mounted) return null;

  const count = lines.reduce((acc, l) => acc + l.quantity, 0);
  const total = lines.reduce((acc, l) => {
    const p = getProduct(l.slug);
    return acc + (p ? p.price * l.quantity : 0);
  }, 0);

  return (
    <>
      <button
        aria-label="함 열기"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-[110] h-12 w-12 select-none transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
        style={{
          backgroundColor: "var(--wood)",
          color: "var(--cream-light)",
          boxShadow: "0 6px 16px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(0,0,0,0.4)",
        }}
      >
        <span className="text-[15px] font-display tracking-wider">함</span>
        {count > 0 && (
          <span
            className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold"
            style={{
              backgroundColor: "var(--vermilion)",
              color: "var(--cream-light)",
            }}
          >
            {count}
          </span>
        )}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-end justify-end"
          style={{
            backgroundColor: "rgba(5, 3, 2, 0.92)",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setOpen(false)}
        >
          <aside
            className="cream-grain h-full w-full max-w-md overflow-y-auto p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="mb-6 flex items-baseline justify-between border-b pb-4 border-ink-soft/30">
              <h2 className="font-display text-2xl">함</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-sm text-ink-soft hover:text-ink"
              >
                닫기
              </button>
            </header>

            {lines.length === 0 ? (
              <p className="mt-12 text-center text-ink-soft">
                이 자리에는 아무것도 없다.
              </p>
            ) : (
              <>
                <ul className="space-y-5">
                  {lines.map((l) => {
                    const p = getProduct(l.slug);
                    if (!p) return null;
                    return (
                      <li
                        key={l.slug}
                        className="flex items-center justify-between border-b pb-4 border-ink-soft/15"
                      >
                        <div>
                          <div className="font-display text-lg">{p.name}</div>
                          <div className="text-sm text-ink-soft">
                            {won(p.price)} × {l.quantity}
                          </div>
                        </div>
                        <button
                          onClick={() => remove(l.slug)}
                          className="text-xs text-ink-soft hover:text-vermilion"
                        >
                          빼기
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8 flex items-baseline justify-between border-t pt-4 border-ink-soft/30">
                  <span className="text-ink-soft">합</span>
                  <span className="font-display text-xl">{won(total)}</span>
                </div>
                <div className="mt-8 flex gap-3">
                  <button
                    onClick={clear}
                    className="flex-1 border py-3 text-sm border-ink-soft/40 text-ink-soft hover:bg-ink/5"
                  >
                    비우기
                  </button>
                  <button
                    className="flex-1 py-3 text-sm font-bold"
                    style={{
                      backgroundColor: "var(--ink)",
                      color: "var(--cream-light)",
                    }}
                  >
                    셈하기
                  </button>
                </div>
                <p className="mt-4 text-center text-xs text-ink-soft/70">
                  결제는 아직 연결되지 않았다.
                </p>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
