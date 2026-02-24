"use client";

import { motion } from "framer-motion";

interface NoLookTouchAreaProps {
  onTap: () => void;
  hint?: string;
  children: React.ReactNode;
}

export function NoLookTouchArea({ onTap, hint, children }: NoLookTouchAreaProps) {
  return (
    <motion.div
      className="flex flex-1 cursor-pointer flex-col items-center justify-center px-6"
      onClick={onTap}
      whileTap={{ scale: 0.99, opacity: 0.9 }}
      transition={{ duration: 0.1 }}
    >
      {children}
      {hint && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
          className="mt-10 text-sm text-[var(--text-tertiary)]"
        >
          {hint}
        </motion.p>
      )}
    </motion.div>
  );
}
