"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { ENQUIRY_STAGES, type CurrencyCode } from "@/lib/constants";
import { formatMoney } from "@/lib/utils";
import type { ReadinessResult } from "@/lib/readiness";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AnimatedCounter,
  AnimatedProgressBar,
  QCA_EASE,
  SpotlightCard,
} from "@/components/motion/MotionPrimitives";

export interface AdminCourseRow {
  id: string;
  code: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  level: string;
  format: string;
  durationLabel: string;
  isFlagship: boolean;
  divisionId: string;
  divisionName: string;
  subjectId: string;
  mentorId: string | null;
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  seoTitle: string;
  seoDescription: string;
  readiness: ReadinessResult;
}

export interface AdminTuitionRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  subjectId: string;
  subjectName: string;
  mentorId: string | null;
  mentorName: string;
  deliveryFormat: string;
  durationMins: number;
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  isPublished: boolean;
}

export interface AdminArticleRow {
  id: string;
  slug: string;
  title: string;
  pillar: string;
  excerpt: string;
  contentMd: string;
  readingMins: number;
  isPublished: boolean;
}

export interface AdminStudioProps {
  stats: {
    publishedCourses: number;
    upcomingCourses: number;
    totalCourses: number;
    enrolments: number;
    bookings: number;
    openEnquiries: number;
    diagnostics: number;
    usersCount: number;
    revenueByCurrency: Record<string, number>;
  };
  courses: AdminCourseRow[];
  tuitionOfferings: AdminTuitionRow[];
  articles: AdminArticleRow[];
  divisions: Array<{ id: string; name: string; count: number }>;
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
  safeguardingIncidents: Array<{
    id: string;
    category: string;
    severity: string;
    summary: string;
    status: string;
    reporterRole: string;
    createdAt: string;
  }>;
  b2bOrgs: Array<{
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

export function AdminStudioClient(props: AdminStudioProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "overview";

  const [toast, setToast] = useState<{ tone: "ok" | "err"; text: string } | null>(null);
  const [courseSearch, setCourseSearch] = useState("");
  const [crmFilter, setCrmFilter] = useState("ALL");

  // Modal states
  const [courseModal, setCourseModal] = useState<{ mode: "create" | "edit"; row?: AdminCourseRow } | null>(null);
  const [tuitionModal, setTuitionModal] = useState<{ mode: "create" | "edit"; row?: AdminTuitionRow } | null>(null);
  const [articleModal, setArticleModal] = useState<{ mode: "create" | "edit"; row?: AdminArticleRow } | null>(null);
  const [testModal, setTestModal] = useState(false);

  // Forms
  const [courseForm, setCourseForm] = useState({
    code: "",
    title: "",
    subtitle: "",
    description: "",
    divisionId: props.divisions[0]?.id ?? "",
    subjectId: props.subjects[0]?.id ?? "",
    mentorId: props.mentors[0]?.id ?? "",
    level: "BEGINNER",
    format: "RECORDED_LIVE",
    durationLabel: "6 weeks",
    status: "DRAFT",
    isFlagship: false,
    priceGbp: 99,
    priceUsd: 129,
    priceAud: 189,
    seoTitle: "",
    seoDescription: "",
  });

  const [tuitionForm, setTuitionForm] = useState({
    title: "",
    subtitle: "",
    description: "",
    subjectId: props.subjects[0]?.id ?? "",
    mentorId: props.mentors[0]?.id ?? "",
    deliveryFormat: "ONE_TO_ONE",
    durationMins: 60,
    priceGbp: 45,
    priceUsd: 60,
    priceAud: 90,
    isPublished: true,
  });

  const [articleForm, setArticleForm] = useState({
    title: "",
    pillar: "AI Engineering",
    excerpt: "",
    contentMd: "",
    readingMins: 5,
    isPublished: true,
  });

  const [testForm, setTestForm] = useState({
    authorName: "",
    authorRole: "",
    quote: "",
    consentRecorded: false,
  });

  const [banner, setBanner] = useState(props.cmsSettings);

  const flash = (tone: "ok" | "err", text: string) => {
    setToast({ tone, text });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- Course CRUD ---
  const openCreateCourse = () => {
    setCourseForm({
      code: "",
      title: "",
      subtitle: "",
      description: "",
      divisionId: props.divisions[0]?.id ?? "",
      subjectId: props.subjects[0]?.id ?? "",
      mentorId: props.mentors[0]?.id ?? "",
      level: "BEGINNER",
      format: "RECORDED_LIVE",
      durationLabel: "6 weeks",
      status: "DRAFT",
      isFlagship: false,
      priceGbp: 99,
      priceUsd: 129,
      priceAud: 189,
      seoTitle: "",
      seoDescription: "",
    });
    setCourseModal({ mode: "create" });
  };

  const openEditCourse = (c: AdminCourseRow) => {
    setCourseForm({
      code: c.code,
      title: c.title,
      subtitle: c.subtitle,
      description: c.description,
      divisionId: c.divisionId,
      subjectId: c.subjectId,
      mentorId: c.mentorId ?? "",
      level: c.level,
      format: c.format,
      durationLabel: c.durationLabel,
      status: c.status,
      isFlagship: c.isFlagship,
      priceGbp: Math.round(c.priceGbp / 100),
      priceUsd: Math.round(c.priceUsd / 100),
      priceAud: Math.round(c.priceAud / 100),
      seoTitle: c.seoTitle,
      seoDescription: c.seoDescription,
    });
    setCourseModal({ mode: "edit", row: c });
  };

  const saveCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...courseForm,
      priceGbp: Math.round(Number(courseForm.priceGbp) * 100),
      priceUsd: Math.round(Number(courseForm.priceUsd) * 100),
      priceAud: Math.round(Number(courseForm.priceAud) * 100),
      mentorId: courseForm.mentorId || null,
    };
    const isEdit = courseModal?.mode === "edit" && courseModal.row;
    const url = isEdit ? `/api/admin/courses/${courseModal.row!.id}` : "/api/admin/courses";
    const res = await fetch(url, {
      method: isEdit ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Could not save course.");
      return;
    }
    setCourseModal(null);
    flash("ok", isEdit ? "Course updated successfully." : "New draft course created.");
    router.refresh();
  };

  const deleteCourse = async (id: string, title: string) => {
    if (!window.confirm(`Delete course "${title}" permanently? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", `Deleted course "${title}".`);
      router.refresh();
    } else {
      flash("err", "Failed to delete course.");
    }
  };

  // --- Tuition CRUD ---
  const openCreateTuition = () => {
    setTuitionForm({
      title: "",
      subtitle: "",
      description: "",
      subjectId: props.subjects[0]?.id ?? "",
      mentorId: props.mentors[0]?.id ?? "",
      deliveryFormat: "ONE_TO_ONE",
      durationMins: 60,
      priceGbp: 45,
      priceUsd: 60,
      priceAud: 90,
      isPublished: true,
    });
    setTuitionModal({ mode: "create" });
  };

  const openEditTuition = (t: AdminTuitionRow) => {
    setTuitionForm({
      title: t.title,
      subtitle: t.subtitle,
      description: t.description,
      subjectId: t.subjectId,
      mentorId: t.mentorId ?? "",
      deliveryFormat: t.deliveryFormat,
      durationMins: t.durationMins,
      priceGbp: Math.round(t.priceGbp / 100),
      priceUsd: Math.round(t.priceUsd / 100),
      priceAud: Math.round(t.priceAud / 100),
      isPublished: t.isPublished,
    });
    setTuitionModal({ mode: "edit", row: t });
  };

  const saveTuition = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...tuitionForm,
      durationMins: Number(tuitionForm.durationMins),
      priceGbp: Math.round(Number(tuitionForm.priceGbp) * 100),
      priceUsd: Math.round(Number(tuitionForm.priceUsd) * 100),
      priceAud: Math.round(Number(tuitionForm.priceAud) * 100),
      mentorId: tuitionForm.mentorId || null,
    };
    const isEdit = tuitionModal?.mode === "edit" && tuitionModal.row;
    const res = await fetch(
      isEdit ? `/api/admin/tuition/${tuitionModal.row!.id}` : "/api/admin/tuition",
      {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Could not save tuition offering.");
      return;
    }
    setTuitionModal(null);
    flash("ok", isEdit ? "Tuition offering updated." : "Tuition offering added.");
    router.refresh();
  };

  const deleteTuition = async (id: string, title: string) => {
    if (!window.confirm(`Delete tuition offering "${title}"?`)) return;
    const res = await fetch(`/api/admin/tuition/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", `Deleted "${title}".`);
      router.refresh();
    } else {
      flash("err", "Failed to delete tuition offering.");
    }
  };

  // --- Articles CRUD ---
  const openCreateArticle = () => {
    setArticleForm({
      title: "",
      pillar: "AI Engineering",
      excerpt: "",
      contentMd: "## Introduction\n\nWrite Markdown content here...",
      readingMins: 5,
      isPublished: true,
    });
    setArticleModal({ mode: "create" });
  };

  const openEditArticle = (a: AdminArticleRow) => {
    setArticleForm({
      title: a.title,
      pillar: a.pillar,
      excerpt: a.excerpt,
      contentMd: a.contentMd,
      readingMins: a.readingMins,
      isPublished: a.isPublished,
    });
    setArticleModal({ mode: "edit", row: a });
  };

  const saveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEdit = articleModal?.mode === "edit" && articleModal.row;
    const res = await fetch(
      isEdit ? `/api/admin/articles/${articleModal.row!.id}` : "/api/admin/articles",
      {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...articleForm, readingMins: Number(articleForm.readingMins) }),
      }
    );
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Could not save article.");
      return;
    }
    setArticleModal(null);
    flash("ok", isEdit ? "Article updated." : "Article created.");
    router.refresh();
  };

  const deleteArticle = async (id: string, title: string) => {
    if (!window.confirm(`Delete article "${title}"?`)) return;
    const res = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", `Deleted "${title}".`);
      router.refresh();
    }
  };

  // --- Enquiries ---
  const updateEnquiryStage = async (id: string, stage: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage }),
    });
    if (res.ok) {
      flash("ok", `Enquiry moved to ${stage}.`);
      router.refresh();
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", "Enquiry deleted.");
      router.refresh();
    }
  };

  // --- Testimonials ---
  const createTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(testForm),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Could not add testimonial.");
      return;
    }
    setTestModal(false);
    setTestForm({ authorName: "", authorRole: "", quote: "", consentRecorded: false });
    flash("ok", "Testimonial added to pending moderation queue.");
    router.refresh();
  };

  const moderateTestimonial = async (id: string, status: string) => {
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

  const deleteTestimonial = async (id: string) => {
    if (!window.confirm("Delete this testimonial?")) return;
    const res = await fetch(`/api/admin/testimonials/${id}`, { method: "DELETE" });
    if (res.ok) {
      flash("ok", "Testimonial deleted.");
      router.refresh();
    }
  };

  const updateSafeguarding = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/safeguarding/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      flash("ok", `Safeguarding incident marked ${status}.`);
      router.refresh();
    }
  };

  const saveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(banner),
    });
    if (res.ok) {
      flash("ok", "Site announcement banner saved!");
      router.refresh();
    }
  };

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    if (!q) return props.courses;
    return props.courses.filter((c) =>
      `${c.code} ${c.title} ${c.divisionName} ${c.status}`.toLowerCase().includes(q)
    );
  }, [props.courses, courseSearch]);

  const visibleEnquiries =
    crmFilter === "ALL" ? props.enquiries : props.enquiries.filter((e) => e.stage === crmFilter);

  const maxDivCount = Math.max(1, ...props.divisions.map((d) => d.count));

  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Title Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line/70 pb-5">
        <div>
          <p className="qca-eyebrow mb-1.5">QCA Studio · Admin Control</p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {tab === "overview" && "Academy Metrics Dashboard"}
            {tab === "courses" && `Courses Manager (${props.courses.length})`}
            {tab === "tuition" && `Live Tuition Offerings (${props.tuitionOfferings.length})`}
            {tab === "articles" && `Articles & SEO Library (${props.articles.length})`}
            {tab === "crm" && `Enquiry CRM (${props.enquiries.length})`}
            {tab === "testimonials" && `Testimonials Moderation (${props.testimonials.length})`}
            {tab === "orders" && `Orders & Revenue (${props.orders.length})`}
            {tab === "safeguarding" && `Safeguarding Incidents (${props.safeguardingIncidents.length})`}
            {tab === "b2b" && `Schools & Corporate B2B (${props.b2bOrgs.length})`}
            {tab === "cms" && "Site Announcement Banner CMS"}
            {tab === "audit" && `Audit Log (${props.auditLogs.length})`}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={openCreateCourse}>
            <Plus className="h-4 w-4" /> Add Course
          </Button>
          <Button variant="secondary" size="sm" onClick={openCreateTuition}>
            <Plus className="h-4 w-4" /> Add Tuition
          </Button>
          <Button variant="secondary" size="sm" onClick={openCreateArticle}>
            <Plus className="h-4 w-4" /> Add Article
          </Button>
        </div>
      </div>

      {toast && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-semibold ${
            toast.tone === "ok"
              ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
              : "border-quantum-rose/40 bg-quantum-rose/10 text-quantum-rose"
          }`}
        >
          <span className="flex items-center gap-2">
            {toast.tone === "ok" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {toast.text}
          </span>
          <button type="button" onClick={() => setToast(null)} aria-label="Dismiss toast">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2, ease: QCA_EASE }}
        >
          {/* ========== OVERVIEW ========== */}
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Total Courses", val: props.stats.totalCourses, sub: `${props.stats.publishedCourses} published · ${props.stats.upcomingCourses} upcoming`, color: "text-quantum-cyan" },
                  { label: "Registered Users", val: props.stats.usersCount, sub: `${props.stats.enrolments} active enrolments`, color: "text-quantum-green" },
                  { label: "Live Bookings", val: props.stats.bookings, sub: `${props.tuitionOfferings.length} tuition offerings`, color: "text-quantum-violet" },
                  { label: "Open Enquiries", val: props.stats.openEnquiries, sub: `${props.stats.diagnostics} diagnostic leads`, color: "text-quantum-amber" },
                ].map((k) => (
                  <SpotlightCard key={k.label} className="p-5">
                    <p className="text-xs font-medium text-ink-muted">{k.label}</p>
                    <p className={`mt-1.5 font-display text-3xl font-extrabold ${k.color}`}>
                      <AnimatedCounter value={k.val} />
                    </p>
                    <p className="mt-1 text-[11px] text-ink-faint">{k.sub}</p>
                  </SpotlightCard>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="qca-card space-y-4 p-6 lg:col-span-6">
                  <h2 className="font-display text-base font-bold text-ink">
                    Courses by Learning Division
                  </h2>
                  {props.divisions.map((d, idx) => (
                    <div key={d.id} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium text-ink-secondary">{d.name}</span>
                        <span className="font-mono text-quantum-cyan">{d.count} courses</span>
                      </div>
                      <AnimatedProgressBar
                        percent={(d.count / maxDivCount) * 100}
                        delay={idx * 0.08}
                        heightClass="h-2.5"
                        colorClass={
                          idx === 0
                            ? "bg-quantum-cyan"
                            : idx === 1
                            ? "bg-quantum-green"
                            : "bg-quantum-violet"
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="qca-card p-6 lg:col-span-6">
                  <h2 className="mb-4 font-display text-base font-bold text-ink">
                    Sandbox Revenue by Currency
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(["GBP", "USD", "AUD"] as CurrencyCode[]).map((curr) => {
                      const amt = props.stats.revenueByCurrency[curr] ?? 0;
                      const sym = curr === "GBP" ? "£" : curr === "USD" ? "$" : "A$";
                      return (
                        <div key={curr} className="rounded-xl border border-line bg-navy-900/75 p-4">
                          <p className="text-[11px] font-semibold text-ink-muted">{curr}</p>
                          <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-quantum-green">
                            {amt === 0 ? `${sym}0.00` : formatMoney(amt, curr)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line/70 pt-4 text-xs">
                    <Link href="/admin/v3" className="rounded-lg border border-quantum-cyan/40 bg-quantum-cyan/10 px-3 py-1.5 font-semibold text-quantum-cyan hover:border-quantum-cyan">
                      AI Act &amp; v3.0 Console ↗
                    </Link>
                    <Link href="/admin/international" className="rounded-lg border border-quantum-amber/40 bg-quantum-amber/10 px-3 py-1.5 font-semibold text-quantum-amber hover:border-quantum-amber">
                      International Ops ↗
                    </Link>
                    <Link href="/admin/editor" className="rounded-lg border border-quantum-violet/40 bg-quantum-violet/10 px-3 py-1.5 font-semibold text-quantum-violet hover:border-quantum-violet">
                      Split Lesson Studio ↗
                    </Link>
                  </div>
                </div>
              </div>

              <div className="qca-card p-6">
                <h2 className="mb-3 font-display text-base font-bold text-ink">Recent Admin Activity</h2>
                <div className="divide-y divide-line/60">
                  {props.auditLogs.slice(0, 6).map((l) => (
                    <div key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                      <span className="font-mono text-quantum-cyan">{l.action}</span>
                      <span className="text-ink-muted">{l.entityType}</span>
                      <span className="text-ink-faint">{new Date(l.createdAt).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========== COURSES CRUD ========== */}
          {tab === "courses" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <input
                    value={courseSearch}
                    onChange={(e) => setCourseSearch(e.target.value)}
                    placeholder="Filter by code, title, division, status..."
                    className="qca-input pl-9"
                  />
                </div>
                <Button variant="primary" size="sm" onClick={openCreateCourse}>
                  <Plus className="h-4 w-4" /> New Course
                </Button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-line bg-navy-900/75">
                <table className="w-full min-w-[760px] text-left text-xs">
                  <thead className="border-b border-line bg-navy-850/90 text-[11px] uppercase tracking-wider text-ink-muted">
                    <tr>
                      <th className="px-4 py-3">Code / Title</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Pricing (GBP)</th>
                      <th className="px-4 py-3">Readiness</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60">
                    {filteredCourses.map((c) => (
                      <tr key={c.id} className="hover:bg-navy-850/50">
                        <td className="px-4 py-3">
                          <p className="font-mono text-[11px] text-quantum-cyan">{c.code} · {c.divisionName}</p>
                          <p className="font-semibold text-ink">{c.title}</p>
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={c.status === "PUBLISHED" ? "green" : c.status === "UPCOMING" ? "violet" : "amber"}>
                            {c.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 font-mono text-ink-secondary">
                          {formatMoney(c.priceGbp, "GBP")}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-ink-secondary">{c.readiness.total}%</span>
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-navy-800">
                              <div
                                className={`h-full rounded-full ${c.readiness.canPublish ? "bg-quantum-green" : "bg-quantum-amber"}`}
                                style={{ width: `${c.readiness.total}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <Link
                              href={`/courses/${c.slug}`}
                              title="View live page"
                              className="rounded-lg border border-line p-1.5 text-ink-muted hover:border-quantum-cyan hover:text-quantum-cyan"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => openEditCourse(c)}
                              title="Edit course"
                              className="rounded-lg border border-line p-1.5 text-ink-muted hover:border-quantum-cyan hover:text-quantum-cyan"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteCourse(c.id, c.title)}
                              title="Delete course"
                              className="rounded-lg border border-line p-1.5 text-ink-muted hover:border-quantum-rose hover:text-quantum-rose"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ========== TUITION CRUD ========== */}
          {tab === "tuition" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="primary" size="sm" onClick={openCreateTuition}>
                  <Plus className="h-4 w-4" /> New Tuition Offering
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {props.tuitionOfferings.map((t) => (
                  <div key={t.id} className="qca-card flex flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone={t.isPublished ? "green" : "neutral"}>
                          {t.deliveryFormat} · {t.durationMins}m
                        </Badge>
                        <span className="font-mono text-sm font-bold text-quantum-cyan">
                          {formatMoney(t.priceGbp, "GBP")}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-ink">{t.title}</h3>
                      <p className="mt-1 text-xs text-ink-muted">{t.subtitle}</p>
                      <p className="mt-2 text-[11px] text-ink-faint">
                        {t.subjectName} · {t.mentorName}
                      </p>
                    </div>
                    <div className="flex justify-end gap-2 border-t border-line/70 pt-3">
                      <Button size="sm" variant="secondary" onClick={() => openEditTuition(t)}>
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => deleteTuition(t.id, t.title)}>
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== ARTICLES CRUD ========== */}
          {tab === "articles" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="primary" size="sm" onClick={openCreateArticle}>
                  <Plus className="h-4 w-4" /> New Article
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {props.articles.map((a) => (
                  <div key={a.id} className="qca-card flex flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone={a.isPublished ? "cyan" : "neutral"}>{a.pillar}</Badge>
                        <span className="text-[11px] text-ink-faint">{a.readingMins} min read</span>
                      </div>
                      <h3 className="mt-3 font-display text-base font-bold text-ink">{a.title}</h3>
                      <p className="mt-1 text-xs text-ink-muted line-clamp-2">{a.excerpt}</p>
                    </div>
                    <div className="flex justify-between gap-2 border-t border-line/70 pt-3">
                      <Link href={`/resources/${a.slug}`} className="text-xs font-semibold text-quantum-cyan hover:underline">
                        View →
                      </Link>
                      <div className="flex gap-2">
                        <Button size="sm" variant="secondary" onClick={() => openEditArticle(a)}>
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => deleteArticle(a.id, a.title)}>
                          <Trash2 className="h-3.5 w-3.5" /> Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== ENQUIRY CRM ========== */}
          {tab === "crm" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {["ALL", ...ENQUIRY_STAGES].map((st) => (
                  <button
                    key={st}
                    onClick={() => setCrmFilter(st)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      crmFilter === st
                        ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                        : "border-line bg-navy-850 text-ink-muted hover:text-ink"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {visibleEnquiries.map((eq) => (
                  <div key={eq.id} className="qca-card p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-ink">
                          {eq.fullName} <span className="text-xs font-normal text-ink-muted">({eq.email})</span>
                        </p>
                        <p className="mt-0.5 text-xs text-quantum-cyan">
                          {eq.subjectInterest} · {eq.country} · {eq.preferredFormat}
                        </p>
                        <p className="mt-2 text-xs text-ink-secondary">{eq.message}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Update stage"
                          value={eq.stage}
                          onChange={(e) => updateEnquiryStage(eq.id, e.target.value)}
                          className="rounded-lg border border-line bg-navy-900 px-2.5 py-1.5 text-xs text-ink"
                        >
                          {ENQUIRY_STAGES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                        <button
                          type="button"
                          onClick={() => deleteEnquiry(eq.id)}
                          aria-label="Delete enquiry"
                          className="rounded-lg border border-line p-1.5 text-ink-muted hover:border-quantum-rose hover:text-quantum-rose"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== TESTIMONIALS ========== */}
          {tab === "testimonials" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="primary" size="sm" onClick={() => setTestModal(true)}>
                  <Plus className="h-4 w-4" /> Add Testimonial
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {props.testimonials.map((t) => (
                  <div key={t.id} className="qca-card space-y-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={t.status === "APPROVED" ? "green" : t.status === "REJECTED" ? "rose" : "amber"}>
                        {t.status}
                      </Badge>
                      <span className="text-[11px] text-ink-muted">
                        Consent: {t.consentRecorded ? "Recorded ✓" : "Missing ✕"}
                      </span>
                    </div>
                    <p className="text-sm text-ink-secondary">&ldquo;{t.quote}&rdquo;</p>
                    <p className="text-xs font-semibold text-ink">
                      {t.authorName} <span className="font-normal text-ink-muted">· {t.authorRole}</span>
                    </p>
                    <div className="flex flex-wrap gap-2 border-t border-line/70 pt-3">
                      <Button size="sm" variant="primary" onClick={() => moderateTestimonial(t.id, "APPROVED")}>
                        Approve
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => moderateTestimonial(t.id, "REJECTED")}>
                        Reject
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => deleteTestimonial(t.id)}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========== ORDERS ========== */}
          {tab === "orders" && (
            <div className="overflow-x-auto rounded-2xl border border-line bg-navy-900/75">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-line bg-navy-850 text-[11px] uppercase text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Order #</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Provider</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {props.orders.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-mono text-quantum-cyan">{o.orderNumber}</td>
                      <td className="px-4 py-3 text-ink-secondary">{o.userEmail}</td>
                      <td className="px-4 py-3 font-mono font-bold text-ink">
                        {formatMoney(o.total, o.currency as CurrencyCode)}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={o.status === "PAID" ? "green" : "amber"}>{o.status}</Badge>
                      </td>
                      <td className="px-4 py-3 text-ink-muted">{o.provider}</td>
                      <td className="px-4 py-3 text-ink-faint">{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ========== SAFEGUARDING ========== */}
          {tab === "safeguarding" && (
            <div className="space-y-3">
              {props.safeguardingIncidents.map((inc) => (
                <div key={inc.id} className="qca-card flex flex-wrap items-start justify-between gap-4 p-5">
                  <div>
                    <div className="flex gap-2">
                      <Badge tone={inc.severity === "HIGH" ? "rose" : "amber"}>{inc.severity}</Badge>
                      <Badge tone="neutral">{inc.category}</Badge>
                    </div>
                    <p className="mt-2 text-sm text-ink-secondary">{inc.summary}</p>
                    <p className="mt-1 text-[11px] text-ink-faint">
                      Reporter: {inc.reporterRole} · {new Date(inc.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <select
                    aria-label="Incident status"
                    value={inc.status}
                    onChange={(e) => updateSafeguarding(inc.id, e.target.value)}
                    className="rounded-lg border border-line bg-navy-900 px-3 py-1.5 text-xs text-ink"
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="REVIEWING">REVIEWING</option>
                    <option value="ESCALATED">ESCALATED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>
              ))}
              {props.safeguardingIncidents.length === 0 && (
                <div className="qca-card p-8 text-center text-xs text-ink-muted">No open safeguarding incidents.</div>
              )}
            </div>
          )}

          {/* ========== B2B ========== */}
          {tab === "b2b" && (
            <div className="grid gap-4 md:grid-cols-2">
              {props.b2bOrgs.map((b) => (
                <div key={b.id} className="qca-card p-5">
                  <div className="flex items-center justify-between">
                    <Badge tone="cyan">{b.orgType}</Badge>
                    <span className="font-mono text-xs text-quantum-green">{b.seatCount} seats</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{b.orgName}</h3>
                  <p className="text-xs text-ink-muted">{b.contactName} · {b.contactEmail}</p>
                  <p className="mt-2 text-xs text-ink-secondary">Focus: {b.focusArea}</p>
                </div>
              ))}
              {props.b2bOrgs.length === 0 && (
                <div className="qca-card p-8 text-center text-xs text-ink-muted md:col-span-2">No B2B enquiries yet.</div>
              )}
            </div>
          )}

          {/* ========== BANNER CMS ========== */}
          {tab === "cms" && (
            <form onSubmit={saveBanner} className="qca-card max-w-2xl space-y-4 p-6">
              <label className="flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={banner.announcement_enabled === "true"}
                  onChange={(e) =>
                    setBanner((b) => ({ ...b, announcement_enabled: e.target.checked ? "true" : "false" }))
                  }
                  className="accent-quantum-cyan"
                />
                Show top announcement ribbon
              </label>
              <div>
                <label className="qca-label">Banner Text</label>
                <input
                  value={banner.announcement_text}
                  onChange={(e) => setBanner((b) => ({ ...b, announcement_text: e.target.value }))}
                  className="qca-input"
                />
              </div>
              <div>
                <label className="qca-label">Banner Link</label>
                <input
                  value={banner.announcement_link}
                  onChange={(e) => setBanner((b) => ({ ...b, announcement_link: e.target.value }))}
                  className="qca-input"
                />
              </div>
              <Button type="submit" variant="primary">Save Banner Settings</Button>
            </form>
          )}

          {/* ========== AUDIT LOG ========== */}
          {tab === "audit" && (
            <div className="overflow-x-auto rounded-2xl border border-line bg-navy-900/75">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead className="border-b border-line bg-navy-850 text-[11px] uppercase text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Entity</th>
                    <th className="px-4 py-3">Details</th>
                    <th className="px-4 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {props.auditLogs.map((l) => (
                    <tr key={l.id}>
                      <td className="px-4 py-3 font-mono text-quantum-cyan">{l.action}</td>
                      <td className="px-4 py-3 text-ink-secondary">{l.entityType}</td>
                      <td className="max-w-xs truncate px-4 py-3 font-mono text-[11px] text-ink-muted">{l.details}</td>
                      <td className="px-4 py-3 text-ink-faint">{new Date(l.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ==================== MODALS ==================== */}
      {/* Course Create / Edit Modal */}
      <AnimatePresence>
        {courseModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setCourseModal(null)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={saveCourse}
              className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-3xl border border-line-strong bg-navy-900 p-6 shadow-panel"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink">
                  {courseModal.mode === "create" ? "Create New Course" : `Edit Course · ${courseForm.code}`}
                </h2>
                <button type="button" onClick={() => setCourseModal(null)} className="rounded-lg border border-line p-1.5 text-ink-muted hover:text-ink">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="qca-label">Code *</label>
                  <input required value={courseForm.code} onChange={(e) => setCourseForm((f) => ({ ...f, code: e.target.value }))} className="qca-input" placeholder="AI-201" />
                </div>
                <div>
                  <label className="qca-label">Status</label>
                  <select value={courseForm.status} onChange={(e) => setCourseForm((f) => ({ ...f, status: e.target.value }))} className="qca-input">
                    <option value="DRAFT">DRAFT</option>
                    <option value="UPCOMING">UPCOMING</option>
                    <option value="PUBLISHED">PUBLISHED</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="qca-label">Title *</label>
                <input required value={courseForm.title} onChange={(e) => setCourseForm((f) => ({ ...f, title: e.target.value }))} className="qca-input" />
              </div>
              <div>
                <label className="qca-label">Subtitle *</label>
                <input required value={courseForm.subtitle} onChange={(e) => setCourseForm((f) => ({ ...f, subtitle: e.target.value }))} className="qca-input" />
              </div>
              <div>
                <label className="qca-label">Description *</label>
                <textarea required rows={3} value={courseForm.description} onChange={(e) => setCourseForm((f) => ({ ...f, description: e.target.value }))} className="qca-input" />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="qca-label">GBP (£)</label>
                  <input type="number" min={0} value={courseForm.priceGbp} onChange={(e) => setCourseForm((f) => ({ ...f, priceGbp: Number(e.target.value) }))} className="qca-input" />
                </div>
                <div>
                  <label className="qca-label">USD ($)</label>
                  <input type="number" min={0} value={courseForm.priceUsd} onChange={(e) => setCourseForm((f) => ({ ...f, priceUsd: Number(e.target.value) }))} className="qca-input" />
                </div>
                <div>
                  <label className="qca-label">AUD (A$)</label>
                  <input type="number" min={0} value={courseForm.priceAud} onChange={(e) => setCourseForm((f) => ({ ...f, priceAud: Number(e.target.value) }))} className="qca-input" />
                </div>
              </div>
              {courseModal.mode === "create" && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="qca-label">Division</label>
                    <select value={courseForm.divisionId} onChange={(e) => setCourseForm((f) => ({ ...f, divisionId: e.target.value }))} className="qca-input">
                      {props.divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="qca-label">Subject</label>
                    <select value={courseForm.subjectId} onChange={(e) => setCourseForm((f) => ({ ...f, subjectId: e.target.value }))} className="qca-input">
                      {props.subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                    </select>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 text-xs text-ink-secondary">
                  <input type="checkbox" checked={courseForm.isFlagship} onChange={(e) => setCourseForm((f) => ({ ...f, isFlagship: e.target.checked }))} className="accent-quantum-cyan" />
                  Mark as Flagship Programme
                </label>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" onClick={() => setCourseModal(null)}>Cancel</Button>
                  <Button type="submit" variant="primary">Save Course</Button>
                </div>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tuition Modal */}
      <AnimatePresence>
        {tuitionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setTuitionModal(null)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={saveTuition}
              className="w-full max-w-xl space-y-4 rounded-3xl border border-line-strong bg-navy-900 p-6 shadow-panel"
            >
              <h2 className="font-display text-xl font-bold text-ink">
                {tuitionModal.mode === "create" ? "Add Tuition Offering" : "Edit Tuition Offering"}
              </h2>
              <input required placeholder="Title" value={tuitionForm.title} onChange={(e) => setTuitionForm((f) => ({ ...f, title: e.target.value }))} className="qca-input" />
              <input required placeholder="Subtitle" value={tuitionForm.subtitle} onChange={(e) => setTuitionForm((f) => ({ ...f, subtitle: e.target.value }))} className="qca-input" />
              <textarea required rows={3} placeholder="Description" value={tuitionForm.description} onChange={(e) => setTuitionForm((f) => ({ ...f, description: e.target.value }))} className="qca-input" />
              <div className="grid gap-3 sm:grid-cols-3">
                <input type="number" placeholder="GBP £" value={tuitionForm.priceGbp} onChange={(e) => setTuitionForm((f) => ({ ...f, priceGbp: Number(e.target.value) }))} className="qca-input" />
                <input type="number" placeholder="USD $" value={tuitionForm.priceUsd} onChange={(e) => setTuitionForm((f) => ({ ...f, priceUsd: Number(e.target.value) }))} className="qca-input" />
                <input type="number" placeholder="Mins" value={tuitionForm.durationMins} onChange={(e) => setTuitionForm((f) => ({ ...f, durationMins: Number(e.target.value) }))} className="qca-input" />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setTuitionModal(null)}>Cancel</Button>
                <Button type="submit" variant="primary">Save Offering</Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Article Modal */}
      <AnimatePresence>
        {articleModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setArticleModal(null)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={saveArticle}
              className="w-full max-w-2xl space-y-4 rounded-3xl border border-line-strong bg-navy-900 p-6 shadow-panel"
            >
              <h2 className="font-display text-xl font-bold text-ink">
                {articleModal.mode === "create" ? "Create SEO Article" : "Edit Article"}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input required placeholder="Article title" value={articleForm.title} onChange={(e) => setArticleForm((f) => ({ ...f, title: e.target.value }))} className="qca-input" />
                <input required placeholder="Pillar (e.g. AI Engineering)" value={articleForm.pillar} onChange={(e) => setArticleForm((f) => ({ ...f, pillar: e.target.value }))} className="qca-input" />
              </div>
              <input required placeholder="Short excerpt" value={articleForm.excerpt} onChange={(e) => setArticleForm((f) => ({ ...f, excerpt: e.target.value }))} className="qca-input" />
              <textarea required rows={6} placeholder="Markdown body" value={articleForm.contentMd} onChange={(e) => setArticleForm((f) => ({ ...f, contentMd: e.target.value }))} className="qca-input font-mono text-xs" />
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setArticleModal(null)}>Cancel</Button>
                <Button type="submit" variant="primary">Save Article</Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonial Modal */}
      <AnimatePresence>
        {testModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setTestModal(false)}
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={createTestimonial}
              className="w-full max-w-lg space-y-4 rounded-3xl border border-line-strong bg-navy-900 p-6 shadow-panel"
            >
              <h2 className="font-display text-xl font-bold text-ink">Add Verified Testimonial Draft</h2>
              <input required placeholder="Author name" value={testForm.authorName} onChange={(e) => setTestForm((f) => ({ ...f, authorName: e.target.value }))} className="qca-input" />
              <input required placeholder="Role (e.g. Parent, Year 11 Student)" value={testForm.authorRole} onChange={(e) => setTestForm((f) => ({ ...f, authorRole: e.target.value }))} className="qca-input" />
              <textarea required rows={3} placeholder="Genuine learner quote" value={testForm.quote} onChange={(e) => setTestForm((f) => ({ ...f, quote: e.target.value }))} className="qca-input" />
              <label className="flex items-center gap-2 text-xs text-ink-secondary">
                <input type="checkbox" checked={testForm.consentRecorded} onChange={(e) => setTestForm((f) => ({ ...f, consentRecorded: e.target.checked }))} className="accent-quantum-cyan" />
                Written learner/guardian consent recorded
              </label>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => setTestModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Save Pending</Button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
