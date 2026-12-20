"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MockQ {
  topic: string;
  prompt: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

export function MockExamClient({
  examId,
  title,
  boardName,
  durationMins,
  questions,
}: {
  examId: string;
  title: string;
  boardName: string;
  durationMins: number;
  questions: MockQ[];
}) {
  const [answers, setAnswers] = useState<number[]>(questions.map(() => -1));
  const [result, setResult] = useState<{
    scorePct: number;
    indicativeBand: string;
    breakdown: Array<{ topic: string; correct: boolean; explanation: string }>;
  } | null>(null);

  const submit = async () => {
    const res = await fetch("/api/mock-exams/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mockExamId: examId, answers }),
    });
    const data = await res.json();
    if (res.ok) setResult(data);
  };

  return (
    <div className="qca-feature space-y-6 p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <Badge tone="blue" className="mb-2">{boardName}</Badge>
          <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-navy-900 px-3 py-1.5 text-xs text-quantum-cyan">
          <Clock className="h-3.5 w-3.5" /> {durationMins} min paper
        </span>
      </div>

      <div className="space-y-4">
        {questions.map((q, qi) => (
          <div key={q.prompt} className="rounded-2xl border border-line bg-navy-900/65 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">{q.topic}</p>
            <p className="mt-1 text-sm font-bold text-ink">{qi + 1}. {q.prompt}</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {q.options.map((opt, oi) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    const next = [...answers];
                    next[qi] = oi;
                    setAnswers(next);
                  }}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    answers[qi] === oi
                      ? "border-quantum-cyan bg-quantum-cyan/15 text-ink"
                      : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {result && (
              <p className="mt-3 flex items-center gap-2 text-xs text-ink-secondary">
                {result.breakdown[qi]?.correct ? (
                  <CheckCircle2 className="h-4 w-4 text-quantum-green" />
                ) : (
                  <XCircle className="h-4 w-4 text-quantum-rose" />
                )}
                {result.breakdown[qi]?.explanation}
              </p>
            )}
          </div>
        ))}
      </div>

      {result ? (
        <div className="rounded-2xl border border-quantum-cyan/40 bg-quantum-cyan/10 p-5">
          <p className="font-display text-2xl font-extrabold text-quantum-cyan">{result.scorePct}%</p>
          <p className="text-sm font-bold text-ink">{result.indicativeBand}</p>
          <p className="mt-1 text-[11px] text-ink-muted">
            Indicative practice estimate only — not an official examination-board grade.
          </p>
        </div>
      ) : (
        <Button variant="primary" size="lg" onClick={submit}>Submit Mock Paper</Button>
      )}
    </div>
  );
}
