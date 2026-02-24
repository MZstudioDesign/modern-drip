import type { Recipe } from "@/domain/entities/recipe";
import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import type { PourStep } from "@/domain/value-objects/pour-step";
import {
  TASTE_TO_ROAST,
  ROAST_CONFIGS,
  ICED_WATER_RATIO,
} from "@/infrastructure/config/brewing-constants";

interface GenerateRecipeInput {
  tasteDirection: TasteDirection;
  cups: 1 | 2;
  isIced: boolean;
}

export function generateRecipe(input: GenerateRecipeInput): Recipe {
  const { tasteDirection, cups, isIced } = input;
  const roastLevel = TASTE_TO_ROAST[tasteDirection];
  const config = ROAST_CONFIGS[roastLevel];

  const beanWeight = config.beanPerCup * cups;
  const totalWater = config.waterPerCup * cups;
  const actualWater = isIced ? Math.round(totalWater * ICED_WATER_RATIO) : totalWater;

  const bloomAmount = Math.round(actualWater * config.bloomRatio);
  let cumulative = bloomAmount;

  const pourSteps: PourStep[] = [
    {
      amount: bloomAmount,
      cumulative: bloomAmount,
      isBloom: true,
      waitSeconds: config.bloomTimeSeconds,
      instruction: `물 ${bloomAmount}g 붓기`,
    },
  ];

  for (const ratio of config.pourRatios) {
    const amount = Math.round(actualWater * ratio);
    cumulative += amount;
    pourSteps.push({
      amount,
      cumulative,
      isBloom: false,
      waitSeconds: 0,
      instruction: `물 ${amount}g 붓기`,
    });
  }

  const lastStep = pourSteps[pourSteps.length - 1];
  if (lastStep.cumulative !== actualWater) {
    lastStep.amount += actualWater - lastStep.cumulative;
    lastStep.cumulative = actualWater;
    lastStep.instruction = `물 ${lastStep.amount}g 붓기`;
  }

  return {
    tasteDirection,
    roastLevel,
    beanWeight,
    waterTotal: actualWater,
    waterTemperature: config.temperature,
    totalBrewTimeSeconds: config.totalTimeSeconds,
    bloomTimeSeconds: config.bloomTimeSeconds,
    pourSteps,
    cups,
    isIced,
  };
}
