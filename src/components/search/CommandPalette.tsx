"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SearchHit {
  type: string;
  title: string;
  subtitle: string;
  href: string;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("qca:open-search", onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("qca:open-search", onCustom);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((r) => r.json())
        .then((d) => {
          if (active) setHits(Array.isArray(d.results) ? d.results : []);
        })
        .catch(() => {
          if (active) setHits([]);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 120);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [open, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Global Instant Search"
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-line-strong bg-[#0a1628] shadow-panel"
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-quantum-cyan" />
              <input
                autoFocus
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint focus:outline-none"
                placeholder="Search courses, Python, RAG, labs, mentors, guides..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                aria-label="Close search"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-line p-1 text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-3">
              {loading && hits.length === 0 ? (
                <p className="py-8 text-center text-xs text-ink-muted">Searching…</p>
              ) : hits.length === 0 ? (
                <p className="py-8 text-center text-xs text-ink-muted">
                  No results for “{query}”. Try AI, Python, Maths, Labs or Diagnostic.
                </p>
              ) : (
                <div className="space-y-1">
                  {hits.map((h) => (
                    <button
                      key={`${h.type}-${h.href}`}
                      onClick={() => {
                        setOpen(false);
                        router.push(h.href);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-navy-800/80"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <Badge tone={h.type === "Course" ? "cyan" : h.type === "Lab" ? "green" : "neutral"}>
                            {h.type}
                          </Badge>
                          <p className="truncate text-sm font-semibold text-ink">{h.title}</p>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-ink-muted">{h.subtitle}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-quantum-cyan" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line/70 px-5 py-2.5 text-[11px] text-ink-faint">
              <span>Quick jump across courses, resources, labs &amp; mentors</span>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
