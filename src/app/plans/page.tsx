import Link from "next/link";
import { CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Memberships, Family Plans & Scholarships",
  description: "Monthly academy passes, hybrid mentoring memberships, guardian-managed family plans and scholarship overview.",
};

export default async function PlansPage() {
  const plans = await prisma.subscriptionPlan.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Memberships & Bundles"
        title={
          <>
            Flexible plans for <span className="qca-gradient-text">continuous learning.</span>
          </>
        }
        description="Draft membership tiers designed for self-paced explorers, hybrid learners and guardian-managed households."
        className="mb-10"
      />
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <SpotlightCard key={p.id} className="flex flex-col p-7">
            <Badge tone={p.isFamilyPlan ? "violet" : "cyan"} className="mb-3 w-fit">
              <Sparkles className="h-3 w-3" />
              {p.isFamilyPlan ? `Family · Up to ${p.maxSeats} seats` : p.interval}
            </Badge>
            <h2 className="font-display text-2xl font-bold text-ink">{p.name}</h2>
            <p className="mt-2 text-sm text-ink-muted">{p.description}</p>
            <div className="my-5">
              <PriceDisplay
                priceGbp={p.priceGbp}
                priceUsd={p.priceUsd}
                priceAud={p.priceAud}
                className="font-display text-4xl font-extrabold text-quantum-cyan"
              />
              <span className="ml-1 text-xs text-ink-faint">/ {p.interval.toLowerCase()} (draft)</span>
            </div>
            <ul className="space-y-2 border-t border-line/70 pt-4 text-xs text-ink-secondary">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-green" /> Recorded catalogue &amp; interactive labs</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-green" /> SM-2 spaced repetition review queue</li>
              {p.liveCredits > 0 && (
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-amber" /> {p.liveCredits} live 1:1 credits monthly</li>
              )}
            </ul>
            <Link href="/contact" className={buttonClasses("primary", "md", "mt-auto pt-0 mt-6 w-full")}>
              Register Early Interest
            </Link>
          </SpotlightCard>
        ))}
      </div>

      <div className="qca-feature mt-14 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <Badge tone="green" className="mb-3"><HeartHandshake className="h-3.5 w-3.5" /> Quantum Scholarship Fund</Badge>
          <h2 className="font-display text-2xl font-bold text-ink">Financial-aid &amp; scholarship applications</h2>
          <p className="mt-2 text-sm text-ink-secondary">
            Partial and full awards will be transparently accounted inside the platform once commercial cohorts open — zero inflated award claims.
          </p>
        </div>
        <Link href="/contact" className={buttonClasses("secondary", "lg")}>Apply / Enquire →</Link>
      </div>
    </main>
  );
}
