"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  HelpCircle,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

export interface PracticeItemDTO {
  id: string;
  code: string;
  skillCode: string;
  skillTitle: string;
  itemType: string;
  difficulty: number;
  prompt: string;
  options: string[];
  hints: string[];
  exposureCount: number;
  exposureCap: number;
}

export interface SkillNodeDTO {
  code: string;
  title: string;
  subjectSlug: string;
  boardCode: string;
  bloomLevel: string;
  difficulty: number;
  mastery: number;
}

export interface SkillEdgeDTO {
  fromCode: string;
  toCode: string;
}

interface Props {
  initialItems: PracticeItemDTO[];
  initialNodes: SkillNodeDTO[];
  edges: SkillEdgeDTO[];
  acyclic: boolean;
  isSignedIn: boolean;
}

export function AdaptivePracticeClient({
  initialItems,
  initialNodes,
  edges,
  acyclic,
  isSignedIn,
}: Props) {
  const [nodes, setNodes] = useState<SkillNodeDTO[]>(initialNodes);
  const [skillFilter, setSkillFilter] = useState<string>("ALL");
  const [index, setIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [multiSelected, setMultiSelected] = useState<number[]>([]);
  const [textVal, setTextVal] = useState("");
  const [hintsShown, setHintsShown] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    correct: boolean;
    workedSteps: string;
    masteryAfter: number | null;
    skillCode: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const base =
      skillFilter === "ALL"
        ? initialItems
        : initialItems.filter((i) => i.skillCode === skillFilter);
    return base.length > 0 ? base : initialItems;
  }, [initialItems, skillFilter]);

  const current = filtered[index % Math.max(1, filtered.length)];

  function resetAnswer() {
    setSelectedIdx(null);
    setMultiSelected([]);
    setTextVal("");
    setHintsShown(0);
    setResult(null);
    setError(null);
  }

  function handleNext() {
    setIndex((i) => (i + 1) % Math.max(1, filtered.length));
    resetAnswer();
  }

  async function handleSubmit() {
    if (!current) return;
    setError(null);

    let response: number | string | number[] = "";
    if (current.itemType === "MCQ") {
      if (selectedIdx === null) {
        setError("Select an option before checking.");
        return;
      }
      response = selectedIdx;
    } else if (current.itemType === "MULTI_SELECT") {
      if (multiSelected.length === 0) {
        setError("Select at least one option.");
        return;
      }
      response = multiSelected;
    } else if (current.itemType === "NUMERIC") {
      if (!textVal.trim() || Number.isNaN(Number(textVal))) {
        setError("Enter a valid numeric answer.");
        return;
      }
      response = Number(textVal);
    } else {
      if (!textVal.trim()) {
        setError("Type your answer before checking.");
        return;
      }
      response = textVal.trim();
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/v3/practice/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: current.id, response }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not grade submission.");
      } else {
        setResult({
          correct: Boolean(data.correct),
          workedSteps: data.workedSteps || "",
          masteryAfter: typeof data.masteryAfter === "number" ? data.masteryAfter : null,
          skillCode: data.skillCode,
        });
        if (typeof data.masteryAfter === "number") {
          setNodes((prev) =>
            prev.map((n) =>
              n.code === data.skillCode ? { ...n, mastery: data.masteryAfter } : n
            )
          );
        }
      }
    } catch {
      setError("Network error while checking answer.");
    } finally {
      setSubmitting(false);
    }
  }

  function toggleMulti(i: number) {
    setMultiSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  const nodeMasteryMap = new Map(nodes.map((n) => [n.code, n.mastery]));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Practice Runner */}
      <div className="space-y-6 lg:col-span-8">
        <div className="qca-card flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="cyan">LRN-01..04 · ASM-01</Badge>
            <Badge tone={acyclic ? "green" : "rose"}>
              {acyclic ? "Skill DAG Acyclic" : "Cycle Detected"}
            </Badge>
            {!isSignedIn && (
              <Badge tone="amber">Guest Mode (sign in to persist BKT mastery)</Badge>
            )}
          </div>
          <select
            value={skillFilter}
            onChange={(e) => {
              setSkillFilter(e.target.value);
              setIndex(0);
              resetAnswer();
            }}
            aria-label="Filter by skill node"
            className="rounded-lg border border-line bg-navy-900 px-3 py-1.5 text-xs text-ink-secondary focus:border-quantum-cyan focus:outline-none"
          >
            <option value="ALL">All Skill Nodes ({initialItems.length})</option>
            {nodes.map((n) => (
              <option key={n.code} value={n.code}>
                {n.title} ({Math.round(n.mastery * 100)}%)
              </option>
            ))}
          </select>
        </div>

        {current ? (
          <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: QCA_EASE }}
            className="qca-card p-6 sm:p-8"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-quantum-cyan">{current.code}</span>
                <span>·</span>
                <span className="rounded bg-navy-800 px-2 py-0.5 text-ink-secondary">
                  {current.itemType.replace("_", " ")}
                </span>
                <span>·</span>
                <span>Difficulty {Math.round(current.difficulty * 100)}%</span>
              </div>
              <span>
                Exposure {current.exposureCount}/{current.exposureCap}
              </span>
            </div>

            <p className="mb-2 text-xs uppercase tracking-wider text-ink-muted">
              {current.skillTitle} · Current BKT Mastery:{" "}
              <span className="font-semibold text-quantum-cyan">
                {Math.round((nodeMasteryMap.get(current.skillCode) ?? 0.25) * 100)}%
              </span>
            </p>

            <h2 className="mb-6 font-display text-xl font-semibold text-ink sm:text-2xl">
              {current.prompt}
            </h2>

            {current.itemType === "MCQ" && (
              <div className="space-y-2.5">
                {current.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    disabled={Boolean(result)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${
                      selectedIdx === idx
                        ? "border-quantum-cyan bg-quantum-cyan/10 text-ink"
                        : "border-line bg-navy-900/70 text-ink-secondary hover:border-line-strong"
                    }`}
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-semibold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            )}

            {current.itemType === "MULTI_SELECT" && (
              <div className="space-y-2.5">
                <p className="text-xs text-ink-muted">Select all options that apply:</p>
                {current.options.map((opt, idx) => {
                  const checked = multiSelected.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleMulti(idx)}
                      disabled={Boolean(result)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${
                        checked
                          ? "border-quantum-cyan bg-quantum-cyan/10 text-ink"
                          : "border-line bg-navy-900/70 text-ink-secondary hover:border-line-strong"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[10px] ${
                          checked
                            ? "border-quantum-cyan bg-quantum-cyan text-navy-950"
                            : "border-line-strong"
                        }`}
                      >
                        {checked ? "✓" : ""}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {(current.itemType === "NUMERIC" || current.itemType === "FILL_BLANK") && (
              <div className="space-y-2">
                <label className="block text-xs text-ink-muted" htmlFor="practice-input">
                  {current.itemType === "NUMERIC"
                    ? "Enter your numeric value (tolerance-checked server-side):"
                    : "Type the exact term or phrase:"}
                </label>
                <input
                  id="practice-input"
                  type={current.itemType === "NUMERIC" ? "number" : "text"}
                  step="any"
                  value={textVal}
                  onChange={(e) => setTextVal(e.target.value)}
                  disabled={Boolean(result)}
                  placeholder={current.itemType === "NUMERIC" ? "e.g. 4" : "Type your answer..."}
                  className="w-full max-w-md rounded-xl border border-line bg-navy-900 px-4 py-3 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
                />
              </div>
            )}

            {current.hints.length > 0 && (
              <div className="mt-6 space-y-2">
                {current.hints.slice(0, hintsShown).map((hint, hi) => (
                  <div
                    key={hi}
                    className="rounded-xl border border-quantum-amber/30 bg-quantum-amber/10 p-3 text-xs text-ink-secondary"
                  >
                    <strong className="text-quantum-amber">Hint {hi + 1}:</strong> {hint}
                  </div>
                ))}
                {hintsShown < current.hints.length && !result && (
                  <button
                    type="button"
                    onClick={() => setHintsShown((h) => h + 1)}
                    className="inline-flex items-center gap-1.5 text-xs text-quantum-amber hover:underline"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Reveal hint {hintsShown + 1} of {current.hints.length} (before checking answer)
                  </button>
                )}
              </div>
            )}

            {error && (
              <p className="mt-4 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 p-3 text-xs text-quantum-rose">
                {error}
              </p>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.25, ease: QCA_EASE }}
                className={`mt-6 rounded-2xl border p-5 ${
                  result.correct
                    ? "border-quantum-green/40 bg-quantum-green/10"
                    : "border-quantum-rose/40 bg-quantum-rose/10"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  {result.correct ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-quantum-green" />
                      <span className="text-quantum-green">Correct! Reasoning verified.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-quantum-rose" />
                      <span className="text-quantum-rose">
                        Not quite yet — review the worked steps.
                      </span>
                    </>
                  )}
                </div>
                {result.workedSteps && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    <strong className="text-ink">Worked Steps:</strong> {result.workedSteps}
                  </p>
                )}
                {result.masteryAfter !== null && (
                  <p className="mt-3 text-xs text-quantum-cyan">
                    Updated Bayesian Mastery P(L) for {result.skillCode}:{" "}
                    <strong>{Math.round(result.masteryAfter * 100)}%</strong>
                  </p>
                )}
              </motion.div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!result ? (
                <Button variant="primary" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? "Checking…" : "Check Answer"}
                  <Sparkles className="h-4 w-4" />
                </Button>
              ) : (
                <Button variant="primary" onClick={handleNext}>
                  Next Adaptive Item
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              <Button variant="secondary" onClick={handleNext}>
                <RefreshCw className="h-4 w-4" />
                Skip Item
              </Button>
              {!isSignedIn && (
                <Link href="/login" className="text-xs text-quantum-cyan hover:underline">
                  Sign in to save mastery history
                </Link>
              )}
            </div>
          </motion.div>
          </AnimatePresence>
        ) : (
          <div className="qca-card p-8 text-center text-sm text-ink-muted">
            No active question-bank items found.
          </div>
        )}
      </div>

      {/* Sidebar: Skill Graph & BKT Mastery */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="qca-card p-5">
          <div className="mb-3 flex items-center gap-2">
            <Brain className="h-5 w-5 text-quantum-cyan" />
            <h3 className="font-display text-base font-semibold text-ink">
              Bayesian Mastery Map
            </h3>
          </div>
          <p className="mb-4 text-xs text-ink-muted">
            Skill nodes track P(L) using Bayesian Knowledge Tracing (BKT). Color + percentage +
            table text keep progress accessible without relying on colour alone.
          </p>
          <div className="space-y-3">
            {nodes.map((n) => {
              const pct = Math.round(n.mastery * 100);
              const band = pct >= 80 ? "Strong" : pct >= 50 ? "Developing" : "Foundation";
              return (
                <button
                  key={n.code}
                  type="button"
                  onClick={() => {
                    setSkillFilter(n.code);
                    setIndex(0);
                    resetAnswer();
                  }}
                  className={`block w-full rounded-xl border p-3 text-left transition ${
                    skillFilter === n.code
                      ? "border-quantum-cyan bg-quantum-cyan/10"
                      : "border-line bg-navy-900/70 hover:border-line-strong"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-ink">{n.title}</span>
                    <span className="font-mono text-quantum-cyan">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-navy-800">
                    <motion.div
                      animate={{ scaleX: Math.max(0.02, pct / 100) }}
                      transition={{ duration: 0.45, ease: QCA_EASE }}
                      className={`h-full w-full origin-left rounded-full will-change-transform ${
                        pct >= 80
                          ? "bg-quantum-green"
                          : pct >= 50
                          ? "bg-quantum-cyan"
                          : "bg-quantum-violet"
                      }`}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-ink-muted">
                    <span>
                      {n.bloomLevel} · {n.boardCode}
                    </span>
                    <span>{band}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="qca-card p-5">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
            <Layers className="h-4 w-4 text-quantum-violet" />
            Prerequisite Edges ({edges.length})
          </div>
          <ul className="space-y-1.5 font-mono text-[11px] text-ink-muted">
            {edges.map((e, i) => (
              <li key={i} className="truncate">
                {e.fromCode} <span className="text-quantum-cyan">→</span> {e.toCode}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[11px] text-ink-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-quantum-green" />
            <span>[LIVE LOCAL] Graded server-side · No client answer leakage</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
