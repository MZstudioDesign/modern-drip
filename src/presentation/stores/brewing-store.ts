import { create } from "zustand";
import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import type { DripperType } from "@/domain/entities/equipment";
import type { Recipe } from "@/domain/entities/recipe";
import { generateRecipe } from "@/application/use-cases/generate-recipe";

export type BrewingStep =
  | "taste"
  | "options"
  | "prep"
  | "start"
  | "bloom"
  | "pour"
  | "complete";

const STEP_ORDER: BrewingStep[] = [
  "taste",
  "options",
  "prep",
  "start",
  "bloom",
  "pour",
  "complete",
];

interface BrewingState {
  currentStep: BrewingStep;
  tasteDirection: TasteDirection | null;
  dripperType: DripperType | null;
  temperature: "hot" | "iced";
  cups: 1 | 2;
  recipe: Recipe | null;
  currentPourIndex: number;
  rating: "good" | "bad" | null;

  setTasteDirection: (taste: TasteDirection) => void;
  setDripperType: (type: DripperType) => void;
  setTemperature: (temp: "hot" | "iced") => void;
  setCups: (cups: 1 | 2) => void;
  goToStep: (step: BrewingStep) => void;
  goBack: () => void;
  buildRecipe: () => void;
  advancePour: () => void;
  setRating: (rating: "good" | "bad") => void;
  reset: () => void;
}

const initialState = {
  currentStep: "taste" as BrewingStep,
  tasteDirection: null as TasteDirection | null,
  dripperType: null as DripperType | null,
  temperature: "hot" as "hot" | "iced",
  cups: 1 as 1 | 2,
  recipe: null as Recipe | null,
  currentPourIndex: 0,
  rating: null as "good" | "bad" | null,
};

export const useBrewingStore = create<BrewingState>((set, get) => ({
  ...initialState,

  setTasteDirection: (taste) => set({ tasteDirection: taste }),

  setDripperType: (type) => set({ dripperType: type }),

  setTemperature: (temp) => set({ temperature: temp }),

  setCups: (cups) => set({ cups }),

  goToStep: (step) => set({ currentStep: step }),

  goBack: () => {
    const { currentStep } = get();
    const currentIndex = STEP_ORDER.indexOf(currentStep);
    if (currentIndex > 0) {
      set({ currentStep: STEP_ORDER[currentIndex - 1] });
    }
  },

  buildRecipe: () => {
    const { tasteDirection, cups, temperature } = get();
    if (!tasteDirection) return;

    const recipe = generateRecipe({
      tasteDirection,
      cups,
      isIced: temperature === "iced",
    });
    set({ recipe });
  },

  advancePour: () => {
    const { currentPourIndex, recipe } = get();
    if (!recipe) return;

    const nextIndex = currentPourIndex + 1;
    if (nextIndex >= recipe.pourSteps.length) {
      set({ currentStep: "complete" });
    } else {
      set({ currentPourIndex: nextIndex });
    }
  },

  setRating: (rating) => set({ rating }),

  reset: () => set(initialState),
}));
