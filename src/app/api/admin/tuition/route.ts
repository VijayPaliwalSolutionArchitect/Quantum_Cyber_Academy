import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().trim().min(3).max(140),
  subtitle: z.string().trim().min(3).max(200),
  description: z.string().trim().min(10).max(1500),
  subjectId: z.string().min(1),
  mentorId: z.string().optional().nullable(),
  deliveryFormat: z.enum(["ONE_TO_ONE", "GROUP", "BOTH"]).default("ONE_TO_ONE"),
  durationMins: z.number().int().min(15).max(180).default(60),
  priceGbp: z.number().int().min(0).default(4500),
  priceUsd: z.number().int().min(0).default(6000),
  priceAud: z.number().int().min(0).default(9000),
  isPublished: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid tuition offering." },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const baseSlug = slugify(d.title);
  const exists = await prisma.tuitionOffering.findUnique({ where: { slug: baseSlug } });
  const slug = exists ? `${baseSlug}-${Date.now().toString(36)}` : baseSlug;

  const offering = await prisma.tuitionOffering.create({
    data: {
      ...d,
      slug,
      mentorId: d.mentorId || null,
    },
  });
  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "TUITION_CREATED",
      entityType: "TUITION",
      entityId: offering.id,
      details: JSON.stringify({ title: offering.title }),
    },
  });
  return NextResponse.json({ ok: true, offering }, { status: 201 });
}
