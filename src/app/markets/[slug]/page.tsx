import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Globe2, Info } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { MARKET_PAGES, getMarketBySlug } from "@/lib/markets";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/CourseCard";
import { FaqAccordion } from "@/components/home/HomeClientSections";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { PriceDisplay } from "@/components/ui/PriceDisplay";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return MARKET_PAGES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const market = getMarketBySlug(slug);
  if (!market) return { title: "Region Not Found" };
  return { title: market.seoTitle, description: market.seoDescription };
}

export default async function MarketLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const market = getMarketBySlug(slug);
  if (!market) notFound();

  const [courses, tuition] = await Promise.all([
    prisma.course.findMany({
      where: {
        status: { in: ["PUBLISHED", "UPCOMING"] },
        ...(market.subjectFilter ? { subject: { slug: market.subjectFilter } } : {}),
      },
      include: { mentor: true },
      orderBy: [{ isFlagship: "desc" }, { code: "asc" }],
      take: 6,
    }),
    prisma.tuitionOffering.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      take: 3,
    }),
  ]);

  return (
    <main className="qca-shell py-14 lg:py-20">
      <Reveal>
        <div className="qca-feature">
          <Badge tone="cyan" className="mb-4">
            <Globe2 className="h-3.5 w-3.5" />
            {market.eyebrow}
          </Badge>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {market.title} <span className="qca-gradient-text">{market.headlineAccent}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {market.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/live-tuition" className={buttonClasses("primary", "lg")}>
              Explore Live Tuition
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/diagnostic" className={buttonClasses("secondary", "lg")}>
              Free Readiness Quiz
            </Link>
          </div>
          <p className="mt-6 flex items-start gap-2 text-xs text-ink-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
            {market.curriculumNote}
          </p>
        </div>
      </Reveal>

      <section className="mt-14">
        <SectionHeading
          eyebrow={`${market.country} Pathway`}
          title="Local terminology & timezone support"
          className="mb-6"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {market.terminology.map((t) => (
            <SpotlightCard key={t.term} className="p-6">
              <h2 className="font-display text-lg font-bold text-quantum-cyan">{t.term}</h2>
              <p className="mt-2 text-sm text-ink-secondary">{t.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Relevant Courses" title="Recommended programmes" className="mb-6" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.id} course={{ ...c, mentorName: c.mentor?.displayName }} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading
          eyebrow={`Regional Pricing (${market.currency})`}
          title="Live mentoring options"
          className="mb-6"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {tuition.map((t) => (
            <div key={t.id} className="qca-card flex flex-col p-6">
              <h3 className="font-display text-lg font-bold text-ink">{t.title}</h3>
              <p className="mt-1.5 text-sm text-ink-muted">{t.subtitle}</p>
              <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
                <PriceDisplay
                  priceGbp={t.priceGbp}
                  priceUsd={t.priceUsd}
                  priceAud={t.priceAud}
                  overrideCurrency={market.currency}
                  className="font-display text-xl font-extrabold text-ink"
                />
                <span className="text-xs text-ink-faint">{t.durationMins} mins</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="mb-5 font-display text-2xl font-bold text-ink">{market.country} FAQs</h2>
        <FaqAccordion items={market.faqs} />
      </section>
    </main>
  );
}
