import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  assignmentId: z.string().min(1),
  contentText: z.string().trim().min(10, "Please share your solution or summary.").max(5000),
  repoOrFileUrl: z.string().url().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid submission." }, { status: 400 });
  }

  const sub = await prisma.submission.upsert({
    where: {
      assignmentId_userId: { assignmentId: parsed.data.assignmentId, userId: user.id },
    },
    update: {
      contentText: parsed.data.contentText,
      repoOrFileUrl: parsed.data.repoOrFileUrl || null,
      status: "SUBMITTED",
      submittedAt: new Date(),
    },
    create: {
      assignmentId: parsed.data.assignmentId,
      userId: user.id,
      contentText: parsed.data.contentText,
      repoOrFileUrl: parsed.data.repoOrFileUrl || null,
      status: "SUBMITTED",
    },
  });

  return NextResponse.json({ ok: true, submission: sub }, { status: 201 });
}
