"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, ShieldCheck, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMMON_TIMEZONES } from "@/lib/constants";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export function RegisterForm() {
  const router = useRouter();
  const { currency, timezone } = usePreferences();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    ageGroup: "ADULT_18_PLUS",
    audienceType: "PROFESSIONAL",
    country: "GB",
    timezone: timezone || "Europe/London",
    preferredCurrency: currency || "GBP",
    guardianName: "",
    guardianEmail: "",
    guardianConsent: false,
    recordingAllowed: false,
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const isMinor = form.ageGroup === "AGE_10_13" || form.ageGroup === "AGE_14_17";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create account.");
        setBusy(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error. Please retry.");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="qca-feature p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-quantum-cyan/40 bg-quantum-cyan/10 text-quantum-cyan shadow-glow">
            <UserPlus className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-ink">Create your account</h1>
          <p className="mt-1 text-xs text-ink-muted">
            One account for recorded courses, live 1:1 mentoring, progress and certificates.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {/* Pathway selector */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, ageGroup: "ADULT_18_PLUS", audienceType: "PROFESSIONAL" })
              }
              className={`rounded-xl border px-3.5 py-3 text-left text-xs transition ${
                !isMinor
                  ? "border-quantum-cyan bg-quantum-cyan/15 text-ink"
                  : "border-line bg-navy-900/70 text-ink-muted hover:text-ink"
              }`}
            >
              <p className="font-bold">Adult / University (18+)</p>
              <p className="mt-0.5 text-[11px] opacity-80">Independent account</p>
            </button>
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, ageGroup: "AGE_14_17", audienceType: "SCHOOL" })
              }
              className={`rounded-xl border px-3.5 py-3 text-left text-xs transition ${
                isMinor
                  ? "border-quantum-green bg-quantum-green/15 text-ink"
                  : "border-line bg-navy-900/70 text-ink-muted hover:text-ink"
              }`}
            >
              <p className="font-bold">School Learner (&lt;18)</p>
              <p className="mt-0.5 text-[11px] opacity-80">Requires guardian consent</p>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="qca-label" htmlFor="reg-name">Full Name *</label>
              <input
                id="reg-name"
                required
                className="qca-input"
                placeholder="Learner's name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
            </div>
            <div>
              <label className="qca-label" htmlFor="reg-email">Email *</label>
              <input
                id="reg-email"
                type="email"
                required
                className="qca-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="qca-label" htmlFor="reg-pass">Password (8+ chars) *</label>
              <input
                id="reg-pass"
                type="password"
                minLength={8}
                required
                className="qca-input"
                placeholder="Create strong password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div>
              <label className="qca-label" htmlFor="reg-aud">Learning Stage</label>
              <select
                id="reg-aud"
                className="qca-input"
                value={form.audienceType}
                onChange={(e) => setForm({ ...form, audienceType: e.target.value })}
              >
                <option value="SCHOOL">School Student</option>
                <option value="UNIVERSITY">University Student</option>
                <option value="PROFESSIONAL">Working Professional</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="qca-label" htmlFor="reg-age">Age Band</label>
              <select
                id="reg-age"
                className="qca-input"
                value={form.ageGroup}
                onChange={(e) => setForm({ ...form, ageGroup: e.target.value })}
              >
                <option value="ADULT_18_PLUS">18+</option>
                <option value="AGE_14_17">14–17</option>
                <option value="AGE_10_13">10–13</option>
              </select>
            </div>
            <div>
              <label className="qca-label" htmlFor="reg-curr">Currency</label>
              <select
                id="reg-curr"
                className="qca-input"
                value={form.preferredCurrency}
                onChange={(e) =>
                  setForm({ ...form, preferredCurrency: e.target.value as "GBP" | "USD" | "AUD" })
                }
              >
                <option value="GBP">GBP (£)</option>
                <option value="USD">USD ($)</option>
                <option value="AUD">AUD (A$)</option>
              </select>
            </div>
            <div>
              <label className="qca-label" htmlFor="reg-tz">Timezone</label>
              <select
                id="reg-tz"
                className="qca-input"
                value={form.timezone}
                onChange={(e) => setForm({ ...form, timezone: e.target.value })}
              >
                {COMMON_TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>{tz.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Mandatory Safeguarding Section for Minors */}
          {isMinor && (
            <div className="space-y-3 rounded-2xl border border-quantum-green/35 bg-quantum-green/5 p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-quantum-green">
                <ShieldCheck className="h-4 w-4" />
                Parent / Guardian Consent Required
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  className="qca-input"
                  placeholder="Parent / Guardian Full Name *"
                  value={form.guardianName}
                  onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                />
                <input
                  required
                  type="email"
                  className="qca-input"
                  placeholder="Guardian Email Address *"
                  value={form.guardianEmail}
                  onChange={(e) => setForm({ ...form, guardianEmail: e.target.value })}
                />
              </div>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-secondary">
                <input
                  type="checkbox"
                  required
                  checked={form.guardianConsent}
                  onChange={(e) => setForm({ ...form, guardianConsent: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-quantum-green"
                />
                <span>
                  I confirm I am the parent or legal guardian and consent to supervised account
                  creation under the{" "}
                  <Link href="/safeguarding" className="text-quantum-cyan underline">
                    Safeguarding Policy
                  </Link>
                  .
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-muted">
                <input
                  type="checkbox"
                  checked={form.recordingAllowed}
                  onChange={(e) => setForm({ ...form, recordingAllowed: e.target.checked })}
                  className="mt-0.5 h-4 w-4 accent-quantum-cyan"
                />
                <span>Optional: Allow educational session recording for personal revision.</span>
              </label>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 px-3.5 py-2.5 text-xs text-quantum-rose">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" disabled={busy} className="w-full">
            {busy ? "Creating account..." : "Create Account"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-ink-muted">
          Already registered?{" "}
          <Link href="/login" className="font-semibold text-quantum-cyan hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
