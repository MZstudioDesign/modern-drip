import type { TasteDirection } from "@/domain/value-objects/taste-direction";

export interface AromaColorSet {
  colors: [string, string, string];
  animationType: "float-up" | "circular" | "sink-down";
  description: string;
}

const AROMA_COLORS: Record<TasteDirection, AromaColorSet> = {
  bright: {
    colors: ["#FF7F7F", "#FFDAB9", "#FFFACD"],
    animationType: "float-up",
    description: "커피 체리가 품고 있던 과일의 향이 깨어나는 중입니다.",
  },
  sweet: {
    colors: ["#D2B48C", "#C68E17", "#FFBF00"],
    animationType: "circular",
    description: "달콤한 카라멜 향이 부드럽게 퍼지고 있습니다.",
  },
  bold: {
    colors: ["#800020", "#3C1414", "#191970"],
    animationType: "sink-down",
    description: "깊고 묵직한 풍미가 천천히 가라앉는 중입니다.",
  },
};

export function getAromaColors(tasteDirection: TasteDirection): AromaColorSet {
  return AROMA_COLORS[tasteDirection];
}
