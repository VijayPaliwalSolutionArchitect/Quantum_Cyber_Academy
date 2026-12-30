import Link from "next/link";
import { ArrowRight, Calendar, Clock, Globe2, Users, Video } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Live 1:1 Tuition & Small-Group Cohorts",
  description:
    "Personalised one-to-one mentoring and small-group cohorts in AI, Python, Mathematics, Physics and Chemistry across UK, US and Australian timezones.",
};

export default async function LiveTuitionPage() {
  const [offerings, cohorts] = await Promise.all([
    prisma.tuitionOffering.findMany({
      where: { isPublished: true },
      include: { subject: true, mentor: true },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }],
    }),
    prisma.cohortBatch.findMany({
      include: { mentor: true, course: true },
      orderBy: { startDate: "asc" },
    }),
  ]);

  return (
    <main className="qca-shell py-14 lg:py-20">
      <Reveal>
        <div className="qca-feature qca-accent-ring grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge tone="amber" className="mb-4">
              <Video className="h-3.5 w-3.5" />
              Live Learning · 1-on-1 &amp; Small Groups
            </Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              A real mentor.{" "}
              <span className="qca-shimmer-text">A plan that moves you forward.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary">
              Book focused one-to-one mentoring or join a capped small-group cohort. Session times
              automatically adapt across UK (GMT/BST), USA (ET/CT/PT) and Australia (AEST/AEDT/AWST).
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link href="/live-tuition/book" className={buttonClasses("primary", "lg")}>
                Book a Live Slot
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="flex items-center gap-1.5 text-xs text-ink-muted">
                <Globe2 className="h-3.5 w-3.5 text-quantum-cyan" />
                Automatic UK / US / AU / IN timezone conversion
              </span>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-line-strong/80 shadow-panel">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/method-live-tuition.jpg"
                alt="Global 1:1 holographic mentoring classroom"
                className="h-60 w-full object-cover sm:h-64"
              />
            </div>
          </div>
        </div>
      </Reveal>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Tuition Offerings"
          title="Choose your subject & format"
          className="mb-8"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {offerings.map((t) => (
            <SpotlightCard key={t.id} className="flex h-full flex-col p-6">
              <Badge tone={t.deliveryFormat === "ONE_TO_ONE" ? "cyan" : "amber"} className="mb-3 w-fit">
                {t.deliveryFormat === "BOTH" ? "1:1 / Group" : "1:1 Private"}
              </Badge>
              <h2 className="font-display text-lg font-bold text-ink">{t.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{t.description}</p>
              <div className="mt-4 flex items-center gap-2 text-xs text-ink-secondary">
                <Clock className="h-3.5 w-3.5 text-quantum-cyan" />
                {t.durationMins} mins · {t.mentor?.displayName ?? "Assigned Mentor"}
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
                <PriceDisplay
                  priceGbp={t.priceGbp}
                  priceUsd={t.priceUsd}
                  priceAud={t.priceAud}
                  className="font-display text-xl font-extrabold text-ink"
                />
                <Link href={`/live-tuition/book?offering=${t.slug}`} className="text-xs font-semibold text-quantum-cyan hover:underline">
                  Book slot →
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section id="cohorts" className="mt-20">
        <SectionHeading
          eyebrow="Small-Group Cohorts"
          title="Learn alongside peers"
          description="Illustrative upcoming cohort schedules — capped seats for focused live problem solving."
          className="mb-8"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {cohorts.map((b) => (
            <SpotlightCard key={b.id} className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <Badge tone={b.status === "OPEN" ? "green" : "violet"}>{b.status}</Badge>
                <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
                  <Users className="h-3.5 w-3.5 text-quantum-cyan" />
                  Max {b.capacity}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{b.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">{b.description}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                <Calendar className="h-3.5 w-3.5 text-quantum-cyan" />
                {b.scheduleTxt}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
                <PriceDisplay
                  priceGbp={b.priceGbp}
                  priceUsd={b.priceUsd}
                  priceAud={b.priceAud}
                  className="font-display text-xl font-extrabold text-ink"
                />
                <Link href="/contact" className="text-xs font-semibold text-quantum-cyan hover:underline">
                  Reserve interest →
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </main>
  );
}
