"use client";

import { motion } from "framer-motion";
import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import { getAromaColors } from "@/application/use-cases/get-aroma-colors";

interface AromaAuraProps {
  tasteDirection: TasteDirection;
}

const ANIMATION_CONFIGS = {
  "float-up": {
    orb1: {
      y: [0, -40, 0],
      x: [0, 15, 0],
      scale: [1, 1.2, 1],
      opacity: [0.5, 0.85, 0.5],
    },
    orb2: {
      y: [0, -25, 0],
      x: [0, -20, 0],
      scale: [0.9, 1.15, 0.9],
      opacity: [0.45, 0.8, 0.45],
    },
    orb3: {
      y: [0, -35, 0],
      x: [10, -10, 10],
      scale: [1.1, 1.25, 1.1],
      opacity: [0.4, 0.75, 0.4],
    },
  },
  circular: {
    orb1: {
      rotate: [0, 360],
      scale: [1, 1.15, 1],
      opacity: [0.5, 0.85, 0.5],
    },
    orb2: {
      rotate: [360, 0],
      scale: [0.9, 1.1, 0.9],
      opacity: [0.45, 0.8, 0.45],
    },
    orb3: {
      rotate: [0, -360],
      scale: [1.05, 1.2, 1.05],
      opacity: [0.4, 0.75, 0.4],
    },
  },
  "sink-down": {
    orb1: {
      y: [0, 40, 0],
      x: [0, -10, 0],
      scale: [1, 1.1, 1],
      opacity: [0.5, 0.8, 0.5],
    },
    orb2: {
      y: [0, 30, 0],
      x: [0, 15, 0],
      scale: [0.95, 1.08, 0.95],
      opacity: [0.45, 0.75, 0.45],
    },
    orb3: {
      y: [0, 35, 0],
      x: [-10, 10, -10],
      scale: [1, 1.12, 1],
      opacity: [0.4, 0.7, 0.4],
    },
  },
};

export function AromaAura({ tasteDirection }: AromaAuraProps) {
  const { colors, animationType } = getAromaColors(tasteDirection);
  const config = ANIMATION_CONFIGS[animationType];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Orb 1 */}
      <motion.div
        className="absolute left-1/2 top-1/3 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors[0]}80, ${colors[0]}20 60%, transparent 80%)`,
          filter: "blur(40px)",
          willChange: "transform, opacity",
        }}
        animate={config.orb1}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Orb 2 */}
      <motion.div
        className="absolute left-1/3 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors[1]}70, ${colors[1]}18 60%, transparent 80%)`,
          filter: "blur(35px)",
          willChange: "transform, opacity",
        }}
        animate={config.orb2}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Orb 3 */}
      <motion.div
        className="absolute right-1/3 top-2/3 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors[2]}65, ${colors[2]}15 60%, transparent 80%)`,
          filter: "blur(38px)",
          willChange: "transform, opacity",
        }}
        animate={config.orb3}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </div>
  );
}
