"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { StatCounterItem } from "@/data/profile";
import { cn } from "@/lib/utils";

interface StatCounterProps {
  item: StatCounterItem;
  className?: string;
}

export function StatCounter({ item, className }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(item.value);

  useEffect(() => {
    if (!inView || prefersReduced || item.numericTarget === undefined) {
      setDisplayValue(item.value);
      return;
    }

    const target = item.numericTarget;
    const isDecimal = !Number.isInteger(target);
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted = isDecimal
        ? current.toFixed(1)
        : Math.round(current).toString();
      setDisplayValue(`${item.prefix ?? ""}${formatted}${item.suffix ?? ""}`);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(item.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReduced, item]);

  const isGold = item.accent === "gold";

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border bg-[#1c203a]/70 p-5 sm:p-6 transition-colors duration-300",
        isGold
          ? "border-white/10 hover:border-[#f2d230]/45"
          : "border-white/10 hover:border-[#6387f2]/45",
        className
      )}
    >
      <div
        className={cn(
          "text-2xl sm:text-3xl font-bold tracking-tight font-mono",
          isGold ? "text-[#f2d230]" : "text-[#6387f2]"
        )}
      >
        {displayValue}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-white">
        {item.label}
      </div>
      <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
        {item.detail}
      </p>
    </div>
  );
}
