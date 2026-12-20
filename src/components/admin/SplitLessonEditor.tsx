"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, History, Save, Sparkles } from "lucide-react";
import { MarkdownRenderer } from "@/components/content/MarkdownRenderer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface EditorLesson {
  id: string;
  title: string;
  courseTitle: string;
  contentMd: string;
  currentVersion: number;
  versions: Array<{ id: string; version: number; changeNote: string; contentMd: string; createdAt: string }>;
}

export function SplitLessonEditor({ lessons }: { lessons: EditorLesson[] }) {
  const [selectedId, setSelectedId] = useState(lessons[0]?.id ?? "");
  const active = lessons.find((l) => l.id === selectedId) ?? lessons[0];

  const [title, setTitle] = useState(active?.title ?? "");
  const [md, setMd] = useState(active?.contentMd ?? "");
  const [note, setNote] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [drafts, setDrafts] = useState<Array<{ prompt: string; options: string[]; explanation: string }>>([]);

  const pickLesson = (l: EditorLesson) => {
    setSelectedId(l.id);
    setTitle(l.title);
    setMd(l.contentMd);
    setDrafts([]);
    setSavedMsg("");
  };

  const saveVersion = async () => {
    if (!active) return;
    const res = await fetch(`/api/admin/lessons/${active.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, contentMd: md, changeNote: note || "Editorial update" }),
    });
    const data = await res.json();
    if (res.ok) {
      setSavedMsg(`Saved v${data.version} with version history snapshot.`);
      setNote("");
    }
  };

  const generateDraftQuiz = async () => {
    const res = await fetch("/api/admin/ai-quiz-draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, contentMd: md }),
    });
    const data = await res.json();
    if (res.ok) setDrafts(data.drafts ?? []);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs font-semibold text-quantum-cyan hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Admin Portal
        </Link>
        <div className="flex flex-wrap gap-2">
          <select
            className="qca-input w-auto text-xs"
            value={selectedId}
            onChange={(e) => {
              const found = lessons.find((x) => x.id === e.target.value);
              if (found) pickLesson(found);
            }}
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.courseTitle} — {l.title}
              </option>
            ))}
          </select>
          <Button variant="secondary" size="sm" onClick={generateDraftQuiz}>
            <Sparkles className="h-3.5 w-3.5" /> Draft Quiz (Human Review)
          </Button>
          <Button variant="primary" size="sm" onClick={saveVersion}>
            <Save className="h-3.5 w-3.5" /> Save New Version
          </Button>
        </div>
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-xl border border-quantum-green/40 bg-quantum-green/10 px-4 py-2.5 text-xs text-quantum-green">
          <CheckCircle2 className="h-4 w-4" /> {savedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="qca-card space-y-3 p-5">
          <div className="flex items-center justify-between">
            <Badge tone="cyan">Markdown + LaTeX Source</Badge>
            <span className="text-[11px] text-ink-faint">v{active?.currentVersion ?? 1}</span>
          </div>
          <input className="qca-input font-semibold" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea
            rows={18}
            className="qca-input font-mono text-xs leading-relaxed"
            value={md}
            onChange={(e) => setMd(e.target.value)}
          />
          <input
            className="qca-input text-xs"
            placeholder="Version change note (e.g. Clarified cosine similarity proof)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="qca-card max-h-[600px] overflow-y-auto p-6">
          <Badge tone="blue" className="mb-3">Live Student Preview</Badge>
          <h2 className="font-display text-2xl font-extrabold text-ink">{title}</h2>
          <div className="mt-4">
            <MarkdownRenderer content={md} />
          </div>
        </div>
      </div>

      {drafts.length > 0 && (
        <div className="qca-feature space-y-3 p-6">
          <Badge tone="amber">AI Draft Questions — Human Review Required Before Publishing</Badge>
          {drafts.map((d, i) => (
            <div key={i} className="rounded-xl border border-line bg-navy-900/60 p-4 text-xs">
              <p className="font-bold text-ink">{d.prompt}</p>
              <ul className="mt-2 space-y-1 text-ink-secondary">
                {d.options.map((o) => <li key={o}>• {o}</li>)}
              </ul>
              <p className="mt-2 text-ink-muted">{d.explanation}</p>
            </div>
          ))}
        </div>
      )}

      {active && active.versions.length > 0 && (
        <div className="qca-card p-5">
          <h3 className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <History className="h-4 w-4 text-quantum-cyan" /> Version History
          </h3>
          <div className="mt-3 space-y-2">
            {active.versions.map((v) => (
              <div key={v.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line/70 bg-navy-900/50 px-3.5 py-2 text-xs">
                <span>
                  <strong className="text-quantum-cyan">v{v.version}</strong> · {v.changeNote}{" "}
                  <span className="text-ink-faint">({v.createdAt.slice(0, 10)})</span>
                </span>
                <button
                  onClick={() => setMd(v.contentMd)}
                  className="font-semibold text-quantum-cyan hover:underline"
                >
                  Load Snapshot
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
