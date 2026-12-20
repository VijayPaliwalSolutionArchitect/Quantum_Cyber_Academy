import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { computeCourseReadiness } from "@/lib/readiness";

const updateSchema = z.object({
  title: z.string().trim().min(3).max(140).optional(),
  subtitle: z.string().trim().min(3).max(260).optional(),
  status: z.enum(["DRAFT", "UPCOMING", "PUBLISHED", "ARCHIVED"]).optional(),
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
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  // Enforce PRD §9.1 Launch Readiness blocker checks before publishing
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
      details: JSON.stringify({ code: course.code, status: updated.status }),
    },
  });

  return NextResponse.json({ ok: true, course: updated });
}
