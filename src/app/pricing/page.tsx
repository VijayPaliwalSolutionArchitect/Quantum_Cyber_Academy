import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pricing — GBP, USD & AUD",
  description:
    "Transparent regional pricing options for recorded courses, flagship programmes, 1-on-1 live tuition and cohort mentoring.",
};

export default async function PricingPage() {
  const [flagships, sampleTuition, creditPacks] = await Promise.all([
    prisma.course.findMany({
      where: { isFlagship: true, status: "PUBLISHED" },
      orderBy: { code: "asc" },
    }),
    prisma.tuitionOffering.findMany({
      where: { isPublished: true, isFeatured: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.tuitionCreditPack.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const models = [
    { name: "Short Recorded Courses", model: "One-time purchase", range: "Self-paced modules, notes & quizzes" },
    { name: "Flagship Programmes", model: "Programme fee", range: "Multi-week curriculum, capstones & mentor reviews" },
    { name: "Live 1:1 Private Tuition", model: "Per session", range: "60-minute timezone-aware session" },
    { name: "Tuition Packs", model: "Prepaid credits", range: "Discounted multi-session bundles (on request)" },
    { name: "Small-Group Cohorts", model: "Per student / cohort", range: "Capped 8–12 seat live weekly cohorts" },
    { name: "Institutional & Corporate", model: "Custom quotation", range: "Team AI engineering & architecture workshops" },
  ];

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Transparent International Pricing"
        title={
          <>
            Switch currencies freely.{" "}
            <span className="qca-gradient-text">No hidden fees.</span>
          </>
        }
        description="Use the currency selector in the top navigation bar to toggle GBP (£), USD ($) and AUD (A$) across the entire academy."
        className="mb-8"
      />

      <div className="mb-12 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-quantum-amber/10 px-5 py-4 text-xs leading-relaxed text-quantum-amber">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          <strong>Draft Pricing Notice:</strong> Prices displayed below are indicative draft figures
          for local review. Final regional pricing, applicable taxes and payment processor rules will
          be confirmed prior to commercial launch.
        </span>
      </div>

      {/* Pricing Models */}
      <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {models.map((m) => (
          <SpotlightCard key={m.name} className="p-6">
            <Badge tone="cyan" className="mb-3">{m.model}</Badge>
            <h2 className="font-display text-lg font-bold text-ink">{m.name}</h2>
            <p className="mt-2 text-sm text-ink-muted">{m.range}</p>
          </SpotlightCard>
        ))}
      </div>

      {/* Flagship Fees */}
      <section className="mb-16">
        <h2 className="mb-5 font-display text-2xl font-bold text-ink">Flagship Programme Draft Fees</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {flagships.map((c) => (
            <SpotlightCard key={c.id} className="flex flex-col p-7">
              <Badge tone="cyan" className="mb-3 w-fit">Flagship · {c.durationLabel}</Badge>
              <h3 className="font-display text-xl font-bold text-ink">{c.title}</h3>
              <div className="my-5">
                <PriceDisplay
                  priceGbp={c.priceGbp}
                  priceUsd={c.priceUsd}
                  priceAud={c.priceAud}
                  className="font-display text-4xl font-extrabold text-ink"
                />
                <p className="mt-1 text-xs text-ink-faint">One-time draft programme fee</p>
              </div>
              <ul className="space-y-2 border-t border-line/70 pt-4 text-xs text-ink-secondary">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-green" /> Full structured modules &amp; notes</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-green" /> Quizzes &amp; capstone brief</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-quantum-green" /> Completion certificate</li>
              </ul>
              <Link href={`/courses/${c.slug}`} className={buttonClasses("primary", "md", "mt-auto pt-0 mt-6 w-full")}>
                View Programme
                <ArrowRight className="h-4 w-4" />
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Live Tuition Rates */}
      <section className="mb-16">
        <h2 className="mb-5 font-display text-2xl font-bold text-ink">Featured Live Tuition Sessions</h2>
        <div className="overflow-hidden rounded-2xl border border-line bg-navy-850/80">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-navy-800/80 text-xs uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3.5">Offering</th>
                  <th className="px-5 py-3.5">Format</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5">Draft Fee</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {sampleTuition.map((t) => (
                  <tr key={t.id} className="hover:bg-navy-800/40">
                    <td className="px-5 py-4 font-semibold text-ink">{t.title}</td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {t.deliveryFormat === "BOTH" ? "1:1 / Group" : "1:1 Private"}
                    </td>
                    <td className="px-5 py-4 text-ink-muted">{t.durationMins} mins</td>
                    <td className="px-5 py-4 font-display font-bold text-quantum-cyan">
                      <PriceDisplay priceGbp={t.priceGbp} priceUsd={t.priceUsd} priceAud={t.priceAud} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link href="/live-tuition" className="text-xs font-semibold text-quantum-cyan hover:underline">
                        Explore →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {creditPacks.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-5 font-display text-2xl font-bold text-ink">Tuition Credit Packs</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {creditPacks.map((p) => (
              <SpotlightCard key={p.id} className="flex flex-col p-7">
                <Badge tone="amber" className="mb-3 w-fit">{p.credits} Live Session Credits</Badge>
                <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{p.description}</p>
                <div className="mt-5 flex items-baseline justify-between border-t border-line/70 pt-4">
                  <PriceDisplay
                    priceGbp={p.priceGbp}
                    priceUsd={p.priceUsd}
                    priceAud={p.priceAud}
                    className="font-display text-3xl font-extrabold text-quantum-cyan"
                  />
                  <span className="text-[11px] text-ink-faint">{p.savingsNote}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}

      <div className="qca-feature flex flex-wrap items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Need corporate or team AI training?</h2>
          <p className="mt-1 text-sm text-ink-secondary">
            Request a custom workshop covering generative AI, AI agents or enterprise software architecture.
          </p>
        </div>
        <Link href="/contact" className={buttonClasses("primary", "lg")}>
          Request Quotation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </main>
  );
}
