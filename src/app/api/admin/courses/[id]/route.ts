import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { computeCourseReadiness } from "@/lib/readiness";

const updateSchema = z.object({
  code: z.string().trim().min(2).max(16).optional(),
  title: z.string().trim().min(3).max(140).optional(),
  subtitle: z.string().trim().min(3).max(260).optional(),
  description: z.string().trim().min(10).optional(),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "SCHOOL", "ALL_LEVELS"]).optional(),
  format: z.enum(["RECORDED", "LIVE", "RECORDED_LIVE", "COHORT", "MENTORING"]).optional(),
  durationLabel: z.string().trim().min(1).max(60).optional(),
  status: z.enum(["DRAFT", "UPCOMING", "PUBLISHED", "ARCHIVED"]).optional(),
  isFlagship: z.boolean().optional(),
  priceGbp: z.number().int().min(0).optional(),
  priceUsd: z.number().int().min(0).optional(),
  priceAud: z.number().int().min(0).optional(),
  seoTitle: z.string().trim().max(160).optional(),
  seoDescription: z.string().trim().max(320).optional(),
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
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      modules: {
        include: {
          lessons: { select: { contentMd: true, videoRef: true } },
          quizzes: { include: { questions: { select: { id: true } } } },
        },
      },
    },
  });
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload." },
      { status: 400 }
    );
  }

  // Enforce PRD Launch Readiness blocker checks before publishing
  if (parsed.data.status === "PUBLISHED") {
    const merged = { ...course, ...parsed.data };
    const readiness = computeCourseReadiness(merged);
    if (!readiness.canPublish) {
      return NextResponse.json(
        {
          error: `Cannot publish yet: ${readiness.blockers.join(" ")}`,
          readiness,
        },
        { status: 400 }
      );
    }
  }

  const updated = await prisma.course.update({
    where: { id },
    data: {
      ...parsed.data,
      ...(parsed.data.code ? { code: parsed.data.code.toUpperCase() } : {}),
      ...(parsed.data.status === "PUBLISHED" && !course.publishedAt
        ? { publishedAt: new Date() }
        : {}),
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "COURSE_UPDATED",
      entityType: "COURSE",
      entityId: id,
      details: JSON.stringify({ code: updated.code, status: updated.status, title: updated.title }),
    },
  });

  return NextResponse.json({ ok: true, course: updated });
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
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  await prisma.course.delete({ where: { id } });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "COURSE_DELETED",
      entityType: "COURSE",
      entityId: id,
      details: JSON.stringify({ code: course.code, title: course.title }),
    },
  });

  return NextResponse.json({ ok: true, deletedId: id });
}
