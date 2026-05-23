export type Mood = "답답함" | "예민함" | "무기력" | "버티는 중";
export type Need = "보호" | "위로" | "해소" | "안정";
export type Duration = "오늘" | "며칠" | "모르겠다";

export type MatchRule = {
  mood: Mood[];
  need: Need;
  product: string;
};

export const moods: Mood[] = ["답답함", "예민함", "무기력", "버티는 중"];
export const needs: Need[] = ["보호", "위로", "해소", "안정"];
export const durations: Duration[] = ["오늘", "며칠", "모르겠다"];

export const matching: MatchRule[] = [
  { mood: ["예민함", "버티는 중"], need: "보호", product: "jinmyosu-keyring" },
  { mood: ["답답함"], need: "해소", product: "bigyeok-bathbomb" },
  { mood: ["무기력"], need: "위로", product: "hyang-stick" },
  {
    mood: ["답답함", "예민함", "무기력", "버티는 중"],
    need: "안정",
    product: "bujeok-paper",
  },
];

const fallbacks: Record<Need, string> = {
  보호: "jinmyosu-keyring",
  해소: "bigyeok-bathbomb",
  위로: "hyang-stick",
  안정: "bujeok-paper",
};

export function prescribe(mood: Mood, need: Need): string {
  const rule = matching.find(
    (r) => r.need === need && r.mood.includes(mood)
  );
  return rule?.product ?? fallbacks[need];
}
