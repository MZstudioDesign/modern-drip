"use client";

import { motion } from "framer-motion";
import type { TasteDirection } from "@/domain/value-objects/taste-direction";
import { getMagazineLines } from "@/application/use-cases/generate-magazine-text";

interface MagazineTextProps {
  tasteDirection: TasteDirection;
}

export function MagazineText({ tasteDirection }: MagazineTextProps) {
  const lines = getMagazineLines(tasteDirection);

  return (
    <div className="flex flex-col items-center gap-6 px-8">
      {lines.map((line, index) => (
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.5,
            delay: 2 + index * 3,
            ease: "easeOut",
          }}
          className="whitespace-pre-line text-center text-sm leading-relaxed font-light text-[var(--text-secondary)]"
        >
          {line}
        </motion.p>
      ))}
    </div>
  );
}
