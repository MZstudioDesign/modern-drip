"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassButton } from "@/presentation/components/ui/glass-button";
import { GlassCard } from "@/presentation/components/ui/glass-card";

interface CompletionScreenProps {
  onRate: (rating: "good" | "bad") => void;
  onReset: () => void;
}

export function CompletionScreen({ onRate, onReset }: CompletionScreenProps) {
  const [rated, setRated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleRate = (rating: "good" | "bad") => {
    onRate(rating);
    setRated(true);
    if (rating === "good") {
      setTimeout(() => setShowLogin(true), 600);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6">
      {/* Background brightening effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[rgba(255,255,255,0.02)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex w-full max-w-[340px] flex-col items-center gap-8"
      >
        <div className="text-center">
          <h1 className="text-2xl font-light text-[var(--text-primary)]">
            추출이 완료되었습니다.
          </h1>
          <p className="mt-3 text-sm text-[var(--text-tertiary)]">
            아래 컵으로 커피가 다 떨어지면
            <br />
            도구를 치워주세요.
          </p>
        </div>

        {!rated && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="w-full"
          >
            <GlassCard className="w-full px-6 py-6">
              <p className="mb-5 text-center text-base font-light text-[var(--text-primary)]">
                오늘 커피 맛은 어떠셨나요?
              </p>
              <div className="flex gap-3">
                <GlassButton
                  size="default"
                  className="flex-1"
                  onClick={() => handleRate("good")}
                >
                  👍 내 취향이에요
                </GlassButton>
                <GlassButton
                  size="default"
                  className="flex-1"
                  onClick={() => handleRate("bad")}
                >
                  👎 아쉬워요
                </GlassButton>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {rated && !showLogin && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-[var(--text-secondary)]"
          >
            감사합니다!
          </motion.p>
        )}

        <AnimatePresence>
          {showLogin && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <GlassCard className="w-full px-6 py-6">
                <p className="mb-5 text-center text-sm text-[var(--text-secondary)]">
                  이 레시피를 기록하고
                  <br />
                  다음에도 똑같이 내려볼까요?
                </p>
                <GlassButton size="full" className="mb-3">
                  카카오로 3초 만에 시작하기
                </GlassButton>
                <button
                  onClick={onReset}
                  className="mt-1 w-full text-center text-xs text-[var(--text-tertiary)] active:text-[var(--text-secondary)] transition-colors py-2"
                >
                  다음에 할게요
                </button>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {rated && !showLogin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <GlassButton size="default" onClick={onReset}>
              처음으로 돌아가기
            </GlassButton>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
