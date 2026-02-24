"use client";

import { motion } from "framer-motion";
import { GlassButton } from "@/presentation/components/ui/glass-button";
import { GlassCard } from "@/presentation/components/ui/glass-card";
import { GlassToggle } from "@/presentation/components/ui/glass-toggle";
import { BackButton } from "@/presentation/components/ui/back-button";
import {
  TASTE_LABELS,
  type TasteDirection,
} from "@/domain/value-objects/taste-direction";
import {
  DRIPPER_LABELS,
  type DripperType,
} from "@/domain/entities/equipment";

interface OptionsSelectorProps {
  tasteDirection: TasteDirection;
  dripperType: DripperType | null;
  temperature: "hot" | "iced";
  cups: 1 | 2;
  onDripperChange: (type: DripperType) => void;
  onTemperatureChange: (temp: "hot" | "iced") => void;
  onCupsChange: (cups: 1 | 2) => void;
  onConfirm: () => void;
  onBack: () => void;
}

const DRIPPER_OPTIONS: DripperType[] = ["v60", "flat", "unknown"];

export function OptionsSelector({
  tasteDirection,
  dripperType,
  temperature,
  cups,
  onDripperChange,
  onTemperatureChange,
  onCupsChange,
  onConfirm,
  onBack,
}: OptionsSelectorProps) {
  const tasteLabel = TASTE_LABELS[tasteDirection];
  const canConfirm = dripperType !== null;

  return (
    <div className="flex flex-1 flex-col px-6 py-12">
      <BackButton onClick={onBack} className="mb-6 self-start" />

      {/* Selected taste badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="glass-card inline-flex items-center gap-2 px-4 py-2">
          <span>{tasteLabel.emoji}</span>
          <span className="text-sm text-[var(--text-secondary)]">
            {tasteLabel.title}
          </span>
        </div>
      </motion.div>

      {/* Dripper selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h2 className="mb-4 text-lg font-light text-[var(--text-primary)]">
          어떤 도구를 사용하시나요?
        </h2>
        <div className="flex flex-col gap-3">
          {DRIPPER_OPTIONS.map((type) => {
            const label = DRIPPER_LABELS[type];
            const isSelected = dripperType === type;
            return (
              <GlassCard
                key={type}
                selected={isSelected}
                className="relative cursor-pointer px-5 py-4 active:scale-[0.98]"
                onClick={() => onDripperChange(type)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {label.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                      {label.description}
                    </div>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 500, damping: 25 }}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[rgba(255,255,255,0.2)]"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </motion.div>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </motion.div>

      {/* Temperature toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <GlassToggle
          options={[
            { value: "hot", label: "☕ 따뜻하게" },
            { value: "iced", label: "🧊 아이스" },
          ]}
          value={temperature}
          onChange={(v) => onTemperatureChange(v as "hot" | "iced")}
        />
      </motion.div>

      {/* Cups toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <GlassToggle
          options={[
            { value: 1, label: "👤 혼자 (1잔)" },
            { value: 2, label: "👥 둘이서 (2잔)" },
          ]}
          value={cups}
          onChange={(v) => onCupsChange(Number(v) as 1 | 2)}
        />
      </motion.div>

      {/* Confirm button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-auto pb-4"
      >
        <GlassButton
          size="full"
          onClick={onConfirm}
          disabled={!canConfirm}
        >
          {canConfirm ? "레시피 보기" : "도구를 선택해주세요"}
        </GlassButton>
      </motion.div>
    </div>
  );
}
