import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  key: z.string().min(1),
  enabled: z.boolean(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid flag payload." }, { status: 400 });

  const flag = await prisma.featureFlag.update({
    where: { key: parsed.data.key },
    data: { enabled: parsed.data.enabled },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "FEATURE_FLAG_TOGGLED",
      entityType: "FEATURE_FLAG",
      entityId: flag.key,
      details: JSON.stringify({ enabled: flag.enabled, scope: flag.scope }),
    },
  });

  return NextResponse.json({ ok: true, flag });
}
