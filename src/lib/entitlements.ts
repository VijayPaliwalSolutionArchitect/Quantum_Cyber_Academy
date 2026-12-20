/**
 * Unified Entitlements Engine (ENT-01..04).
 * Single check with deterministic precedence:
 * SCHOOL_SEAT > MEMBERSHIP > PURCHASE > CREDIT > SCHOLARSHIP > TRIAL
 */
export type EntitlementSource =
  | "SCHOOL_SEAT"
  | "MEMBERSHIP"
  | "PURCHASE"
  | "CREDIT"
  | "SCHOLARSHIP"
  | "TRIAL";

export interface EntitlementRecord {
  resourceKey: string;
  source: EntitlementSource;
  status: "ACTIVE" | "GRACE" | "REVOKED" | "EXPIRED";
  expiresAt?: Date | null;
  graceUntil?: Date | null;
}

const PRECEDENCE: Record<EntitlementSource, number> = {
  SCHOOL_SEAT: 6,
  MEMBERSHIP: 5,
  PURCHASE: 4,
  CREDIT: 3,
  SCHOLARSHIP: 2,
  TRIAL: 1,
};

export function canAccess(
  entitlements: EntitlementRecord[],
  resourceKey: string,
  now: Date = new Date()
): { allowed: boolean; source: EntitlementSource | null; inGrace: boolean; reason: string } {
  const matching = entitlements
    .filter((e) => e.resourceKey === resourceKey || e.resourceKey === "catalog:all")
    .filter((e) => {
      if (e.status === "REVOKED" || e.status === "EXPIRED") return false;
      if (e.status === "GRACE") {
        return !e.graceUntil || e.graceUntil.getTime() > now.getTime();
      }
      if (e.expiresAt && e.expiresAt.getTime() <= now.getTime()) {
        return Boolean(e.graceUntil && e.graceUntil.getTime() > now.getTime());
      }
      return true;
    })
    .sort((a, b) => (PRECEDENCE[b.source] ?? 0) - (PRECEDENCE[a.source] ?? 0));

  const winner = matching[0];
  if (!winner) {
    return { allowed: false, source: null, inGrace: false, reason: "No active entitlement found." };
  }

  const inGrace =
    winner.status === "GRACE" ||
    Boolean(winner.expiresAt && winner.expiresAt.getTime() <= now.getTime());

  return {
    allowed: true,
    source: winner.source,
    inGrace,
    reason: inGrace
      ? `Access granted in grace period via ${winner.source}.`
      : `Access granted via ${winner.source}.`,
  };
}

/**
 * Computes UK/EU 14-day cooling-off refund eligibility (FIN-03 / LGL-05).
 */
export function evaluateCoolingOffRefund(params: {
  purchasedAt: Date;
  waiverConsented: boolean;
  progressPct: number;
  amountMinor: number;
  now?: Date;
}): { eligible: boolean; refundMinor: number; reason: string } {
  const now = params.now ?? new Date();
  const daysElapsed = (now.getTime() - params.purchasedAt.getTime()) / (1000 * 60 * 60 * 24);

  if (daysElapsed > 14) {
    return {
      eligible: false,
      refundMinor: 0,
      reason: "Outside the 14-day UK/EU statutory cooling-off window.",
    };
  }
  if (params.waiverConsented && params.progressPct > 0) {
    const proRata = Math.round(params.amountMinor * Math.max(0, (100 - params.progressPct) / 100));
    return {
      eligible: true,
      refundMinor: proRata,
      reason: `Digital-content waiver recorded; goodwill pro-rata estimate (${100 - params.progressPct}% unconsumed).`,
    };
  }
  return {
    eligible: true,
    refundMinor: params.amountMinor,
    reason: "Full refund eligible within 14-day cooling-off window.",
  };
}
