"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useRipple } from "@/presentation/hooks/use-ripple";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, selected, onClick, ...props }, ref) => {
    const { ripples, onPointerDown } = useRipple();
    const isClickable = !!onClick;

    return (
      <div
        ref={ref}
        className={cn(
          "glass-card relative overflow-hidden p-4 transition-all duration-300",
          selected
            ? "border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.12)] shadow-[0_0_24px_rgba(255,255,255,0.08),inset_0_1px_0_rgba(255,255,255,0.15)]"
            : "hover:bg-[rgba(255,255,255,0.06)]",
          className
        )}
        onClick={onClick}
        onPointerDown={isClickable ? onPointerDown : undefined}
        {...props}
      >
        {children}
        {selected && (
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[rgba(255,255,255,0.15)]" />
        )}
        {isClickable && ripples}
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";

export { GlassCard };
