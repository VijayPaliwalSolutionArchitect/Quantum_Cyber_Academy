"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Circle,
  Download,
  FileQuestion,
  FileText,
  Maximize2,
  MessageSquare,
  Minimize2,
  NotebookPen,
  Play,
  Send,
  Sparkles,
  Trash2,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { ReaderThemeToggle, type ReaderTheme } from "@/components/content/ReaderThemeToggle";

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
  questions: Array<{ id: string; prompt: string; options: string[] }>;
}

export interface LmsModule {
  id: string;
  title: string;
  lessons: LmsLesson[];
  quizzes: LmsQuiz[];
}

export interface LmsAssignment {
  id: string;
  title: string;
  instructions: string;
  dueLabel: string;
  maxPoints: number;
  submitted: boolean;
  status?: string;
  score?: number | null;
  tutorFeedback?: string;
}

interface StudyNoteItem {
  id: string;
  content: string;
  isBookmark: boolean;
  createdAt: string;
}

interface QaItem {
  id: string;
  title: string;
  body: string;
  user: { fullName: string; role: string };
  answers: Array<{ id: string; body: string; isVerified: boolean; user: { fullName: string; role: string } }>;
}

export function LmsWorkspaceClient({
  courseId,
  courseTitle,
  modules,
  resources,
  assignments = [],
  initialProgressPct,
  initialLessonId,
  initialCertCode,
}: {
  courseId: string;
  courseTitle: string;
  modules: LmsModule[];
  resources: Array<{ id: string; title: string; resourceType: string; description: string; url: string }>;
  assignments?: LmsAssignment[];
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

  // Enhanced UX state
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>("dark");
  const [focusMode, setFocusMode] = useState(false);
  const [toolTab, setToolTab] = useState<"notes" | "ai" | "qa" | "assignments">("notes");

  // Notes state
  const [notes, setNotes] = useState<StudyNoteItem[]>([]);
  const [noteInput, setNoteInput] = useState("");
  const [noteBookmark, setNoteBookmark] = useState(false);

  // Socratic AI state
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiHistory, setAiHistory] = useState<
    Array<{ q: string; reply: string; cited?: string | null; guide: string; integrity?: string }>
  >([]);

  // Q&A state
  const [qaList, setQaList] = useState<QaItem[]>([]);
  const [qaTitle, setQaTitle] = useState("");
  const [qaBody, setQaBody] = useState("");
  const [qaNotice, setQaNotice] = useState("");

  // Assignment submission state
  const [subDraft, setSubDraft] = useState<Record<string, { text: string; url: string }>>({});
  const [subDone, setSubDone] = useState<Record<string, boolean>>({});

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

  // Load notes when lesson changes
  useEffect(() => {
    if (!activeLessonId) return;
    fetch(`/api/learn/notes?lessonId=${activeLessonId}`)
      .then((r) => r.json())
      .then((d) => setNotes(Array.isArray(d.notes) ? d.notes : []))
      .catch(() => {});
  }, [activeLessonId]);

  // Load course Q&A once
  useEffect(() => {
    fetch(`/api/learn/qa?courseId=${courseId}`)
      .then((r) => r.json())
      .then((d) => setQaList(Array.isArray(d.questions) ? d.questions : []))
      .catch(() => {});
  }, [courseId]);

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

  // Keyboard shortcuts: J (next), K (prev), M (mark complete), F (focus mode)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key.toLowerCase() === "f") {
        setFocusMode((v) => !v);
      } else if (e.key.toLowerCase() === "j" && activeLessonIdx >= 0 && activeLessonIdx < flatLessons.length - 1) {
        selectLesson(flatLessons[activeLessonIdx + 1].id);
      } else if (e.key.toLowerCase() === "k" && activeLessonIdx > 0) {
        selectLesson(flatLessons[activeLessonIdx - 1].id);
      } else if (e.key.toLowerCase() === "m" && activeLesson) {
        toggleComplete(activeLesson.id, !completedIds.has(activeLesson.id));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLessonId || !noteInput.trim()) return;
    const res = await fetch("/api/learn/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: activeLessonId, content: noteInput, isBookmark: noteBookmark }),
    });
    const data = await res.json();
    if (res.ok && data.note) {
      setNotes((prev) => [data.note, ...prev]);
      setNoteInput("");
      setNoteBookmark(false);
    }
  };

  const deleteNote = async (id: string) => {
    await fetch(`/api/learn/notes?id=${id}`, { method: "DELETE" });
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const exportNotesMd = () => {
    const text =
      `# Study Notes — ${courseTitle}\n## Lesson: ${activeLesson?.title ?? ""}\n\n` +
      notes.map((n) => `${n.isBookmark ? "🔖 " : "- "}${n.content}`).join("\n");
    const blob = new Blob([text], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `study-notes-${activeLesson?.id ?? "lesson"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const askAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLessonId || !aiQuestion.trim()) return;
    setAiBusy(true);
    const q = aiQuestion;
    setAiQuestion("");
    try {
      const res = await fetch("/api/learn/tutor-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: activeLessonId, question: q }),
      });
      const data = await res.json();
      if (res.ok) {
        setAiHistory((prev) => [
          {
            q,
            reply: data.reply,
            cited: data.citedSnippet,
            guide: data.guidingQuestion,
            integrity: data.integrityNotice,
          },
          ...prev,
        ]);
      }
    } finally {
      setAiBusy(false);
    }
  };

  const postQa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qaTitle.trim() || !qaBody.trim()) return;
    const res = await fetch("/api/learn/qa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, title: qaTitle, body: qaBody }),
    });
    const data = await res.json();
    if (res.ok) {
      setQaTitle("");
      setQaBody("");
      if (data.moderated) {
        setQaNotice("Submitted for safeguarding moderation (under-13 pathway).");
      } else {
        setQaList((prev) => [data.question, ...prev]);
        setQaNotice("Question posted!");
      }
    }
  };

  const submitAssignment = async (assignmentId: string) => {
    const d = subDraft[assignmentId];
    if (!d?.text?.trim()) return;
    const res = await fetch("/api/learn/assignments/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ assignmentId, contentText: d.text, repoOrFileUrl: d.url || "" }),
    });
    if (res.ok) setSubDone((prev) => ({ ...prev, [assignmentId]: true }));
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
      {/* Collapsible Syllabus Sidebar */}
      {!focusMode && (
        <aside className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-24 qca-card max-h-[84vh] overflow-y-auto p-4">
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
                        onClick={() => { setActiveQuizId(q.id); setQuizResult(null); }}
                        className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                          activeQuizId === q.id
                            ? "bg-quantum-violet/20 text-violet-200"
                            : "text-quantum-violet/90 hover:bg-navy-800/60"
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

            <div className="mt-5 border-t border-line/60 pt-3 text-[10px] text-ink-faint">
              Shortcuts: <kbd className="rounded bg-navy-800 px-1">J</kbd>/<kbd className="rounded bg-navy-800 px-1">K</kbd> nav ·{" "}
              <kbd className="rounded bg-navy-800 px-1">M</kbd> done ·{" "}
              <kbd className="rounded bg-navy-800 px-1">F</kbd> focus
            </div>
          </div>
        </aside>
      )}

      {/* Main Content */}
      <div className={focusMode ? "space-y-6 lg:col-span-12" : "space-y-6 lg:col-span-8 xl:col-span-9"}>
        {/* Top Study Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-navy-850/90 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFocusMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-ink-secondary hover:border-quantum-cyan/40 hover:text-quantum-cyan"
            >
              {focusMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              {focusMode ? "Exit Focus" : "Focus Mode"}
            </button>
            <Link href="/labs" className="hidden rounded-lg border border-line bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-quantum-cyan hover:border-quantum-cyan/40 sm:inline-flex">
              Open STEM Lab ↗
            </Link>
          </div>
          <ReaderThemeToggle value={readerTheme} onChange={setReaderTheme} />
        </div>

        {activeQuiz ? (
          <div className="qca-feature space-y-6 p-7">
            <div>
              <Badge tone="violet" className="mb-2">Module Assessment · Pass {activeQuiz.passPercent}%</Badge>
              <h1 className="font-display text-2xl font-extrabold text-ink">{activeQuiz.title}</h1>
            </div>
            <div className="space-y-5">
              {activeQuiz.questions.map((q, qi) => (
                <div key={q.id} className="rounded-2xl border border-line bg-navy-900/65 p-5">
                  <p className="text-sm font-bold text-ink">{qi + 1}. {q.prompt}</p>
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
                        <span className="font-mono font-bold text-quantum-cyan">{String.fromCharCode(65 + oi)}</span>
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
                      <span className="text-ink-secondary">{quizResult.breakdown[qi]?.explanation}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {quizResult ? (
              <div
                aria-live="polite"
                className={`rounded-2xl border p-5 ${
                  quizResult.passed
                    ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
                    : "border-amber-500/40 bg-quantum-amber/10 text-quantum-amber"
                }`}
              >
                <p className="font-display text-xl font-extrabold">
                  Score: {quizResult.scorePct}% — {quizResult.passed ? "Passed! ✓" : "Review & retry"}
                </p>
              </div>
            ) : (
              <Button variant="primary" size="lg" onClick={submitQuiz}>Submit &amp; Grade Quiz</Button>
            )}
          </div>
        ) : activeLesson ? (
          <>
            <div className="qca-card overflow-hidden p-0">
              <div className="relative bg-[radial-gradient(circle_at_center,rgba(22,70,107,0.7),#07111f_75%)] px-6 py-12 text-center">
                <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative z-10 mx-auto max-w-md">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-quantum-cyan/50 bg-quantum-cyan/15 text-quantum-cyan shadow-glow">
                    <Play className="ml-0.5 h-6 w-6" />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-ink">
                    Signed Video CDN Stream Slot
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    Ref: <code className="text-quantum-cyan">{activeLesson.videoRef ?? "pending"}</code>
                  </p>
                  {activeLesson.transcript && (
                    <button
                      onClick={() => setShowTranscript((v) => !v)}
                      className="mt-3 text-xs font-semibold text-quantum-cyan hover:underline"
                    >
                      {showTranscript ? "Hide Transcript" : "Show Transcript"}
                    </button>
                  )}
                </div>
              </div>

              {showTranscript && activeLesson.transcript && (
                <div className="border-t border-line bg-navy-950/60 px-6 py-4 text-xs text-ink-muted">
                  <strong className="text-ink-secondary">Transcript:</strong> {activeLesson.transcript}
                </div>
              )}

              <div
                data-reader-theme={readerTheme}
                className="p-6 transition-colors duration-200 sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/70 pb-5">
                  <div>
                    <Badge tone="cyan" className="mb-2">{activeLesson.durationMins} min lesson</Badge>
                    <h1 className="font-display text-2xl font-extrabold sm:text-3xl">
                      {activeLesson.title}
                    </h1>
                    <p className="mt-1.5 text-sm opacity-75">{activeLesson.summary}</p>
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

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
                  <Button
                    variant="ghost"
                    disabled={activeLessonIdx <= 0}
                    onClick={() => selectLesson(flatLessons[activeLessonIdx - 1].id)}
                  >
                    <ArrowLeft className="h-4 w-4" /> Previous
                  </Button>
                  {activeLessonIdx < flatLessons.length - 1 ? (
                    <Button variant="primary" onClick={() => selectLesson(flatLessons[activeLessonIdx + 1].id)}>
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

            {/* Study Companion Drawer Tabs: Notes | Socratic AI | Q&A | Assignments */}
            <div className="qca-card space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap gap-2 border-b border-line pb-3">
                {[
                  { id: "notes" as const, label: `Study Notes (${notes.length})`, icon: NotebookPen },
                  { id: "ai" as const, label: "Socratic AI Tutor", icon: Sparkles },
                  { id: "qa" as const, label: `Course Q&A (${qaList.length})`, icon: MessageSquare },
                  { id: "assignments" as const, label: `Assignments (${assignments.length})`, icon: FileText },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setToolTab(t.id)}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      toolTab === t.id
                        ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                        : "border-line bg-navy-900 text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <t.icon className="h-3.5 w-3.5" />
                    {t.label}
                  </button>
                ))}
              </div>

              {toolTab === "notes" && (
                <div className="space-y-4">
                  <form onSubmit={addNote} className="space-y-2.5">
                    <textarea
                      rows={2}
                      className="qca-input text-xs"
                      placeholder="Save a key theorem, formula or personal reminder for this lesson..."
                      value={noteInput}
                      onChange={(e) => setNoteInput(e.target.value)}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-ink-muted">
                        <input
                          type="checkbox"
                          checked={noteBookmark}
                          onChange={(e) => setNoteBookmark(e.target.checked)}
                          className="accent-quantum-amber"
                        />
                        <Bookmark className="h-3.5 w-3.5 text-quantum-amber" />
                        Bookmark as key concept
                      </label>
                      <div className="flex gap-2">
                        {notes.length > 0 && (
                          <Button type="button" variant="secondary" size="sm" onClick={exportNotesMd}>
                            <Download className="h-3.5 w-3.5" /> Export .md
                          </Button>
                        )}
                        <Button type="submit" variant="primary" size="sm">Save Note</Button>
                      </div>
                    </div>
                  </form>
                  <div className="space-y-2">
                    {notes.map((n) => (
                      <div key={n.id} className="flex items-start justify-between gap-3 rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                        <p className="text-ink-secondary">
                          {n.isBookmark && <span className="mr-1.5 text-quantum-amber">★</span>}
                          {n.content}
                        </p>
                        <button onClick={() => deleteNote(n.id)} aria-label="Delete note" className="text-ink-faint hover:text-quantum-rose">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {toolTab === "ai" && (
                <div className="space-y-4">
                  <p className="text-xs text-ink-muted">
                    Grounded strictly in this lesson&apos;s approved notes. Gives <strong className="text-quantum-cyan">Socratic hints</strong> — never hands out graded quiz answers.
                  </p>
                  <form onSubmit={askAi} className="flex gap-2">
                    <input
                      className="qca-input text-xs"
                      placeholder="Ask about a concept in this lesson..."
                      value={aiQuestion}
                      onChange={(e) => setAiQuestion(e.target.value)}
                    />
                    <Button type="submit" variant="primary" size="sm" disabled={aiBusy}>
                      <Send className="h-3.5 w-3.5" /> Ask
                    </Button>
                  </form>
                  <div className="space-y-3">
                    {aiHistory.map((h, i) => (
                      <div key={i} className="rounded-xl border border-quantum-cyan/25 bg-quantum-cyan/5 p-4 text-xs space-y-2">
                        <p className="font-bold text-ink">You: {h.q}</p>
                        <p className="text-ink-secondary">{h.reply}</p>
                        {h.cited && (
                          <blockquote className="border-l-2 border-quantum-cyan pl-3 italic text-ink-muted">
                            “{h.cited}”
                          </blockquote>
                        )}
                        <p className="font-semibold text-quantum-cyan">Think about this: {h.guide}</p>
                        {h.integrity && <p className="text-[11px] text-quantum-amber">{h.integrity}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {toolTab === "qa" && (
                <div className="space-y-4">
                  <form onSubmit={postQa} className="space-y-2">
                    <input className="qca-input text-xs" placeholder="Question title..." value={qaTitle} onChange={(e) => setQaTitle(e.target.value)} />
                    <textarea rows={2} className="qca-input text-xs" placeholder="Describe what you're working on..." value={qaBody} onChange={(e) => setQaBody(e.target.value)} />
                    <Button type="submit" variant="primary" size="sm">Post Question</Button>
                    {qaNotice && <p className="text-xs text-quantum-green">{qaNotice}</p>}
                  </form>
                  <div className="space-y-3">
                    {qaList.map((q) => (
                      <div key={q.id} className="rounded-xl border border-line/70 bg-navy-900/60 p-4 text-xs">
                        <p className="font-bold text-ink">{q.title}</p>
                        <p className="mt-1 text-ink-secondary">{q.body}</p>
                        <p className="mt-1 text-[10px] text-ink-faint">Asked by {q.user.fullName}</p>
                        {q.answers.map((a) => (
                          <div key={a.id} className="mt-2.5 rounded-lg border border-quantum-green/30 bg-quantum-green/5 p-3">
                            <p className="text-ink-secondary">{a.body}</p>
                            <p className="mt-1 text-[10px] font-semibold text-quantum-green">
                              {a.user.fullName} {a.isVerified ? "· Verified Mentor Answer ✓" : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {toolTab === "assignments" && (
                <div className="space-y-4">
                  {assignments.length === 0 ? (
                    <p className="text-xs text-ink-muted">No graded assignments attached to this course yet.</p>
                  ) : (
                    assignments.map((a) => (
                      <div key={a.id} className="rounded-xl border border-line bg-navy-900/60 p-4 space-y-3 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-bold text-ink">{a.title}</h3>
                          <Badge tone={a.submitted || subDone[a.id] ? "green" : "amber"}>
                            {subDone[a.id] ? "SUBMITTED" : a.status || a.dueLabel}
                          </Badge>
                        </div>
                        <p className="text-ink-secondary">{a.instructions}</p>
                        {a.score !== null && a.score !== undefined && (
                          <p className="font-bold text-quantum-green">Score: {a.score}/{a.maxPoints}</p>
                        )}
                        <textarea
                          rows={2}
                          className="qca-input text-xs"
                          placeholder="Your written brief or solution notes..."
                          value={subDraft[a.id]?.text ?? ""}
                          onChange={(e) =>
                            setSubDraft({ ...subDraft, [a.id]: { text: e.target.value, url: subDraft[a.id]?.url ?? "" } })
                          }
                        />
                        <input
                          className="qca-input text-xs"
                          placeholder="Optional GitHub repo / notebook URL"
                          value={subDraft[a.id]?.url ?? ""}
                          onChange={(e) =>
                            setSubDraft({ ...subDraft, [a.id]: { text: subDraft[a.id]?.text ?? "", url: e.target.value } })
                          }
                        />
                        <Button variant="primary" size="sm" onClick={() => submitAssignment(a.id)}>
                          Submit Assignment
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {resources.length > 0 && (
              <div className="qca-card p-5">
                <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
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
