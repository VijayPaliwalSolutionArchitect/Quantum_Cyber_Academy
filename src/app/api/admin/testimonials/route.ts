import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const createSchema = z.object({
  authorName: z.string().trim().min(2).max(100),
  authorRole: z.string().trim().min(2).max(120),
  quote: z.string().trim().min(10).max(1200),
  consentRecorded: z.boolean().default(false),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid testimonial data." },
      { status: 400 }
    );
  }
  const created = await prisma.testimonial.create({
    data: {
      ...parsed.data,
      isVerified: false,
      status: "PENDING",
    },
  });
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "TESTIMONIAL_CREATED",
      entityType: "TESTIMONIAL",
      entityId: created.id,
      details: JSON.stringify({ authorName: created.authorName, consentRecorded: created.consentRecorded }),
    },
  });
  return NextResponse.json({ ok: true, testimonial: created }, { status: 201 });
}
