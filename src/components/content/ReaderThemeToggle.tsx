"use client";

import React from "react";
import { Sun, Moon, Contrast } from "lucide-react";

export type ReaderTheme = "dark" | "paper" | "contrast";

export function ReaderThemeToggle({
  value,
  onChange,
}: {
  value: ReaderTheme;
  onChange: (theme: ReaderTheme) => void;
}) {
  const options: Array<{ id: ReaderTheme; label: string; icon: typeof Moon }> = [
    { id: "dark", label: "Dark", icon: Moon },
    { id: "paper", label: "Paper", icon: Sun },
    { id: "contrast", label: "High Contrast", icon: Contrast },
  ];

  return (
    <div
      className="inline-flex items-center gap-1 rounded-xl border border-line bg-navy-900/80 p-1"
      role="group"
      aria-label="Reader display theme"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
              active
                ? "bg-quantum-cyan/20 text-quantum-cyan"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
