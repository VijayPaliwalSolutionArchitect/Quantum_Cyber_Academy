import React from "react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { SubPageShell } from "@/components/layout/PageShells";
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
    <SubPageShell
      backHref="/today"
      backLabel="Back to Today Cockpit"
      eyebrow="Learner Accessibility"
      narrow
      badges={
        <>
          <Badge tone="cyan">EDU-07 · CUR-11</Badge>
          <Badge tone="amber">Consent-Gated Data</Badge>
        </>
      }
      title="Access Arrangements & Accommodations"
      description="Your accommodation settings are stored privately with explicit consent and never shared outside your learning workspace without permission."
    >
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
    </SubPageShell>
  );
}
