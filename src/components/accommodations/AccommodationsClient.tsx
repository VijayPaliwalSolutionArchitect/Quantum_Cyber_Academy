"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Save } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/button";

interface PlanState {
  extraTimePct: number;
  restBreaks: boolean;
  readerMode: "dark" | "paper" | "contrast";
  dyslexiaFont: boolean;
  notes: string;
}

export function AccommodationsClient({
  initialPlan,
  isSignedIn,
}: {
  initialPlan: PlanState;
  isSignedIn: boolean;
}) {
  const [plan, setPlan] = useState<PlanState>(initialPlan);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function savePlan(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/v3/accommodations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plan),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save preferences.");
      } else {
        setStatus("Saved & consented! Your mock-exam timer and reader preferences are updated.");
      }
    } catch {
      setError("Network error while saving accommodations.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={savePlan} className="qca-card space-y-6 p-6 sm:p-8">
      <div>
        <label className="mb-2 block text-sm font-semibold text-ink">
          Extra Assessment Time (JCQ / IEP / 504 Alignment)
        </label>
        <p className="mb-3 text-xs text-ink-muted">
          Applies to practice mock timers. Formal external exam accommodations must still be
          approved by your school or exam centre.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {[0, 25, 50].map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => setPlan((p) => ({ ...p, extraTimePct: pct }))}
              className={`rounded-xl border p-4 text-left text-sm transition ${
                plan.extraTimePct === pct
                  ? "border-quantum-cyan bg-quantum-cyan/10 text-ink"
                  : "border-line bg-navy-900/70 text-ink-secondary hover:border-line-strong"
              }`}
            >
              <span className="block font-display text-lg font-bold">
                {pct === 0 ? "Standard" : `+${pct}%`}
              </span>
              <span className="text-xs text-ink-muted">
                {pct === 0 ? "Default timing" : `${100 + pct}% duration`}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-semibold text-ink">
          Preferred Reader Mode (Reader+ System)
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              { id: "dark", label: "Quantum Dark", desc: "Low glare navy canvas" },
              { id: "paper", label: "Warm Paper", desc: "Editorial cream reading mode" },
              { id: "contrast", label: "High Contrast", desc: "Black / white / cyan AAA-ish" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setPlan((p) => ({ ...p, readerMode: mode.id }))}
              className={`rounded-xl border p-4 text-left text-sm transition ${
                plan.readerMode === mode.id
                  ? "border-quantum-cyan bg-quantum-cyan/10 text-ink"
                  : "border-line bg-navy-900/70 text-ink-secondary hover:border-line-strong"
              }`}
            >
              <span className="block font-semibold">{mode.label}</span>
              <span className="text-xs text-ink-muted">{mode.desc}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-navy-900/70 p-4">
          <input
            type="checkbox"
            checked={plan.restBreaks}
            onChange={(e) => setPlan((p) => ({ ...p, restBreaks: e.target.checked }))}
            className="mt-1 h-4 w-4 accent-quantum-cyan"
          />
          <span>
            <span className="block text-sm font-semibold text-ink">Supervised Rest Breaks</span>
            <span className="text-xs text-ink-muted">
              Allow clock-pause cues during long mock assessments.
            </span>
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-navy-900/70 p-4">
          <input
            type="checkbox"
            checked={plan.dyslexiaFont}
            onChange={(e) => setPlan((p) => ({ ...p, dyslexiaFont: e.target.checked }))}
            className="mt-1 h-4 w-4 accent-quantum-cyan"
          />
          <span>
            <span className="block text-sm font-semibold text-ink">
              Dyslexia-Friendly Typography
            </span>
            <span className="text-xs text-ink-muted">
              Prefer open letterforms, wider tracking, and increased line spacing.
            </span>
          </span>
        </label>
      </div>

      <div>
        <label htmlFor="accomm-notes" className="mb-2 block text-sm font-semibold text-ink">
          Private Mentor Notes (optional, consented)
        </label>
        <textarea
          id="accomm-notes"
          rows={3}
          maxLength={1000}
          value={plan.notes}
          onChange={(e) => setPlan((p) => ({ ...p, notes: e.target.value }))}
          placeholder="e.g. Prefer verbal walkthroughs before reading dense LaTeX derivations..."
          className="w-full rounded-xl border border-line bg-navy-900 p-3 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
        />
      </div>

      {status && (
        <div className="flex items-center gap-2 rounded-xl border border-quantum-green/40 bg-quantum-green/10 p-3 text-xs text-quantum-green">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{status}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 p-3 text-xs text-quantum-rose">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        {isSignedIn ? (
          <Button variant="primary" type="submit" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving…" : "Save Consented Preferences"}
          </Button>
        ) : (
          <Link href="/login" className={buttonClasses("primary", "md")}>
            Sign in to Save Preferences
          </Link>
        )}
        <Link href="/accessibility" className="text-xs text-quantum-cyan hover:underline">
          Read WCAG 2.2 AA Accessibility Statement →
        </Link>
      </div>
    </form>
  );
}
