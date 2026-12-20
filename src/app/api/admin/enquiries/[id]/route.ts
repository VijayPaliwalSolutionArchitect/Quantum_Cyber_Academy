import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  stage: z
    .enum([
      "NEW",
      "CONTACTED",
      "DISCOVERY_BOOKED",
      "PROPOSAL",
      "ENROLLED",
      "QUALIFIED",
      "CONSULTATION",
      "CONVERTED",
      "LOST",
    ])
    .optional(),
  internalNotes: z.string().max(2000).optional(),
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
    return NextResponse.json({ error: "Invalid enquiry update." }, { status: 400 });
  }

  const updated = await prisma.enquiry.update({
    where: { id },
    data: parsed.data,
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "ENQUIRY_UPDATED",
      entityType: "ENQUIRY",
      entityId: id,
      details: JSON.stringify({ stage: updated.stage }),
    },
  });

  return NextResponse.json({ ok: true, enquiry: updated });
}
