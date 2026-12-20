import { safeJsonParse } from "./utils";

/**
 * Course Launch Readiness Score (PRD §9.1 weighted rubric)
 * Total: 100%
 * - Description and outcomes: 15%
 * - Curriculum (modules):     20%
 * - Lesson content:           25%
 * - Media (preview/video):    15%
 * - Assessments (quizzes):    10%
 * - Pricing:                   5%
 * - SEO metadata:              5%
 * - Instructor profile:        5%
 */
export interface ReadinessInput {
  title?: string | null;
  description?: string | null;
  learningOutcomes?: string | null;
  previewVideoUrl?: string | null;
  priceGbp?: number | null;
  priceUsd?: number | null;
  priceAud?: number | null;
  pricingModel?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  mentorId?: string | null;
  modules: Array<{
    lessons: Array<{ contentMd?: string | null; videoRef?: string | null }>;
    quizzes: Array<{ questions?: Array<unknown> }>;
  }>;
}

export interface ReadinessItem {
  key: string;
  label: string;
  weight: number;
  score: number;
  passed: boolean;
  hint: string;
}

export interface ReadinessResult {
  total: number;
  canPublish: boolean;
  blockers: string[];
  items: ReadinessItem[];
}

export function computeCourseReadiness(course: ReadinessInput): ReadinessResult {
  const outcomes = safeJsonParse<string[]>(course.learningOutcomes, []);
  const descOk = Boolean(course.description && course.description.trim().length >= 60);
  const outcomesOk = outcomes.length >= 2;

  const moduleCount = course.modules.length;
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const lessonsWithContent = allLessons.filter(
    (l) => l.contentMd && l.contentMd.trim().length >= 80
  ).length;
  const hasAnyVideo =
    Boolean(course.previewVideoUrl?.trim()) ||
    allLessons.some((l) => Boolean(l.videoRef?.trim()));
  const quizCount = course.modules.reduce(
    (acc, m) => acc + m.quizzes.filter((q) => (q.questions?.length ?? 1) > 0).length,
    0
  );
  const pricingOk =
    course.pricingModel === "FREE" ||
    ((course.priceGbp ?? 0) > 0 &&
      (course.priceUsd ?? 0) > 0 &&
      (course.priceAud ?? 0) > 0);
  const seoOk = Boolean(course.seoTitle?.trim() && course.seoDescription?.trim());
  const mentorOk = Boolean(course.mentorId);

  const items: ReadinessItem[] = [
    {
      key: "description",
      label: "Description & outcomes",
      weight: 15,
      score: descOk && outcomesOk ? 15 : descOk || outcomesOk ? 8 : 0,
      passed: descOk && outcomesOk,
      hint: "Add a 60+ char description and at least 2 learning outcomes.",
    },
    {
      key: "curriculum",
      label: "Curriculum structure",
      weight: 20,
      score: moduleCount >= 2 ? 20 : moduleCount === 1 ? 10 : 0,
      passed: moduleCount >= 2,
      hint: "Add at least 2 structured modules.",
    },
    {
      key: "lessons",
      label: "Lesson content",
      weight: 25,
      score:
        allLessons.length === 0
          ? 0
          : Math.round((lessonsWithContent / allLessons.length) * 25),
      passed: allLessons.length >= 2 && lessonsWithContent === allLessons.length,
      hint: "Every lesson needs 80+ characters of structured notes.",
    },
    {
      key: "media",
      label: "Media & preview",
      weight: 15,
      score: hasAnyVideo ? 15 : 0,
      passed: hasAnyVideo,
      hint: "Add a preview video URL or lesson video reference.",
    },
    {
      key: "assessments",
      label: "Assessments",
      weight: 10,
      score: quizCount >= 1 ? 10 : 0,
      passed: quizCount >= 1,
      hint: "Add at least 1 module quiz with questions.",
    },
    {
      key: "pricing",
      label: "Regional pricing",
      weight: 5,
      score: pricingOk ? 5 : 0,
      passed: pricingOk,
      hint: "Configure GBP, USD & AUD prices (or mark as FREE).",
    },
    {
      key: "seo",
      label: "SEO metadata",
      weight: 5,
      score: seoOk ? 5 : 0,
      passed: seoOk,
      hint: "Add SEO title and meta description.",
    },
    {
      key: "instructor",
      label: "Instructor profile",
      weight: 5,
      score: mentorOk ? 5 : 0,
      passed: mentorOk,
      hint: "Assign a verified mentor profile.",
    },
  ];

  const total = items.reduce((sum, i) => sum + i.score, 0);
  const blockers: string[] = [];
  if (!course.title?.trim()) blockers.push("Course title is required.");
  if (!descOk) blockers.push("Description must be at least 60 characters.");
  if (!pricingOk) blockers.push("Valid GBP, USD, and AUD pricing (or FREE) is required.");
  if (moduleCount === 0) blockers.push("Add at least 1 module before publishing.");

  return {
    total,
    canPublish: blockers.length === 0,
    blockers,
    items,
  };
}
