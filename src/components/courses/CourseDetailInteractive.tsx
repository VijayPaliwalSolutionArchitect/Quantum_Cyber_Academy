"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, PlayCircle, CheckCircle2, FileQuestion, Lock, Clock, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";

interface LessonItem {
  id: string;
  title: string;
  durationMins: number;
  summary: string;
  isFreePreview: boolean;
  contentMd: string;
  lessonType: string;
}

interface ModuleItem {
  id: string;
  title: string;
  summary: string;
  lessons: LessonItem[];
  quizCount: number;
}

export function CurriculumAccordion({ modules }: { modules: ModuleItem[] }) {
  const [openMod, setOpenMod] = useState<string | null>(modules[0]?.id ?? null);
  const [previewLesson, setPreviewLesson] = useState<LessonItem | null>(null);

  return (
    <>
      <div className="space-y-3">
        {modules.map((mod) => {
          const isOpen = openMod === mod.id;
          return (
            <div
              key={mod.id}
              className="overflow-hidden rounded-2xl border border-line bg-navy-850/80"
            >
              <button
                onClick={() => setOpenMod(isOpen ? null : mod.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-navy-800/50"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-ink">{mod.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-muted">{mod.summary}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden text-xs text-ink-faint sm:inline">
                    {mod.lessons.length} lessons{mod.quizCount > 0 ? ` · ${mod.quizCount} quiz` : ""}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-quantum-cyan transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: QCA_EASE }}
                    className="overflow-hidden border-t border-line/60"
                  >
                    <div className="divide-y divide-line/50">
                      {mod.lessons.map((l) => (
                        <div
                          key={l.id}
                          className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                        >
                          <div className="flex items-start gap-3">
                            {l.isFreePreview ? (
                              <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-quantum-cyan" />
                            ) : (
                              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
                            )}
                            <div>
                              <p className="font-medium text-ink">{l.title}</p>
                              <p className="text-xs text-ink-muted">{l.summary}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 text-xs text-ink-faint">
                              <Clock className="h-3 w-3" />
                              {l.durationMins}m
                            </span>
                            {l.isFreePreview && (
                              <button
                                onClick={() => setPreviewLesson(l)}
                                className="rounded-lg border border-quantum-cyan/40 bg-quantum-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-quantum-cyan hover:bg-quantum-cyan/20"
                              >
                                Free Preview
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      {mod.quizCount > 0 && (
                        <div className="flex items-center gap-2.5 bg-navy-900/50 px-5 py-3 text-xs text-quantum-violet">
                          <FileQuestion className="h-4 w-4" />
                          Includes auto-graded module check quiz
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Free Preview Lesson Modal */}
      <AnimatePresence>
        {previewLesson && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setPreviewLesson(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line-strong bg-[#0b1628] p-6 sm:p-8 shadow-panel"
            >
              <div className="mb-4 flex items-start justify-between gap-4 border-b border-line pb-4">
                <div>
                  <Badge tone="cyan" className="mb-2">Free Lesson Preview</Badge>
                  <h3 className="font-display text-2xl font-bold text-ink">{previewLesson.title}</h3>
                  <p className="mt-1 text-xs text-ink-muted">{previewLesson.summary}</p>
                </div>
                <button
                  onClick={() => setPreviewLesson(null)}
                  className="rounded-lg border border-line px-3 py-1 text-xs text-ink-muted hover:text-ink"
                >
                  Close
                </button>
              </div>
              <MarkdownRenderer content={previewLesson.contentMd} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function WaitlistForm({ courseId, courseTitle }: { courseId: string; courseTitle: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, email, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setState("error");
        setMsg(data.error || "Could not join waitlist.");
        return;
      }
      setState("done");
      setMsg(data.message || "Joined waitlist!");
    } catch {
      setState("error");
      setMsg("Network error. Please retry.");
    }
  };

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-quantum-green/40 bg-quantum-green/10 p-4 text-xs text-quantum-green">
        <p className="flex items-center gap-2 font-bold">
          <CheckCircle2 className="h-4 w-4" />
          Waitlist confirmed
        </p>
        <p className="mt-1 text-ink-secondary">{msg}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <p className="text-xs text-ink-muted">
        Get notified when <strong className="text-ink">{courseTitle}</strong> opens for enrolment.
      </p>
      <input
        className="qca-input"
        placeholder="Your name (optional)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        required
        className="qca-input"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {state === "error" && <p className="text-xs text-quantum-rose">{msg}</p>}
      <Button type="submit" variant="primary" className="w-full" disabled={state === "busy"}>
        <Send className="h-4 w-4" />
        {state === "busy" ? "Joining..." : "Join Waitlist"}
      </Button>
    </form>
  );
}
