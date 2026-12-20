import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyCredentialSignature } from "@/lib/credentials";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const [vc, revocation] = await Promise.all([
    prisma.verifiableCredential.findUnique({ where: { credentialId: code } }),
    prisma.credentialRevocation.findUnique({ where: { credentialId: code } }),
  ]);

  if (!vc) return NextResponse.json({ valid: false, error: "Credential not found." }, { status: 404 });

  const signatureValid = verifyCredentialSignature(vc.vcJsonLd, vc.proofSignature);
  const revoked = Boolean(revocation || vc.revokedAt);

  return NextResponse.json({
    valid: signatureValid && !revoked,
    signatureValid,
    revoked,
    revocationReason: revocation?.reason ?? null,
    credentialId: vc.credentialId,
    recipientName: vc.recipientName,
    courseTitle: vc.courseTitle,
    tier: vc.tier,
    cpdHours: vc.cpdHours,
    issuedAt: vc.issuedAt,
    vcJsonLd: JSON.parse(vc.vcJsonLd),
  });
}
