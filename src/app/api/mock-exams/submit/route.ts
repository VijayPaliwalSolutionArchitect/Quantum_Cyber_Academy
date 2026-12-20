import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";

const schema = z.object({
  mockExamId: z.string().min(1),
  answers: z.array(z.number().int()),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid submission." }, { status: 400 });

  const exam = await prisma.mockExam.findUnique({ where: { id: parsed.data.mockExamId } });
  if (!exam) return NextResponse.json({ error: "Mock exam not found." }, { status: 404 });

  const qs = safeJsonParse<Array<{ topic: string; correctIdx: number; explanation: string }>>(
    exam.questionsJson,
    []
  );
  const weakTopics: string[] = [];
  let correct = 0;
  const breakdown = qs.map((q, i) => {
    const ok = parsed.data.answers[i] === q.correctIdx;
    if (ok) correct++;
    else weakTopics.push(q.topic);
    return { topic: q.topic, correct: ok, explanation: q.explanation };
  });

  const scorePct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
  const indicativeBand =
    scorePct >= 85
      ? "Indicative Band: Strong Mastery"
      : scorePct >= 65
      ? "Indicative Band: Secure Developing"
      : "Indicative Band: Foundations Focus";

  await prisma.mockExamResult.create({
    data: {
      mockExamId: exam.id,
      userId: user?.id ?? null,
      scorePct,
      indicativeBand,
      weakTopicsJson: JSON.stringify(Array.from(new Set(weakTopics))),
    },
  });

  return NextResponse.json({ ok: true, scorePct, indicativeBand, weakTopics, breakdown });
}
