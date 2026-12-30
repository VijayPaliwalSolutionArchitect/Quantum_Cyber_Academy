import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const updateSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  pillar: z.string().trim().min(2).max(60).optional(),
  excerpt: z.string().trim().min(10).max(400).optional(),
  contentMd: z.string().trim().min(20).optional(),
  readingMins: z.number().int().min(1).max(60).optional(),
  isPublished: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid article update." }, { status: 400 });
  }
  const updated = await prisma.article.update({ where: { id }, data: parsed.data });
  return NextResponse.json({ ok: true, article: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  await prisma.article.delete({ where: { id } });
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "ARTICLE_DELETED",
      entityType: "ARTICLE",
      entityId: id,
      details: "{}",
    },
  });
  return NextResponse.json({ ok: true, deletedId: id });
}
