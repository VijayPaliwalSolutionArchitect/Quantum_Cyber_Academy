import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  quizId: z.string().min(1),
  answers: z.array(z.number().int().min(0)),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid quiz submission." }, { status: 400 });
    }

    const quiz = await prisma.quiz.findUnique({
      where: { id: parsed.data.quizId },
      include: {
        questions: { orderBy: { sortOrder: "asc" } },
        module: { include: { course: { select: { id: true, mentorId: true } } } },
      },
    });
    if (!quiz || quiz.questions.length === 0) {
      return NextResponse.json({ error: "Quiz not found." }, { status: 404 });
    }

    // Require active enrolment (or ADMIN / course mentor)
    if (user.role !== "ADMIN") {
      const mentor = user.role === "TUTOR"
        ? await prisma.mentorProfile.findUnique({ where: { userId: user.id }, select: { id: true } })
        : null;
      const isOwner = mentor && quiz.module.course.mentorId === mentor.id;
      if (!isOwner) {
        const enrolment = await prisma.enrolment.findUnique({
          where: { userId_courseId: { userId: user.id, courseId: quiz.module.course.id } },
          select: { status: true },
        });
        if (!enrolment || !["ACTIVE", "COMPLETED"].includes(enrolment.status)) {
          return NextResponse.json({ error: "Active course enrolment required to take this quiz." }, { status: 403 });
        }
      }
    }

    const correctCount = quiz.questions.reduce((acc, q, idx) => {
      const selected = parsed.data.answers[idx] ?? -1;
      return acc + (selected === q.correctIdx ? 1 : 0);
    }, 0);
    const scorePct = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = scorePct >= quiz.passPercent;

    // Do not leak correctIdx on failed attempts
    const breakdown = quiz.questions.map((q, idx) => {
      const selected = parsed.data.answers[idx] ?? -1;
      const correct = selected === q.correctIdx;
      return {
        questionId: q.id,
        selected,
        ...(passed ? { correctIdx: q.correctIdx, explanation: q.explanation } : {}),
        correct,
      };
    });

    const attempt = await prisma.quizAttempt.create({
      data: {
        quizId: quiz.id,
        userId: user.id,
        answersJson: JSON.stringify(parsed.data.answers),
        scorePct,
        passed,
      },
    });

    return NextResponse.json({
      ok: true,
      attemptId: attempt.id,
      scorePct,
      passed,
      passPercent: quiz.passPercent,
      correctCount,
      total: quiz.questions.length,
      breakdown,
    });
  } catch (err) {
    console.error("Quiz POST error:", err);
    return NextResponse.json({ error: "Could not grade quiz." }, { status: 500 });
  }
}
