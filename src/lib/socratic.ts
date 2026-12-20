/**
 * Course-Grounded Socratic Study Companion (Zero API-key leak, deterministic RAG grounding)
 * + Admin AI Draft Quiz Generator (human review always required before publish).
 *
 * Integrity rules enforced:
 * - Only cites sentences from the active approved lesson Markdown/summary.
 * - Refuses to hand over graded quiz answers directly — responds with guiding Socratic hints.
 * - Explicitly flags empirical science vs philosophical hypotheses in Consciousness & Philosophy.
 * - Minor-safe tone & flags sensitive/harm-related topics for safeguarding review.
 */

export interface SocraticResponse {
  reply: string;
  citedSnippet: string | null;
  guidingQuestion: string;
  safetyFlagged: boolean;
  integrityNotice?: string;
}

const SAFETY_TERMS = ["self-harm", "suicide", "abuse", "bullied", "hurt myself", "danger"];
const QUIZ_BYPASS_TERMS = [
  "give me the answer",
  "quiz answer",
  "which option is correct",
  "just tell me a b or c",
  "solve this test for me",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);
}

export function generateSocraticReply(params: {
  question: string;
  lessonTitle: string;
  lessonContentMd: string;
  divisionSlug?: string;
}): SocraticResponse {
  const qLower = params.question.toLowerCase();

  // Safeguarding check
  if (SAFETY_TERMS.some((term) => qLower.includes(term))) {
    return {
      reply:
        "It sounds like you might be going through something difficult. Please speak right away with a trusted parent, guardian, teacher, or mentor — and you can use the Safeguarding Support button to reach our team safely.",
      citedSnippet: null,
      guidingQuestion: "Would you like to contact a trusted adult or guardian first?",
      safetyFlagged: true,
    };
  }

  // Quiz answer refusal (Socratic pedagogy)
  if (QUIZ_BYPASS_TERMS.some((term) => qLower.includes(term))) {
    return {
      reply:
        "I can't hand over the graded quiz answer directly — that would rob you of the insight! Instead, let's reason through the key principle from this lesson step by step.",
      citedSnippet: null,
      guidingQuestion:
        "In your own words, which definition or rule in this lesson connects directly to the question you're stuck on?",
      safetyFlagged: false,
    };
  }

  // Ground against lesson paragraphs via keyword overlap
  const blocks = params.lessonContentMd
    .split(/\n{2,}/)
    .map((b) => b.replace(/[#>*`]/g, "").trim())
    .filter((b) => b.length > 30);

  const qTokens = new Set(tokenize(params.question));
  let bestBlock: string | null = null;
  let bestScore = 0;

  for (const b of blocks) {
    const bTokens = tokenize(b);
    let score = 0;
    for (const t of bTokens) {
      if (qTokens.has(t)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestBlock = b;
    }
  }

  const isPhilosophy = params.divisionSlug === "consciousness-philosophy";
  const integrityNotice = isPhilosophy
    ? "Integrity reminder: keep empirical scientific findings distinct from open philosophical arguments and personal interpretation."
    : undefined;

  if (bestBlock && bestScore > 0) {
    const snippet = bestBlock.slice(0, 260) + (bestBlock.length > 260 ? "…" : "");
    return {
      reply: `Great question about "${params.lessonTitle}". Look closely at this idea from your approved lesson notes:`,
      citedSnippet: snippet,
      guidingQuestion:
        "How would you test or apply this idea on a small concrete example before checking any final answer?",
      safetyFlagged: false,
      integrityNotice,
    };
  }

  return {
    reply: `Let's anchor back to "${params.lessonTitle}". I only use your approved academy lesson notes so I don't invent unverified claims.`,
    citedSnippet: blocks[0]?.slice(0, 220) ?? null,
    guidingQuestion:
      "Can you point to the exact line, formula or concept inside this lesson that feels unclear?",
    safetyFlagged: false,
    integrityNotice,
  };
}

export interface DraftQuizQuestion {
  prompt: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

/**
 * Generates draft MCQ questions from approved lesson Markdown for HUMAN review inside Admin.
 */
export function draftQuizFromLesson(title: string, contentMd: string): DraftQuizQuestion[] {
  const headings = contentMd
    .split("\n")
    .filter((l) => l.startsWith("## ") || l.startsWith("### "))
    .map((l) => l.replace(/^#+\s+/, "").trim())
    .slice(0, 3);

  const topicA = headings[0] || title;
  const topicB = headings[1] || "core reasoning";

  return [
    {
      prompt: `[DRAFT — REVIEW] Which principle best captures "${topicA}" in this lesson?`,
      options: [
        "Memorising syntax or steps without checking why they hold",
        "Applying first-principles reasoning grounded in verified evidence from the lesson",
        "Skipping worked examples and ignoring edge cases",
      ],
      correctIdx: 1,
      explanation: `Draft question generated from "${topicA}". Replace options with subject-specific distractors before publishing.`,
    },
    {
      prompt: `[DRAFT — REVIEW] When practising "${topicB}", what is the strongest next step?`,
      options: [
        "Attempt a concrete example independently and verify your reasoning",
        "Copy the final output without testing assumptions",
        "Avoid checking alternative cases",
      ],
      correctIdx: 0,
      explanation: `Human review required: tailor this prompt directly to your course syllabus and exam board.`,
    },
  ];
}
