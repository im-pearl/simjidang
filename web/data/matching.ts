/**
 * Phase 1 매칭. 두 SKU(진묘수 키링·비격진천뢰 배스밤) 안에서 닫힘.
 * 라인업 확장 시 mood·need 옵션과 matching 규칙 동시 확장.
 * spec §5.3 참조.
 */

export type Mood = "답답함" | "예민함" | "버티는 중";
export type Need = "보호" | "해소";

export const moods: Mood[] = ["답답함", "예민함", "버티는 중"];
export const needs: Need[] = ["보호", "해소"];

export type MatchRule = {
  mood: Mood;
  need: Need;
  product: string;
};

// 3 × 2 = 6 조합 모두 명시. fallback 의존하지 않음.
export const matching: MatchRule[] = [
  { mood: "답답함", need: "보호", product: "jinmyosu-keyring" },
  { mood: "답답함", need: "해소", product: "bigyeok-bathbomb" },
  { mood: "예민함", need: "보호", product: "jinmyosu-keyring" },
  { mood: "예민함", need: "해소", product: "jinmyosu-keyring" }, // 예민하면 자신을 지키는 것이 먼저
  { mood: "버티는 중", need: "보호", product: "jinmyosu-keyring" },
  { mood: "버티는 중", need: "해소", product: "bigyeok-bathbomb" }, // 이미 누적된 것이 있다
];

export function prescribe(mood: Mood, need: Need): string {
  const rule = matching.find((r) => r.mood === mood && r.need === need);
  if (!rule) throw new Error(`No matching rule for ${mood} + ${need}`);
  return rule.product;
}
