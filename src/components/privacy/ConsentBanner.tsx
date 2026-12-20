"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("qca_consent_v2");
      if (!saved) setVisible(true);
    } catch {}
  }, []);

  const save = async (a: boolean, m: boolean) => {
    let anonId = "anon";
    try {
      anonId = localStorage.getItem("qca_anon_id") || `qca-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem("qca_anon_id", anonId);
      localStorage.setItem("qca_consent_v2", JSON.stringify({ essential: true, analytics: a, marketing: m }));
    } catch {}
    setVisible(false);
    fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ anonymousId: anonId, analytics: a, marketing: m, marketCode: "GB" }),
    }).catch(() => {});
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and cookie consent"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-2xl border border-line-strong bg-[#091526]/95 p-5 shadow-panel backdrop-blur-xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-quantum-green" />
          <div className="text-xs leading-relaxed text-ink-secondary">
            <p className="font-bold text-ink">Privacy-first defaults (UK Children&apos;s Code &amp; GDPR-ready)</p>
            <p className="mt-1">
              Essential cookies keep sign-in &amp; security working. Optional analytics &amp; marketing stay{" "}
              <strong className="text-ink">OFF</strong> until you opt in. Minors never receive marketing.{" "}
              <Link href="/privacy/vendors" className="text-quantum-cyan underline">Subprocessors</Link>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-4">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="accent-quantum-cyan" />
                <span>Analytics</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="accent-quantum-cyan" />
                <span>Marketing (18+ only)</span>
              </label>
            </div>
          </div>
        </div>
        <button aria-label="Dismiss with essential only" onClick={() => save(false, false)} className="text-ink-faint hover:text-ink">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="secondary" size="sm" onClick={() => save(false, false)}>
          Reject Optional
        </Button>
        <Button variant="outline" size="sm" onClick={() => save(analytics, marketing)}>
          Save Selection
        </Button>
        <Button variant="primary" size="sm" onClick={() => save(true, true)}>
          Accept All
        </Button>
      </div>
    </div>
  );
}
