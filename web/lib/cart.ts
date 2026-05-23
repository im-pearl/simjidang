"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  slug: string;
  quantity: number;
};

type CartState = {
  lines: CartLine[];
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  count: () => number;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (slug) =>
        set((state) => {
          const existing = state.lines.find((l) => l.slug === slug);
          if (existing) {
            return {
              lines: state.lines.map((l) =>
                l.slug === slug ? { ...l, quantity: l.quantity + 1 } : l
              ),
            };
          }
          return { lines: [...state.lines, { slug, quantity: 1 }] };
        }),
      remove: (slug) =>
        set((state) => ({
          lines: state.lines.filter((l) => l.slug !== slug),
        })),
      clear: () => set({ lines: [] }),
      count: () => get().lines.reduce((acc, l) => acc + l.quantity, 0),
    }),
    { name: "simji-ham" }
  )
);
