import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "cyan" | "blue" | "violet" | "amber" | "green" | "rose" | "neutral";

const tones: Record<BadgeTone, string> = {
  cyan: "bg-quantum-cyan/15 text-quantum-cyan border-quantum-cyan/30",
  blue: "bg-quantum-blue/15 text-quantum-blue border-quantum-blue/35",
  violet: "bg-quantum-violet/15 text-quantum-violet border-quantum-violet/30",
  amber: "bg-quantum-amber/15 text-quantum-amber border-quantum-amber/30",
  green: "bg-quantum-green/15 text-quantum-green border-quantum-green/30",
  rose: "bg-quantum-rose/15 text-quantum-rose border-quantum-rose/30",
  neutral: "bg-navy-800 text-ink-secondary border-line",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
