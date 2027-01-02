import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hasRole } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["ADMIN", "TUTOR"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: {
      versions: { orderBy: { version: "desc" }, take: 10 },
      module: { include: { course: { select: { mentorId: true } } } },
    },
  });
  if (!lesson) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (user.role === "TUTOR") {
    const mentor = await prisma.mentorProfile.findUnique({ where: { userId: user.id }, select: { id: true } });
    if (!mentor || lesson.module.course.mentorId !== mentor.id) {
      return NextResponse.json({ error: "Forbidden: you do not own this course." }, { status: 403 });
    }
  }
  return NextResponse.json({ lesson });
}

const patchSchema = z.object({
  title: z.string().trim().min(2).max(200),
  contentMd: z.string().min(10),
  changeNote: z.string().trim().min(2).max(240).default("Content update"),
  isMaterial: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["ADMIN", "TUTOR"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { module: { include: { course: { select: { mentorId: true } } } } },
  });
  if (!lesson) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (user.role === "TUTOR") {
    const mentor = await prisma.mentorProfile.findUnique({ where: { userId: user.id }, select: { id: true } });
    if (!mentor || lesson.module.course.mentorId !== mentor.id) {
      return NextResponse.json({ error: "Forbidden: you do not own this course." }, { status: 403 });
    }
  }

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid lesson payload." }, { status: 400 });

  const nextVersion = lesson.currentVersion + 1;
  const updated = await prisma.lesson.update({
    where: { id },
    data: {
      title: parsed.data.title,
      contentMd: parsed.data.contentMd,
      currentVersion: nextVersion,
    },
  });

  await prisma.lessonVersion.create({
    data: {
      lessonId: id,
      version: nextVersion,
      title: parsed.data.title,
      contentMd: parsed.data.contentMd,
      changeNote: parsed.data.changeNote,
      authorId: user.id,
      isMaterial: Boolean(parsed.data.isMaterial),
    },
  });

  return NextResponse.json({ ok: true, lesson: updated, version: nextVersion });
}
