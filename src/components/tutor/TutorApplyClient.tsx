"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TutorApplyClient() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    country: "GB",
    timezone: "Europe/London",
    subjects: "",
    qualifications: "",
    demoUrl: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitted(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/v3/tutor/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit application.");
      } else {
        setSubmitted(data.message || "Application received.");
        setForm({
          fullName: "",
          email: "",
          country: "GB",
          timezone: "Europe/London",
          subjects: "",
          qualifications: "",
          demoUrl: "",
        });
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="qca-card space-y-5 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-name">
            Full Name *
          </label>
          <input
            id="ta-name"
            required
            value={form.fullName}
            onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
            className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-email">
            Email Address *
          </label>
          <input
            id="ta-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-country">
            Jurisdiction / Country *
          </label>
          <select
            id="ta-country"
            value={form.country}
            onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
            className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
          >
            <option value="GB">United Kingdom (DBS required)</option>
            <option value="US">United States (State check required)</option>
            <option value="AU">Australia (WWCC required)</option>
            <option value="IN">India (Police verification required)</option>
            <option value="EU">European Union</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-tz">
            Primary Timezone *
          </label>
          <select
            id="ta-tz"
            value={form.timezone}
            onChange={(e) => setForm((f) => ({ ...f, timezone: e.target.value }))}
            className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
          >
            <option value="Europe/London">Europe/London (GMT/BST)</option>
            <option value="America/New_York">America/New_York (EST/EDT)</option>
            <option value="America/Los_Angeles">America/Los_Angeles (PST/PDT)</option>
            <option value="Australia/Sydney">Australia/Sydney (AEST/AEDT)</option>
            <option value="Asia/Kolkata">Asia/Kolkata (IST +05:30)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-subjects">
          Subjects &amp; Exam Boards *
        </label>
        <input
          id="ta-subjects"
          required
          placeholder="e.g. GCSE/A-Level Mathematics (Edexcel), Python, Generative AI"
          value={form.subjects}
          onChange={(e) => setForm((f) => ({ ...f, subjects: e.target.value }))}
          className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-qual">
          Qualifications &amp; Teaching Experience
        </label>
        <textarea
          id="ta-qual"
          rows={3}
          value={form.qualifications}
          onChange={(e) => setForm((f) => ({ ...f, qualifications: e.target.value }))}
          placeholder="Degrees, industry roles, safeguarding certifications, tutoring experience..."
          className="w-full rounded-xl border border-line bg-navy-900 p-3 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold text-ink-secondary" htmlFor="ta-demo">
          Optional 5-Min Demo Lesson URL (unlisted video or repo)
        </label>
        <input
          id="ta-demo"
          type="url"
          placeholder="https://..."
          value={form.demoUrl}
          onChange={(e) => setForm((f) => ({ ...f, demoUrl: e.target.value }))}
          className="w-full rounded-xl border border-line bg-navy-900 px-3.5 py-2.5 text-sm text-ink focus:border-quantum-cyan focus:outline-none"
        />
      </div>

      {submitted && (
        <div className="flex items-start gap-2 rounded-xl border border-quantum-green/40 bg-quantum-green/10 p-3.5 text-xs text-quantum-green">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitted}</span>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 p-3.5 text-xs text-quantum-rose">
          {error}
        </div>
      )}

      <Button variant="primary" type="submit" disabled={submitting}>
        <Send className="h-4 w-4" />
        {submitting ? "Submitting…" : "Submit Tutor Application"}
      </Button>
    </form>
  );
}
