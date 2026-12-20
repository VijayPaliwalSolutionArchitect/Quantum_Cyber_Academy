import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, CheckCircle2, Play } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { CourseCard } from "@/components/courses/CourseCard";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/constants";

export const dynamic = "force-dynamic";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mentor = await prisma.mentorProfile.findUnique({ where: { slug } });
  if (!mentor) return { title: "Mentor Not Found" };
  return { title: `${mentor.displayName} — ${mentor.title}`, description: mentor.shortBio };
}

export default async function MentorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mentor = await prisma.mentorProfile.findUnique({
    where: { slug },
    include: {
      availabilityRules: { where: { isActive: true }, orderBy: { dayOfWeek: "asc" } },
      courses: {
        where: { status: { in: ["PUBLISHED", "UPCOMING"] } },
        orderBy: [{ isFlagship: "desc" }, { code: "asc" }],
      },
    },
  });

  if (!mentor) notFound();
  const specs = safeJsonParse<string[]>(mentor.specialisations, []);

  return (
    <main className="qca-shell py-14 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: mentor.displayName,
          jobTitle: mentor.title,
          description: mentor.shortBio,
          worksFor: { "@type": "EducationalOrganization", name: SITE.name },
        }}
      />

      <Reveal>
        <div className="qca-feature grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-8">
            <div
              className={`grid h-28 w-28 shrink-0 place-items-center rounded-3xl border border-white/15 bg-gradient-to-br ${mentor.accentGradient} font-display text-4xl font-extrabold text-white shadow-glow`}
            >
              {mentor.initials}
            </div>
            <div>
              <Badge tone="cyan" className="mb-2">{mentor.title}</Badge>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                {mentor.displayName}
              </h1>
              <p className="mt-2 text-sm text-ink-muted">{mentor.headline}</p>
              {mentor.experienceNote && (
                <p className="mt-3 text-xs font-semibold text-quantum-green">
                  ✓ {mentor.experienceNote}
                </p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <Link href="/live-tuition" className={buttonClasses("primary", "lg", "w-full")}>
              Book Mentoring Session
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className={buttonClasses("secondary", "md", "w-full")}>
              Send a Direct Enquiry
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="qca-card">
            <h2 className="font-display text-xl font-bold text-ink">Biography &amp; Approach</h2>
            {mentor.fullBio.split("\n\n").map((para, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {para}
              </p>
            ))}
            <blockquote className="mt-5 rounded-r-xl border-l-2 border-quantum-cyan bg-quantum-cyan/5 px-5 py-3 text-sm italic text-ink">
              “{mentor.philosophy}”
            </blockquote>
          </section>

          {mentor.videoIntroScript && (
            <section className="qca-card">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <Play className="h-4 w-4 text-quantum-cyan" />
                  Introduction Video Script
                </h2>
                <Badge tone="violet">60–75 sec · Authentic Recording Pending</Badge>
              </div>
              <p className="rounded-2xl border border-line bg-navy-900/70 p-5 text-sm leading-relaxed text-ink-secondary">
                “{mentor.videoIntroScript}”
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="qca-card">
            <h2 className="font-display text-lg font-bold text-ink">Specialisations</h2>
            <ul className="mt-4 space-y-2.5">
              {specs.map((s) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="qca-card">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                <Calendar className="h-4 w-4 text-quantum-cyan" />
                Typical Weekly Windows
              </h2>
              <Badge tone="amber">Sample Schedule</Badge>
            </div>
            <div className="mt-4 space-y-2">
              {mentor.availabilityRules.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between rounded-xl border border-line/70 bg-navy-900/60 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-semibold text-ink">{DAYS[r.dayOfWeek]}</span>
                  <span className="font-mono text-quantum-cyan">
                    {r.startTime}–{r.endTime} ({r.timezone})
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-ink-faint">
              Illustrative sample availability. Final live slot booking with timezone conversion arrives in Step 4.
            </p>
          </div>
        </aside>
      </div>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Courses Led"
          title={`Courses by ${mentor.displayName}`}
          className="mb-6"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {mentor.courses.map((c) => (
            <CourseCard
              key={c.id}
              course={{ ...c, mentorName: mentor.displayName }}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
