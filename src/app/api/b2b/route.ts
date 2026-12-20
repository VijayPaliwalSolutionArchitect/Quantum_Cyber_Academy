import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const schema = z.object({
  orgName: z.string().trim().min(2).max(160),
  orgType: z.enum(["SCHOOL", "UNIVERSITY", "CORPORATE"]).default("CORPORATE"),
  contactName: z.string().trim().min(2).max(120),
  contactEmail: z.string().trim().email(),
  seatCount: z.number().int().min(5).max(5000).default(10),
  country: z.string().trim().default("GB"),
  focusArea: z.string().trim().default("AI Engineering"),
  notes: z.string().trim().max(2000).optional(),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(`b2b:${getClientIp(req.headers)}`, 10, 60_000);
  if (!rl.allowed) return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid details." }, { status: 400 });
  }

  const org = await prisma.b2BOrganisation.create({
    data: {
      orgName: parsed.data.orgName,
      orgType: parsed.data.orgType,
      contactName: parsed.data.contactName,
      contactEmail: parsed.data.contactEmail.toLowerCase(),
      seatCount: parsed.data.seatCount,
      country: parsed.data.country,
      focusArea: parsed.data.focusArea,
      notes: parsed.data.notes || "",
    },
  });

  await prisma.auditLog.create({
    data: {
      action: "B2B_INQUIRY_CREATED",
      entityType: "B2B",
      entityId: org.id,
      details: JSON.stringify({ orgName: org.orgName, seats: org.seatCount }),
    },
  });

  return NextResponse.json({
    ok: true,
    id: org.id,
    message: `Thank you! Multi-seat request for ${org.orgName} (${org.seatCount} seats) logged for review.`,
  }, { status: 201 });
}
