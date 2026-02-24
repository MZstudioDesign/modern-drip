"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { GlassButton } from "@/presentation/components/ui/glass-button";
import { GlassCard } from "@/presentation/components/ui/glass-card";
import {
  EQUIPMENT_ITEMS,
  EQUIPMENT_LABELS,
  type EquipmentItem,
} from "@/domain/entities/equipment";

export default function SetupPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<EquipmentItem>>(new Set());

  const toggleItem = (item: EquipmentItem) => {
    const next = new Set(selected);
    if (item === "none") {
      next.clear();
      next.add("none");
    } else {
      next.delete("none");
      if (next.has(item)) {
        next.delete(item);
      } else {
        next.add(item);
      }
    }
    setSelected(next);
  };

  const handleComplete = () => {
    localStorage.setItem(
      "equipment-setup-complete",
      JSON.stringify(Array.from(selected))
    );
    router.push("/brew");
  };

  return (
    <div className="flex flex-1 flex-col px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-1 flex-col"
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-light leading-tight text-[var(--text-primary)]">
            환영합니다.
          </h1>
          <h2 className="mt-2 text-2xl font-light leading-tight text-[var(--text-primary)]">
            가지고 계신 도구를
            <br />
            모두 골라주세요.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-tertiary)]">
            선택한 도구에 맞춰 가장 편안한 레시피를 안내해 드릴게요
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="flex flex-1 flex-col gap-3">
          {EQUIPMENT_ITEMS.map((item, index) => {
            const label = EQUIPMENT_LABELS[item];
            const isSelected = selected.has(item);

            return (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
              >
                <GlassCard
                  selected={isSelected}
                  className="flex cursor-pointer items-center gap-4 active:scale-[0.98]"
                  onClick={() => toggleItem(item)}
                >
                  <span className="text-2xl">{label.emoji}</span>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[var(--text-primary)]">
                      {label.name}
                    </div>
                    <div className="text-xs text-[var(--text-tertiary)]">
                      {label.description}
                    </div>
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[rgba(255,255,255,0.15)]"
                    >
                      <span className="text-xs text-[var(--text-primary)]">
                        ✓
                      </span>
                    </motion.div>
                  )}
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 pb-4"
        >
          <GlassButton
            size="full"
            onClick={handleComplete}
            disabled={selected.size === 0}
            className={selected.size === 0 ? "opacity-40" : ""}
          >
            이대로 시작하기
          </GlassButton>
        </motion.div>
      </motion.div>
    </div>
  );
}
