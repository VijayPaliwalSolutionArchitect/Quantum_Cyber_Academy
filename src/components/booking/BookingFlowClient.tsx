"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Globe2,
} from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { COMMON_TIMEZONES } from "@/lib/constants";
import { formatDateInTz, formatMoney, getPriceForCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

interface OfferingOption {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  deliveryFormat: string;
  durationMins: number;
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  defaultMentorId: string | null;
}

interface MentorOption {
  id: string;
  displayName: string;
  title: string;
  initials: string;
  accentGradient: string;
}

interface SlotItem {
  startUtc: string;
  endUtc: string;
  mentorTimeLabel: string;
  mentorTimezone: string;
}

export function BookingFlowClient({
  offerings,
  mentors,
  isLoggedIn,
  initialOfferingId,
}: {
  offerings: OfferingOption[];
  mentors: MentorOption[];
  isLoggedIn: boolean;
  initialOfferingId?: string;
}) {
  const router = useRouter();
  const { currency, timezone, setTimezone } = usePreferences();

  const defaultDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().slice(0, 10);
  };

  const [step, setStep] = useState(1);
  const [offeringId, setOfferingId] = useState(initialOfferingId || offerings[0]?.id || "");
  const [mentorId, setMentorId] = useState(
    offerings.find((o) => o.id === initialOfferingId)?.defaultMentorId || mentors[0]?.id || ""
  );
  const [sessionType, setSessionType] = useState<"ONE_TO_ONE" | "GROUP">("ONE_TO_ONE");
  const [dateStr, setDateStr] = useState(defaultDate);
  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<SlotItem | null>(null);
  const [objective, setObjective] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<{
    bookingId: string;
    bookingRef: string;
    orderId: string;
    startAtUtc: string;
    mentorName: string;
    subjectLabel: string;
  } | null>(null);

  const offering = offerings.find((o) => o.id === offeringId) ?? offerings[0];
  const mentor = mentors.find((m) => m.id === mentorId) ?? mentors[0];

  // Fetch live open slots from DB whenever mentor or date changes
  useEffect(() => {
    if (!mentorId || !dateStr || !offering) return;
    let active = true;
    setLoadingSlots(true);
    setSelectedSlot(null);
    fetch(`/api/tuition/slots?mentorId=${mentorId}&date=${dateStr}&duration=${offering.durationMins}`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setSlots(Array.isArray(data.slots) ? data.slots : []);
      })
      .catch(() => {
        if (active) setSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [mentorId, dateStr, offering]);

  const confirmBooking = async () => {
    if (!selectedSlot || !offering || !mentor) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tuitionOfferingId: offering.id,
          mentorId: mentor.id,
          startUtc: selectedSlot.startUtc,
          studentTimezone: timezone,
          currency,
          sessionType,
          learningObjective: objective,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Booking failed.");
        setBusy(false);
        return;
      }
      setConfirmed({
        bookingId: data.booking.id,
        bookingRef: data.booking.bookingRef,
        orderId: data.orderId,
        startAtUtc: data.booking.startAtUtc,
        mentorName: data.booking.mentorName,
        subjectLabel: data.booking.subjectLabel,
      });
      router.refresh();
    } catch {
      setError("Network error. Please retry.");
    } finally {
      setBusy(false);
    }
  };

  if (confirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-xl qca-feature p-8 text-center"
      >
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-quantum-green/40 bg-quantum-green/15 text-quantum-green">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <Badge tone="green" className="mt-4">Booking Confirmed · {confirmed.bookingRef}</Badge>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-ink">You&apos;re booked!</h1>
        <p className="mt-2 text-sm text-ink-secondary">
          {confirmed.subjectLabel} with <strong className="text-ink">{confirmed.mentorName}</strong>
        </p>
        <p className="mt-2 font-mono text-sm text-quantum-cyan">
          {formatDateInTz(confirmed.startAtUtc, timezone, {
            weekday: "short",
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}{" "}
          ({timezone})
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href={`/api/bookings/${confirmed.bookingId}/ics`} className={buttonClasses("primary", "md")}>
            <Calendar className="h-4 w-4" />
            Download .ics Calendar Invite
          </a>
          <Link href={`/orders/${confirmed.orderId}`} className={buttonClasses("secondary", "md")}>
            View Receipt
          </Link>
          <Link href="/dashboard" className={buttonClasses("ghost", "md", "text-quantum-cyan")}>
            Go to Dashboard →
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-8">
        {/* Stepper Header */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
          {[
            { n: 1, label: "Subject & Mentor" },
            { n: 2, label: "Date & Timezone" },
            { n: 3, label: "Objective & Pay" },
          ].map((s) => (
            <button
              key={s.n}
              type="button"
              onClick={() => s.n < step && setStep(s.n)}
              className={`rounded-full border px-3.5 py-1.5 font-semibold transition ${
                step === s.n
                  ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                  : step > s.n
                  ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
                  : "border-line bg-navy-900/60 text-ink-faint"
              }`}
            >
              {s.n}. {s.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22, ease: QCA_EASE }}
              className="qca-card space-y-6 p-7"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-ink">1. Select tuition offering</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {offerings.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => {
                        setOfferingId(o.id);
                        if (o.defaultMentorId) setMentorId(o.defaultMentorId);
                      }}
                      className={`rounded-2xl border p-4 text-left transition ${
                        offeringId === o.id
                          ? "border-quantum-cyan bg-quantum-cyan/10"
                          : "border-line bg-navy-900/60 hover:border-line-strong"
                      }`}
                    >
                      <p className="text-sm font-bold text-ink">{o.title}</p>
                      <p className="mt-1 text-xs text-ink-muted">{o.subtitle}</p>
                      <p className="mt-2 font-display text-sm font-extrabold text-quantum-cyan">
                        {formatMoney(getPriceForCurrency(o, currency), currency)} · {o.durationMins}m
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-ink">2. Choose your mentor</h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {mentors.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMentorId(m.id)}
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                        mentorId === m.id
                          ? "border-quantum-cyan bg-quantum-cyan/10"
                          : "border-line bg-navy-900/60 hover:border-line-strong"
                      }`}
                    >
                      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${m.accentGradient} text-sm font-extrabold text-white`}>
                        {m.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink">{m.displayName}</p>
                        <p className="text-[11px] text-ink-muted">{m.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5">
                <div className="flex gap-2">
                  {(["ONE_TO_ONE", "GROUP"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSessionType(fmt)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        sessionType === fmt
                          ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                          : "border-line bg-navy-900 text-ink-muted"
                      }`}
                    >
                      {fmt === "ONE_TO_ONE" ? "1-on-1 Private" : "Small Group"}
                    </button>
                  ))}
                </div>
                <Button variant="primary" onClick={() => setStep(2)}>
                  Choose Date &amp; Time <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22, ease: QCA_EASE }}
              className="qca-card space-y-6 p-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="qca-label" htmlFor="bk-date">Preferred Date</label>
                  <input
                    id="bk-date"
                    type="date"
                    className="qca-input"
                    min={new Date().toISOString().slice(0, 10)}
                    value={dateStr}
                    onChange={(e) => setDateStr(e.target.value)}
                  />
                </div>
                <div>
                  <label className="qca-label" htmlFor="bk-tz">Your Local Timezone</label>
                  <select
                    id="bk-tz"
                    className="qca-input"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                  >
                    {COMMON_TIMEZONES.map((tz) => (
                      <option key={tz.value} value={tz.value}>{tz.label}</option>
                    ))}
                    {!COMMON_TIMEZONES.some((t) => t.value === timezone) && (
                      <option value={timezone}>{timezone}</option>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <p className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-secondary">
                  <Globe2 className="h-3.5 w-3.5 text-quantum-cyan" />
                  Dual-timezone slots: <span className="text-quantum-cyan">{timezone}</span> vs Mentor Time
                  <span className="rounded-full border border-amber-400/30 bg-quantum-amber/10 px-2 py-0.5 text-[10px] font-semibold text-quantum-amber">
                    DST-aware (auto-adjusted for BST/GMT, EDT/EST, AEDT/AEST)
                  </span>
                </p>

                {loadingSlots ? (
                  <p className="py-6 text-center text-xs text-ink-muted">Checking mentor availability...</p>
                ) : slots.length === 0 ? (
                  <div className="rounded-2xl border border-quantum-amber/35 bg-quantum-amber/10 p-5 text-xs text-quantum-amber">
                    No open slots on this date for {mentor?.displayName}. Try another day of the week
                    (e.g. Vijay: Tue / Thu / Sat · Ajay: Mon / Wed / Fri in sample schedule).
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {slots.map((slot) => {
                      const localTime = formatDateInTz(slot.startUtc, timezone, {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: false,
                      });
                      const isSel = selectedSlot?.startUtc === slot.startUtc;
                      return (
                        <button
                          key={slot.startUtc}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl border p-3 text-center transition ${
                            isSel
                              ? "border-quantum-cyan bg-quantum-cyan text-[#04121B] font-extrabold shadow-glow"
                              : "border-line bg-navy-900/70 text-ink hover:border-quantum-cyan/60"
                          }`}
                        >
                          <p className="font-mono text-sm">{localTime}</p>
                          <p className={`mt-0.5 text-[10px] ${isSel ? "text-[#04121B]/80" : "text-ink-faint"}`}>
                            {slot.mentorTimeLabel} {slot.mentorTimezone.split("/")[1]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-line/70 pt-5">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                <Button variant="primary" disabled={!selectedSlot} onClick={() => setStep(3)}>
                  Continue to Objective &amp; Pay <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22, ease: QCA_EASE }}
              className="qca-card space-y-5 p-7"
            >
              <h2 className="font-display text-xl font-bold text-ink">3. Share your learning objective</h2>
              <textarea
                rows={4}
                className="qca-input"
                placeholder="e.g., Reviewing quadratic graphs for GCSE mock exam, or architecture feedback on my RAG prototype..."
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
              />

              {!isLoggedIn ? (
                <div className="rounded-2xl border border-quantum-cyan/35 bg-quantum-cyan/10 p-5">
                  <p className="text-sm font-bold text-ink">Sign in to confirm this slot</p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    You&apos;ve discovered availability first — sign in or register now to lock in your booking and receipt.
                  </p>
                  <div className="mt-4 flex gap-2.5">
                    <Link href="/login?next=/live-tuition/book" className={buttonClasses("primary", "sm")}>
                      Sign In
                    </Link>
                    <Link href="/register" className={buttonClasses("secondary", "sm")}>
                      Create Account
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <Badge tone="amber">Sandbox Checkout · No real card charged</Badge>
                  {error && (
                    <div className="flex items-center gap-2 rounded-xl border border-quantum-rose/40 bg-quantum-rose/10 px-4 py-3 text-xs text-quantum-rose">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center justify-between border-t border-line/70 pt-5">
                <Button variant="ghost" onClick={() => setStep(2)}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
                {isLoggedIn && (
                  <Button
                    variant="primary"
                    size="lg"
                    disabled={busy || objective.trim().length < 5}
                    onClick={confirmBooking}
                  >
                    {busy
                      ? "Booking..."
                      : `Confirm & Pay ${
                          offering ? formatMoney(getPriceForCurrency(offering, currency), currency) : ""
                        }`}
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary Rail */}
      <aside className="lg:col-span-4">
        <div className="sticky top-28 qca-feature space-y-4 p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            Session Summary
          </p>
          <div>
            <p className="font-display text-lg font-bold text-ink">{offering?.title}</p>
            <p className="text-xs text-quantum-cyan">
              {mentor?.displayName} · {sessionType === "ONE_TO_ONE" ? "1-on-1" : "Group"}
            </p>
          </div>
          <div className="space-y-2 border-y border-line/70 py-4 text-xs text-ink-secondary">
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-quantum-cyan" />
              {offering?.durationMins} minutes
            </p>
            <p className="flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5 text-quantum-cyan" />
              {timezone}
            </p>
            {selectedSlot && (
              <p className="flex items-center gap-2 font-semibold text-ink">
                <Calendar className="h-3.5 w-3.5 text-quantum-green" />
                {formatDateInTz(selectedSlot.startUtc, timezone, {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            )}
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-ink-muted">Draft Fee ({currency})</span>
            <span className="font-display text-2xl font-extrabold text-quantum-cyan">
              {offering ? formatMoney(getPriceForCurrency(offering, currency), currency) : ""}
            </span>
          </div>
          <p className="text-[11px] text-ink-faint">
            Slots are verified server-side to prevent double booking. Sample availability windows are used for local review.
          </p>
        </div>
      </aside>
    </div>
  );
}
