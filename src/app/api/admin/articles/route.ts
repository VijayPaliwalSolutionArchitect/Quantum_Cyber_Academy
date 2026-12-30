import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().trim().min(3).max(160),
  pillar: z.string().trim().min(2).max(60).default("AI Engineering"),
  excerpt: z.string().trim().min(10).max(400),
  contentMd: z.string().trim().min(20),
  readingMins: z.number().int().min(1).max(60).default(5),
  isPublished: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid article data." },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const baseSlug = slugify(d.title);
  const exists = await prisma.article.findUnique({ where: { slug: baseSlug } });
  const slug = exists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

  const article = await prisma.article.create({
    data: {
      ...d,
      slug,
      publishedAt: new Date(),
    },
  });
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "ARTICLE_CREATED",
      entityType: "ARTICLE",
      entityId: article.id,
      details: JSON.stringify({ title: article.title }),
    },
  });
  return NextResponse.json({ ok: true, article }, { status: 201 });
}
