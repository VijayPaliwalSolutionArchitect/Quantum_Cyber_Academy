"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ParentPortalClient({
  recordingAllowed: initRec,
  showcaseAllowed: initShow,
  hasConsent,
}: {
  recordingAllowed: boolean;
  showcaseAllowed: boolean;
  hasConsent: boolean;
}) {
  const [recordingAllowed, setRecording] = useState(initRec);
  const [showcaseAllowed, setShowcase] = useState(initShow);
  const [savedMsg, setSavedMsg] = useState("");
  const [report, setReport] = useState({ category: "COMMUNICATION", severity: "MEDIUM", summary: "" });
  const [reportMsg, setReportMsg] = useState("");

  const updateConsent = async (patch: { recordingAllowed?: boolean; showcaseAllowed?: boolean }) => {
    const res = await fetch("/api/parent/consent", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      if (patch.recordingAllowed !== undefined) setRecording(patch.recordingAllowed);
      if (patch.showcaseAllowed !== undefined) setShowcase(patch.showcaseAllowed);
      setSavedMsg("Safeguarding preferences updated.");
      setTimeout(() => setSavedMsg(""), 3000);
    }
  };

  const submitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/safeguarding/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(report),
    });
    const data = await res.json();
    if (res.ok) {
      setReportMsg(data.message);
      setReport({ ...report, summary: "" });
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="qca-card space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <ShieldCheck className="h-5 w-5 text-quantum-green" />
            Consent Controls
          </h2>
          <Badge tone={hasConsent ? "green" : "amber"}>
            {hasConsent ? "Linked" : "Adult Account"}
          </Badge>
        </div>

        {!hasConsent ? (
          <p className="text-xs text-ink-muted">
            When registered as a school learner (&lt;18), parent/guardian consent controls and double
            opt-in verification status appear here.
          </p>
        ) : (
          <div className="space-y-3 text-xs">
            <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-line bg-navy-900/60 p-3.5">
              <span>
                <strong className="block text-ink">Session Recording Permission</strong>
                <span className="text-ink-muted">Hard-enforced in classroom creation when turned off.</span>
              </span>
              <input
                type="checkbox"
                checked={recordingAllowed}
                onChange={(e) => updateConsent({ recordingAllowed: e.target.checked })}
                className="mt-1 h-4 w-4 accent-quantum-green"
              />
            </label>
            <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-line bg-navy-900/60 p-3.5">
              <span>
                <strong className="block text-ink">Student Showcase Permission</strong>
                <span className="text-ink-muted">Required before any project may appear publicly.</span>
              </span>
              <input
                type="checkbox"
                checked={showcaseAllowed}
                onChange={(e) => updateConsent({ showcaseAllowed: e.target.checked })}
                className="mt-1 h-4 w-4 accent-quantum-green"
              />
            </label>
            {savedMsg && (
              <p className="flex items-center gap-1.5 text-quantum-green">
                <CheckCircle2 className="h-4 w-4" /> {savedMsg}
              </p>
            )}
          </div>
        )}
      </div>

      <form onSubmit={submitReport} className="qca-card space-y-3 p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <AlertCircle className="h-5 w-5 text-quantum-amber" />
          Report a Safeguarding Concern
        </h2>
        <p className="text-xs text-ink-muted">
          Logged immutably to the restricted Admin Safeguarding Case Log.
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          <select className="qca-input text-xs" value={report.category} onChange={(e) => setReport({ ...report, category: e.target.value })}>
            <option value="COMMUNICATION">Communication</option>
            <option value="CONTENT">Content</option>
            <option value="CONDUCT">Conduct</option>
            <option value="TECHNICAL">Technical</option>
            <option value="OTHER">Other</option>
          </select>
          <select className="qca-input text-xs" value={report.severity} onChange={(e) => setReport({ ...report, severity: e.target.value })}>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>
        <textarea
          required
          minLength={10}
          rows={3}
          className="qca-input text-xs"
          placeholder="Describe your concern clearly so our safeguarding lead can act quickly..."
          value={report.summary}
          onChange={(e) => setReport({ ...report, summary: e.target.value })}
        />
        <Button type="submit" variant="danger" size="sm">Submit Safeguarding Report</Button>
        {reportMsg && <p className="text-xs text-quantum-green">{reportMsg}</p>}
      </form>
    </div>
  );
}
