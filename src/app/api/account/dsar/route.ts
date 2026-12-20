import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  email: z.string().trim().email(),
  requestType: z.enum(["EXPORT", "DELETE"]),
  notes: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid DSAR request." }, { status: 400 });

  const dueAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30-day statutory SLA
  const dsar = await prisma.dsarRequest.create({
    data: {
      userId: user?.id ?? null,
      email: parsed.data.email.toLowerCase(),
      requestType: parsed.data.requestType,
      status: "OPEN",
      dueAt,
      notes: parsed.data.notes || "",
    },
  });

  return NextResponse.json({
    ok: true,
    id: dsar.id,
    dueAt: dsar.dueAt.toISOString(),
    message: `DSAR ${dsar.requestType} request logged with 30-day SLA target (${dsar.dueAt.toISOString().slice(0, 10)}).`,
  }, { status: 201 });
}
