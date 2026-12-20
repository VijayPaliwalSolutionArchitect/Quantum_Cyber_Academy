import { notFound } from "next/navigation";
import { Award, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { PrintButton } from "@/components/ui/PrintButton";
import { QrCodeSvg } from "@/components/ui/QrCodeSvg";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Certificate Verification",
};

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const cert = await prisma.certificate.findUnique({
    where: { verificationCode: code },
    include: { course: { include: { mentor: true } } },
  });

  if (!cert) notFound();

  return (
    <main className="qca-shell max-w-3xl py-16">
      <div className="mb-4 flex items-center justify-between print:hidden">
        <Badge tone="green">
          <ShieldCheck className="h-3.5 w-3.5" />
          Verified Credential · {cert.verificationCode}
        </Badge>
        <PrintButton />
      </div>

      <div className="relative overflow-hidden rounded-[32px] border-2 border-quantum-cyan/40 bg-gradient-to-br from-[#0b1f38] via-[#0d192c] to-[#1a1840] p-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-14">
        <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-quantum-amber/50 bg-quantum-amber/15 text-quantum-amber">
            <Award className="h-8 w-8" />
          </div>
          <p className="qca-eyebrow mt-6">{SITE.name}</p>
          <p className="mt-1 text-xs text-ink-muted">{SITE.relationship}</p>

          <h1 className="mt-8 font-display text-sm uppercase tracking-[0.26em] text-ink-muted">
            Certificate of Completion
          </h1>
          <p className="mt-4 font-display text-4xl font-extrabold text-ink sm:text-5xl">
            {cert.recipientName}
          </p>
          <p className="mt-5 text-sm text-ink-secondary">
            has successfully completed all required curriculum lessons in
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-quantum-cyan sm:text-3xl">
            {cert.courseTitle}
          </h2>

          <div className="mt-10 grid gap-6 border-t border-line/80 pt-7 text-xs sm:grid-cols-3">
            <div>
              <p className="text-ink-faint uppercase tracking-wider">Issued Date</p>
              <p className="mt-1 font-semibold text-ink">{cert.issuedAt.toISOString().slice(0, 10)}</p>
            </div>
            <div>
              <p className="text-ink-faint uppercase tracking-wider">Lead Mentor</p>
              <p className="mt-1 font-semibold text-ink">
                {cert.course.mentor?.displayName ?? "Quantum Cyber Academy"}
              </p>
            </div>
            <div>
              <p className="text-ink-faint uppercase tracking-wider">Verification ID</p>
              <p className="mt-1 font-mono font-semibold text-quantum-cyan">{cert.verificationCode}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2">
            <QrCodeSvg value={`${SITE.defaultUrl}/certificates/${cert.verificationCode}`} size={90} />
            <span className="text-[10px] text-ink-faint">
              Tamper-evident credential fingerprint · Publicly verifiable URL
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
