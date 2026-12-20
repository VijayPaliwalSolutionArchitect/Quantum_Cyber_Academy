import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  const skillFilter = req.nextUrl.searchParams.get("skillCode") || undefined;

  const [items, estimates, nodes] = await Promise.all([
    prisma.questionBankItem.findMany({
      where: {
        status: "ACTIVE",
        ...(skillFilter ? { skillCode: skillFilter } : {}),
      },
      orderBy: { difficulty: "asc" },
    }),
    user ? prisma.masteryEstimate.findMany({ where: { userId: user.id } }) : [],
    prisma.skillNode.findMany(),
  ]);

  const available = items.filter((item) => item.exposureCount < item.exposureCap);
  if (available.length === 0) {
    return NextResponse.json({ item: null, reason: "No active items under exposure cap." });
  }

  const masteryMap = new Map(estimates.map((e) => [e.skillCode, e.probability]));
  const nodeMap = new Map(nodes.map((n) => [n.code, n]));

  // Select the item targeting the lowest-mastery skill, matching difficulty closest to current mastery
  const ranked = [...available].sort((a, b) => {
    const ma = masteryMap.get(a.skillCode) ?? 0.25;
    const mb = masteryMap.get(b.skillCode) ?? 0.25;
    if (Math.abs(ma - mb) > 0.08) return ma - mb;
    return Math.abs(a.difficulty - (ma + 0.15)) - Math.abs(b.difficulty - (mb + 0.15));
  });

  const chosen = ranked[0];
  const node = nodeMap.get(chosen.skillCode);
  return NextResponse.json({
    item: {
      id: chosen.id,
      code: chosen.code,
      skillCode: chosen.skillCode,
      skillTitle: node?.title ?? chosen.skillCode,
      itemType: chosen.itemType,
      difficulty: chosen.difficulty,
      prompt: chosen.prompt,
      options: safeJsonParse<string[]>(chosen.optionsJson, []),
      hints: safeJsonParse<string[]>(chosen.hintsJson, []),
      exposureCount: chosen.exposureCount,
      exposureCap: chosen.exposureCap,
      currentMastery: masteryMap.get(chosen.skillCode) ?? 0.25,
    },
    poolSize: available.length,
  });
}
