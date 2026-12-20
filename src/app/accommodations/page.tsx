import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { AccommodationsClient } from "@/components/accommodations/AccommodationsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Access Arrangements & Accommodations | Quantum Cyber Academy",
  description:
    "Configure SEN / IEP / 504 / JCQ-aligned extra time, rest breaks, Reader+ modes, and dyslexia-friendly typography preferences.",
};

export default async function AccommodationsPage() {
  const user = await getCurrentUser();
  const plan = user
    ? await prisma.accommodationPlan.findUnique({ where: { userId: user.id } })
    : null;

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/today"
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-quantum-cyan"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Today Cockpit
      </Link>

      <div className="mb-8">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge tone="cyan">EDU-07 · CUR-11</Badge>
          <Badge tone="amber">Consent-Gated Data</Badge>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Access Arrangements &amp; Accommodations
        </h1>
        <p className="mt-2 text-sm text-ink-secondary">
          Your accommodation settings are stored privately with explicit consent and never shared
          outside your learning workspace without permission.
        </p>
      </div>

      <AccommodationsClient
        isSignedIn={Boolean(user)}
        initialPlan={{
          extraTimePct: plan?.extraTimePct ?? 0,
          restBreaks: plan?.restBreaks ?? false,
          readerMode: (plan?.readerMode as "dark" | "paper" | "contrast") ?? "dark",
          dyslexiaFont: plan?.dyslexiaFont ?? false,
          notes: plan?.notes ?? "",
        }}
      />
    </main>
  );
}
