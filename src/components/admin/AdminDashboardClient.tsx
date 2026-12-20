"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Globe,
  Inbox,
  LayoutDashboard,
  Plus,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ENQUIRY_STAGES, type CurrencyCode } from "@/lib/constants";
import { formatMoney } from "@/lib/utils";
import type { ReadinessResult } from "@/lib/readiness";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface AdminCourseRow {
  id: string;
  code: string;
  slug: string;
  title: string;
  status: string;
  divisionName: string;
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  seoTitle: string;
  seoDescription: string;
  readiness: ReadinessResult;
}

export interface AdminProps {
  stats: {
    publishedCourses: number;
    upcomingCourses: number;
    enrolments: number;
    bookings: number;
    openEnquiries: number;
    diagnostics: number;
    revenueByCurrency: Record<string, number>;
  };
  courses: AdminCourseRow[];
  divisions: Array<{ id: string; name: string }>;
  subjects: Array<{ id: string; name: string; divisionId: string }>;
  mentors: Array<{ id: string; displayName: string }>;
  enquiries: Array<{
    id: string;
    fullName: string;
    email: string;
    country: string;
    subjectInterest: string;
    preferredFormat: string;
    message: string;
    stage: string;
    internalNotes: string;
    createdAt: string;
  }>;
  orders: Array<{
    id: string;
    orderNumber: string;
    userEmail: string;
    currency: string;
    total: number;
    status: string;
    provider: string;
    createdAt: string;
  }>;
  testimonials: Array<{
    id: string;
    authorName: string;
    authorRole: string;
    quote: string;
    consentRecorded: boolean;
    isVerified: boolean;
    status: string;
  }>;
  cmsSettings: {
    announcement_enabled: string;
    announcement_text: string;
    announcement_link: string;
  };
  auditLogs: Array<{
    id: string;
    action: string;
    entityType: string;
    details: string;
    createdAt: string;
  }>;
  safeguardingIncidents?: Array<{
    id: string;
    category: string;
    severity: string;
    summary: string;
    status: string;
    reporterRole: string;
    createdAt: string;
  }>;
  b2bOrgs?: Array<{
    id: string;
    orgName: string;
    orgType: string;
    contactName: string;
    contactEmail: string;
    seatCount: number;
    focusArea: string;
    status: string;
    createdAt: string;
  }>;
}

type AdminTab = "overview" | "courses" | "crm" | "orders" | "testimonials" | "safeguarding" | "b2b" | "cms" | "audit";

export function AdminDashboardClient({
  stats,
  courses,
  divisions,
  subjects,
  mentors,
  enquiries,
  orders,
  testimonials,
  cmsSettings,
  auditLogs,
  safeguardingIncidents = [],
  b2bOrgs = [],
}: AdminProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);
  const [crmFilter, setCrmFilter] = useState<string>("ALL");
  const [crmView, setCrmView] = useState<"kanban" | "list">("kanban");
  const [showCreate, setShowCreate] = useState(false);

  const [newCourse, setNewCourse] = useState({
    code: "",
    title: "",
    subtitle: "",
    description: "",
    divisionId: divisions[0]?.id ?? "",
    subjectId: subjects[0]?.id ?? "",
    mentorId: mentors[0]?.id ?? "",
    priceGbp: 99,
    priceUsd: 129,
    priceAud: 189,
  });

  const [banner, setBanner] = useState(cmsSettings);

  const flash = (tone: "ok" | "err", text: string) => {
    setToast({ tone, text });
    setTimeout(() => setToast(null), 5000);
  };

  const updateCourseStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/courses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Could not update status.");
      return;
    }
    flash("ok", `Course status updated to ${status}.`);
    router.refresh();
  };

  const createCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newCourse,
        priceGbp: Math.round(Number(newCourse.priceGbp) * 100),
        priceUsd: Math.round(Number(newCourse.priceUsd) * 100),
        priceAud: Math.round(Number(newCourse.priceAud) * 100),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to create course.");
      return;
    }
    setShowCreate(false);
    setNewCourse({ ...newCourse, code: "", title: "", subtitle: "", description: "" });
    flash("ok", `Draft course ${data.course.code} created.`);
    router.refresh();
  };

  const updateEnquiry = async (id: string, stage: string, internalNotes?: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage, ...(internalNotes !== undefined ? { internalNotes } : {}) }),
    });
    if (res.ok) {
      flash("ok", `Enquiry moved to ${stage}.`);
      router.refresh();
    }
  };

  const moderateTestimonial = async (id: string, status: "APPROVED" | "REJECTED") => {
    const res = await fetch(`/api/admin/testimonials/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, isVerified: status === "APPROVED" }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Moderation failed.");
      return;
    }
    flash("ok", `Testimonial marked ${status}.`);
    router.refresh();
  };

  const saveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(banner),
    });
    if (res.ok) {
      flash("ok", "Site announcement banner updated live!");
      router.refresh();
    }
  };

  const tabs: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "courses", label: `Courses (${courses.length})`, icon: BookOpen },
    { id: "crm", label: `Enquiry CRM (${enquiries.length})`, icon: Inbox },
    { id: "orders", label: `Orders (${orders.length})`, icon: Receipt },
    { id: "testimonials", label: "Testimonials", icon: ShieldCheck },
    { id: "safeguarding", label: `Safeguarding (${safeguardingIncidents.length})`, icon: AlertCircle },
    { id: "b2b", label: `B2B (${b2bOrgs.length})`, icon: Globe },
    { id: "cms", label: "Banner & CMS", icon: Sparkles },
    { id: "audit", label: "Audit Log", icon: ClipboardList },
  ];

  const visibleEnquiries =
    crmFilter === "ALL" ? enquiries : enquiries.filter((e) => e.stage === crmFilter);

  return (
    <div className="space-y-6">
      {toast && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${
            toast.tone === "ok"
              ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
              : "border-quantum-rose/40 bg-quantum-rose/10 text-quantum-rose"
          }`}
        >
          {toast.tone === "ok" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                  : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong hover:text-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ========== OVERVIEW ========== */}
      {tab === "overview" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Published Courses", val: stats.publishedCourses, sub: `${stats.upcomingCourses} upcoming waitlist` },
              { label: "Active Enrolments", val: stats.enrolments, sub: `${stats.bookings} live bookings` },
              { label: "Open Enquiries", val: stats.openEnquiries, sub: "CRM pipeline active" },
              { label: "Diagnostic Checks", val: stats.diagnostics, sub: "Free readiness leads" },
            ].map((k) => (
              <div key={k.label} className="qca-card p-5">
                <p className="text-xs text-ink-muted">{k.label}</p>
                <p className="mt-1 font-display text-3xl font-extrabold text-ink">{k.val}</p>
                <p className="mt-1 text-[11px] text-ink-faint">{k.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="qca-card p-6">
              <h2 className="font-display text-lg font-bold text-ink">Sandbox Revenue by Currency</h2>
              <div className="mt-4 space-y-2.5">
                {(["GBP", "USD", "AUD"] as CurrencyCode[]).map((cur) => (
                  <div key={cur} className="flex items-center justify-between rounded-xl border border-line bg-navy-900/60 px-4 py-3 text-sm">
                    <span className="font-semibold text-ink-secondary">{cur}</span>
                    <span className="font-display text-lg font-extrabold text-quantum-cyan">
                      {formatMoney(stats.revenueByCurrency[cur] ?? 0, cur)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="qca-card p-6">
              <h2 className="font-display text-lg font-bold text-ink">Recent System Activity</h2>
              <div className="mt-4 space-y-2">
                {auditLogs.slice(0, 6).map((l) => (
                  <div key={l.id} className="flex items-center justify-between border-b border-line/50 pb-2 text-xs">
                    <span className="font-mono text-quantum-cyan">{l.action}</span>
                    <span className="text-ink-faint">{l.createdAt.slice(0, 16).replace("T", " ")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========== COURSES & READINESS SCORE ========== */}
      {tab === "courses" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Course Builder &amp; Launch Readiness Score (PRD §9.1)
              </h2>
              <p className="text-xs text-ink-muted">
                Publishing enforces mandatory readiness blockers automatically.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/admin/v3" className="inline-flex items-center gap-1.5 rounded-xl border border-quantum-cyan/40 bg-quantum-cyan/10 px-3.5 py-2 text-xs font-semibold text-quantum-cyan hover:border-quantum-cyan">
                v3.0 Governance ↗
              </Link>
              <Link href="/admin/international" className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:border-amber-400">
                International Ops ↗
              </Link>
              <Link href="/admin/editor" className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-navy-800 px-3.5 py-2 text-xs font-semibold text-quantum-cyan hover:border-quantum-cyan">
                Split-Pane Lesson Studio ↗
              </Link>
              <Button variant="primary" size="sm" onClick={() => setShowCreate((v) => !v)}>
                <Plus className="h-4 w-4" /> New Draft Course
              </Button>
            </div>
          </div>

          {showCreate && (
            <form onSubmit={createCourse} className="qca-feature space-y-4 p-6">
              <h3 className="font-display text-lg font-bold text-ink">Create New Draft Course</h3>
              <div className="grid gap-3 sm:grid-cols-3">
                <input required className="qca-input" placeholder="Code (e.g. AI09)" value={newCourse.code} onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })} />
                <input required className="qca-input sm:col-span-2" placeholder="Course Title" value={newCourse.title} onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })} />
              </div>
              <input required className="qca-input" placeholder="Short subtitle" value={newCourse.subtitle} onChange={(e) => setNewCourse({ ...newCourse, subtitle: e.target.value })} />
              <textarea required rows={2} className="qca-input" placeholder="Full description (60+ chars recommended)" value={newCourse.description} onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })} />
              <div className="grid gap-3 sm:grid-cols-3">
                <select className="qca-input" value={newCourse.divisionId} onChange={(e) => setNewCourse({ ...newCourse, divisionId: e.target.value })}>
                  {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <select className="qca-input" value={newCourse.subjectId} onChange={(e) => setNewCourse({ ...newCourse, subjectId: e.target.value })}>
                  {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
                <select className="qca-input" value={newCourse.mentorId} onChange={(e) => setNewCourse({ ...newCourse, mentorId: e.target.value })}>
                  {mentors.map((m) => <option key={m.id} value={m.id}>{m.displayName}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <Button type="submit" variant="primary" size="sm">Create Draft</Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {courses.map((c) => {
              const score = c.readiness.total;
              const isExp = expandedCourse === c.id;
              return (
                <div key={c.id} className="qca-card p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-ink-faint">{c.code}</span>
                        <Badge tone={c.status === "PUBLISHED" ? "green" : c.status === "UPCOMING" ? "violet" : "amber"}>
                          {c.status}
                        </Badge>
                        <span className="text-[11px] text-ink-muted">{c.divisionName}</span>
                      </div>
                      <Link href={`/courses/${c.slug}`} className="mt-1 block font-display text-base font-bold text-ink hover:text-quantum-cyan">
                        {c.title}
                      </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <div className="w-36">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-ink-muted">Readiness</span>
                          <span className={`font-bold ${score >= 80 ? "text-quantum-green" : score >= 50 ? "text-quantum-amber" : "text-quantum-rose"}`}>
                            {score}%
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-navy-800">
                          <div
                            className={`h-full rounded-full ${score >= 80 ? "bg-quantum-green" : score >= 50 ? "bg-quantum-amber" : "bg-quantum-rose"}`}
                            style={{ width: `${score}%` }}
                          />
                        </div>
                      </div>

                      <select
                        aria-label="Course status"
                        className="rounded-lg border border-line bg-navy-900 px-2.5 py-1.5 text-xs text-ink"
                        value={c.status}
                        onChange={(e) => updateCourseStatus(c.id, e.target.value)}
                      >
                        <option value="DRAFT">DRAFT</option>
                        <option value="UPCOMING">UPCOMING</option>
                        <option value="PUBLISHED">PUBLISHED</option>
                        <option value="ARCHIVED">ARCHIVED</option>
                      </select>

                      <Button variant="secondary" size="sm" onClick={() => setExpandedCourse(isExp ? null : c.id)}>
                        {isExp ? "Hide Checklist" : "Checklist"}
                      </Button>
                    </div>
                  </div>

                  {isExp && (
                    <div className="mt-4 grid gap-2.5 border-t border-line/70 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                      {c.readiness.items.map((item) => (
                        <div
                          key={item.key}
                          className={`rounded-xl border p-3 text-xs ${
                            item.passed
                              ? "border-quantum-green/30 bg-quantum-green/5"
                              : "border-amber-500/30 bg-amber-500/5"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-ink">{item.label}</span>
                            <span className="font-mono text-[11px]">{item.score}/{item.weight}%</span>
                          </div>
                          {!item.passed && <p className="mt-1 text-[11px] text-ink-muted">{item.hint}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========== ENQUIRY CRM (KANBAN + LIST) ========== */}
      {tab === "crm" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {["ALL", ...ENQUIRY_STAGES].map((st) => (
                <button
                  key={st}
                  onClick={() => setCrmFilter(st)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    crmFilter === st
                      ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                      : "border-line bg-navy-850 text-ink-secondary"
                  }`}
                >
                  {st.replace(/_/g, " ")}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5 rounded-xl border border-line bg-navy-900 p-1 text-xs">
              <button onClick={() => setCrmView("kanban")} className={`rounded-lg px-2.5 py-1 font-semibold ${crmView === "kanban" ? "bg-quantum-cyan/20 text-quantum-cyan" : "text-ink-muted"}`}>Kanban</button>
              <button onClick={() => setCrmView("list")} className={`rounded-lg px-2.5 py-1 font-semibold ${crmView === "list" ? "bg-quantum-cyan/20 text-quantum-cyan" : "text-ink-muted"}`}>List</button>
            </div>
          </div>

          {crmView === "kanban" ? (
            <div className="grid gap-3 overflow-x-auto md:grid-cols-3 lg:grid-cols-6">
              {ENQUIRY_STAGES.map((stage) => {
                const col = enquiries.filter((e) => e.stage === stage);
                return (
                  <div key={stage} className="min-w-[180px] rounded-2xl border border-line bg-navy-900/70 p-3">
                    <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                      <span>{stage.replace(/_/g, " ")}</span>
                      <Badge tone="neutral">{col.length}</Badge>
                    </div>
                    <div className="space-y-2">
                      {col.map((e) => (
                        <div key={e.id} className="rounded-xl border border-line/80 bg-navy-850 p-3 text-[11px]">
                          <p className="font-bold text-ink">{e.fullName}</p>
                          <p className="truncate text-ink-muted">{e.subjectInterest}</p>
                          <select
                            aria-label="Move CRM card"
                            className="mt-2 w-full rounded bg-navy-900 px-1.5 py-1 text-[10px] text-quantum-cyan"
                            value={e.stage}
                            onChange={(ev) => updateEnquiry(e.id, ev.target.value)}
                          >
                            {ENQUIRY_STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : visibleEnquiries.length === 0 ? (
            <div className="qca-card p-8 text-center text-sm text-ink-muted">
              No enquiries in this stage yet. Submit one on <code>/contact</code> to see it flow here live!
            </div>
          ) : (
            visibleEnquiries.map((e) => (
              <div key={e.id} className="qca-card space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-bold text-ink">{e.fullName}</p>
                    <p className="text-xs text-ink-muted">
                      {e.email} · {e.country} · {e.subjectInterest} · {e.preferredFormat}
                    </p>
                  </div>
                  <select
                    aria-label="CRM stage"
                    className="rounded-lg border border-line bg-navy-900 px-3 py-1.5 text-xs font-semibold text-quantum-cyan"
                    value={e.stage}
                    onChange={(ev) => updateEnquiry(e.id, ev.target.value)}
                  >
                    {ENQUIRY_STAGES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <p className="rounded-xl border border-line/60 bg-navy-900/60 p-3 text-xs text-ink-secondary">
                  {e.message}
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {/* ========== SAFEGUARDING CASE LOG ========== */}
      {tab === "safeguarding" && (
        <div className="space-y-3">
          {safeguardingIncidents.length === 0 ? (
            <div className="qca-card p-8 text-center text-sm text-ink-muted">
              Zero open safeguarding incidents. All minor-protection controls active.
            </div>
          ) : (
            safeguardingIncidents.map((inc) => (
              <div key={inc.id} className="qca-card flex flex-wrap items-start justify-between gap-3 p-5 text-xs">
                <div>
                  <div className="flex gap-2">
                    <Badge tone={inc.severity === "HIGH" || inc.severity === "CRITICAL" ? "rose" : "amber"}>{inc.severity}</Badge>
                    <Badge tone="neutral">{inc.category}</Badge>
                    <Badge tone={inc.status === "RESOLVED" ? "green" : "cyan"}>{inc.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-ink-secondary">{inc.summary}</p>
                  <p className="mt-1 text-ink-faint">Reporter role: {inc.reporterRole} · {inc.createdAt.slice(0, 10)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ========== B2B ORGANISATIONS ========== */}
      {tab === "b2b" && (
        <div className="space-y-3">
          {b2bOrgs.length === 0 ? (
            <div className="qca-card p-8 text-center text-sm text-ink-muted">
              No school or corporate B2B seat requests yet. Visit <code>/b2b</code> to test the form!
            </div>
          ) : (
            b2bOrgs.map((org) => (
              <div key={org.id} className="qca-card flex flex-wrap items-center justify-between gap-3 p-5 text-xs">
                <div>
                  <p className="font-display text-base font-bold text-ink">{org.orgName}</p>
                  <p className="text-ink-muted">{org.orgType} · {org.contactName} ({org.contactEmail}) · {org.focusArea}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="cyan">{org.seatCount} seats</Badge>
                  <Badge tone="amber">{org.status}</Badge>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ========== ORDERS ========== */}
      {tab === "orders" && (
        <div className="overflow-hidden rounded-2xl border border-line bg-navy-850/80">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-navy-800 uppercase text-ink-muted">
                <tr>
                  <th className="px-4 py-3">Order #</th>
                  <th className="px-4 py-3">Learner</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Provider</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="px-4 py-3 font-mono text-quantum-cyan">{o.orderNumber}</td>
                    <td className="px-4 py-3 text-ink-secondary">{o.userEmail}</td>
                    <td className="px-4 py-3 font-bold text-ink">{formatMoney(o.total, o.currency as CurrencyCode)}</td>
                    <td className="px-4 py-3 text-ink-muted">{o.provider}</td>
                    <td className="px-4 py-3"><Badge tone="green">{o.status}</Badge></td>
                    <td className="px-4 py-3 text-ink-faint">{o.createdAt.slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========== TESTIMONIALS ========== */}
      {tab === "testimonials" && (
        <div className="space-y-4">
          {testimonials.length === 0 ? (
            <div className="qca-card p-8 text-center text-sm text-ink-muted">
              <ShieldCheck className="mx-auto mb-2 h-8 w-8 text-quantum-green" />
              No submitted testimonials pending review. Only verified, consented feedback is ever published.
            </div>
          ) : (
            testimonials.map((t) => (
              <div key={t.id} className="qca-card flex flex-wrap items-start justify-between gap-4 p-5">
                <div className="max-w-xl">
                  <Badge tone={t.status === "APPROVED" ? "green" : "amber"}>{t.status}</Badge>
                  <p className="mt-2 text-sm text-ink-secondary">“{t.quote}”</p>
                  <p className="mt-1 text-xs font-bold text-ink">{t.authorName} · {t.authorRole}</p>
                  <p className="text-[11px] text-ink-faint">Consent recorded: {t.consentRecorded ? "Yes ✓" : "No"}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" onClick={() => moderateTestimonial(t.id, "APPROVED")}>Approve</Button>
                  <Button variant="danger" size="sm" onClick={() => moderateTestimonial(t.id, "REJECTED")}>Reject</Button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ========== CMS BANNER ========== */}
      {tab === "cms" && (
        <form onSubmit={saveBanner} className="qca-card max-w-2xl space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Sparkles className="h-5 w-5 text-quantum-cyan" />
            Site Announcement Strip
          </h2>
          <div>
            <label className="qca-label">Enabled</label>
            <select
              className="qca-input"
              value={banner.announcement_enabled}
              onChange={(e) => setBanner({ ...banner, announcement_enabled: e.target.value })}
            >
              <option value="true">Visible</option>
              <option value="false">Hidden</option>
            </select>
          </div>
          <div>
            <label className="qca-label">Banner Text</label>
            <input
              className="qca-input"
              value={banner.announcement_text}
              onChange={(e) => setBanner({ ...banner, announcement_text: e.target.value })}
            />
          </div>
          <div>
            <label className="qca-label">Banner Link</label>
            <input
              className="qca-input"
              value={banner.announcement_link}
              onChange={(e) => setBanner({ ...banner, announcement_link: e.target.value })}
            />
          </div>
          <Button type="submit" variant="primary">Save Live Banner</Button>
        </form>
      )}

      {/* ========== AUDIT LOG ========== */}
      {tab === "audit" && (
        <div className="overflow-hidden rounded-2xl border border-line bg-navy-850/80">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-navy-800 uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {auditLogs.map((l) => (
                <tr key={l.id}>
                  <td className="px-4 py-2.5 text-ink-faint">{l.createdAt.slice(0, 19).replace("T", " ")}</td>
                  <td className="px-4 py-2.5 font-mono text-quantum-cyan">{l.action}</td>
                  <td className="px-4 py-2.5 text-ink-secondary">{l.entityType}</td>
                  <td className="max-w-xs truncate px-4 py-2.5 font-mono text-[11px] text-ink-muted">{l.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
