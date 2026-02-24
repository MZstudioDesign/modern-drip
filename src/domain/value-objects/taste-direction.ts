export const TASTE_DIRECTIONS = ["bright", "sweet", "bold"] as const;

export type TasteDirection = (typeof TASTE_DIRECTIONS)[number];

export const TASTE_LABELS: Record<TasteDirection, { title: string; subtitle: string; emoji: string }> = {
  bright: {
    title: "밝고 화사하게",
    subtitle: "산뜻한 과일 향과 산미가 팡팡",
    emoji: "🍋",
  },
  sweet: {
    title: "부드럽고 달콤하게",
    subtitle: "단맛과 밸런스 위주로",
    emoji: "🥜",
  },
  bold: {
    title: "묵직하고 진하게",
    subtitle: "바디감을 꽉 채워서",
    emoji: "🍫",
  },
};
