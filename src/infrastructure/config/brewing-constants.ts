import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import type { RoastLevel } from "@/domain/value-objects/roast-level";

export const TASTE_TO_ROAST: Record<TasteDirection, RoastLevel> = {
  bright: "light",
  sweet: "medium",
  bold: "dark",
};

interface RoastConfig {
  temperature: number;
  totalTimeSeconds: number;
  bloomTimeSeconds: number;
  bloomRatio: number;
  pourRatios: number[];
  beanPerCup: number;
  waterPerCup: number;
}

export const ROAST_CONFIGS: Record<RoastLevel, RoastConfig> = {
  light: {
    temperature: 94,
    totalTimeSeconds: 150,
    bloomTimeSeconds: 30,
    bloomRatio: 0.12,
    pourRatios: [0.4, 0.24, 0.24],
    beanPerCup: 15,
    waterPerCup: 250,
  },
  medium: {
    temperature: 90,
    totalTimeSeconds: 130,
    bloomTimeSeconds: 30,
    bloomRatio: 0.154,
    pourRatios: [0.385, 0.269, 0.192],
    beanPerCup: 15,
    waterPerCup: 260,
  },
  dark: {
    temperature: 85,
    totalTimeSeconds: 100,
    bloomTimeSeconds: 30,
    bloomRatio: 0.16,
    pourRatios: [0.48, 0.36],
    beanPerCup: 15,
    waterPerCup: 250,
  },
};

export const ICED_WATER_RATIO = 0.6;
export const ICED_ICE_RATIO = 0.4;
