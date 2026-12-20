import React from "react";
import Link from "next/link";
import { ArrowLeft, Award, CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { verifyCredentialSignature } from "@/lib/credentials";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Verify Credential | Quantum Cyber Academy",
  description:
    "Public W3C Verifiable Credential / Open Badges 3.0 cryptographic signature and revocation registry check.",
};

export default async function VerifyCredentialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [vc, revocation] = await Promise.all([
    prisma.verifiableCredential.findUnique({ where: { credentialId: id } }),
    prisma.credentialRevocation.findUnique({ where: { credentialId: id } }),
  ]);

  if (!vc) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Link
          href="/today"
          className="mb-6 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-quantum-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Quantum Cyber Academy
        </Link>
        <div className="rounded-2xl border border-quantum-rose/40 bg-quantum-rose/10 p-8">
          <div className="flex items-center gap-3">
            <XCircle className="h-7 w-7 text-quantum-rose" />
            <h1 className="font-display text-2xl font-bold text-ink">Credential Not Found</h1>
          </div>
          <p className="mt-3 text-sm text-ink-secondary">
            No verifiable credential matched ID <code className="font-mono">{id}</code>. Confirm the
            identifier or contact Quantum Cyber Academy support.
          </p>
        </div>
      </main>
    );
  }

  const signatureValid = verifyCredentialSignature(vc.vcJsonLd, vc.proofSignature);
  const revoked = Boolean(revocation || vc.revokedAt);
  const valid = signatureValid && !revoked;

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/today"
        className="mb-6 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-quantum-cyan"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Quantum Cyber Academy
      </Link>

      <div
        className={`rounded-3xl border p-8 ${
          valid
            ? "border-quantum-green/40 bg-quantum-green/10"
            : "border-quantum-rose/40 bg-quantum-rose/10"
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {valid ? (
              <CheckCircle2 className="h-9 w-9 text-quantum-green" />
            ) : (
              <ShieldAlert className="h-9 w-9 text-quantum-rose" />
            )}
            <div>
              <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {valid
                  ? "Verified Credential"
                  : revoked
                  ? "Credential Revoked"
                  : "Signature Verification Failed"}
              </h1>
              <p className="font-mono text-xs text-ink-secondary">{vc.credentialId}</p>
            </div>
          </div>
          <Badge tone={valid ? "green" : "rose"}>
            {valid ? "VALID · W3C VC / OB 3.0" : revoked ? "REVOKED" : "TAMPERED"}
          </Badge>
        </div>

        <dl className="mt-8 grid gap-4 rounded-2xl border border-line bg-navy-900/80 p-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Recipient</dt>
            <dd className="mt-1 text-base font-semibold text-ink">{vc.recipientName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Achievement</dt>
            <dd className="mt-1 text-base font-semibold text-ink">{vc.courseTitle}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Credential Tier</dt>
            <dd className="mt-1 text-sm text-quantum-cyan">
              {vc.tier} ({vc.cpdHours} study hours)
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Issued At</dt>
            <dd className="mt-1 text-sm text-ink-secondary">
              {new Date(vc.issuedAt).toUTCString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Cryptographic Check</dt>
            <dd className="mt-1 text-sm font-medium text-ink">
              {signatureValid ? "HMAC-SHA256 signature valid" : "Signature mismatch"}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-ink-muted">Revocation Status</dt>
            <dd className="mt-1 text-sm text-ink-secondary">
              {revoked
                ? `Revoked: ${revocation?.reason ?? "Administrative revocation"}`
                : "Active (not revoked)"}
            </dd>
          </div>
        </dl>

        <p className="mt-5 text-xs leading-relaxed text-ink-secondary">
          <Award className="mr-1.5 inline h-3.5 w-3.5 text-quantum-cyan" />
          <strong>Honest Tier Disclosure (CRD-03):</strong> Quantum Cyber Academy (operated by
          SHIVAM ITCS) issues transparent completion, assessed, and human-invigilated credentials.
          Completion certificates do not imply formal university degree accreditation or exam-board
          endorsement.
        </p>

        <details className="mt-6 rounded-2xl border border-line bg-navy-900/90 p-4">
          <summary className="cursor-pointer text-xs font-semibold text-quantum-cyan">
            Inspect signed JSON-LD payload &amp; API endpoint
          </summary>
          <p className="mt-2 font-mono text-[11px] text-ink-muted">
            GET /api/v3/credentials/verify/{vc.credentialId}
          </p>
          <pre className="mt-3 max-h-80 overflow-auto rounded-xl bg-navy-950 p-4 text-[11px] text-quantum-green">
            {vc.vcJsonLd}
          </pre>
        </details>
      </div>
    </main>
  );
}
