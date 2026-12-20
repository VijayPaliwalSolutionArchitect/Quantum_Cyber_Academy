import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  token: z.string().min(16).max(200),
  attestGuardianIdentity: z.boolean(),
});

/**
 * Verifies a pending guardian linkage invite token (AGE-01).
 * Looks up solely by SHA-256 hash — prevents user/token enumeration.
 */
export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success || !parsed.data.attestGuardianIdentity) {
    return NextResponse.json(
      { error: "Valid token and guardian identity attestation are required." },
      { status: 400 }
    );
  }

  const tokenHash = crypto.createHash("sha256").update(parsed.data.token.trim()).digest("hex");
  const existing = await prisma.guardianLink.findUnique({ where: { tokenHash } });
  if (!existing || existing.status !== "PENDING") {
    return NextResponse.json(
      { error: "Verification link is invalid or already used." },
      { status: 404 }
    );
  }

  const updated = await prisma.guardianLink.update({
    where: { id: existing.id },
    data: { status: "VERIFIED", verifiedAt: new Date() },
    select: { id: true, status: true, role: true, verifiedAt: true },
  });

  await prisma.auditLog.create({
    data: {
      actorId: existing.minorUserId,
      action: "GUARDIAN_LINK_VERIFIED",
      entityType: "GuardianLink",
      entityId: existing.id,
      details: JSON.stringify({ role: existing.role }),
    },
  });

  return NextResponse.json({
    ok: true,
    message: "Guardian link verified and recorded with audit trail.",
    link: updated,
  });
}
