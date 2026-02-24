"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/presentation/components/ui/glass-card";
import { BackButton } from "@/presentation/components/ui/back-button";
import {
  TASTE_DIRECTIONS,
  TASTE_LABELS,
  type TasteDirection,
} from "@/domain/value-objects/taste-direction";

interface TasteSelectorProps {
  onSelect: (taste: TasteDirection) => void;
  onBack: () => void;
}

export function TasteSelector({ onSelect, onBack }: TasteSelectorProps) {
  return (
    <div className="flex flex-1 flex-col px-6 py-12">
      <BackButton onClick={onBack} className="mb-6 self-start" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl font-light leading-tight text-[var(--text-primary)]">
          어떤 느낌으로
          <br />
          내려드릴까요?
        </h1>
      </motion.div>

      <div className="mt-10 flex flex-col gap-4">
        {TASTE_DIRECTIONS.map((taste, index) => {
          const label = TASTE_LABELS[taste];
          return (
            <motion.div
              key={taste}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * index + 0.3, duration: 0.5 }}
            >
              <GlassCard
                className="cursor-pointer px-6 py-5 active:scale-[0.98]"
                onClick={() => onSelect(taste)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{label.emoji}</span>
                  <div>
                    <div className="text-base font-medium text-[var(--text-primary)]">
                      {label.title}
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-tertiary)]">
                      {label.subtitle}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
