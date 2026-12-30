/**
 * Deterministic visual cover mapping for divisions, courses, labs, and learning methods.
 * All assets are local watermark-free 16:9 renders under /public/images/.
 */
export const DIVISION_COVERS: Record<string, string> = {
  "intelligence-technology": "/images/division-ai-tech.jpg",
  "science-mathematics": "/images/division-science-maths.jpg",
  "consciousness-philosophy": "/images/division-philosophy.jpg",
};

export const METHOD_COVERS = {
  recorded: "/images/course-fullstack.jpg",
  live: "/images/method-live-tuition.jpg",
  quantum: "/images/course-quantum.jpg",
  ai: "/images/division-ai-tech.jpg",
  science: "/images/division-science-maths.jpg",
  philosophy: "/images/division-philosophy.jpg",
};

export function getCourseCover(params: {
  code?: string;
  slug?: string;
  title?: string;
  divisionSlug?: string;
}): string {
  const hay = `${params.code ?? ""} ${params.slug ?? ""} ${params.title ?? ""}`.toLowerCase();
  if (hay.includes("quantum") || hay.includes("qc01") || hay.includes("qubit")) {
    return "/images/course-quantum.jpg";
  }
  if (
    hay.includes("full-stack") ||
    hay.includes("fullstack") ||
    hay.includes("developer") ||
    hay.includes("net") ||
    hay.includes("cloud") ||
    hay.includes("fp02") ||
    hay.includes("software") ||
    hay.includes("web") ||
    hay.includes("sql")
  ) {
    return "/images/course-fullstack.jpg";
  }
  if (
    hay.includes("philosophy") ||
    hay.includes("consciousness") ||
    hay.includes("logic") ||
    hay.includes("critical") ||
    params.divisionSlug === "consciousness-philosophy"
  ) {
    return "/images/division-philosophy.jpg";
  }
  if (
    hay.includes("math") ||
    hay.includes("physics") ||
    hay.includes("chem") ||
    hay.includes("bio") ||
    hay.includes("gcse") ||
    hay.includes("ap ") ||
    hay.includes("hsc") ||
    hay.includes("calculus") ||
    params.divisionSlug === "science-mathematics"
  ) {
    return "/images/division-science-maths.jpg";
  }
  if (hay.includes("tuition") || hay.includes("mentor") || hay.includes("live")) {
    return "/images/method-live-tuition.jpg";
  }
  return "/images/division-ai-tech.jpg";
}
