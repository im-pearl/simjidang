"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { getObject } from "@/data/objects";
import { getProduct } from "@/data/products";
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

export default function ObjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const obj = getObject(slug);
  if (!obj) return notFound();
  const related = obj.relatedProduct ? getProduct(obj.relatedProduct) : null;

  return (
    <main
      className="min-h-screen px-6 pb-24 pt-16 sm:px-12"
      style={{ backgroundColor: "var(--paper-light)" }}
    >
      <Link
        href="/archive"
        className="mx-auto mb-8 block max-w-2xl text-sm text-ink-soft hover:text-ink"
      >
        ← 기록실
      </Link>

      <article className="mx-auto max-w-2xl">
        {/* 1. 유물·오브제 자체 */}
        <section className="paper-grain p-10" style={{ boxShadow: "0 6px 24px rgba(0,0,0,0.08)" }}>
          <div className="flex items-center justify-center pb-8">
            <Illust
              variant={illustMap[obj.slug] ?? "book"}
              className="h-44 w-auto"
              tone="ink"
            />
          </div>
          <h1 className="text-center font-display text-3xl text-ink">{obj.name}</h1>
          <p className="mt-3 text-center text-sm text-ink-soft">{obj.origin}</p>
        </section>

        {/* 2. 본래의 의미 */}
        <Section heading="본래의 의미">{obj.originalMeaning}</Section>

        {/* 3. 심지의 재해석 */}
        <Section heading="심지의 재해석">{obj.reinterpretation}</Section>

        {/* 4. 관련 굿즈 */}
        {related && (
          <section className="mt-12">
            <h2 className="mb-4 text-xs tracking-widest text-ink-soft/70">
              관련 굿즈
            </h2>
            <Link
              href={`/shop/${related.slug}`}
              className="paper-grain group flex items-center gap-6 p-6 transition-transform duration-300 hover:-translate-y-0.5"
              style={{ boxShadow: "0 4px 14px rgba(0,0,0,0.08)" }}
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center">
                <Illust
                  variant={illustMap[obj.slug] ?? "bujeok"}
                  className="h-full w-auto"
                  tone="ink"
                />
              </div>
              <div className="flex-1">
                <div className="font-display text-lg text-ink">{related.name}</div>
                <div className="text-sm text-ink-soft">{related.origin}</div>
              </div>
              <span className="text-ink-soft group-hover:text-vermilion">→</span>
            </Link>
          </section>
        )}
      </article>
    </main>
  );
}

function Section({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-3 text-xs tracking-widest text-ink-soft/70">{heading}</h2>
      <p className="text-base leading-loose text-ink">{children}</p>
    </section>
  );
}
