"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/auth/forgot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setMsg(data.message || "Check your email.");
    setBusy(false);
  };

  return (
    <main className="qca-shell py-14 lg:py-20">
      <div className="mx-auto max-w-md qca-feature p-8">
        <div className="mb-5 text-center">
          <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl border border-quantum-cyan/40 bg-quantum-cyan/10 text-quantum-cyan">
            <Mail className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-ink">Password Recovery</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Enter your account email to generate a recovery token.
          </p>
        </div>

        {msg ? (
          <div className="rounded-2xl border border-quantum-green/40 bg-quantum-green/10 p-4 text-xs text-ink-secondary">
            <p className="flex items-center gap-2 font-bold text-quantum-green">
              <CheckCircle2 className="h-4 w-4" />
              Request processed
            </p>
            <p className="mt-1">{msg}</p>
            <Link href="/login" className="mt-3 inline-block text-quantum-cyan underline">
              Back to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input
              type="email"
              required
              className="qca-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" variant="primary" disabled={busy} className="w-full">
              {busy ? "Processing..." : "Send Recovery Link"}
            </Button>
            <p className="text-center text-xs text-ink-muted">
              <Link href="/login" className="text-quantum-cyan hover:underline">
                Back to Sign In
              </Link>
            </p>
          </form>
        )}
      </div>
    </main>
  );
}
