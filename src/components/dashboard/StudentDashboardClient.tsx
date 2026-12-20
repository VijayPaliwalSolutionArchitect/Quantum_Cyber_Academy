"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Receipt,
  Settings,
  Sparkles,
  LayoutDashboard,
} from "lucide-react";
import { COMMON_TIMEZONES, type CurrencyCode } from "@/lib/constants";
import { formatDateInTz, formatMoney } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClasses } from "@/components/ui/button";

export interface DashboardProps {
  user: {
    id: string;
    fullName: string;
    email: string;
    country: string;
    timezone: string;
    preferredCurrency: string;
    audienceType: string;
    ageGroup: string;
    guardianName?: string | null;
    guardianEmail?: string | null;
  };
  enrolments: Array<{
    id: string;
    progressPct: number;
    status: string;
    course: {
      slug: string;
      code: string;
      title: string;
      durationLabel: string;
      mentorName: string | null;
    };
  }>;
  bookings: Array<{
    id: string;
    bookingRef: string;
    subjectLabel: string;
    mentorName: string;
    startAtUtc: string;
    durationMins: number;
    status: string;
    meetingUrl: string | null;
    feedback?: {
      summary: string;
      nextSteps: string;
    } | null;
  }>;
  certificates: Array<{
    verificationCode: string;
    courseTitle: string;
    issuedAt: string;
  }>;
  orders: Array<{
    id: string;
    orderNumber: string;
    currency: string;
    total: number;
    status: string;
    createdAt: string;
  }>;
  notifications: Array<{
    id: string;
    title: string;
    body: string;
    linkUrl: string | null;
    isRead: boolean;
    createdAt: string;
  }>;
}

type Tab = "overview" | "courses" | "sessions" | "certificates" | "orders" | "settings";

export function StudentDashboardClient({
  user,
  enrolments,
  bookings,
  certificates,
  orders,
  notifications,
}: DashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");
  const [profile, setProfile] = useState({
    fullName: user.fullName,
    country: user.country,
    timezone: user.timezone,
    preferredCurrency: user.preferredCurrency as CurrencyCode,
  });
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  const activeEnrol = enrolments[0] ?? null;
  const upcomingBooking = bookings.find(
    (b) => b.status === "CONFIRMED" && new Date(b.startAtUtc).getTime() >= Date.now() - 3600000
  );
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const avgProgress = enrolments.length
    ? Math.round(enrolments.reduce((s, e) => s + e.progressPct, 0) / enrolments.length)
    : 0;

  const markAllRead = async () => {
    await fetch("/api/notifications/read", { method: "POST", body: JSON.stringify({}) });
    router.refresh();
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    setSaving(false);
    if (res.ok) {
      setSavedMsg("Profile settings saved.");
      router.refresh();
    }
  };

  const tabs: Array<{ id: Tab; label: string; icon: typeof LayoutDashboard }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "courses", label: `My Courses (${enrolments.length})`, icon: BookOpen },
    { id: "sessions", label: `Live Sessions (${bookings.length})`, icon: Calendar },
    { id: "certificates", label: `Certificates (${certificates.length})`, icon: Award },
    { id: "orders", label: "Receipts", icon: Receipt },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="lg:col-span-3">
        <div className="qca-card p-3">
          <div className="mb-3 border-b border-line/70 px-3 pb-3">
            <p className="font-display text-sm font-bold text-ink">{user.fullName}</p>
            <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
          </div>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                    tab === t.id
                      ? "bg-quantum-cyan/15 text-quantum-cyan"
                      : "text-ink-secondary hover:bg-navy-800/70 hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-6 lg:col-span-9">
        {tab === "overview" && (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="qca-card p-5">
                <p className="text-xs text-ink-muted">Overall Progress</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-quantum-cyan">{avgProgress}%</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-navy-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-quantum-cyan to-quantum-violet"
                    style={{ width: `${avgProgress}%` }}
                  />
                </div>
              </div>
              <div className="qca-card p-5">
                <p className="text-xs text-ink-muted">Enrolled Courses</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">{enrolments.length}</p>
                <p className="mt-2 text-[11px] text-ink-faint">Self-paced &amp; flagship tracks</p>
              </div>
              <div className="qca-card p-5">
                <p className="text-xs text-ink-muted">Upcoming Sessions</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                  {bookings.filter((b) => b.status === "CONFIRMED").length}
                </p>
                <p className="mt-2 text-[11px] text-ink-faint">Timezone: {user.timezone}</p>
              </div>
            </div>

            {activeEnrol ? (
              <div className="qca-feature p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge tone="cyan"><Sparkles className="h-3 w-3" /> Continue Learning</Badge>
                  <span className="text-xs font-semibold text-ink-muted">{activeEnrol.progressPct}% complete</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-ink">
                  {activeEnrol.course.title}
                </h2>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-navy-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-quantum-cyan to-quantum-violet transition-all"
                    style={{ width: `${activeEnrol.progressPct}%` }}
                  />
                </div>
                <Link
                  href={`/learn/${activeEnrol.course.slug}`}
                  className={buttonClasses("primary", "md", "mt-5")}
                >
                  Open Learning Workspace →
                </Link>
              </div>
            ) : (
              <div className="qca-feature p-7">
                <h2 className="font-display text-xl font-bold text-ink">Start your first course</h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Browse our curated launch catalogue or try the free readiness quiz.
                </p>
                <div className="mt-4 flex gap-2.5">
                  <Link href="/courses" className={buttonClasses("primary", "sm")}>Explore Courses</Link>
                  <Link href="/diagnostic" className={buttonClasses("secondary", "sm")}>Diagnostic Quiz</Link>
                </div>
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2">
              <div className="qca-card p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                  <Calendar className="h-4 w-4 text-quantum-cyan" />
                  Next Live Session
                </h3>
                {upcomingBooking ? (
                  <div className="mt-3 space-y-2 text-sm">
                    <p className="font-bold text-ink">{upcomingBooking.subjectLabel}</p>
                    <p className="text-xs text-ink-muted">Mentor: {upcomingBooking.mentorName}</p>
                    <p className="font-mono text-xs text-quantum-cyan">
                      {formatDateInTz(upcomingBooking.startAtUtc, user.timezone, {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      ({user.timezone})
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      <a href={`/api/bookings/${upcomingBooking.id}/ics`} className={buttonClasses("secondary", "sm")}>
                        .ics Invite
                      </a>
                      {upcomingBooking.meetingUrl && (
                        <a href={upcomingBooking.meetingUrl} target="_blank" rel="noreferrer" className={buttonClasses("primary", "sm")}>
                          Join Call <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="mt-3">
                    <p className="text-xs text-ink-muted">No upcoming live sessions booked yet.</p>
                    <Link href="/live-tuition/book" className={buttonClasses("secondary", "sm", "mt-3")}>
                      Book Live Session →
                    </Link>
                  </div>
                )}
              </div>

              <div className="qca-card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                    <Bell className="h-4 w-4 text-quantum-cyan" />
                    Notifications ({unreadCount})
                  </h3>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-[11px] font-semibold text-quantum-cyan hover:underline">
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="mt-3 space-y-2.5">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-ink-muted">All caught up.</p>
                  ) : (
                    notifications.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        className={`rounded-xl border p-3 text-xs ${
                          n.isRead
                            ? "border-line/60 bg-navy-900/40 text-ink-muted"
                            : "border-quantum-cyan/35 bg-quantum-cyan/5 text-ink-secondary"
                        }`}
                      >
                        <p className="font-bold text-ink">{n.title}</p>
                        <p className="mt-0.5">{n.body}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "courses" && (
          <div className="grid gap-4 md:grid-cols-2">
            {enrolments.map((e) => (
              <div key={e.id} className="qca-card flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <Badge tone={e.status === "COMPLETED" ? "green" : "cyan"}>{e.status}</Badge>
                  <span className="font-mono text-[11px] text-ink-faint">{e.course.code}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{e.course.title}</h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {e.course.durationLabel}{e.course.mentorName ? ` · ${e.course.mentorName}` : ""}
                </p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-navy-800">
                  <div className="h-full rounded-full bg-quantum-cyan" style={{ width: `${e.progressPct}%` }} />
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-xs font-semibold text-quantum-cyan">{e.progressPct}%</span>
                  <Link href={`/learn/${e.course.slug}`} className={buttonClasses("primary", "sm")}>
                    Resume →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "sessions" && (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="qca-card p-8 text-center">
                <p className="text-sm text-ink-muted">You haven&apos;t booked any live sessions yet.</p>
                <Link href="/live-tuition/book" className={buttonClasses("primary", "sm", "mt-4")}>
                  Book a Session
                </Link>
              </div>
            ) : (
              bookings.map((b) => (
                <div key={b.id} className="qca-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Badge tone={b.status === "COMPLETED" ? "green" : "cyan"}>{b.status}</Badge>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink">{b.subjectLabel}</h3>
                      <p className="text-xs text-ink-muted">
                        {b.mentorName} · Ref {b.bookingRef} · {b.durationMins} mins
                      </p>
                      <p className="mt-1 font-mono text-xs text-quantum-cyan">
                        {formatDateInTz(b.startAtUtc, user.timezone, {
                          weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
                        })}{" "}
                        ({user.timezone})
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a href={`/api/bookings/${b.id}/ics`} className={buttonClasses("secondary", "sm")}>.ics Invite</a>
                      {b.meetingUrl && (
                        <a href={b.meetingUrl} target="_blank" rel="noreferrer" className={buttonClasses("primary", "sm")}>
                          Join <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                  {b.feedback && (
                    <div className="mt-4 rounded-xl border border-quantum-green/30 bg-quantum-green/5 p-4 text-xs">
                      <p className="font-bold text-quantum-green">Mentor Feedback</p>
                      <p className="mt-1 text-ink-secondary">{b.feedback.summary}</p>
                      {b.feedback.nextSteps && (
                        <p className="mt-1 text-ink-muted"><strong>Next steps:</strong> {b.feedback.nextSteps}</p>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "certificates" && (
          <div className="grid gap-4 md:grid-cols-2">
            {certificates.length === 0 ? (
              <div className="qca-card col-span-full p-8 text-center text-sm text-ink-muted">
                Complete all lessons in an enrolled course to automatically earn a verifiable certificate!
              </div>
            ) : (
              certificates.map((c) => (
                <div key={c.verificationCode} className="qca-feature p-6">
                  <Award className="h-8 w-8 text-quantum-amber" />
                  <h3 className="mt-3 font-display text-lg font-bold text-ink">{c.courseTitle}</h3>
                  <p className="mt-1 font-mono text-xs text-quantum-cyan">{c.verificationCode}</p>
                  <p className="mt-1 text-[11px] text-ink-faint">Issued {c.issuedAt.slice(0, 10)}</p>
                  <Link href={`/certificates/${c.verificationCode}`} className={buttonClasses("primary", "sm", "mt-4")}>
                    View &amp; Print Certificate
                  </Link>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "orders" && (
          <div className="overflow-hidden rounded-2xl border border-line bg-navy-850/80">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-navy-800/80 text-xs uppercase text-ink-muted">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-4 py-3 font-mono text-xs text-quantum-cyan">{o.orderNumber}</td>
                    <td className="px-4 py-3 text-xs text-ink-muted">{o.createdAt.slice(0, 10)}</td>
                    <td className="px-4 py-3 font-semibold text-ink">{formatMoney(o.total, o.currency as CurrencyCode)}</td>
                    <td className="px-4 py-3"><Badge tone="green">{o.status}</Badge></td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/orders/${o.id}`} className="text-xs font-semibold text-quantum-cyan hover:underline">
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "settings" && (
          <form onSubmit={saveSettings} className="qca-card max-w-xl space-y-4 p-6">
            <h2 className="font-display text-xl font-bold text-ink">Account Settings</h2>
            <div>
              <label className="qca-label">Full Name</label>
              <input className="qca-input" value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="qca-label">Preferred Currency</label>
                <select
                  className="qca-input"
                  value={profile.preferredCurrency}
                  onChange={(e) => setProfile({ ...profile, preferredCurrency: e.target.value as CurrencyCode })}
                >
                  <option value="GBP">GBP (£)</option>
                  <option value="USD">USD ($)</option>
                  <option value="AUD">AUD (A$)</option>
                </select>
              </div>
              <div>
                <label className="qca-label">Timezone</label>
                <select
                  className="qca-input"
                  value={profile.timezone}
                  onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                >
                  {COMMON_TIMEZONES.map((tz) => (
                    <option key={tz.value} value={tz.value}>{tz.label}</option>
                  ))}
                </select>
              </div>
            </div>
            {user.guardianName && (
              <div className="rounded-xl border border-quantum-green/30 bg-quantum-green/5 p-3 text-xs text-ink-secondary">
                <strong className="text-quantum-green">Guardian Consent Recorded:</strong>{" "}
                {user.guardianName} ({user.guardianEmail})
              </div>
            )}
            {savedMsg && (
              <p className="flex items-center gap-1.5 text-xs text-quantum-green">
                <CheckCircle2 className="h-4 w-4" /> {savedMsg}
              </p>
            )}
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Saving..." : "Save Settings"}
            </Button>

            <div className="border-t border-line/70 pt-4">
              <p className="text-xs font-bold text-ink">Privacy &amp; Data Rights (UK GDPR / Privacy Act)</p>
              <p className="mt-1 text-[11px] text-ink-muted">
                Download a complete JSON copy of your profile, enrolments, study notes, bookings and orders.
              </p>
              <a
                href="/api/account/export"
                className={buttonClasses("secondary", "sm", "mt-3")}
              >
                Export My Data (JSON)
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
