"use client";

import { Illust } from "./Illust";
import { Product } from "@/data/products";

type Props = {
  product: Product;
  onReceive: () => void;
  onRetry: () => void;
};

const illustMap: Record<string, React.ComponentProps<typeof Illust>["variant"]> = {
  "jinmyosu-keyring": "jinmyosu",
  "bigyeok-bathbomb": "bigyeokjincheonloe",
  "hyang-stick": "hyang",
  "bujeok-paper": "bujeok",
};

export function Prescription({ product, onReceive, onRetry }: Props) {
  const illustVariant = illustMap[product.slug] ?? "bujeok";
  return (
    <div
      className="paper-grain relative mx-auto w-[340px] animate-paper-drop p-7 shadow-2xl"
      style={{
        boxShadow: "0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(26,20,16,0.1)",
      }}
    >
      {/* 우상단 인장 */}
      <div
        className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center"
        style={{
          backgroundColor: "var(--vermilion)",
          color: "var(--paper-light)",
          transform: "rotate(-6deg)",
          fontFamily: "var(--font-display)",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.04em",
          boxShadow: "inset 0 0 0 1px rgba(232,217,166,0.5)",
        }}
      >
        처방
      </div>

      <div className="text-center text-xs text-ink-soft mb-1">처방전</div>
      <div className="mx-auto h-px w-12 bg-ink/30 mb-6" />

      <div className="flex items-center justify-center h-36">
        <Illust variant={illustVariant} className="h-32 w-auto" />
      </div>

      <h2 className="mt-2 text-center font-display text-2xl text-ink">
        {product.name}
      </h2>

      <dl className="mt-6 space-y-2 text-sm text-ink-soft">
        <div className="flex">
          <dt className="w-12 shrink-0 text-ink-soft/70">출처</dt>
          <dd>{product.origin}</dd>
        </div>
        <div className="flex">
          <dt className="w-12 shrink-0 text-ink-soft/70">복용</dt>
          <dd>{product.usage}</dd>
        </div>
        {product.caution && (
          <div className="flex">
            <dt className="w-12 shrink-0 text-ink-soft/70">주의</dt>
            <dd>{product.caution}</dd>
          </div>
        )}
      </dl>

      <div className="mt-7 flex gap-2">
        <button
          onClick={onRetry}
          className="flex-1 border py-2.5 text-sm border-ink-soft/40 text-ink-soft hover:bg-ink/5"
        >
          다시 받기
        </button>
        <button
          onClick={onReceive}
          className="flex-1 py-2.5 text-sm font-bold"
          style={{
            backgroundColor: "var(--ink)",
            color: "var(--paper-light)",
          }}
        >
          함에 넣기
        </button>
      </div>
    </div>
  );
}
