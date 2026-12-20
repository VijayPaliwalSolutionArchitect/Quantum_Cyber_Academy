import crypto from "crypto";
import { SITE } from "./constants";

/**
 * W3C Verifiable Credential / Open Badges 3.0 Signed Credential Builder (CRD-01).
 * Uses HMAC-SHA256 integrity proof with CREDENTIAL_SIGNING_SECRET (swap to Ed25519 DID key in prod).
 */
function getSigningKey() {
  return process.env.CREDENTIAL_SIGNING_SECRET || process.env.JWT_SECRET || "qca_vc_dev_key_change_in_prod";
}

export function buildSignedCredential(params: {
  credentialId: string;
  recipientName: string;
  courseTitle: string;
  tier: "COMPLETION" | "ASSESSED" | "PROCTORED";
  cpdHours: number;
  issuedAt: Date;
}) {
  const vcBody = {
    "@context": [
      "https://www.w3.org/2018/credentials/v1",
      "https://purl.imsglobal.org/spec/ob/v3p0/context.json",
    ],
    id: `${SITE.defaultUrl}/credentials/verify/${params.credentialId}`,
    type: ["VerifiableCredential", "OpenBadgeCredential"],
    issuer: {
      id: SITE.defaultUrl,
      name: `${SITE.name} (operated by ${SITE.operator})`,
    },
    issuanceDate: params.issuedAt.toISOString(),
    credentialSubject: {
      name: params.recipientName,
      achievement: {
        name: params.courseTitle,
        achievementType: params.tier,
        cpdHours: params.cpdHours,
        description: `Honest tier: ${params.tier}. Not an accredited degree.`,
      },
    },
  };

  const canonical = JSON.stringify(vcBody);
  const signature = crypto
    .createHmac("sha256", getSigningKey())
    .update(canonical)
    .digest("hex");

  return { vcBody, canonical, signature };
}

export function verifyCredentialSignature(canonicalJson: string, signature: string): boolean {
  const expected = crypto
    .createHmac("sha256", getSigningKey())
    .update(canonicalJson)
    .digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}
