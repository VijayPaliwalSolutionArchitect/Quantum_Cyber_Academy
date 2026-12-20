import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  credentialId: z.string().min(3).max(120),
  reason: z.string().min(3).max(300),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden — ADMIN required." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Credential ID and reason are required." }, { status: 400 });
  }

  const vc = await prisma.verifiableCredential.findUnique({
    where: { credentialId: parsed.data.credentialId },
  });
  if (!vc) {
    return NextResponse.json({ error: "Credential not found." }, { status: 404 });
  }

  const now = new Date();
  const [revocation] = await prisma.$transaction([
    prisma.credentialRevocation.upsert({
      where: { credentialId: vc.credentialId },
      update: { reason: parsed.data.reason, revokedAt: now },
      create: { credentialId: vc.credentialId, reason: parsed.data.reason, revokedAt: now },
    }),
    prisma.verifiableCredential.update({
      where: { credentialId: vc.credentialId },
      data: { revokedAt: now },
    }),
    prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "CREDENTIAL_REVOKED",
        entityType: "VerifiableCredential",
        entityId: vc.id,
        details: JSON.stringify({ credentialId: vc.credentialId, reason: parsed.data.reason }),
      },
    }),
  ]);

  return NextResponse.json({ ok: true, revocation });
}
