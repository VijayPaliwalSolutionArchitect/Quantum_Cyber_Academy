import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const createSchema = z.object({
  code: z.string().trim().min(2).max(16),
  title: z.string().trim().min(3).max(140),
  subtitle: z.string().trim().min(5).max(260),
  description: z.string().trim().min(10),
  divisionId: z.string().min(1),
  subjectId: z.string().min(1),
  mentorId: z.string().optional().nullable(),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "SCHOOL", "ALL_LEVELS"]).default("BEGINNER"),
  format: z.enum(["RECORDED", "LIVE", "RECORDED_LIVE", "COHORT", "MENTORING"]).default("RECORDED_LIVE"),
  durationLabel: z.string().default("6 weeks"),
  priceGbp: z.number().int().min(0).default(9900),
  priceUsd: z.number().int().min(0).default(12900),
  priceAud: z.number().int().min(0).default(18900),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid course data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const baseSlug = slugify(d.title);
  const exists = await prisma.course.findUnique({ where: { slug: baseSlug } });
  const slug = exists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

  const course = await prisma.course.create({
    data: {
      code: d.code.toUpperCase(),
      slug,
      title: d.title,
      subtitle: d.subtitle,
      description: d.description,
      divisionId: d.divisionId,
      subjectId: d.subjectId,
      mentorId: d.mentorId || null,
      level: d.level,
      format: d.format,
      durationLabel: d.durationLabel,
      priceGbp: d.priceGbp,
      priceUsd: d.priceUsd,
      priceAud: d.priceAud,
      status: "DRAFT",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "COURSE_CREATED",
      entityType: "COURSE",
      entityId: course.id,
      details: JSON.stringify({ code: course.code, title: course.title }),
    },
  });

  return NextResponse.json({ ok: true, course }, { status: 201 });
}
