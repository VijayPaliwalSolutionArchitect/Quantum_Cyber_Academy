import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  score: z.number().int().min(0).max(10),
  market: z.string().default("GB"),
  comment: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid NPS score." }, { status: 400 });

  await prisma.npsSurvey.create({
    data: {
      userId: user?.id ?? null,
      score: parsed.data.score,
      market: parsed.data.market,
      comment: parsed.data.comment || "",
    },
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}
