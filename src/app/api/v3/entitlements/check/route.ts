import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { canAccess, type EntitlementSource } from "@/lib/entitlements";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const resourceKey = req.nextUrl.searchParams.get("resourceKey") || "course:ai-engineer-programme";
  const rows = await prisma.entitlement.findMany({ where: { userId: user.id } });
  const verdict = canAccess(
    rows.map((r) => ({
      resourceKey: r.resourceKey,
      source: r.source as EntitlementSource,
      status: r.status as "ACTIVE" | "GRACE" | "REVOKED" | "EXPIRED",
      expiresAt: r.expiresAt,
      graceUntil: r.graceUntil,
    })),
    resourceKey
  );

  return NextResponse.json({ userId: user.id, resourceKey, ...verdict });
}
