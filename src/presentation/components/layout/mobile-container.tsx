"use client";

import { cn } from "@/lib/utils";

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileContainer({ children, className }: MobileContainerProps) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#050505]">
      <div
        className={cn(
          "relative flex min-h-dvh w-full max-w-[430px] flex-col bg-background",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
