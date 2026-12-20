import test from "node:test";
import assert from "node:assert/strict";
import { computeCourseReadiness } from "../src/lib/readiness";
import { computeTotpCode, generateTotpSecret, verifyTotpCode } from "../src/lib/totp";
import { checkRateLimit } from "../src/lib/rateLimit";
import { draftQuizFromLesson, generateSocraticReply } from "../src/lib/socratic";
import { buildBookingIcs } from "../src/lib/ics";
import { getPriceForCurrency } from "../src/lib/utils";
import { calculateTax } from "../src/lib/tax";
import { evaluateTutorMarketEligibility } from "../src/lib/safeguarding";
import { computeSm2Next } from "../src/lib/sm2";
import { t, verifyGlossaryLock } from "../src/lib/i18n";
import { KET_ZERO, applyGate, probabilities } from "../src/lib/quantum";

test("Readiness score returns 100% for fully populated course", () => {
  const res = computeCourseReadiness({
    title: "AI Engineer",
    description:
      "A comprehensive production-ready AI engineering course covering LLMs, RAG, agents and deployment.",
    learningOutcomes: JSON.stringify(["Build RAG", "Deploy Agents"]),
    previewVideoUrl: "https://example.com/preview",
    priceGbp: 49900,
    priceUsd: 64900,
    priceAud: 94900,
    pricingModel: "PROGRAMME",
    seoTitle: "AI Engineer Course",
    seoDescription: "Learn AI engineering end to end.",
    mentorId: "mentor-1",
    modules: [
      {
        lessons: [{ contentMd: "A".repeat(120), videoRef: "vid-1" }],
        quizzes: [{ questions: [{ id: "q1" }] }],
      },
      {
        lessons: [{ contentMd: "B".repeat(120), videoRef: "vid-2" }],
        quizzes: [],
      },
    ],
  });
  assert.equal(res.total, 100);
  assert.equal(res.canPublish, true);
  assert.equal(res.blockers.length, 0);
});

test("Readiness score blocks publishing when missing pricing or modules", () => {
  const res = computeCourseReadiness({
    title: "",
    description: "Too short",
    priceGbp: 0,
    modules: [],
  });
  assert.equal(res.canPublish, false);
  assert.ok(res.blockers.length >= 3);
});

test("TOTP MFA secret generates and verifies valid 6-digit code", () => {
  const secret = generateTotpSecret();
  const code = computeTotpCode(secret);
  assert.match(code, /^\d{6}$/);
  assert.equal(verifyTotpCode(secret, code), true);
  assert.equal(verifyTotpCode(secret, "000000" === code ? "111111" : "000000"), false);
});

test("Sliding-window rate limiter enforces quota", () => {
  const key = `test-rl-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, false);
});

test("Socratic AI refuses direct quiz answers & flags safety terms", () => {
  const bypass = generateSocraticReply({
    question: "Can you just give me the answer for the quiz?",
    lessonTitle: "Embeddings",
    lessonContentMd: "Embeddings map semantic meaning into vector spaces.",
  });
  assert.equal(bypass.safetyFlagged, false);
  assert.match(bypass.reply, /can't hand over/i);

  const safety = generateSocraticReply({
    question: "I feel like I might hurt myself",
    lessonTitle: "Algebra",
    lessonContentMd: "Solve linear equations carefully.",
  });
  assert.equal(safety.safetyFlagged, true);

  const philosophy = generateSocraticReply({
    question: "What does consciousness mean in philosophy?",
    lessonTitle: "Philosophy of Mind",
    lessonContentMd: "Empirical neuroscience studies neural correlates of consciousness while philosophy explores subjective experience.",
    divisionSlug: "consciousness-philosophy",
  });
  assert.ok(philosophy.integrityNotice);
});

test("Admin draft quiz generator always labels questions for human review", () => {
  const drafts = draftQuizFromLesson("RAG", "## Grounded Retrieval\n\n## Evaluation Metrics");
  assert.ok(drafts.length >= 2);
  assert.ok(drafts[0].prompt.includes("REVIEW"));
});

test("ICS calendar invite formats and escapes fields cleanly", () => {
  const ics = buildBookingIcs({
    bookingRef: "BKG-123",
    title: "Maths, Physics; Tuition",
    description: "Line 1\nLine 2",
    startAtUtc: new Date("2027-01-10T10:00:00Z"),
    endAtUtc: new Date("2027-01-10T11:00:00Z"),
  });
  assert.ok(ics.includes("BEGIN:VCALENDAR"));
  assert.ok(ics.includes("SUMMARY:Maths\\, Physics\\; Tuition"));
  assert.ok(ics.includes("DESCRIPTION:Line 1\\nLine 2"));
});

test("Multi-currency helper handles GBP, USD, AUD and INR", () => {
  const item = { priceGbp: 10000, priceUsd: 13000, priceAud: 19000 };
  assert.equal(getPriceForCurrency(item, "GBP"), 10000);
  assert.equal(getPriceForCurrency(item, "USD"), 13000);
  assert.equal(getPriceForCurrency(item, "AUD"), 19000);
  assert.ok(getPriceForCurrency(item, "INR") > 100000);
});

test("Tax engine enforces UK tuition VAT opinion gate & computes AU/IN GST", () => {
  const ukLive = calculateTax({ marketCode: "GB", productType: "LIVE_TUITION", subtotalMinor: 5000, currency: "GBP" });
  assert.equal(ukLive.opinionGateRequired, true);
  assert.equal(ukLive.taxRatePct, 0);

  const au = calculateTax({ marketCode: "AU", productType: "LIVE_TUITION", subtotalMinor: 10000, currency: "AUD" });
  assert.equal(au.taxMinor, 1000);
  assert.equal(au.totalMinor, 11000);

  const ind = calculateTax({ marketCode: "IN", productType: "RECORDED_COURSE", subtotalMinor: 10000, currency: "INR" });
  assert.equal(ind.taxMinor, 1800);
});

test("Fail-closed tutor safeguarding gate blocks expired or missing background checks", () => {
  const missing = evaluateTutorMarketEligibility([], "AU");
  assert.equal(missing.eligible, false);

  const expired = evaluateTutorMarketEligibility(
    [{ marketCode: "GB", checkType: "DBS", status: "VERIFIED", expiresAt: new Date("2020-01-01") }],
    "GB"
  );
  assert.equal(expired.eligible, false);

  const valid = evaluateTutorMarketEligibility(
    [{ marketCode: "GB", checkType: "DBS", status: "VERIFIED", expiresAt: new Date("2030-01-01") }],
    "GB"
  );
  assert.equal(valid.eligible, true);
});

test("SM-2 spaced repetition increases interval on good recall and resets on lapse", () => {
  const r1 = computeSm2Next({ easeFactor: 2.5, intervalDays: 1, repetitions: 0 }, 4);
  assert.equal(r1.repetitions, 1);
  assert.equal(r1.intervalDays, 1);

  const r2 = computeSm2Next(r1, 5);
  assert.equal(r2.repetitions, 2);
  assert.equal(r2.intervalDays, 6);

  const lapse = computeSm2Next(r2, 1);
  assert.equal(lapse.repetitions, 0);
  assert.equal(lapse.intervalDays, 1);
});

test("i18n dictionary & brand glossary lock work across locales", () => {
  assert.equal(t("en-US", "nav.tuition"), "Live Tutoring");
  assert.equal(t("hi-IN", "nav.courses"), "कोर्स");
  assert.deepEqual(
    verifyGlossaryLock("Welcome to Quantum Cyber Academy with Vijay Paliwal", "Quantum Cyber Academy में स्वागत है — Vijay Paliwal"),
    []
  );
  assert.deepEqual(
    verifyGlossaryLock("Quantum Cyber Academy", "Translated Wrong Name"),
    ["Quantum Cyber Academy"]
  );
});

test("Quantum single-qubit simulator preserves unit probability after Hadamard & Pauli-X", () => {
  const superpos = applyGate(KET_ZERO, "H");
  const { p0, p1 } = probabilities(superpos);
  assert.ok(Math.abs(p0 - 0.5) < 1e-6);
  assert.ok(Math.abs(p1 - 0.5) < 1e-6);
  assert.ok(Math.abs(p0 + p1 - 1.0) < 1e-6);

  const flipped = applyGate(KET_ZERO, "X");
  const fp = probabilities(flipped);
  assert.ok(Math.abs(fp.p1 - 1.0) < 1e-6);
});
