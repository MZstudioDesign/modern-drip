"use client";

import { motion } from "framer-motion";
import { useRipple } from "@/presentation/hooks/use-ripple";

interface BackButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export function BackButton({ onClick, label = "이전", className = "" }: BackButtonProps) {
  const { ripples, onPointerDown } = useRipple();

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClick}
      onPointerDown={onPointerDown}
      className={`relative overflow-hidden flex items-center gap-1 text-sm text-[var(--text-tertiary)] active:text-[var(--text-secondary)] transition-colors ${className}`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      {label}
      {ripples}
    </motion.button>
  );
}
