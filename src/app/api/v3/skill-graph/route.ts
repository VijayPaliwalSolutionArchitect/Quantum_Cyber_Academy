import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { hasSkillGraphCycle } from "@/lib/mastery";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  const [nodes, edges, estimates] = await Promise.all([
    prisma.skillNode.findMany({ orderBy: { difficulty: "asc" } }),
    prisma.skillEdge.findMany(),
    user ? prisma.masteryEstimate.findMany({ where: { userId: user.id } }) : [],
  ]);
  const estMap = new Map(estimates.map((m) => [m.skillCode, m.probability]));
  return NextResponse.json({
    acyclic: !hasSkillGraphCycle(edges),
    nodes: nodes.map((n) => ({ ...n, mastery: estMap.get(n.code) ?? 0.25 })),
    edges,
  });
}
