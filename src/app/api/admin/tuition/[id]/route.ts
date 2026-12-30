import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const updateSchema = z.object({
  title: z.string().trim().min(3).max(140).optional(),
  subtitle: z.string().trim().min(3).max(200).optional(),
  description: z.string().trim().min(10).max(1500).optional(),
  durationMins: z.number().int().min(15).max(180).optional(),
  priceGbp: z.number().int().min(0).optional(),
  priceUsd: z.number().int().min(0).optional(),
  priceAud: z.number().int().min(0).optional(),
  deliveryFormat: z.enum(["ONE_TO_ONE", "GROUP", "BOTH"]).optional(),
  isPublished: z.boolean().optional(),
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
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid tuition update." }, { status: 400 });
  }
  const updated = await prisma.tuitionOffering.update({ where: { id }, data: parsed.data });
  return NextResponse.json({ ok: true, offering: updated });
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
  await prisma.tuitionOffering.delete({ where: { id } });
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "TUITION_DELETED",
      entityType: "TUITION",
      entityId: id,
      details: "{}",
    },
  });
  return NextResponse.json({ ok: true, deletedId: id });
}
