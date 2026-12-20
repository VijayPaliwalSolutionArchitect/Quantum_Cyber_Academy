"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const DEMO_ACCOUNTS = [
  { label: "Student", email: "student@quantumcyberacademy.example", role: "LMS & Booking" },
  { label: "Mentor (Vijay)", email: "vijay@quantumcyberacademy.example", role: "Tutor Portal" },
  { label: "Admin", email: "admin@quantumcyberacademy.example", role: "Admin CMS" },
];

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        setBusy(false);
        return;
      }
      if (nextPath && nextPath.startsWith("/")) {
        router.push(nextPath);
      } else if (data.user?.role === "ADMIN") {
        router.push("/admin");
      } else if (data.user?.role === "TUTOR") {
        router.push("/tutor");
      } else {
        router.push("/dashboard");
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="qca-feature p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-quantum-cyan/40 bg-quantum-cyan/10 text-quantum-cyan shadow-glow">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-ink">Welcome back</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Sign in to access your courses, bookings and progress.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="qca-label" htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              required
              className="qca-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wide text-ink-muted" htmlFor="login-pass">
                Password
              </label>
              <Link href="/forgot-password" className="text-[11px] text-quantum-cyan hover:underline">
                Forgot?
              </Link>
            </div>
            <input
              id="login-pass"
              type="password"
              required
              className="qca-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 px-3.5 py-2.5 text-xs text-quantum-rose">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button type="submit" variant="primary" size="lg" disabled={busy} className="w-full">
            {busy ? "Signing in..." : "Sign In"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-ink-muted">
          New to Quantum Cyber Academy?{" "}
          <Link href="/register" className="font-semibold text-quantum-cyan hover:underline">
            Create an account
          </Link>
        </p>

        {/* Local Demo Account Helpers */}
        <div className="mt-7 border-t border-line/70 pt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-ink-faint">
              Local Dev Quick-Fill
            </span>
            <Badge tone="amber">Pass: Quantum@2026!</Badge>
          </div>
          <div className="grid gap-2">
            {DEMO_ACCOUNTS.map((a) => (
              <button
                key={a.email}
                type="button"
                onClick={() => {
                  setEmail(a.email);
                  setPassword("Quantum@2026!");
                }}
                className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 px-3 py-2 text-left text-xs transition hover:border-quantum-cyan/50"
              >
                <span className="font-semibold text-ink">{a.label}</span>
                <span className="text-[11px] text-ink-muted">{a.role}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
