"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlassButton } from "@/presentation/components/ui/glass-button";

export default function IntroPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStart = () => {
    const setupDone = localStorage.getItem("equipment-setup-complete");
    if (setupDone) {
      router.push("/brew");
    } else {
      router.push("/setup");
    }
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center gap-12"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="text-4xl font-extralight tracking-[-0.04em] text-[var(--text-primary)]">
            Modern Drip
          </div>
          <div className="text-sm font-light text-[var(--text-tertiary)]">
            모던 드립
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-[280px] text-center text-base leading-relaxed font-light text-[var(--text-secondary)]"
        >
          가지고 계신 원두를
          <br />
          가장 맛있게 내릴 수 있도록
          <br />
          도와드릴게요.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <GlassButton size="lg" onClick={handleStart}>
            시작하기
          </GlassButton>
        </motion.div>
      </motion.div>
    </div>
  );
}
