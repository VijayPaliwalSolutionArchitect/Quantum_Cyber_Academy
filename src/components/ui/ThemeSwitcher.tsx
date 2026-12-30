"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePreferences, type QcaTheme } from "@/components/providers/PreferencesProvider";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const OPTIONS: Array<{ id: QcaTheme; label: string; dotClass: string; title: string }> = [
  {
    id: "azure",
    label: "Azure",
    dotClass: "bg-gradient-to-tr from-[#007FFF] to-[#32D6FF]",
    title: "Switch to Azure theme (Cyan / Cobalt / Violet)",
  },
  {
    id: "prism",
    label: "Prism RGB",
    dotClass: "bg-gradient-to-tr from-[#FF2E93] via-[#FFB800] to-[#00F5D4]",
    title: "Switch to Prism RGB theme (Multi-color RGB spectrum)",
  },
];

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = usePreferences();

  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className={cn(
        "inline-flex items-center rounded-xl border border-line bg-navy-850/90 p-0.5 backdrop-blur-md",
        compact ? "gap-0.5" : "gap-1"
      )}
    >
      {OPTIONS.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            title={opt.title}
            aria-pressed={active}
            onClick={() => setTheme(opt.id)}
            className={cn(
              "relative inline-flex items-center gap-1.5 rounded-[10px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-quantum-cyan",
              compact ? "px-2 py-1 text-[11px]" : "px-2.5 py-1.5 text-xs",
              active ? "text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId={compact ? "qca-theme-pill-m" : "qca-theme-pill-d"}
                transition={{ duration: 0.25, ease: QCA_EASE }}
                className={cn(
                  "absolute inset-0 -z-0 rounded-[10px] border",
                  opt.id === "prism"
                    ? "border-[#FF2E93]/50 bg-gradient-to-r from-[#FF2E93]/20 via-[#FFB800]/15 to-[#00F5D4]/20"
                    : "border-quantum-cyan/45 bg-quantum-cyan/15"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 h-2.5 w-2.5 shrink-0 rounded-full shadow-sm",
                opt.dotClass
              )}
              aria-hidden="true"
            />
            <span className="relative z-10 whitespace-nowrap">
              {compact && opt.id === "prism" ? "RGB" : opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
