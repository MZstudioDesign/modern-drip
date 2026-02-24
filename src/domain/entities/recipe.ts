import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import type { RoastLevel } from "@/domain/value-objects/roast-level";
import type { PourStep } from "@/domain/value-objects/pour-step";

export interface Recipe {
  tasteDirection: TasteDirection;
  roastLevel: RoastLevel;
  beanWeight: number;
  waterTotal: number;
  waterTemperature: number;
  totalBrewTimeSeconds: number;
  bloomTimeSeconds: number;
  pourSteps: PourStep[];
  cups: number;
  isIced: boolean;
}
