/**
 * Advertising & Marketing Claims Linter (LGL-08 — ASA / CAP / FTC guardrails).
 * Flags prohibited claims like guaranteed grades, fabricated pass rates, or fake urgency.
 */
const RULES: Array<{ pattern: RegExp; code: string; message: string }> = [
  { pattern: /\bguaranteed?\s+(?:grade|a\*|pass|result|score)\b/i, code: "GUARANTEED_GRADE", message: "Do not promise guaranteed grades or exam passes." },
  { pattern: /\b100%\s+(?:pass|success|guaranteed)\b/i, code: "ABSOLUTE_CLAIM", message: "Substantiate outcomes honestly; avoid absolute 100% pass/success claims." },
  { pattern: /\bonly\s+\d+\s+spots?\s+left\b/i, code: "SCARCITY_CHECK", message: "Verify scarcity claim is backed by real CohortBatch capacity." },
  { pattern: /\baccredited\s+by\s+(?:aqa|edexcel|ocr|ofqual|college\s+board)\b/i, code: "UNVERIFIED_ACCREDITATION", message: "Never claim official exam-board accreditation without written agreement." },
  { pattern: /\bcures?\s+adhd|dyslexia\b/i, code: "HEALTH_CLAIM", message: "Prohibited unsubstantiated health/medical claim." },
];

export function lintMarketingCopy(text: string): {
  passed: boolean;
  violations: Array<{ code: string; message: string }>;
} {
  const violations: Array<{ code: string; message: string }> = [];
  for (const r of RULES) {
    if (r.pattern.test(text)) {
      violations.push({ code: r.code, message: r.message });
    }
  }
  return { passed: violations.length === 0, violations };
}
