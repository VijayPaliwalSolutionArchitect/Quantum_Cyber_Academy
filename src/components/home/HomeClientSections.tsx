"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  GraduationCap,
  Briefcase,
  BookOpen,
  ShieldCheck,
  Sparkles,
  Compass,
  Play,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

const AUDIENCE_TABS = [
  {
    id: "SCHOOL",
    label: "School Students",
    age: "Ages 10–17 · Classes 5–10 / GCSE / AP / HSC",
    icon: BookOpen,
    color: "text-quantum-green border-quantum-green/40 bg-quantum-green/10",
    headline: "Build deep intuition before exams ever feel stressful.",
    points: [
      "Mathematics, Physics, Chemistry, Biology & Computer Foundations",
      "Aligned to UK KS2–GCSE/A-Level, US Middle/High/AP & AU Years 5–10/HSC/ATAR",
      "Dedicated minor safeguarding & parent/guardian consent workflow",
      "Visual worked examples instead of rote formula memorisation",
    ],
    ctaLabel: "Explore School Pathways",
    ctaHref: "/courses?audience=SCHOOL",
    secondaryLabel: "UK GCSE Maths →",
    secondaryHref: "/markets/uk-gcse-mathematics",
    image: "/images/division-science-maths.jpg",
  },
  {
    id: "UNIVERSITY",
    label: "University Students",
    age: "Undergraduate & Postgraduate STEM / CS",
    icon: GraduationCap,
    color: "text-quantum-cyan border-quantum-cyan/40 bg-quantum-cyan/10",
    headline: "Turn lecture theory into real software & AI portfolios.",
    points: [
      "Python, Full-Stack Web, C#/.NET, Calculus & Applied AI Engineering",
      "Project-driven capstones you can actually demonstrate in interviews",
      "1-on-1 architecture reviews and debugging mentorship",
      "Critical thinking & scientific method across disciplines",
    ],
    ctaLabel: "Explore University Courses",
    ctaHref: "/courses?audience=UNIVERSITY",
    secondaryLabel: "Try Free Diagnostic →",
    secondaryHref: "/diagnostic",
    image: "/images/course-fullstack.jpg",
  },
  {
    id: "PROFESSIONAL",
    label: "Working Professionals",
    age: "Engineers, Leaders & Career Builders",
    icon: Briefcase,
    color: "text-quantum-violet border-quantum-violet/40 bg-quantum-violet/10",
    headline: "Move beyond prompt tips to production AI & software systems.",
    points: [
      "Flagship AI Engineer programme: LLMs, RAG, AI agents & security",
      "Enterprise software architecture, ASP.NET Core & system design",
      "Flexible recorded modules paired with focused 1:1 mentor clinics",
      "Corporate & team workshop enquiries tailored to your stack",
    ],
    ctaLabel: "Explore Professional Tracks",
    ctaHref: "/courses?audience=PROFESSIONAL",
    secondaryLabel: "Corporate Enquiry →",
    secondaryHref: "/contact",
    image: "/images/division-ai-tech.jpg",
  },
];

export function AudiencePathways() {
  const [active, setActive] = useState("SCHOOL");
  const current = AUDIENCE_TABS.find((t) => t.id === active) ?? AUDIENCE_TABS[0];

  return (
    <div className="qca-feature">
      <div className="mb-7 flex flex-wrap gap-2">
        {AUDIENCE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === active;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`relative flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                isSelected
                  ? "border-quantum-cyan/60 text-ink"
                  : "border-line bg-navy-850/60 text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="audience-tab-pill"
                  transition={{ duration: 0.3, ease: QCA_EASE }}
                  className="absolute inset-0 -z-0 rounded-xl bg-gradient-to-r from-quantum-cyan/20 via-quantum-blue/15 to-quantum-violet/20"
                />
              )}
              <Icon className="relative z-10 h-4 w-4 text-quantum-cyan" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: QCA_EASE }}
          className="grid items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${current.color}`}
            >
              <Sparkles className="h-3 w-3" />
              {current.age}
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              {current.headline}
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {current.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl border border-line/60 bg-navy-900/55 p-3.5 text-sm text-ink-secondary"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-quantum-cyan" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-line bg-navy-900/75 lg:col-span-5">
            <div className="relative h-40 w-full overflow-hidden border-b border-line/60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.image}
                alt={`${current.label} learning track visual`}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-transparent" />
            </div>
            <div className="flex flex-col gap-3 p-6 pt-3">
              <Compass className="h-7 w-7 text-quantum-cyan" />
              <p className="text-sm font-semibold text-ink">
                Tailored discovery path ready
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                Filter courses, curriculum mappings and live mentoring tailored specifically for{" "}
                {current.label.toLowerCase()}.
              </p>
              <Link href={current.ctaHref} className={buttonClasses("primary", "md", "mt-2 w-full")}>
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={current.secondaryHref}
                className="mt-1 text-center text-xs font-semibold text-quantum-cyan hover:underline"
              >
                {current.secondaryLabel}
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function FaqAccordion({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen ? "border-quantum-cyan/45 bg-navy-800" : "border-line bg-navy-850/70 hover:border-line-strong"
            }`}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-display text-[15px] font-bold text-ink">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-quantum-cyan transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: QCA_EASE }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-line/60 px-6 py-4 text-sm leading-relaxed text-ink-secondary">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function MentorScriptButton({
  mentorName,
  title,
  script,
}: {
  mentorName: string;
  title: string;
  script: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={buttonClasses("ghost", "sm", "text-quantum-cyan hover:bg-quantum-cyan/10")}
      >
        <Play className="h-3.5 w-3.5" />
        Intro Script
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.22, ease: QCA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-line-strong bg-navy-900 p-7 shadow-panel"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge tone="cyan" className="mb-2">60–75s Video Script Draft</Badge>
                  <h3 className="font-display text-xl font-bold text-ink">
                    {mentorName}
                  </h3>
                  <p className="text-xs text-ink-muted">{title}</p>
                </div>
                <button
                  aria-label="Close script modal"
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-line p-1.5 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-5 rounded-2xl border border-line bg-navy-900/70 p-5 text-sm leading-relaxed text-ink-secondary">
                “{script}”
              </p>
              <p className="mt-3 text-[11px] text-ink-faint">
                Authentic mentor introduction video will replace this script preview once recorded.
                No AI avatars are used.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
