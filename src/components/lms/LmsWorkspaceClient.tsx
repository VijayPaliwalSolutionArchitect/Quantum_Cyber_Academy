"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  FileQuestion,
  FileText,
  Play,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";

export interface LmsLesson {
  id: string;
  title: string;
  durationMins: number;
  summary: string;
  contentMd: string;
  videoRef: string | null;
  transcript: string | null;
  completed: boolean;
}

export interface LmsQuiz {
  id: string;
  title: string;
  passPercent: number;
  questions: Array<{
    id: string;
    prompt: string;
    options: string[];
  }>;
}

export interface LmsModule {
  id: string;
  title: string;
  lessons: LmsLesson[];
  quizzes: LmsQuiz[];
}

export function LmsWorkspaceClient({
  courseId,
  courseTitle,
  modules,
  resources,
  initialProgressPct,
  initialLessonId,
  initialCertCode,
}: {
  courseId: string;
  courseTitle: string;
  modules: LmsModule[];
  resources: Array<{ id: string; title: string; resourceType: string; description: string; url: string }>;
  initialProgressPct: number;
  initialLessonId?: string | null;
  initialCertCode?: string | null;
}) {
  const flatLessons = modules.flatMap((m) => m.lessons);
  const startLesson =
    flatLessons.find((l) => l.id === initialLessonId) ?? flatLessons[0] ?? null;

  const [completedIds, setCompletedIds] = useState<Set<string>>(
    new Set(flatLessons.filter((l) => l.completed).map((l) => l.id))
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(startLesson?.id ?? null);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [progressPct, setProgressPct] = useState(initialProgressPct);
  const [certCode, setCertCode] = useState<string | null>(initialCertCode ?? null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [saving, setSaving] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{
    scorePct: number;
    passed: boolean;
    breakdown: Array<{ questionId: string; correct: boolean; explanation: string }>;
  } | null>(null);

  const activeLesson = flatLessons.find((l) => l.id === activeLessonId) ?? null;
  const activeQuiz = modules.flatMap((m) => m.quizzes).find((q) => q.id === activeQuizId) ?? null;
  const activeLessonIdx = activeLesson ? flatLessons.findIndex((l) => l.id === activeLesson.id) : -1;

  const selectLesson = (id: string) => {
    setActiveQuizId(null);
    setQuizResult(null);
    setActiveLessonId(id);
    fetch("/api/learn/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, lessonId: id }),
    }).catch(() => {});
  };

  const toggleComplete = async (lessonId: string, nextVal: boolean) => {
    setSaving(true);
    const res = await fetch("/api/learn/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, lessonId, completed: nextVal }),
    });
    const data = await res.json();
    setSaving(false);
    if (res.ok) {
      const nextSet = new Set(completedIds);
      if (nextVal) nextSet.add(lessonId);
      else nextSet.delete(lessonId);
      setCompletedIds(nextSet);
      setProgressPct(data.progressPct);
      if (data.certificateCode) setCertCode(data.certificateCode);
    }
  };

  const submitQuiz = async () => {
    if (!activeQuiz) return;
    const answers = activeQuiz.questions.map((q) => quizAnswers[q.id] ?? 0);
    const res = await fetch("/api/learn/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: activeQuiz.id, answers }),
    });
    const data = await res.json();
    if (res.ok) setQuizResult(data);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Curriculum Sidebar */}
      <aside className="lg:col-span-4 xl:col-span-3">
        <div className="sticky top-24 qca-card max-h-[82vh] overflow-y-auto p-4">
          <Link href="/dashboard" className="mb-3 inline-flex items-center gap-1 text-xs text-quantum-cyan hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Dashboard
          </Link>
          <h2 className="font-display text-sm font-bold text-ink">{courseTitle}</h2>
          <div className="mt-2.5 flex items-center justify-between text-[11px] text-ink-muted">
            <span>Progress</span>
            <span className="font-bold text-quantum-cyan">{progressPct}%</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-navy-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-quantum-cyan to-quantum-violet transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {certCode && (
            <Link
              href={`/certificates/${certCode}`}
              className="mt-3 flex items-center gap-2 rounded-xl border border-quantum-amber/40 bg-quantum-amber/10 px-3 py-2 text-xs font-bold text-quantum-amber hover:bg-quantum-amber/20"
            >
              <Award className="h-4 w-4 shrink-0" />
              View Certificate
            </Link>
          )}

          <div className="mt-4 space-y-4">
            {modules.map((m) => (
              <div key={m.id}>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-faint">
                  {m.title}
                </p>
                <div className="space-y-1">
                  {m.lessons.map((l) => {
                    const done = completedIds.has(l.id);
                    const isSel = !activeQuizId && activeLessonId === l.id;
                    return (
                      <button
                        key={l.id}
                        onClick={() => selectLesson(l.id)}
                        className={`flex w-full items-start gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          isSel
                            ? "bg-quantum-cyan/15 text-quantum-cyan"
                            : "text-ink-secondary hover:bg-navy-800/60"
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-quantum-green" />
                        ) : (
                          <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-faint" />
                        )}
                        <span className="leading-snug">{l.title}</span>
                      </button>
                    );
                  })}
                  {m.quizzes.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        setActiveQuizId(q.id);
                        setQuizResult(null);
                      }}
                      className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        activeQuizId === q.id
                          ? "bg-quantum-violet/20 text-violet-200"
                          : "text-violet-300/90 hover:bg-navy-800/60"
                      }`}
                    >
                      <FileQuestion className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{q.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Viewer */}
      <div className="space-y-6 lg:col-span-8 xl:col-span-9">
        {activeQuiz ? (
          <div className="qca-feature space-y-6 p-7">
            <div>
              <Badge tone="violet" className="mb-2">Module Assessment · Pass {activeQuiz.passPercent}%</Badge>
              <h1 className="font-display text-2xl font-extrabold text-ink">{activeQuiz.title}</h1>
            </div>

            <div className="space-y-5">
              {activeQuiz.questions.map((q, qi) => (
                <div key={q.id} className="rounded-2xl border border-line bg-navy-900/65 p-5">
                  <p className="text-sm font-bold text-ink">
                    {qi + 1}. {q.prompt}
                  </p>
                  <div className="mt-3 space-y-2">
                    {q.options.map((opt, oi) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setQuizAnswers({ ...quizAnswers, [q.id]: oi })}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          quizAnswers[q.id] === oi
                            ? "border-quantum-cyan bg-quantum-cyan/15 text-ink"
                            : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong"
                        }`}
                      >
                        <span className="font-mono font-bold text-quantum-cyan">
                          {String.fromCharCode(65 + oi)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    ))}
                  </div>
                  {quizResult && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-line/70 bg-navy-950/70 p-3 text-xs">
                      {quizResult.breakdown[qi]?.correct ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-quantum-rose" />
                      )}
                      <span className="text-ink-secondary">
                        {quizResult.breakdown[qi]?.explanation}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {quizResult ? (
              <div
                className={`rounded-2xl border p-5 ${
                  quizResult.passed
                    ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
                    : "border-amber-500/40 bg-amber-500/10 text-amber-200"
                }`}
              >
                <p className="font-display text-xl font-extrabold">
                  Score: {quizResult.scorePct}% — {quizResult.passed ? "Passed! ✓" : "Review & retry"}
                </p>
              </div>
            ) : (
              <Button variant="primary" size="lg" onClick={submitQuiz}>
                Submit &amp; Grade Quiz
              </Button>
            )}
          </div>
        ) : activeLesson ? (
          <>
            <div className="qca-card overflow-hidden p-0">
              {/* Video Player Wrapper (Signed Playback Ready) */}
              <div className="relative bg-[radial-gradient(circle_at_center,rgba(22,70,107,0.7),#07111f_75%)] px-6 py-16 text-center">
                <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative z-10 mx-auto max-w-md">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-quantum-cyan/50 bg-quantum-cyan/15 text-quantum-cyan shadow-glow">
                    <Play className="ml-0.5 h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-lg font-bold text-ink">
                    Access-Controlled Video Stream Slot
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Ref: <code className="text-quantum-cyan">{activeLesson.videoRef ?? "pending"}</code> ·
                    Ready for signed Mux / Cloudflare Stream playback URLs.
                  </p>
                  {activeLesson.transcript && (
                    <button
                      onClick={() => setShowTranscript((v) => !v)}
                      className="mt-4 text-xs font-semibold text-quantum-cyan hover:underline"
                    >
                      {showTranscript ? "Hide Transcript" : "Show Transcript Slot"}
                    </button>
                  )}
                </div>
              </div>

              {showTranscript && activeLesson.transcript && (
                <div className="border-t border-line bg-navy-950/60 px-6 py-4 text-xs text-ink-muted">
                  <strong className="text-ink-secondary">Transcript:</strong> {activeLesson.transcript}
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <Badge tone="cyan" className="mb-2">{activeLesson.durationMins} min lesson</Badge>
                    <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                      {activeLesson.title}
                    </h1>
                    <p className="mt-1.5 text-sm text-ink-muted">{activeLesson.summary}</p>
                  </div>
                  <Button
                    variant={completedIds.has(activeLesson.id) ? "secondary" : "primary"}
                    disabled={saving}
                    onClick={() => toggleComplete(activeLesson.id, !completedIds.has(activeLesson.id))}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {completedIds.has(activeLesson.id) ? "Completed ✓" : "Mark Complete"}
                  </Button>
                </div>

                <div className="mt-6">
                  <MarkdownRenderer content={activeLesson.contentMd} />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <Button
                    variant="ghost"
                    disabled={activeLessonIdx <= 0}
                    onClick={() => selectLesson(flatLessons[activeLessonIdx - 1].id)}
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous Lesson
                  </Button>
                  {activeLessonIdx < flatLessons.length - 1 ? (
                    <Button
                      variant="primary"
                      onClick={() => selectLesson(flatLessons[activeLessonIdx + 1].id)}
                    >
                      Next Lesson <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : certCode ? (
                    <Link href={`/certificates/${certCode}`} className={buttonClasses("primary", "md")}>
                      <Award className="h-4 w-4" /> View Earned Certificate
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>

            {resources.length > 0 && (
              <div className="qca-card p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <FileText className="h-4 w-4 text-quantum-cyan" />
                  Course Resources
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {resources.map((r) => (
                    <Link
                      key={r.id}
                      href={r.url}
                      className="rounded-xl border border-line bg-navy-900/60 p-3.5 text-xs transition hover:border-quantum-cyan/40"
                    >
                      <Badge tone="neutral" className="mb-1.5">{r.resourceType}</Badge>
                      <p className="font-bold text-ink">{r.title}</p>
                      <p className="mt-0.5 text-ink-muted">{r.description}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="qca-card p-10 text-center text-sm text-ink-muted">
            Select a lesson from the sidebar to begin.
          </div>
        )}
      </div>
    </div>
  );
}
