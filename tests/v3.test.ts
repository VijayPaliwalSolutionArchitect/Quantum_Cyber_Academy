import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { toZonedTime } from "date-fns-tz";
import { canAccess, evaluateCoolingOffRefund } from "../src/lib/entitlements";
import { hasSkillGraphCycle, updateBktMastery, applyForgettingDecay } from "../src/lib/mastery";
import { CRISIS_HOTLINES, detectCrisis, scanForUnsafeContact } from "../src/lib/crisis";
import { lintMarketingCopy } from "../src/lib/adClaims";
import { verifyMathStep } from "../src/lib/mathVerify";
import { buildSignedCredential, verifyCredentialSignature } from "../src/lib/credentials";

test("v3 entitlements: precedence matrix + refund revoke + grace period", () => {
  const future = new Date(Date.now() + 86400_000 * 7);
  const past = new Date(Date.now() - 86400_000);

  const res = canAccess(
    [
      { resourceKey: "course:ai-1", source: "TRIAL", status: "ACTIVE", expiresAt: future },
      { resourceKey: "course:ai-1", source: "PURCHASE", status: "ACTIVE", expiresAt: future },
      { resourceKey: "catalog:all", source: "SCHOOL_SEAT", status: "ACTIVE", expiresAt: future },
      { resourceKey: "course:ai-1", source: "MEMBERSHIP", status: "REVOKED", expiresAt: future },
    ],
    "course:ai-1"
  );
  assert.equal(res.allowed, true);
  assert.equal(res.source, "SCHOOL_SEAT");
  assert.equal(res.inGrace, false);

  const grace = canAccess(
    [{ resourceKey: "course:ai-1", source: "MEMBERSHIP", status: "ACTIVE", expiresAt: past, graceUntil: future }],
    "course:ai-1"
  );
  assert.equal(grace.allowed, true);
  assert.equal(grace.inGrace, true);

  const revoked = canAccess(
    [{ resourceKey: "course:ai-1", source: "PURCHASE", status: "REVOKED", expiresAt: future }],
    "course:ai-1"
  );
  assert.equal(revoked.allowed, false);
});

test("v3 cooling-off refund: 14-day window and pro-rata waiver calculation", () => {
  const now = new Date();
  const full = evaluateCoolingOffRefund({
    purchasedAt: new Date(now.getTime() - 3 * 86400_000),
    waiverConsented: false,
    progressPct: 0,
    amountMinor: 10000,
    now,
  });
  assert.equal(full.eligible, true);
  assert.equal(full.refundMinor, 10000);

  const proRata = evaluateCoolingOffRefund({
    purchasedAt: new Date(now.getTime() - 5 * 86400_000),
    waiverConsented: true,
    progressPct: 25,
    amountMinor: 10000,
    now,
  });
  assert.equal(proRata.eligible, true);
  assert.equal(proRata.refundMinor, 7500);

  const expired = evaluateCoolingOffRefund({
    purchasedAt: new Date(now.getTime() - 20 * 86400_000),
    waiverConsented: false,
    progressPct: 0,
    amountMinor: 10000,
    now,
  });
  assert.equal(expired.eligible, false);
  assert.equal(expired.refundMinor, 0);
});

test("v3 mastery: DAG cycle detection + BKT posterior + forgetting decay", () => {
  assert.equal(
    hasSkillGraphCycle([
      { fromCode: "A", toCode: "B" },
      { fromCode: "B", toCode: "C" },
    ]),
    false
  );
  assert.equal(
    hasSkillGraphCycle([
      { fromCode: "A", toCode: "B" },
      { fromCode: "B", toCode: "C" },
      { fromCode: "C", toCode: "A" },
    ]),
    true
  );

  const pUp = updateBktMastery({ prior: 0.3, correct: true });
  const pDown = updateBktMastery({ prior: 0.7, correct: false });
  assert.ok(pUp > 0.3);
  assert.ok(pDown < 0.7);
  assert.ok(applyForgettingDecay(0.8, 21) < 0.8);
});

test("v3 crisis hotlines (GB/US/AU/IN) + contact-sharing & grooming heuristics", () => {
  assert.ok(CRISIS_HOTLINES.GB.lines.some((l) => l.includes("0800 1111")));
  assert.ok(CRISIS_HOTLINES.US.lines.some((l) => l.includes("988")));
  assert.ok(CRISIS_HOTLINES.AU.lines.some((l) => l.includes("1800 55 1800")));
  assert.ok(CRISIS_HOTLINES.IN.lines.some((l) => l.includes("14416")));

  const crisis = detectCrisis("I feel like I might hurt myself", "GB");
  assert.equal(crisis.detected, true);
  assert.equal(crisis.hotlines.market, "United Kingdom");

  const unsafe = scanForUnsafeContact("Email me at a@b.com or whatsapp me @john_doe and keep this a secret");
  assert.equal(unsafe.flagged, true);
  assert.ok(unsafe.reasons.includes("EMAIL"));
  assert.ok(unsafe.reasons.includes("SOCIAL_HANDLE"));
  assert.ok(unsafe.reasons.includes("GROOMING_SIGNAL"));
  assert.ok(!unsafe.redactedText.includes("a@b.com"));
});

test("v3 ad-claims linter catches prohibited ASA/CAP/FTC claims", () => {
  const bad = lintMarketingCopy("Guaranteed Grade A*! 100% pass rate! Accredited by AQA!");
  assert.equal(bad.passed, false);
  assert.ok(bad.violations.some((v) => v.code === "GUARANTEED_GRADE"));
  assert.ok(bad.violations.some((v) => v.code === "ABSOLUTE_CLAIM"));
  assert.ok(bad.violations.some((v) => v.code === "UNVERIFIED_ACCREDITATION"));

  const good = lintMarketingCopy("Structured tutoring aligned to curriculum foundations with honest progress tracking.");
  assert.equal(good.passed, true);
});

test("v3 symbolic math verifier works safely without eval()", () => {
  assert.equal(verifyMathStep("3 * 5 + 5 = 20").status, "VERIFIED_TRUE");
  assert.equal(verifyMathStep("(10 + 2) / 4 = 5").status, "VERIFIED_FALSE");
  assert.equal(verifyMathStep("2x + 3 = 7").status, "UNVERIFIED");
  assert.equal(verifyMathStep("process.exit(1) = 0").status, "UNVERIFIED");
});

test("v3 verifiable credentials: sign + verify + tamper detection", () => {
  const { canonical, signature } = buildSignedCredential({
    credentialId: "QCA-VC-TEST-001",
    recipientName: "Test Learner",
    courseTitle: "Quantum Computing Foundations",
    tier: "COMPLETION",
    cpdHours: 12,
    issuedAt: new Date("2026-12-20T00:00:00.000Z"),
  });
  assert.equal(verifyCredentialSignature(canonical, signature), true);
  assert.equal(verifyCredentialSignature(canonical.replace("Test Learner", "Tampered"), signature), false);
});

test("v3 static guard: zero emotion-recognition or biometric attention scoring modules", () => {
  const srcRoot = path.join(process.cwd(), "src");
  const prohibited = ["emotionDetection", "facialEmotion", "attentionScore", "affectiva"];
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
  };
  walk(srcRoot);
  for (const f of files) {
    const content = fs.readFileSync(f, "utf8");
    for (const token of prohibited) {
      assert.equal(content.includes(token), false, `Prohibited biometric token "${token}" found in ${f}`);
    }
  }
});

test("v3 half-hour & 45-min timezone conversions (IST +05:30, Kathmandu +05:45)", () => {
  const utc = new Date("2026-12-20T12:00:00.000Z");
  const ist = toZonedTime(utc, "Asia/Kolkata");
  const npt = toZonedTime(utc, "Asia/Kathmandu");
  assert.equal(ist.getHours(), 17);
  assert.equal(ist.getMinutes(), 30);
  assert.equal(npt.getHours(), 17);
  assert.equal(npt.getMinutes(), 45);
});
