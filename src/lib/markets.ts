import type { CurrencyCode } from "./constants";

export interface MarketPageConfig {
  slug: string;
  country: string;
  countryCode: string;
  currency: CurrencyCode;
  defaultTimezone: string;
  eyebrow: string;
  title: string;
  headlineAccent: string;
  description: string;
  curriculumNote: string;
  terminology: Array<{ term: string; detail: string }>;
  subjectFilter?: string;
  curriculumKey?: string;
  faqs: Array<{ question: string; answer: string }>;
  seoTitle: string;
  seoDescription: string;
}

export const MARKET_PAGES: MarketPageConfig[] = [
  {
    slug: "uk-gcse-mathematics",
    country: "United Kingdom",
    countryCode: "GB",
    currency: "GBP",
    defaultTimezone: "Europe/London",
    eyebrow: "UNITED KINGDOM · GCSE & KS3–KS4",
    title: "Online GCSE Mathematics Tuition,",
    headlineAccent: "Built on Understanding.",
    description:
      "Structured online Maths support aligned to KS3 and GCSE Foundation & Higher pathways — helping learners turn algebra, geometry and multi-step exam problems into genuine intuition.",
    curriculumNote:
      "Curriculum-aligned learning support for UK year groups (Years 7–11). Quantum Cyber Academy is an independent tuition provider and is not officially affiliated with or accredited by exam boards.",
    terminology: [
      { term: "KS3 (Years 7–9)", detail: "Number fluency, proportional reasoning, algebraic basics and geometric thinking." },
      { term: "GCSE Higher & Foundation", detail: "Quadratics, trigonometry, circle theorems, probability and past-paper method marks." },
      { term: "London Timezone (GMT/BST)", detail: "After-school and weekend slots shown automatically in Europe/London time." },
    ],
    subjectFilter: "mathematics",
    curriculumKey: "UK_GCSE",
    faqs: [
      { question: "Do you require parent/guardian consent for GCSE learners?", answer: "Yes. Every learner under 18 requires guardian details and recorded consent before joining live sessions." },
      { question: "How are UK timezones handled?", answer: "All availability slots convert automatically to GMT/BST so there is zero guesswork around daylight savings." },
    ],
    seoTitle: "Online GCSE Mathematics Tuition UK | Quantum Cyber Academy",
    seoDescription: "Concept-first online GCSE and KS3 Mathematics tuition for UK students with flexible GMT/BST scheduling and GBP pricing.",
  },
  {
    slug: "uk-alevel-physics",
    country: "United Kingdom",
    countryCode: "GB",
    currency: "GBP",
    defaultTimezone: "Europe/London",
    eyebrow: "UNITED KINGDOM · A-LEVEL PHYSICS",
    title: "A-Level Physics Mentoring",
    headlineAccent: "From First Principles.",
    description:
      "Move past formula-sheet guessing. Build deep physical reasoning across mechanics, waves, electricity, fields and modern physics with worked derivations and problem-solving sessions.",
    curriculumNote:
      "Independent academic mentoring aligned to UK Sixth Form (Years 12–13) Physics topics. Not officially affiliated with any examination board.",
    terminology: [
      { term: "Mechanics & Materials", detail: "Vectors, kinematics, momentum, energy conservation and stress–strain reasoning." },
      { term: "Electricity & Waves", detail: "Circuit analysis, resistivity, superposition, diffraction and stationary waves." },
      { term: "Practical & Uncertainty Skills", detail: "Graph linearisation, error propagation and experimental evaluation." },
    ],
    subjectFilter: "physics",
    curriculumKey: "UK_ALEVEL",
    faqs: [
      { question: "Can we focus on specific weak topics?", answer: "Yes. One-to-one sessions adapt directly around the topics and past-paper questions you share beforehand." },
    ],
    seoTitle: "Online A-Level Physics Tuition UK | Quantum Cyber Academy",
    seoDescription: "One-to-one and small-group online A-Level Physics mentoring for UK Sixth Form students.",
  },
  {
    slug: "us-ap-mathematics",
    country: "United States",
    countryCode: "US",
    currency: "USD",
    defaultTimezone: "America/New_York",
    eyebrow: "UNITED STATES · HIGH SCHOOL & AP",
    title: "Online AP & High School",
    headlineAccent: "Mathematics Tutoring.",
    description:
      "Visual, reasoning-first Maths mentoring for US Middle School, High School, Pre-Calculus and AP Calculus students — priced transparently in USD and scheduled in your local US timezone.",
    curriculumNote:
      "Independent academic support covering AP Calculus AB/BC-aligned concepts and college-prep mathematics. AP is a registered trademark of the College Board; we are not affiliated with them.",
    terminology: [
      { term: "Grades 6–10 Foundations", detail: "Algebra I/II, Geometry, functions, systems and analytical problem solving." },
      { term: "Pre-Calc & AP Concepts", detail: "Limits, derivatives, integration, rates of change and free-response clarity." },
      { term: "ET / CT / PT Scheduling", detail: "Live booking adjusts automatically to your US timezone." },
    ],
    subjectFilter: "mathematics",
    curriculumKey: "US_AP",
    faqs: [
      { question: "Is pricing available in USD?", answer: "Yes — switch the top currency selector to USD to browse all courses and live mentoring in US dollars." },
    ],
    seoTitle: "Online AP Mathematics & Calculus Tutoring USA | Quantum Cyber Academy",
    seoDescription: "Concept-first online AP Mathematics, Algebra and Calculus tutoring for US students in ET/CT/PT timezones.",
  },
  {
    slug: "au-hsc-mathematics",
    country: "Australia",
    countryCode: "AU",
    currency: "AUD",
    defaultTimezone: "Australia/Sydney",
    eyebrow: "AUSTRALIA · HSC, VCE & ATAR",
    title: "HSC & ATAR Maths & Science",
    headlineAccent: "Made Crystal Clear.",
    description:
      "Structured mentoring and self-paced visual courses supporting Australian Years 5–10 and senior secondary HSC, VCE and ATAR pathways — with transparent AUD pricing.",
    curriculumNote:
      "Independent tuition aligned to core Australian secondary Maths and Physics concepts. Not officially affiliated with NESA, VCAA or state education authorities.",
    terminology: [
      { term: "Years 5–10 Foundations", detail: "Building durable confidence in algebra, geometry, science method and reasoning." },
      { term: "Senior HSC / VCE / ATAR", detail: "Calculus, functions, mechanics, electricity and worked exam-style reasoning." },
      { term: "AEST / AEDT / AWST Friendly", detail: "Select Sydney, Melbourne or Perth timezones seamlessly during booking." },
    ],
    subjectFilter: "mathematics",
    curriculumKey: "AU_HSC",
    faqs: [
      { question: "Can we book around Australian school terms?", answer: "Yes — live 1:1 sessions and small-group cohorts can be booked flexibly in AEST/AEDT or AWST." },
    ],
    seoTitle: "Online HSC & ATAR Mathematics Tutoring Australia | Quantum Cyber Academy",
    seoDescription: "Visual online Mathematics and Science tuition for Australian Years 5–10, HSC, VCE and ATAR learners with AUD pricing.",
  },
];

export function getMarketBySlug(slug: string) {
  return MARKET_PAGES.find((m) => m.slug === slug) ?? null;
}
