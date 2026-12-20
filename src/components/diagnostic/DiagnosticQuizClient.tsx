"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { DIAGNOSTIC_TRACKS, type DiagnosticTrack } from "@/lib/diagnostics";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { QCA_EASE, SpotlightCard } from "@/components/motion/MotionPrimitives";

export function DiagnosticQuizClient() {
  const [track, setTrack] = useState<DiagnosticTrack | null>(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);
  const [email, setEmail] = useState("");

  const startTrack = (t: DiagnosticTrack) => {
    setTrack(t);
    setIdx(0);
    setAnswers([]);
    setFinished(false);
    setSaved(false);
  };

  const selectOption = (optionIdx: number) => {
    if (!track) return;
    const next = [...answers];
    next[idx] = optionIdx;
    setAnswers(next);

    if (idx + 1 < track.questions.length) {
      setTimeout(() => setIdx((v) => v + 1), 220);
    } else {
      const correctCount = track.questions.filter(
        (q, qi) => next[qi] === q.correctIdx
      ).length;
      const scorePct = Math.round((correctCount / track.questions.length) * 100);
      const levelLabel =
        scorePct >= 85
          ? "Strong"
          : scorePct >= 60
          ? "Intermediate"
          : scorePct >= 35
          ? "Developing"
          : "Foundation";
      const weakAreas = track.questions
        .filter((q, qi) => next[qi] !== q.correctIdx)
        .map((q) => q.topic);

      setFinished(true);
      // Save anonymous result cleanly (no email required)
      fetch("/api/diagnostic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectArea: track.id,
          scorePct,
          levelLabel,
          weakAreas,
          recommendedSlugs: track.recommendedSlugs,
        }),
      }).catch(() => {});
    }
  };

  const reset = () => {
    setTrack(null);
    setIdx(0);
    setAnswers([]);
    setFinished(false);
    setSaved(false);
  };

  if (!track) {
    return (
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DIAGNOSTIC_TRACKS.map((t) => (
          <button key={t.id} onClick={() => startTrack(t)} className="text-left">
            <SpotlightCard className="flex h-full flex-col p-6">
              <Badge tone="cyan" className="mb-3 w-fit">
                {t.questions.length} questions · ~2 min
              </Badge>
              <h2 className="font-display text-xl font-bold text-ink">{t.title}</h2>
              <p className="mt-2 text-sm text-ink-muted">{t.subtitle}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-quantum-cyan">
                Start readiness check <ArrowRight className="h-4 w-4" />
              </span>
            </SpotlightCard>
          </button>
        ))}
      </div>
    );
  }

  const currentQ = track.questions[idx];
  const correctCount = track.questions.filter((q, qi) => answers[qi] === q.correctIdx).length;
  const scorePct = Math.round((correctCount / track.questions.length) * 100);
  const levelLabel =
    scorePct >= 85
      ? "Strong Readiness"
      : scorePct >= 60
      ? "Intermediate"
      : scorePct >= 35
      ? "Developing Foundations"
      : "Starting Foundations";
  const weakAreas = track.questions
    .filter((q, qi) => answers[qi] !== q.correctIdx)
    .map((q) => q.topic);

  const saveEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    await fetch("/api/diagnostic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subjectArea: track.id,
        scorePct,
        levelLabel,
        weakAreas,
        recommendedSlugs: track.recommendedSlugs,
        email,
      }),
    });
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Badge tone="cyan">{track.title}</Badge>
        <button onClick={reset} className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink">
          <RotateCcw className="h-3.5 w-3.5" />
          Choose another subject
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!finished ? (
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: QCA_EASE }}
            className="qca-feature"
          >
            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between text-xs text-ink-muted">
                <span>Question {idx + 1} of {track.questions.length} · Topic: {currentQ.topic}</span>
                <span>{Math.round(((idx + 1) / track.questions.length) * 100)}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-navy-800">
                <motion.div
                  initial={{ width: `${(idx / track.questions.length) * 100}%` }}
                  animate={{ width: `${((idx + 1) / track.questions.length) * 100}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-quantum-cyan to-quantum-violet"
                />
              </div>
            </div>

            <h2 className="font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
              {currentQ.prompt}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, oi) => (
                <button
                  key={opt}
                  onClick={() => selectOption(oi)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition ${
                    answers[idx] === oi
                      ? "border-quantum-cyan bg-quantum-cyan/15 text-ink"
                      : "border-line bg-navy-900/65 text-ink-secondary hover:border-quantum-cyan/50 hover:text-ink"
                  }`}
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-line bg-navy-850 font-mono text-xs font-bold text-quantum-cyan">
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="qca-feature grid items-center gap-6 sm:grid-cols-12">
              <div className="flex flex-col items-center justify-center sm:col-span-4">
                <div className="relative grid h-32 w-32 place-items-center rounded-full border-4 border-quantum-cyan/30 bg-navy-900/80 shadow-glow">
                  <div className="text-center">
                    <p className="font-display text-3xl font-extrabold text-quantum-cyan">{scorePct}%</p>
                    <p className="text-[10px] uppercase tracking-wider text-ink-muted">
                      {correctCount}/{track.questions.length} correct
                    </p>
                  </div>
                </div>
              </div>
              <div className="sm:col-span-8">
                <Badge tone="green" className="mb-2">
                  <Sparkles className="h-3 w-3" />
                  {levelLabel}
                </Badge>
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  Your personalised starting path
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">
                  {weakAreas.length === 0
                    ? "Strong conceptual grasp across every checked topic! You're ready for project-driven or advanced work."
                    : `Recommended topics to strengthen first: ${Array.from(new Set(weakAreas)).join(", ")}.`}
                </p>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                    <p className="text-ink-faint">Recommended Track</p>
                    <p className="mt-0.5 font-bold text-ink">
                      {scorePct >= 75 ? "Accelerated Build" : "Concept-First Foundations"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                    <p className="text-ink-faint">Est. Weekly Pace</p>
                    <p className="mt-0.5 font-bold text-quantum-cyan">
                      {scorePct >= 75 ? "4–6 hrs / week" : "3–4 hrs / week"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                    <p className="text-ink-faint">Next Step</p>
                    <p className="mt-0.5 font-bold text-quantum-green">
                      {scorePct >= 75 ? "Project & Capstone" : "Core Modules + 1:1"}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {track.recommendedSlugs.slice(0, 2).map((slug) => (
                    <Link key={slug} href={`/courses/${slug}`} className={buttonClasses("primary", "sm")}>
                      Explore Recommended Course →
                    </Link>
                  ))}
                  <Link href="/contact" className={buttonClasses("secondary", "sm")}>
                    Book Free Discovery Call
                  </Link>
                  <Link href="/labs" className={buttonClasses("ghost", "sm", "text-quantum-cyan")}>
                    Try Interactive Lab →
                  </Link>
                </div>
              </div>
            </div>

            {/* Answer Explanations */}
            <div className="qca-card space-y-4">
              <h3 className="font-display text-lg font-bold text-ink">Answer Breakdown</h3>
              {track.questions.map((q, qi) => {
                const ok = answers[qi] === q.correctIdx;
                return (
                  <div key={q.id} className="rounded-xl border border-line/70 bg-navy-900/60 p-4">
                    <div className="flex items-start gap-2.5">
                      {ok ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-quantum-rose" />
                      )}
                      <div>
                        <p className="text-sm font-semibold text-ink">{q.prompt}</p>
                        <p className="mt-1 text-xs text-ink-muted">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional non-gated email save */}
            <div className="qca-card">
              <p className="text-sm font-bold text-ink">Optional: Save this result with your email</p>
              <p className="mt-1 text-xs text-ink-muted">
                No email was required to see your results — enter one only if you&apos;d like a mentor to follow up.
              </p>
              {saved ? (
                <p className="mt-3 text-xs font-semibold text-quantum-green">✓ Result saved with your email.</p>
              ) : (
                <form onSubmit={saveEmail} className="mt-3 flex flex-wrap gap-2.5">
                  <input
                    type="email"
                    className="qca-input max-w-xs"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button type="submit" variant="secondary" size="md">Save</Button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
