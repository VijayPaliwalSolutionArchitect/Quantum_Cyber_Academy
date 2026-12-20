/**
 * Multi-Jurisdiction Safeguarding Gate Helper (SFG-01 / SFG-02).
 * Fail-closed rule: tutors with missing or EXPIRED compliance checks MUST NOT accept bookings
 * in the target market when strict gate mode is enabled.
 */
export interface ComplianceDocSummary {
  marketCode: string;
  checkType: string;
  status: string;
  expiresAt: Date | null;
}

export function evaluateTutorMarketEligibility(
  docs: ComplianceDocSummary[],
  marketCode: string,
  now: Date = new Date()
): { eligible: boolean; reason: string; expiringWithin30Days: boolean } {
  const matching = docs.filter((d) => d.marketCode === marketCode);
  if (matching.length === 0) {
    return {
      eligible: false,
      reason: `No background check recorded for market ${marketCode}.`,
      expiringWithin30Days: false,
    };
  }

  const verified = matching.find((d) => d.status === "VERIFIED");
  if (!verified) {
    return {
      eligible: false,
      reason: `Background check status is ${matching[0].status} (requires VERIFIED).`,
      expiringWithin30Days: false,
    };
  }

  if (verified.expiresAt && verified.expiresAt.getTime() <= now.getTime()) {
    return {
      eligible: false,
      reason: `${verified.checkType} expired on ${verified.expiresAt.toISOString().slice(0, 10)}.`,
      expiringWithin30Days: false,
    };
  }

  const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  const expiringWithin30Days = Boolean(
    verified.expiresAt && verified.expiresAt.getTime() - now.getTime() <= thirtyDaysMs
  );

  return {
    eligible: true,
    reason: `Verified (${verified.checkType}).`,
    expiringWithin30Days,
  };
}

export const JURISDICTION_NOTES: Record<string, string> = {
  GB: "UK Children's Code (ICO) applies to services likely to be accessed by children. Counsel sign-off required.",
  US: "COPPA (<13 verifiable parental consent) + FERPA for school contracts + state minor-privacy rules.",
  AU: "Privacy Act APPs + AU Children's Online Privacy Code (registered Dec 2026; commencement expected Dec 2027) + eSafety guidance.",
  IN: "India DPDP Act 2023 verifiable parental consent & no tracking/behavioural ads targeting minors.",
  EU: "GDPR Art. 8 digital age of consent varies 13–16 per member state; strict consent parity required.",
};
