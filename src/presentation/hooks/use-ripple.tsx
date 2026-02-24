"use client";

import { useState, useCallback, type ReactNode, type PointerEvent } from "react";

interface RippleData {
  id: number;
  x: number;
  y: number;
  size: number;
}

let rippleId = 0;

export function useRipple() {
  const [rippleList, setRippleList] = useState<RippleData[]>([]);

  const onPointerDown = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const size = Math.max(rect.width, rect.height) * 2;

      const id = ++rippleId;
      setRippleList((prev) => [...prev, { id, x, y, size }]);

      setTimeout(() => {
        setRippleList((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    },
    []
  );

  const ripples: ReactNode = rippleList.map((r) => (
    <span
      key={r.id}
      className="ripple-effect"
      style={{
        left: r.x - r.size / 2,
        top: r.y - r.size / 2,
        width: r.size,
        height: r.size,
      }}
    />
  ));

  return { ripples, onPointerDown };
}
