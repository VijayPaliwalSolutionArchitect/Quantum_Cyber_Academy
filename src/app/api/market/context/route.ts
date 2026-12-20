import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const [markets, taxRules, fxRates] = await Promise.all([
    prisma.marketProfile.findMany({ orderBy: { launchPhase: "asc" } }),
    prisma.taxRule.findMany(),
    prisma.fxRate.findMany(),
  ]);
  return NextResponse.json({ markets, taxRules, fxRates });
}
