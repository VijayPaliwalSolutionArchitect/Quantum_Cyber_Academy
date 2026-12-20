"use client";

import React, { useState } from "react";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ReaderThemeToggle, type ReaderTheme } from "@/components/content/ReaderThemeToggle";

export function ArticleReaderShell({ content }: { content: string }) {
  const [theme, setTheme] = useState<ReaderTheme>("dark");

  return (
    <div
      data-reader-theme={theme}
      className="rounded-3xl border border-line bg-[#0d192c]/80 p-6 transition-colors duration-200 sm:p-8"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line/60 pb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">
          Study Reader Mode
        </span>
        <ReaderThemeToggle value={theme} onChange={setTheme} />
      </div>
      <MarkdownRenderer content={content} />
    </div>
  );
}
