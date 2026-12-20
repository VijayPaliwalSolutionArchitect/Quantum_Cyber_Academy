import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  recordingAllowed: z.boolean().optional(),
  showcaseAllowed: z.boolean().optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const consent = await prisma.guardianConsent.findUnique({ where: { userId: user.id } });
  if (!consent) return NextResponse.json({ error: "No guardian consent record linked." }, { status: 404 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const updated = await prisma.guardianConsent.update({
    where: { userId: user.id },
    data: parsed.data,
  });

  return NextResponse.json({ ok: true, consent: updated });
}
