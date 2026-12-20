import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { computeSm2Next } from "@/lib/sm2";

const schema = z.object({
  itemId: z.string().min(1),
  quality: z.number().int().min(0).max(5),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid review." }, { status: 400 });

  const item = await prisma.spacedRepetitionItem.findUnique({ where: { id: parsed.data.itemId } });
  if (!item || item.userId !== user.id) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const next = computeSm2Next(
    { easeFactor: item.easeFactor, intervalDays: item.intervalDays, repetitions: item.repetitions },
    parsed.data.quality
  );

  const updated = await prisma.spacedRepetitionItem.update({
    where: { id: item.id },
    data: {
      easeFactor: next.easeFactor,
      intervalDays: next.intervalDays,
      repetitions: next.repetitions,
      nextReviewAt: next.nextReviewAt,
    },
  });
  return NextResponse.json({ ok: true, item: updated });
}
