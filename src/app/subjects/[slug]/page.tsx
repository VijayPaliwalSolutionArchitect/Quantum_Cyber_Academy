import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Atom, Compass, Cpu, Video } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/CourseCard";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/constants";
import { getDivisionMotif } from "@/lib/divisions";

export const dynamic = "force-dynamic";

const ICONS: Record<string, typeof Cpu> = { cpu: Cpu, atom: Atom, compass: Compass };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const div = await prisma.division.findUnique({ where: { slug } });
  if (!div) return { title: "Division Not Found" };
  return { title: div.name, description: div.description };
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = await prisma.division.findUnique({
    where: { slug },
    include: {
      subjects: {
        orderBy: { sortOrder: "asc" },
        include: {
          tuitionOfferings: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } },
        },
      },
      courses: {
        where: { status: { in: ["PUBLISHED", "UPCOMING"] } },
        orderBy: [{ isFlagship: "desc" }, { status: "asc" }, { code: "asc" }],
        include: { mentor: true },
      },
    },
  });

  if (!division) notFound();

  const Icon = ICONS[division.icon] ?? Cpu;
  const motif = getDivisionMotif(division.slug);
  const tuition = division.subjects.flatMap((s) => s.tuitionOfferings);

  return (
    <main className="qca-shell py-14 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.defaultUrl },
            { "@type": "ListItem", position: 2, name: "Subjects", item: `${SITE.defaultUrl}/subjects` },
            { "@type": "ListItem", position: 3, name: division.name, item: `${SITE.defaultUrl}/subjects/${division.slug}` },
          ],
        }}
      />

      <Reveal>
        <div
          className="relative overflow-hidden rounded-[30px] border border-line-strong/80 bg-gradient-to-br from-[#0e223b] via-[#0d192e] to-[#131736] p-8 sm:p-12"
        >
          <div className={`pointer-events-none absolute inset-0 opacity-60 ${motif.bgMotifClass}`} />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[95px]"
            style={{ backgroundColor: `${motif.accent}28` }}
          />
          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <div
                className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15"
                style={{ backgroundColor: `${division.accentColor}1c`, color: division.accentColor }}
              >
                <Icon className="h-6 w-6" />
              </div>
              <Badge tone="cyan">{division.shortName} Division</Badge>
            </div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {division.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-quantum-cyan">{division.tagline}</p>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              {division.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`/courses?division=${division.slug}`} className={buttonClasses("primary", "md")}>
                Filter in Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/diagnostic" className={buttonClasses("secondary", "md")}>
                Take Readiness Check
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Subjects inside this division */}
      <section className="mt-14">
        <SectionHeading
          eyebrow="Pathways"
          title="Subjects in this division"
          className="mb-6"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {division.subjects.map((sub) => (
            <Link key={sub.id} href={`/courses?subject=${sub.slug}`}>
              <SpotlightCard className="h-full p-5">
                <h3 className="font-display text-lg font-bold text-ink">{sub.name}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{sub.description}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-quantum-cyan">
                  Explore courses →
                </span>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>

      {/* Division Courses */}
      <section className="mt-16">
        <SectionHeading
          eyebrow="Courses & Programmes"
          title={`All ${division.shortName} offerings`}
          className="mb-6"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {division.courses.map((c) => (
            <CourseCard
              key={c.id}
              course={{
                ...c,
                mentorName: c.mentor?.displayName,
              }}
            />
          ))}
        </div>
      </section>

      {/* Matching Live Tuition */}
      {tuition.length > 0 && (
        <section className="mt-16">
          <SectionHeading
            eyebrow="Personal Mentoring"
            title="Live tuition for this division"
            className="mb-6"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tuition.map((t) => (
              <SpotlightCard key={t.id} className="flex h-full flex-col p-6">
                <Badge tone="amber" className="mb-3 w-fit">
                  <Video className="h-3 w-3" />
                  {t.deliveryFormat === "BOTH" ? "1:1 & Group" : t.deliveryFormat.replace(/_/g, " ")}
                </Badge>
                <h3 className="font-display text-lg font-bold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{t.subtitle}</p>
                <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
                  <PriceDisplay
                    priceGbp={t.priceGbp}
                    priceUsd={t.priceUsd}
                    priceAud={t.priceAud}
                    className="font-display text-lg font-extrabold text-ink"
                  />
                  <Link href="/live-tuition" className="text-xs font-semibold text-quantum-cyan hover:underline">
                    View sessions →
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
