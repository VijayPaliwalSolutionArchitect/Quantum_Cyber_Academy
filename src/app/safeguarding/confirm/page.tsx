import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { buttonClasses } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function GuardianConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const sp = await searchParams;
  const token = sp.token?.trim();

  let status: "confirmed" | "invalid" = "invalid";
  if (token) {
    const rec = await prisma.guardianConsent.findUnique({ where: { confirmationToken: token } });
    if (rec) {
      await prisma.guardianConsent.update({
        where: { id: rec.id },
        data: { doubleOptInStatus: "CONFIRMED", confirmedAt: new Date(), consentGiven: true },
      });
      status = "confirmed";
    }
  }

  return (
    <main className="qca-shell py-20 text-center">
      <div className="mx-auto max-w-md qca-feature p-8">
        {status === "confirmed" ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-quantum-green" />
            <h1 className="mt-4 font-display text-2xl font-bold text-ink">
              Guardian Consent Confirmed
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Thank you — double opt-in verification is now recorded for this school learner account.
            </p>
          </>
        ) : (
          <>
            <ShieldAlert className="mx-auto h-12 w-12 text-quantum-amber" />
            <h1 className="mt-4 font-display text-2xl font-bold text-ink">
              Confirmation Link Invalid or Expired
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Please contact our safeguarding team or sign in to the Parent Portal to review consent status.
            </p>
          </>
        )}
        <Link href="/parent" className={buttonClasses("primary", "md", "mt-6")}>
          Open Parent Portal
        </Link>
      </div>
    </main>
  );
}
