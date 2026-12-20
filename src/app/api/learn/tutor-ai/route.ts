import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateSocraticReply } from "@/lib/socratic";
import { checkRateLimit } from "@/lib/rateLimit";

const schema = z.object({
  lessonId: z.string().min(1),
  question: z.string().trim().min(3).max(800),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rl = checkRateLimit(`ai:${user.id}`, 30, 60 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Hourly study companion quota reached. Pause, review your notes, and try again shortly." },
      { status: 429 }
    );
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please enter a clear question." }, { status: 400 });

  const lesson = await prisma.lesson.findUnique({
    where: { id: parsed.data.lessonId },
    include: { module: { include: { course: { include: { division: true } } } } },
  });
  if (!lesson) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

  const result = generateSocraticReply({
    question: parsed.data.question,
    lessonTitle: lesson.title,
    lessonContentMd: lesson.contentMd,
    divisionSlug: lesson.module.course.division.slug,
  });

  if (result.safetyFlagged) {
    await prisma.safeguardingIncident.create({
      data: {
        reporterId: user.id,
        reporterRole: user.role,
        category: "CONTENT",
        severity: "HIGH",
        summary: `Auto-flagged Socratic AI prompt on lesson ${lesson.title}`,
        status: "OPEN",
      },
    });
  }

  return NextResponse.json({ ok: true, ...result, remainingQuota: rl.remaining });
}
