"use client";

import { useEffect } from "react";
import { Illust } from "./Illust";
import { StoryChapter } from "@/data/story";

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

type Props = {
  chapter: StoryChapter;
  onClose: () => void;
};

export function StoryModal({ chapter, onClose }: Props) {
  // ESC 닫기
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center animate-fade-in"
      style={{
        backgroundColor: "rgba(5, 3, 2, 0.92)",
        backdropFilter: "blur(6px)",
      }}
      onClick={onClose}
    >
      <article
        className="cream-grain relative mx-6 w-full max-w-xl animate-paper-drop p-10 sm:p-14"
        style={{
          boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="닫기"
          className="absolute right-4 top-4 text-xs text-ink-soft hover:text-vermilion"
        >
          닫기
        </button>

        <div className="flex justify-center">
          <Illust
            variant={illustMap[chapter.objectSlug] ?? "book"}
            className="h-24 w-auto"
            tone="ink"
          />
        </div>

        <h2 className="mt-6 text-center font-display text-2xl text-ink">
          {chapter.heading}
        </h2>

        <div className="mx-auto mt-4 h-px w-10 bg-ink-soft/40" />

        <div className="mt-8 space-y-5">
          {chapter.paragraphs.map((p, i) => (
            <p key={i} className="text-[15px] leading-loose text-ink">
              {p}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
