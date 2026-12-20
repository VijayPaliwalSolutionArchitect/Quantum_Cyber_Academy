import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const schema = z.object({
  category: z.enum(["COMMUNICATION", "CONTENT", "CONDUCT", "TECHNICAL", "OTHER"]),
  severity: z.enum(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).default("MEDIUM"),
  summary: z.string().trim().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(`sg:${getClientIp(req.headers)}`, 10, 60_000);
  if (!rl.allowed) return NextResponse.json({ error: "Too many requests." }, { status: 429 });

  const user = await getCurrentUser();
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide details of the concern." }, { status: 400 });
  }

  const incident = await prisma.safeguardingIncident.create({
    data: {
      reporterId: user?.id ?? null,
      reporterRole: user?.role ?? "GUARDIAN_OR_VISITOR",
      category: parsed.data.category,
      severity: parsed.data.severity,
      summary: parsed.data.summary,
      status: "OPEN",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user?.id ?? null,
      action: "SAFEGUARDING_REPORTED",
      entityType: "SAFEGUARDING",
      entityId: incident.id,
      details: JSON.stringify({ category: incident.category, severity: incident.severity }),
    },
  });

  return NextResponse.json({
    ok: true,
    id: incident.id,
    message: "Safeguarding report logged securely for restricted Admin review.",
  }, { status: 201 });
}
