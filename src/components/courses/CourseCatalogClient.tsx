"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X, Scale } from "lucide-react";
import { CourseCard, type CourseCardData } from "@/components/courses/CourseCard";
import { AUDIENCE_LABELS, CURRICULUM_LABELS, LEVEL_LABELS } from "@/lib/constants";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { getPriceForCurrency } from "@/lib/utils";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

export interface CatalogCourse extends CourseCardData {
  divisionSlug: string;
  subjectSlug: string;
  subjectName: string;
  audienceTags: string[];
  curriculumTags: string[];
  estimatedHours: number;
}

export function CourseCatalogClient({
  courses,
  divisions,
  initialDivision = "ALL",
  initialSubject = "ALL",
  initialAudience = "ALL",
}: {
  courses: CatalogCourse[];
  divisions: Array<{ slug: string; shortName: string }>;
  initialDivision?: string;
  initialSubject?: string;
  initialAudience?: string;
}) {
  const { currency } = usePreferences();
  const [query, setQuery] = useState("");
  const [division, setDivision] = useState(initialDivision);
  const [subject, setSubject] = useState(initialSubject);
  const [audience, setAudience] = useState(initialAudience);
  const [level, setLevel] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [curriculum, setCurriculum] = useState("ALL");
  const [sort, setSort] = useState("RECOMMENDED");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < 3 ? [...prev, slug] : prev
    );
  };
  const comparedCourses = courses.filter((c) => compareSlugs.includes(c.slug));

  const subjects = useMemo(() => {
    const map = new Map<string, string>();
    courses.forEach((c) => {
      if (division === "ALL" || c.divisionSlug === division) {
        map.set(c.subjectSlug, c.subjectName);
      }
    });
    return Array.from(map.entries());
  }, [courses, division]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = courses.filter((c) => {
      if (division !== "ALL" && c.divisionSlug !== division) return false;
      if (subject !== "ALL" && c.subjectSlug !== subject) return false;
      if (audience !== "ALL" && !c.audienceTags.includes(audience)) return false;
      if (level !== "ALL" && c.level !== level) return false;
      if (status !== "ALL" && c.status !== status) return false;
      if (curriculum !== "ALL" && !c.curriculumTags.includes(curriculum)) return false;
      if (q) {
        const hay = `${c.title} ${c.subtitle} ${c.code} ${c.subjectName} ${c.mentorName ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "PRICE_ASC") {
      return [...list].sort(
        (a, b) => getPriceForCurrency(a, currency) - getPriceForCurrency(b, currency)
      );
    }
    if (sort === "PRICE_DESC") {
      return [...list].sort(
        (a, b) => getPriceForCurrency(b, currency) - getPriceForCurrency(a, currency)
      );
    }
    if (sort === "TITLE") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...list].sort((a, b) => {
      const score = (x: CatalogCourse) =>
        (x.isFlagship ? 10 : 0) + (x.status === "PUBLISHED" ? 5 : 0);
      return score(b) - score(a) || a.code.localeCompare(b.code);
    });
  }, [courses, query, division, subject, audience, level, status, curriculum, sort, currency]);

  const hasFilters =
    query !== "" ||
    division !== "ALL" ||
    subject !== "ALL" ||
    audience !== "ALL" ||
    level !== "ALL" ||
    status !== "ALL" ||
    curriculum !== "ALL";

  const resetAll = () => {
    setQuery("");
    setDivision("ALL");
    setSubject("ALL");
    setAudience("ALL");
    setLevel("ALL");
    setStatus("ALL");
    setCurriculum("ALL");
    setSort("RECOMMENDED");
  };

  return (
    <div>
      {/* Division Quick Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => { setDivision("ALL"); setSubject("ALL"); }}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
            division === "ALL"
              ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
              : "border-line bg-navy-850/80 text-ink-secondary hover:border-line-strong hover:text-ink"
          }`}
        >
          All Divisions
        </button>
        {divisions.map((d) => (
          <button
            key={d.slug}
            onClick={() => { setDivision(d.slug); setSubject("ALL"); }}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
              division === d.slug
                ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                : "border-line bg-navy-850/80 text-ink-secondary hover:border-line-strong hover:text-ink"
            }`}
          >
            {d.shortName}
          </button>
        ))}
      </div>

      {/* Search & Multi-Facet Filter Bar */}
      <div className="qca-glass mb-8 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input
              aria-label="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, RAG, GCSE, Physics..."
              className="qca-input pl-10"
            />
          </div>

          <select
            aria-label="Filter by subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="qca-input md:col-span-2"
          >
            <option value="ALL">All subjects</option>
            {subjects.map(([slug, name]) => (
              <option key={slug} value={slug}>{name}</option>
            ))}
          </select>

          <select
            aria-label="Filter by audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="qca-input md:col-span-2"
          >
            <option value="ALL">All audiences</option>
            {Object.entries(AUDIENCE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          <select
            aria-label="Filter by level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="qca-input md:col-span-2"
          >
            <option value="ALL">All levels</option>
            {Object.entries(LEVEL_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          <select
            aria-label="Sort courses"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="qca-input md:col-span-2"
          >
            <option value="RECOMMENDED">Recommended</option>
            <option value="PRICE_ASC">Price: Low → High</option>
            <option value="PRICE_DESC">Price: High → Low</option>
            <option value="TITLE">Title: A → Z</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-ink-faint" />
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-line bg-navy-900 px-2.5 py-1.5 text-xs text-ink-secondary"
            >
              <option value="ALL">Launch + Upcoming</option>
              <option value="PUBLISHED">Available Now (Launch)</option>
              <option value="UPCOMING">Upcoming (Waitlist)</option>
            </select>
            <select
              aria-label="Filter by curriculum"
              value={curriculum}
              onChange={(e) => setCurriculum(e.target.value)}
              className="rounded-lg border border-line bg-navy-900 px-2.5 py-1.5 text-xs text-ink-secondary"
            >
              <option value="ALL">All curricula</option>
              {Object.entries(CURRICULUM_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
            {hasFilters && (
              <button
                onClick={resetAll}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-quantum-cyan hover:bg-quantum-cyan/10"
              >
                <X className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
          <p className="text-xs text-ink-muted">
            Showing <strong className="text-ink">{filtered.length}</strong> of {courses.length} courses
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="qca-card py-16 text-center">
          <p className="font-display text-lg font-bold text-ink">No matching courses found</p>
          <p className="mt-1 text-sm text-ink-muted">Try clearing one or more filters.</p>
          <button
            onClick={resetAll}
            className="mt-4 rounded-xl border border-quantum-cyan/50 bg-quantum-cyan/10 px-4 py-2 text-xs font-semibold text-quantum-cyan"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((c) => {
              const isCompared = compareSlugs.includes(c.slug);
              return (
                <motion.div
                  layout
                  key={c.slug}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: QCA_EASE }}
                  className="relative"
                >
                  <CourseCard course={c} />
                  <button
                    type="button"
                    onClick={() => toggleCompare(c.slug)}
                    className={`absolute right-4 top-12 z-20 rounded-lg border px-2 py-1 text-[10px] font-semibold transition ${
                      isCompared
                        ? "border-quantum-cyan bg-quantum-cyan text-[#04121B]"
                        : "border-line bg-navy-900/90 text-ink-muted hover:border-quantum-cyan/50 hover:text-quantum-cyan"
                    }`}
                  >
                    {isCompared ? "✓ Comparing" : "+ Compare"}
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Floating Compare Tray */}
      <AnimatePresence>
        {compareSlugs.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-quantum-cyan/45 bg-[#0b182c]/95 px-5 py-3 shadow-panel backdrop-blur-xl"
          >
            <Scale className="h-4 w-4 text-quantum-cyan" />
            <span className="text-xs font-semibold text-ink">
              {compareSlugs.length}/3 selected to compare
            </span>
            <button
              onClick={() => setCompareOpen(true)}
              className="rounded-lg bg-quantum-cyan px-3 py-1.5 text-xs font-bold text-[#04121B]"
            >
              Compare Side-by-Side
            </button>
            <button onClick={() => setCompareSlugs([])} className="text-xs text-ink-muted hover:text-ink">
              Clear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Modal */}
      <AnimatePresence>
        {compareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setCompareOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-4xl overflow-auto rounded-3xl border border-line-strong bg-[#0a1628] p-6 shadow-panel"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-ink">Programme Comparison</h2>
                <button onClick={() => setCompareOpen(false)} className="rounded-lg border border-line p-1.5 text-ink-muted hover:text-ink">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="py-3 pr-4 text-ink-muted">Attribute</th>
                      {comparedCourses.map((c) => (
                        <th key={c.slug} className="min-w-[180px] py-3 px-3 font-display text-sm font-bold text-ink">
                          {c.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line/60">
                    <tr><td className="py-2.5 text-ink-muted">Code</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3 font-mono text-quantum-cyan">{c.code}</td>)}</tr>
                    <tr><td className="py-2.5 text-ink-muted">Division</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3">{c.divisionName}</td>)}</tr>
                    <tr><td className="py-2.5 text-ink-muted">Level</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3">{LEVEL_LABELS[c.level] ?? c.level}</td>)}</tr>
                    <tr><td className="py-2.5 text-ink-muted">Duration</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3">{c.durationLabel} (~{c.estimatedHours}h)</td>)}</tr>
                    <tr><td className="py-2.5 text-ink-muted">Mentor</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3">{c.mentorName ?? "Assigned"}</td>)}</tr>
                    <tr><td className="py-2.5 text-ink-muted">Status</td>{comparedCourses.map((c) => <td key={c.slug} className="px-3">{c.status}</td>)}</tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
