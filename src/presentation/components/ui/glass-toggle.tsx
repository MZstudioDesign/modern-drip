"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useRipple } from "@/presentation/hooks/use-ripple";

interface GlassToggleOption {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
}

interface GlassToggleProps {
  options: GlassToggleOption[];
  value: string | number;
  onChange: (value: string | number) => void;
  className?: string;
}

function GlassToggleButton({
  option,
  isSelected,
  onClick,
}: {
  option: GlassToggleOption;
  isSelected: boolean;
  onClick: () => void;
}) {
  const { ripples, onPointerDown } = useRipple();

  return (
    <button
      onClick={onClick}
      onPointerDown={onPointerDown}
      className={cn(
        "relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
        isSelected
          ? "bg-[rgba(255,255,255,0.14)] text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_0_12px_rgba(255,255,255,0.05)]"
          : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
      )}
    >
      {option.icon}
      {option.label}
      {ripples}
    </button>
  );
}

function GlassToggle({
  options,
  value,
  onChange,
  className,
}: GlassToggleProps) {
  return (
    <div
      className={cn(
        "glass-card flex gap-1 p-1",
        className
      )}
    >
      {options.map((option) => {
        const isSelected = String(value) === String(option.value);
        return (
          <GlassToggleButton
            key={String(option.value)}
            option={option}
            isSelected={isSelected}
            onClick={() => onChange(option.value)}
          />
        );
      })}
    </div>
  );
}

export { GlassToggle };
export type { GlassToggleOption };
