"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, CreditCard, Lock, ShieldCheck } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { formatMoney, getPriceForCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";

export function CheckoutClient({
  course,
  isLoggedIn,
  alreadyEnrolled,
  userEmail,
}: {
  course: {
    id: string;
    slug: string;
    code: string;
    title: string;
    subtitle: string;
    priceGbp: number;
    priceUsd: number;
    priceAud: number;
    durationLabel: string;
  };
  isLoggedIn: boolean;
  alreadyEnrolled: boolean;
  userEmail?: string;
}) {
  const router = useRouter();
  const { currency } = usePreferences();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const amount = getPriceForCurrency(course, currency);

  if (alreadyEnrolled) {
    return (
      <div className="mx-auto max-w-lg qca-feature text-center p-8">
        <CheckCircle2 className="mx-auto h-12 w-12 text-quantum-green" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">You&apos;re already enrolled!</h1>
        <p className="mt-2 text-sm text-ink-secondary">{course.title}</p>
        <Link href={`/learn/${course.slug}`} className={buttonClasses("primary", "lg", "mt-6")}>
          Open Learning Workspace →
        </Link>
      </div>
    );
  }

  const handlePay = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/orders/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id, currency }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Checkout failed.");
        setBusy(false);
        return;
      }
      if (data.orderId) {
        router.push(`/orders/${data.orderId}`);
      } else {
        router.push(`/learn/${course.slug}`);
      }
      router.refresh();
    } catch {
      setError("Network error during checkout.");
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="qca-card p-7">
          <Badge tone="amber" className="mb-3">Sandbox Payment Adapter · Local Dev</Badge>
          <h1 className="font-display text-2xl font-extrabold text-ink">Complete enrolment</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Running in local <code className="rounded bg-navy-800 px-1.5 text-quantum-cyan">MOCK</code> payment
            mode — no real card is charged. Switching <code className="rounded bg-navy-800 px-1 text-quantum-cyan">PAYMENT_PROVIDER=stripe</code> activates live Stripe checkout in production.
          </p>

          {!isLoggedIn ? (
            <div className="mt-6 rounded-2xl border border-quantum-cyan/35 bg-quantum-cyan/10 p-5">
              <p className="text-sm font-bold text-ink">Sign in required to enrol</p>
              <p className="mt-1 text-xs text-ink-secondary">
                Create or sign in to your account so your course access, progress and receipt stay linked permanently.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link href={`/login?next=/checkout/${course.slug}`} className={buttonClasses("primary", "sm")}>
                  Sign In
                </Link>
                <Link href="/register" className={buttonClasses("secondary", "sm")}>
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-line bg-navy-900/70 p-4 text-xs text-ink-secondary">
                Purchasing as <strong className="text-ink">{userEmail}</strong>
              </div>

              <div className="rounded-2xl border border-line bg-navy-900/70 p-5">
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span className="flex items-center gap-2 font-semibold text-ink">
                    <CreditCard className="h-4 w-4 text-quantum-cyan" />
                    Simulated Checkout Method
                  </span>
                  <Lock className="h-3.5 w-3.5 text-quantum-green" />
                </div>
                <p className="mt-2 text-xs text-ink-muted">
                  Click below to execute a server-verified sandbox transaction, generate your receipt
                  and unlock the LMS workspace instantly.
                </p>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 px-4 py-3 text-xs text-quantum-rose">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                onClick={handlePay}
                disabled={busy}
                variant="primary"
                size="lg"
                className="w-full"
              >
                {busy ? "Processing order..." : `Complete Sandbox Order · ${formatMoney(amount, currency)}`}
              </Button>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:col-span-5">
        <div className="qca-feature p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Order Summary
          </p>
          <p className="mt-2 font-mono text-[11px] text-quantum-cyan">{course.code}</p>
          <h2 className="mt-1 font-display text-lg font-bold text-ink">{course.title}</h2>
          <p className="mt-1.5 text-xs text-ink-muted">{course.subtitle}</p>

          <div className="my-5 space-y-2 border-y border-line/70 py-4 text-sm">
            <div className="flex justify-between text-ink-secondary">
              <span>Format</span>
              <span>{course.durationLabel}</span>
            </div>
            <div className="flex justify-between font-display text-lg font-extrabold text-ink">
              <span>Total ({currency})</span>
              <span className="text-quantum-cyan">{formatMoney(amount, currency)}</span>
            </div>
          </div>

          <p className="flex items-start gap-2 text-[11px] text-ink-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
            Server-side pricing lookup ensures totals are never trusted from the browser.
          </p>
        </div>
      </aside>
    </div>
  );
}
