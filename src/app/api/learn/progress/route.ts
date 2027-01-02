import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateCode } from "@/lib/utils";

const schema = z.object({
  courseId: z.string().min(1),
  lessonId: z.string().min(1),
  completed: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid progress payload." }, { status: 400 });
    }

    const { courseId, lessonId, completed } = parsed.data;
    const enrolment = await prisma.enrolment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId } },
    });
    if (!enrolment && user.role !== "ADMIN" && user.role !== "TUTOR") {
      return NextResponse.json({ error: "Not enrolled in this course." }, { status: 403 });
    }

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: {
        modules: {
          include: {
            lessons: { select: { id: true } },
            quizzes: { select: { id: true } },
          },
        },
      },
    });
    if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

    const allLessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
    if (!allLessonIds.includes(lessonId)) {
      return NextResponse.json({ error: "Lesson does not belong to this course." }, { status: 400 });
    }

    if (typeof completed === "boolean") {
      await prisma.lessonProgress.upsert({
        where: { userId_lessonId: { userId: user.id, lessonId } },
        update: { completed, completedAt: completed ? new Date() : null },
        create: {
          userId: user.id,
          lessonId,
          completed,
          completedAt: completed ? new Date() : null,
        },
      });
    }

    const completedCount = allLessonIds.length
      ? await prisma.lessonProgress.count({
          where: { userId: user.id, lessonId: { in: allLessonIds }, completed: true },
        })
      : 0;
    const progressPct = allLessonIds.length
      ? Math.round((completedCount / allLessonIds.length) * 100)
      : 0;

    let certificateCode: string | null = null;
    let pendingQuizzes = 0;

    if (enrolment) {
      const allQuizIds = course.modules.flatMap((m) => m.quizzes.map((q) => q.id));
      let allQuizzesPassed = true;
      if (allQuizIds.length > 0) {
        const passedAttempts = await prisma.quizAttempt.findMany({
          where: { userId: user.id, quizId: { in: allQuizIds }, passed: true },
          select: { quizId: true },
          distinct: ["quizId"],
        });
        pendingQuizzes = allQuizIds.length - passedAttempts.length;
        allQuizzesPassed = pendingQuizzes === 0;
      }

      const lessonsComplete = progressPct === 100 && allLessonIds.length > 0;
      const isComplete = lessonsComplete && allQuizzesPassed;
      await prisma.enrolment.update({
        where: { id: enrolment.id },
        data: {
          progressPct,
          lastLessonId: lessonId,
          lastAccessedAt: new Date(),
          status: isComplete ? "COMPLETED" : "ACTIVE",
          completedAt: isComplete ? new Date() : enrolment.completedAt,
        },
      });

      if (isComplete) {
        const cert = await prisma.certificate.upsert({
          where: { userId_courseId: { userId: user.id, courseId } },
          update: {},
          create: {
            verificationCode: generateCode("QCA-CERT"),
            userId: user.id,
            courseId,
            recipientName: user.fullName,
            courseTitle: course.title,
          },
        });
        certificateCode = cert.verificationCode;

        await prisma.notification.create({
          data: {
            userId: user.id,
            title: `Certificate earned: ${course.title}`,
            body: `Congratulations! Your verifiable certificate (${cert.verificationCode}) is ready.`,
            linkUrl: `/certificates/${cert.verificationCode}`,
          },
        });
      }
    }

    return NextResponse.json({
      ok: true,
      progressPct,
      completedCount,
      totalLessons: allLessonIds.length,
      pendingQuizzes,
      certificateCode,
    });
  } catch (err) {
    console.error("Progress POST error:", err);
    return NextResponse.json({ error: "Could not save progress." }, { status: 500 });
  }
}
