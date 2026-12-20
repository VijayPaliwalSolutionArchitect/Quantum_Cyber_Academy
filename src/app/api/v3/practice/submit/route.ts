import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { updateBktMastery } from "@/lib/mastery";
import { safeJsonParse } from "@/lib/utils";

const schema = z.object({
  itemId: z.string().min(1),
  response: z.union([z.number(), z.string(), z.array(z.number())]),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid submission." }, { status: 400 });

  const item = await prisma.questionBankItem.findUnique({ where: { id: parsed.data.itemId } });
  if (!item) return NextResponse.json({ error: "Item not found." }, { status: 404 });

  const answerCfg = safeJsonParse<{
    correctIdx?: number;
    correctIndices?: number[];
    numericVal?: number;
    tolerance?: number;
    blank?: string;
  }>(item.answerJson, {});

  let correct = false;
  if (item.itemType === "MCQ") {
    correct = Number(parsed.data.response) === answerCfg.correctIdx;
  } else if (item.itemType === "NUMERIC") {
    const val = Number(parsed.data.response);
    correct =
      Number.isFinite(val) &&
      typeof answerCfg.numericVal === "number" &&
      Math.abs(val - answerCfg.numericVal) <= (answerCfg.tolerance ?? 0.01);
  } else if (item.itemType === "FILL_BLANK") {
    correct =
      String(parsed.data.response).trim().toLowerCase() ===
      String(answerCfg.blank || "").trim().toLowerCase();
  } else if (item.itemType === "MULTI_SELECT") {
    const arr = Array.isArray(parsed.data.response) ? [...parsed.data.response].sort() : [];
    const exp = [...(answerCfg.correctIndices ?? [])].sort();
    correct = arr.length === exp.length && arr.every((v, i) => v === exp[i]);
  }

  await prisma.questionBankItem.update({
    where: { id: item.id },
    data: { exposureCount: { increment: 1 } },
  });

  const user = await getCurrentUser();
  let masteryAfter: number | null = null;
  if (user) {
    const existing = await prisma.masteryEstimate.findUnique({
      where: { userId_skillCode: { userId: user.id, skillCode: item.skillCode } },
    });
    const nextP = updateBktMastery({ prior: existing?.probability ?? 0.25, correct });
    masteryAfter = nextP;
    await prisma.masteryEstimate.upsert({
      where: { userId_skillCode: { userId: user.id, skillCode: item.skillCode } },
      update: { probability: nextP, attempts: { increment: 1 }, lastSeenAt: new Date() },
      create: { userId: user.id, skillCode: item.skillCode, probability: nextP, attempts: 1 },
    });
  }

  return NextResponse.json({
    ok: true,
    correct,
    workedSteps: item.workedSteps,
    masteryAfter,
    skillCode: item.skillCode,
  });
}
