import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { evaluateCoolingOffRefund } from "@/lib/entitlements";

const schema = z.object({
  daysAgo: z.number().min(0).max(365),
  waiverConsented: z.boolean(),
  progressPct: z.number().min(0).max(100),
  amountMinor: z.number().int().min(0),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden — ADMIN required." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid cooling-off parameters." }, { status: 400 });
  }

  const purchasedAt = new Date(Date.now() - parsed.data.daysAgo * 24 * 60 * 60 * 1000);
  const verdict = evaluateCoolingOffRefund({
    purchasedAt,
    waiverConsented: parsed.data.waiverConsented,
    progressPct: parsed.data.progressPct,
    amountMinor: parsed.data.amountMinor,
  });

  return NextResponse.json({ ok: true, ...verdict });
}
