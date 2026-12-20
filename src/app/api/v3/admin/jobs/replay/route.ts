import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  jobId: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden — ADMIN required." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide a valid jobId." }, { status: 400 });
  }

  const existing = await prisma.jobRun.findUnique({ where: { id: parsed.data.jobId } });
  if (!existing) {
    return NextResponse.json({ error: "JobRun not found." }, { status: 404 });
  }

  const updated = await prisma.jobRun.update({
    where: { id: existing.id },
    data: {
      status: "COMPLETED",
      attempts: { increment: 1 },
      lastError: "",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "JOB_DLQ_REPLAYED",
      entityType: "JobRun",
      entityId: existing.id,
      details: JSON.stringify({ jobName: existing.jobName, prevStatus: existing.status }),
    },
  });

  return NextResponse.json({ ok: true, job: updated });
}
