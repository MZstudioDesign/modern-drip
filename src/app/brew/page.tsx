"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useBrewingStore } from "@/presentation/stores/brewing-store";
import { TasteSelector } from "@/presentation/components/setup/taste-selector";
import { OptionsSelector } from "@/presentation/components/setup/options-selector";
import { GlassButton } from "@/presentation/components/ui/glass-button";
import { BackButton } from "@/presentation/components/ui/back-button";
import { NoLookTouchArea } from "@/presentation/components/brewing/no-look-touch-area";
import { AromaAura } from "@/presentation/components/brewing/aroma-aura";
import { MagazineText } from "@/presentation/components/brewing/magazine-text";
import { CompletionScreen } from "@/presentation/components/result/completion-screen";
import { HapticService } from "@/infrastructure/services/haptic-service";
import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import type { DripperType } from "@/domain/entities/equipment";
import { getAromaColors } from "@/application/use-cases/get-aroma-colors";

const SCREEN_VARIANTS = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

export default function BrewPage() {
  const router = useRouter();
  const store = useBrewingStore();
  const bloomTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [, setBloomCountdown] = useState(30);

  useEffect(() => {
    return () => {
      if (bloomTimerRef.current) clearInterval(bloomTimerRef.current);
    };
  }, []);

  const handleTasteSelect = useCallback(
    (taste: TasteDirection) => {
      store.setTasteDirection(taste);
      store.goToStep("options");
    },
    [store]
  );

  const handleOptionsConfirm = useCallback(() => {
    store.buildRecipe();
    store.goToStep("prep");
  }, [store]);

  const handleStartBrewing = useCallback(() => {
    HapticService.startSignal();
    store.goToStep("start");
  }, [store]);

  const handleFirstPourDone = useCallback(() => {
    HapticService.stepTransition();
    store.goToStep("bloom");

    let remaining = 30;
    setBloomCountdown(30);

    const interval = setInterval(() => {
      remaining -= 1;
      setBloomCountdown(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        HapticService.bloomEnd();
        store.goToStep("pour");
        store.advancePour();
      }
    }, 1000);

    bloomTimerRef.current = interval;
  }, [store]);

  const handlePourTap = useCallback(() => {
    HapticService.stepTransition();
    store.advancePour();
  }, [store]);

  const handleRate = useCallback(
    (rating: "good" | "bad") => {
      store.setRating(rating);
      HapticService.complete();
    },
    [store]
  );

  const handleReset = useCallback(() => {
    store.reset();
    router.push("/");
  }, [store, router]);

  const handleBack = useCallback(() => {
    store.goBack();
  }, [store]);

  const handleBackToIntro = useCallback(() => {
    store.reset();
    router.push("/");
  }, [store, router]);

  const { currentStep, tasteDirection, recipe, currentPourIndex } = store;

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        {/* Step: Taste Selection */}
        {currentStep === "taste" && (
          <motion.div
            key="taste"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="flex flex-1 flex-col"
          >
            <TasteSelector
              onSelect={handleTasteSelect}
              onBack={handleBackToIntro}
            />
          </motion.div>
        )}

        {/* Step: Options */}
        {currentStep === "options" && tasteDirection && (
          <motion.div
            key="options"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="flex flex-1 flex-col"
          >
            <OptionsSelector
              tasteDirection={tasteDirection}
              dripperType={store.dripperType}
              temperature={store.temperature}
              cups={store.cups}
              onDripperChange={(t: DripperType) => store.setDripperType(t)}
              onTemperatureChange={(t: "hot" | "iced") => store.setTemperature(t)}
              onCupsChange={(c: 1 | 2) => store.setCups(c)}
              onConfirm={handleOptionsConfirm}
              onBack={handleBack}
            />
          </motion.div>
        )}

        {/* Step: Preparation */}
        {currentStep === "prep" && recipe && (
          <motion.div
            key="prep"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="relative flex flex-1 flex-col items-center justify-center px-6"
          >
            <div className="absolute left-6 top-12 z-20">
              <BackButton onClick={handleBack} />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center gap-10"
            >
              <div className="text-center">
                <p className="text-3xl font-extralight tracking-tight text-[var(--text-primary)]">
                  원두 {recipe.beanWeight}g / 물 {recipe.waterTemperature}°C
                </p>
                {recipe.isIced && (
                  <p className="mt-2 text-sm text-[var(--text-tertiary)]">
                    아이스 모드 (얼음은 별도로 준비해주세요)
                  </p>
                )}
              </div>

              <div className="animate-breathing">
                <GlassButton size="lg" onClick={handleStartBrewing}>
                  추출 시작하기
                </GlassButton>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Step: Start (first pour instruction) */}
        {currentStep === "start" && recipe && (
          <motion.div
            key="start"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="relative flex flex-1 flex-col"
          >
            <div className="absolute left-6 top-12 z-20">
              <BackButton onClick={handleBack} />
            </div>

            <NoLookTouchArea
              onTap={handleFirstPourDone}
              hint="준비되면 화면을 터치해주세요"
            >
              <motion.div
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.8 }}
                className="text-center"
              >
                <p className="text-4xl font-extralight text-[var(--text-primary)]">
                  목표: {recipe.pourSteps[0].amount}g
                </p>
                <p className="mt-4 text-sm text-[var(--text-tertiary)]">
                  원두를 적시듯 천천히 부어주세요
                </p>
              </motion.div>
            </NoLookTouchArea>
          </motion.div>
        )}

        {/* Step: Bloom (Healing Time) */}
        {currentStep === "bloom" && tasteDirection && (
          <motion.div
            key="bloom"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="relative flex flex-1 flex-col items-center justify-center"
          >
            <AromaAura tasteDirection={tasteDirection} />

            <div className="relative z-10 flex flex-col items-center gap-8">
              <MagazineText tasteDirection={tasteDirection} />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xs text-[var(--text-tertiary)]"
              >
                {getAromaColors(tasteDirection).description}
              </motion.p>
            </div>
          </motion.div>
        )}

        {/* Step: Pour (main extraction) */}
        {currentStep === "pour" && recipe && (
          <motion.div
            key={`pour-${currentPourIndex}`}
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="flex flex-1 flex-col"
          >
            {currentPourIndex < recipe.pourSteps.length ? (
              <NoLookTouchArea
                onTap={handlePourTap}
                hint="부은 후 터치해주세요"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <p className="text-4xl font-extralight text-[var(--text-primary)]">
                    {recipe.pourSteps[currentPourIndex].instruction}
                  </p>
                  <p className="mt-4 text-sm text-[var(--text-tertiary)]">
                    누적 {recipe.pourSteps[currentPourIndex].cumulative}g
                  </p>
                </motion.div>
              </NoLookTouchArea>
            ) : null}
          </motion.div>
        )}

        {/* Step: Complete */}
        {currentStep === "complete" && (
          <motion.div
            key="complete"
            variants={SCREEN_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.6 }}
            className="flex flex-1 flex-col"
          >
            <CompletionScreen onRate={handleRate} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
