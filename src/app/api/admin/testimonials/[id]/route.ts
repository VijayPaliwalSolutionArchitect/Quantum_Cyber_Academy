import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  isVerified: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid moderation request." }, { status: 400 });
  }

  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });

  if (parsed.data.status === "APPROVED" && !existing.consentRecorded) {
    return NextResponse.json(
      { error: "Cannot approve testimonial without recorded learner/guardian consent." },
      { status: 400 }
    );
  }

  const updated = await prisma.testimonial.update({
    where: { id },
    data: {
      status: parsed.data.status,
      ...(parsed.data.isVerified !== undefined ? { isVerified: parsed.data.isVerified } : {}),
    },
  });

  return NextResponse.json({ ok: true, testimonial: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found." }, { status: 404 });

  await prisma.testimonial.delete({ where: { id } });
  return NextResponse.json({ ok: true, deletedId: id });
}
