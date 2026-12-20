import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  anonymousId: z.string().min(4).max(120),
  marketCode: z.string().default("GB"),
  analytics: z.boolean().default(false),
  marketing: z.boolean().default(false),
  policyVersion: z.string().default("v2.0"),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid consent payload." }, { status: 400 });

  // Under-18 strict safeguarding default: marketing ALWAYS false for minors
  const isMinor = user?.ageGroup === "AGE_10_13" || user?.ageGroup === "AGE_14_17";
  const rec = await prisma.consentRecord.create({
    data: {
      anonymousId: parsed.data.anonymousId,
      userId: user?.id ?? null,
      marketCode: parsed.data.marketCode,
      policyVersion: parsed.data.policyVersion,
      essential: true,
      analytics: parsed.data.analytics,
      marketing: isMinor ? false : parsed.data.marketing,
    },
  });

  return NextResponse.json({ ok: true, id: rec.id, marketingEnforcedOff: isMinor }, { status: 201 });
}
