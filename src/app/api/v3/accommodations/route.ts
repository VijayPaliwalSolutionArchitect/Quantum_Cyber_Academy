import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const plan = await prisma.accommodationPlan.findUnique({ where: { userId: user.id } });
  return NextResponse.json({ plan });
}

const schema = z.object({
  extraTimePct: z.number().int().min(0).max(100),
  restBreaks: z.boolean(),
  readerMode: z.enum(["dark", "paper", "contrast"]),
  dyslexiaFont: z.boolean(),
  notes: z.string().max(1000).optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid accommodation options." }, { status: 400 });

  const plan = await prisma.accommodationPlan.upsert({
    where: { userId: user.id },
    update: { ...parsed.data, consentedAt: new Date() },
    create: { userId: user.id, ...parsed.data, consentedAt: new Date() },
  });
  return NextResponse.json({ ok: true, plan });
}
