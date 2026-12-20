import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  code: z.string().min(2).max(4),
  isActive: z.boolean(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid market update." }, { status: 400 });

  const updated = await prisma.marketProfile.update({
    where: { code: parsed.data.code },
    data: { isActive: parsed.data.isActive },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "MARKET_SWITCHED",
      entityType: "MARKET",
      entityId: updated.code,
      details: JSON.stringify({ isActive: updated.isActive, requiresCounsel: updated.requiresCounsel }),
    },
  });

  return NextResponse.json({ ok: true, market: updated });
}
