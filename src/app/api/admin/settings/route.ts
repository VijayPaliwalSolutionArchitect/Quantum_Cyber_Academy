import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  announcement_enabled: z.enum(["true", "false"]).optional(),
  announcement_text: z.string().max(260).optional(),
  announcement_link: z.string().max(200).optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid settings." }, { status: 400 });
  }

  for (const [key, value] of Object.entries(parsed.data)) {
    if (value !== undefined) {
      await prisma.cmsSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      });
    }
  }

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "CMS_SETTINGS_UPDATED",
      entityType: "CMS",
      details: JSON.stringify(parsed.data),
    },
  });

  return NextResponse.json({ ok: true });
}
