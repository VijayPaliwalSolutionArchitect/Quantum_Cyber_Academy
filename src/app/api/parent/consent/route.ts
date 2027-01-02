import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  studentUserId: z.string().min(1).optional(),
  recordingAllowed: z.boolean().optional(),
  showcaseAllowed: z.boolean().optional(),
});

/**
 * Guardian Consent Update — Minor-Safety Hardened:
 * Students/minors CANNOT self-assert or edit their own guardian consent record.
 * Only a verified PARENT, GUARDIAN, or ADMIN account may update consent flags.
 */
export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const allowedRoles = new Set(["PARENT", "GUARDIAN", "ADMIN"]);
  if (!allowedRoles.has(String(user.role).toUpperCase())) {
    return NextResponse.json(
      { error: "Forbidden: minors/students cannot modify their own guardian consent record." },
      { status: 403 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const targetUserId = parsed.data.studentUserId ?? user.id;
  if (String(user.role).toUpperCase() !== "ADMIN") {
    const link = await prisma.guardianLink.findFirst({
      where: {
        minorUserId: targetUserId,
        status: "VERIFIED",
        guardianEmail: user.email.toLowerCase(),
      },
    });
    if (!link) {
      return NextResponse.json(
        { error: "Forbidden: no verified guardian link exists between your account and this learner." },
        { status: 403 }
      );
    }
  }
  const consent = await prisma.guardianConsent.findUnique({ where: { userId: targetUserId } });
  if (!consent) return NextResponse.json({ error: "No guardian consent record linked." }, { status: 404 });

  const updated = await prisma.guardianConsent.update({
    where: { userId: targetUserId },
    data: {
      ...(parsed.data.recordingAllowed !== undefined ? { recordingAllowed: parsed.data.recordingAllowed } : {}),
      ...(parsed.data.showcaseAllowed !== undefined ? { showcaseAllowed: parsed.data.showcaseAllowed } : {}),
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "GUARDIAN_CONSENT_UPDATED",
      entityType: "GUARDIAN_CONSENT",
      entityId: updated.id,
      details: JSON.stringify({ targetUserId, recordingAllowed: updated.recordingAllowed, showcaseAllowed: updated.showcaseAllowed }),
    },
  });

  return NextResponse.json({ ok: true, consent: updated });
}
