"use client";

import { useEffect, useState } from "react";
import { Illust } from "@/components/Illust";
import { Prescription } from "@/components/Prescription";
import { useCart } from "@/lib/cart";
import {
  Mood,
  Need,
  Duration,
  moods,
  needs,
  durations,
  prescribe,
} from "@/data/matching";
import { getProduct } from "@/data/products";

type Step = "intro" | "q1" | "pause1" | "q2" | "pause2" | "q3" | "pause3" | "result";

const STILLNESS = 1000; // 종이가 사라지고 다음이 올라오는 사이의 정적

export default function CheobangPage() {
  const [step, setStep] = useState<Step>("intro");
  const [mood, setMood] = useState<Mood | null>(null);
  const [need, setNeed] = useState<Need | null>(null);
  const [, setDuration] = useState<Duration | null>(null);
  const [paperKey, setPaperKey] = useState(0);
  const add = useCart((s) => s.add);

  // intro 자동 → q1
  useEffect(() => {
    if (step === "intro") {
      const t = setTimeout(() => setStep("q1"), 1200);
      return () => clearTimeout(t);
    }
    if (step === "pause1") {
      const t = setTimeout(() => {
        setStep("q2");
        setPaperKey((k) => k + 1);
      }, STILLNESS);
      return () => clearTimeout(t);
    }
    if (step === "pause2") {
      const t = setTimeout(() => {
        setStep("q3");
        setPaperKey((k) => k + 1);
      }, STILLNESS);
      return () => clearTimeout(t);
    }
    if (step === "pause3") {
      const t = setTimeout(() => {
        setStep("result");
        setPaperKey((k) => k + 1);
      }, STILLNESS);
      return () => clearTimeout(t);
    }
  }, [step]);

  function selectMood(m: Mood) {
    setMood(m);
    setStep("pause1");
  }
  function selectNeed(n: Need) {
    setNeed(n);
    setStep("pause2");
  }
  function selectDuration(d: Duration) {
    setDuration(d);
    setStep("pause3");
  }

  function reset() {
    setMood(null);
    setNeed(null);
    setDuration(null);
    setStep("q1");
    setPaperKey((k) => k + 1);
  }

  const product =
    mood && need ? getProduct(prescribe(mood, need)) : null;

  return (
    <main className="dark-grain relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* 어두운 한 칸. 정적이 화면의 본체 */}
      <div className="pointer-events-none absolute inset-0 mist opacity-10" aria-hidden />

      {/* intro: 비어 있는 어둠 */}
      {step === "intro" && (
        <p
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-sm tracking-[0.4em] text-[color:var(--paper-light)]/40 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          처방소
        </p>
      )}

      {/* 질문 화면 */}
      {(step === "q1" || step === "q2" || step === "q3") && (
        <PaperWithQuestion
          key={paperKey}
          question={
            step === "q1"
              ? "요즘 가장 가까운 마음은"
              : step === "q2"
              ? "지금 필요한 것은"
              : "이 마음, 며칠째인가"
          }
          options={
            step === "q1" ? moods : step === "q2" ? needs : durations
          }
          onSelect={(o) => {
            if (step === "q1") selectMood(o as Mood);
            else if (step === "q2") selectNeed(o as Need);
            else selectDuration(o as Duration);
          }}
        />
      )}

      {/* 정적 화면 — 종이도 발도 없음 */}
      {(step === "pause1" || step === "pause2" || step === "pause3") && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          {/* 발만 천천히 내려감 */}
          <div className="animate-paw-fall">
            <Illust variant="paws-holding" className="h-32 w-auto" tone="ink" />
          </div>
        </div>
      )}

      {/* 결과 — 처방전 */}
      {step === "result" && product && (
        <div className="relative z-10">
          {/* 발이 처방전을 받쳐 내밂 */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 -z-10 opacity-70">
            <Illust variant="paws-holding" className="h-28 w-auto" tone="ink" />
          </div>
          <Prescription
            product={product}
            onReceive={() => {
              add(product.slug);
              // 받고 나면 발이 사라지듯 다시 초기화 가능 안내
              setStep("intro");
              setMood(null);
              setNeed(null);
              setDuration(null);
              setTimeout(() => setStep("q1"), 1400);
              setPaperKey((k) => k + 1);
            }}
            onRetry={reset}
          />
        </div>
      )}
    </main>
  );
}

function PaperWithQuestion<T extends string>({
  question,
  options,
  onSelect,
}: {
  question: string;
  options: readonly T[];
  onSelect: (o: T) => void;
}) {
  return (
    <div className="relative">
      {/* 발 두 짝이 종이를 들고 올라옴 */}
      <div className="animate-paw-rise">
        <div
          className="paper-grain relative mx-auto w-[320px] p-8"
          style={{
            transform: "rotate(-1.5deg)",
            boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
          }}
        >
          <p className="text-center font-display text-[17px] text-ink leading-relaxed">
            {question}
          </p>
          <div className="mx-auto mt-3 h-px w-10 bg-ink/30" />
          <ul className="mt-6 space-y-3 text-center">
            {options.map((o) => (
              <li key={o}>
                <button
                  onClick={() => onSelect(o)}
                  className="font-display text-[15px] text-ink/90 transition-colors hover:text-vermilion"
                >
                  {o}
                </button>
              </li>
            ))}
          </ul>
        </div>
        {/* 발 */}
        <div className="-mt-4 flex justify-center">
          <Illust variant="paws-holding" className="h-20 w-auto" tone="ink" />
        </div>
      </div>
    </div>
  );
}
