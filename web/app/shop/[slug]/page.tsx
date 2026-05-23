"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { getProduct } from "@/data/products";
import { getObject } from "@/data/objects";
import { Illust } from "@/components/Illust";
import { useCart } from "@/lib/cart";
import { won } from "@/lib/format";

const illustMap: Record<string, React.ComponentProps<typeof Illust>["variant"]> = {
  "jinmyosu-keyring": "jinmyosu",
  "bigyeok-bathbomb": "bigyeokjincheonloe",
  "hyang-stick": "hyang",
  "bujeok-paper": "bujeok",
  "simji-notebook": "book",
  "gift-set-small": "vessel",
};

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProduct(slug);
  const add = useCart((s) => s.add);

  if (!product) return notFound();

  const obj = product.relatedObject ? getObject(product.relatedObject) : null;

  return (
    <main
      className="min-h-screen px-6 pb-24 pt-16 sm:px-12"
      style={{ backgroundColor: "var(--cream-light)" }}
    >
      <Link
        href="/shop"
        className="mx-auto mb-8 block max-w-4xl text-sm text-ink-soft hover:text-ink"
      >
        ← 진열방
      </Link>

      <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
        <div
          className="cream-grain flex aspect-square items-center justify-center"
          style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }}
        >
          <Illust
            variant={illustMap[product.slug] ?? "bujeok"}
            className="h-2/3 w-auto"
            tone="ink"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="font-display text-3xl text-ink">{product.name}</h1>
          <p className="mt-2 text-xl text-ink-soft">{won(product.price)}</p>

          <div className="my-8 h-px bg-ink-soft/20" />

          <dl className="space-y-4 text-sm text-ink-soft">
            <div>
              <dt className="mb-1 text-xs text-ink-soft/70">출처</dt>
              <dd>{product.origin}</dd>
            </div>
            <div>
              <dt className="mb-1 text-xs text-ink-soft/70">물건</dt>
              <dd>{product.description}</dd>
            </div>
            <div>
              <dt className="mb-1 text-xs text-ink-soft/70">복용</dt>
              <dd>{product.usage}</dd>
            </div>
            {product.caution && (
              <div>
                <dt className="mb-1 text-xs text-ink-soft/70">주의</dt>
                <dd>{product.caution}</dd>
              </div>
            )}
          </dl>

          <button
            onClick={() => add(product.slug)}
            className="mt-10 py-4 text-sm font-bold tracking-wider"
            style={{
              backgroundColor: "var(--ink)",
              color: "var(--cream-light)",
            }}
          >
            챙기기
          </button>
        </div>
      </div>

      {/* 본래의 의미 + 심지의 재해석 — 상품 상세 아래에 펼쳐짐 */}
      {obj && (
        <article className="mx-auto mt-24 max-w-2xl">
          <div className="mx-auto mb-12 h-px w-12 bg-ink-soft/30" />

          <section>
            <h2 className="mb-3 text-xs tracking-widest text-ink-soft/70">
              본래의 의미
            </h2>
            <p className="text-base leading-loose text-ink">
              {obj.originalMeaning}
            </p>
          </section>

          <section className="mt-12">
            <h2 className="mb-3 text-xs tracking-widest text-ink-soft/70">
              심지의 재해석
            </h2>
            <p className="text-base leading-loose text-ink">
              {obj.reinterpretation}
            </p>
          </section>
        </article>
      )}
    </main>
  );
}
