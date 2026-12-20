import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { CURRICULUM_LABELS, FORMAT_LABELS, LEVEL_LABELS, SITE } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { CurriculumAccordion, WaitlistForm } from "@/components/courses/CourseDetailInteractive";
import { FaqAccordion } from "@/components/home/HomeClientSections";
import { CourseCard } from "@/components/courses/CourseCard";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.seoTitle || course.title,
    description: course.seoDescription || course.subtitle,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      division: true,
      subject: true,
      mentor: true,
      modules: {
        orderBy: { sortOrder: "asc" },
        include: {
          lessons: { orderBy: { sortOrder: "asc" } },
          _count: { select: { quizzes: true } },
        },
      },
      resources: { orderBy: { sortOrder: "asc" } },
      testimonials: { where: { status: "APPROVED", isVerified: true } },
    },
  });

  if (!course) notFound();

  const related = await prisma.course.findMany({
    where: {
      divisionId: course.divisionId,
      id: { not: course.id },
      status: { in: ["PUBLISHED", "UPCOMING"] },
    },
    include: { mentor: true },
    take: 3,
  });

  const outcomes = safeJsonParse<string[]>(course.learningOutcomes, []);
  const prereqs = safeJsonParse<string[]>(course.prerequisites, []);
  const who = safeJsonParse<string[]>(course.whoShouldTake, []);
  const projects = safeJsonParse<Array<{ title: string; description: string }>>(course.projects, []);
  const faqs = safeJsonParse<Array<{ question: string; answer: string }>>(course.faqs, []);
  const curricula = safeJsonParse<string[]>(course.curriculumTags, []);
  const isUpcoming = course.status === "UPCOMING";

  const modulePayload = course.modules.map((m) => ({
    id: m.id,
    title: m.title,
    summary: m.summary,
    lessons: m.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      durationMins: l.durationMins,
      summary: l.summary,
      isFreePreview: l.isFreePreview,
      contentMd: l.contentMd,
      lessonType: l.lessonType,
    })),
    quizCount: m._count.quizzes,
  }));

  return (
    <main className="qca-shell py-12 lg:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.description,
          courseCode: course.code,
          provider: {
            "@type": "EducationalOrganization",
            name: SITE.name,
            sameAs: SITE.defaultUrl,
          },
          ...(course.mentor
            ? {
                hasCourseInstance: {
                  "@type": "CourseInstance",
                  courseMode: "online",
                  instructor: { "@type": "Person", name: course.mentor.displayName },
                },
              }
            : {}),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.defaultUrl },
            { "@type": "ListItem", position: 2, name: "Courses", item: `${SITE.defaultUrl}/courses` },
            { "@type": "ListItem", position: 3, name: course.title, item: `${SITE.defaultUrl}/courses/${course.slug}` },
          ],
        }}
      />

      {/* Breadcrumbs */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <Link href="/" className="hover:text-quantum-cyan">Home</Link>
        <span>/</span>
        <Link href="/courses" className="hover:text-quantum-cyan">Courses</Link>
        <span>/</span>
        <Link href={`/subjects/${course.division.slug}`} className="hover:text-quantum-cyan">
          {course.division.shortName}
        </Link>
        <span>/</span>
        <span className="text-ink-secondary">{course.code}</span>
      </nav>

      {/* Main Split */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {course.isFlagship && (
              <Badge tone="cyan"><Sparkles className="h-3 w-3" /> Flagship Programme</Badge>
            )}
            <Badge tone={isUpcoming ? "violet" : "green"}>
              {isUpcoming ? "Upcoming · Waitlist" : "Launch Course"}
            </Badge>
            <Badge tone="neutral">{LEVEL_LABELS[course.level] ?? course.level}</Badge>
            <Badge tone="blue">{FORMAT_LABELS[course.format] ?? course.format}</Badge>
          </div>

          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            {course.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{course.subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-quantum-cyan" />
              {course.durationLabel} · ~{course.estimatedHours} hrs
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-quantum-cyan" />
              {course.modules.length} {course.modules.length === 1 ? "module" : "modules"}
            </span>
            {course.mentor && (
              <Link href={`/mentors/${course.mentor.slug}`} className="text-ink-secondary hover:text-quantum-cyan">
                Mentor: <strong className="text-ink">{course.mentor.displayName}</strong>
              </Link>
            )}
          </div>

          {curricula.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {curricula.map((tag) => (
                <span key={tag} className="rounded-md border border-line bg-navy-850 px-2 py-0.5 text-[10px] font-semibold text-ink-muted">
                  {CURRICULUM_LABELS[tag] ?? tag}
                </span>
              ))}
            </div>
          )}

          {/* Preview Video Frame */}
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-line-strong bg-[radial-gradient(circle_at_center,rgba(22,70,107,0.75),#0b1427_70%)] p-10 text-center">
            <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-50" />
            <div className="relative z-10 flex flex-col items-center">
              <div className="grid h-16 w-16 place-items-center rounded-full border border-quantum-cyan/50 bg-quantum-cyan/15 text-quantum-cyan shadow-glow">
                <Play className="ml-0.5 h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-ink">Course Preview Slot</p>
              <p className="mt-1 max-w-md text-xs text-ink-muted">
                Authentic mentor preview video connects here via streaming CDN (Mux / Cloudflare Stream).
                Try any <strong className="text-quantum-cyan">Free Preview</strong> lesson inside the curriculum below.
              </p>
            </div>
          </div>

          {/* Overview & Why It Matters */}
          <section className="mt-12 space-y-4">
            <h2 className="font-display text-2xl font-bold text-ink">About this course</h2>
            <p className="text-sm leading-relaxed text-ink-secondary">{course.description}</p>
            {course.whyItMatters && (
              <div className="rounded-2xl border-l-2 border-quantum-cyan bg-quantum-cyan/5 px-5 py-4 text-sm text-ink-secondary">
                <strong className="text-ink">Why it matters:</strong> {course.whyItMatters}
              </div>
            )}
          </section>

          {/* Learning Outcomes */}
          {outcomes.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">What you will learn</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {outcomes.map((o) => (
                  <div key={o} className="qca-card flex items-start gap-3 p-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
                    <span className="text-sm text-ink-secondary">{o}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Curriculum */}
          <section className="mt-12">
            <h2 className="mb-4 font-display text-2xl font-bold text-ink">Programme curriculum</h2>
            {modulePayload.length > 0 ? (
              <CurriculumAccordion modules={modulePayload} />
            ) : (
              <div className="qca-card text-sm text-ink-muted">
                Full curriculum syllabus is in preparation. Join the waitlist on the right to receive the syllabus as soon as it publishes.
              </div>
            )}
          </section>

          {/* Practical Projects */}
          {projects.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">Practical projects</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <div key={p.title} className="qca-card p-5">
                    <Badge tone="violet" className="mb-2">Project</Badge>
                    <h3 className="font-display text-base font-bold text-ink">{p.title}</h3>
                    <p className="mt-1.5 text-xs text-ink-muted">{p.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Prerequisites & Audience */}
          {(prereqs.length > 0 || who.length > 0) && (
            <section className="mt-12 grid gap-6 sm:grid-cols-2">
              {prereqs.length > 0 && (
                <div className="qca-card">
                  <h3 className="font-display text-lg font-bold text-ink">Prerequisites</h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                    {prereqs.map((p) => <li key={p}>• {p}</li>)}
                  </ul>
                </div>
              )}
              {who.length > 0 && (
                <div className="qca-card">
                  <h3 className="font-display text-lg font-bold text-ink">Who should take it</h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                    {who.map((w) => <li key={w}>• {w}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Verified Reviews */}
          <section className="mt-12">
            <h2 className="mb-4 font-display text-2xl font-bold text-ink">Verified learner reviews</h2>
            {course.testimonials.length === 0 ? (
              <div className="qca-card flex items-start gap-3 p-5 text-sm text-ink-muted">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-quantum-green" />
                <span>
                  No verified reviews yet — we never publish fabricated ratings or invented student quotes.
                  Feedback from verified graduates appears here after moderation.
                </span>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {course.testimonials.map((t) => (
                  <div key={t.id} className="qca-card p-5">
                    <p className="text-sm text-ink-secondary">“{t.quote}”</p>
                    <p className="mt-3 text-xs font-bold text-ink">{t.authorName}</p>
                    <p className="text-[11px] text-ink-muted">{t.authorRole}</p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* FAQs */}
          {faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-4 font-display text-2xl font-bold text-ink">Course FAQs</h2>
              <FaqAccordion items={faqs} />
            </section>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-5">
            <div className="qca-feature p-6">
              <Badge tone={isUpcoming ? "violet" : "cyan"} className="mb-3">
                {isUpcoming ? "Upcoming · Waitlist Open" : "Draft Regional Fee"}
              </Badge>

              {isUpcoming ? (
                <div className="mt-2">
                  <WaitlistForm courseId={course.id} courseTitle={course.title} />
                </div>
              ) : (
                <>
                  <div className="my-3">
                    <PriceDisplay
                      priceGbp={course.priceGbp}
                      priceUsd={course.priceUsd}
                      priceAud={course.priceAud}
                      className="font-display text-4xl font-extrabold text-ink"
                    />
                    <p className="mt-1 text-[11px] text-ink-faint">
                      Switch currency (GBP/USD/AUD) in the top bar.
                    </p>
                  </div>
                  <Link href={`/checkout/${course.slug}`} className={buttonClasses("primary", "lg", "mt-4 w-full")}>
                    Enrol Now (Sandbox)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/live-tuition/book" className={buttonClasses("secondary", "md", "mt-2.5 w-full")}>
                    Pair With 1:1 Mentoring
                  </Link>
                  <p className="mt-3 text-center text-[11px] text-ink-faint">
                    Sandbox checkout unlocks the LMS workspace &amp; receipt instantly.
                  </p>
                </>
              )}

              <ul className="mt-6 space-y-2.5 border-t border-line/70 pt-5 text-xs text-ink-secondary">
                <li className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-quantum-cyan" /> Structured modules &amp; notes</li>
                <li className="flex items-center gap-2"><FileText className="h-4 w-4 text-quantum-cyan" /> Code &amp; LaTeX-ready lessons</li>
                <li className="flex items-center gap-2"><Award className="h-4 w-4 text-quantum-cyan" /> Completion certificate criteria</li>
                <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-quantum-green" /> {course.licenceTerms}</li>
              </ul>
            </div>

            {course.mentor && (
              <div className="qca-card p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  Lead Mentor
                </p>
                <div className="mt-3 flex items-center gap-3.5">
                  <div
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br ${course.mentor.accentGradient} font-display text-sm font-extrabold text-white`}
                  >
                    {course.mentor.initials}
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-ink">{course.mentor.displayName}</p>
                    <p className="text-xs text-quantum-cyan">{course.mentor.title}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-ink-muted">{course.mentor.shortBio}</p>
                <Link
                  href={`/mentors/${course.mentor.slug}`}
                  className="mt-3 inline-block text-xs font-semibold text-quantum-cyan hover:underline"
                >
                  View mentor profile →
                </Link>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Related Courses */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-line-subtle pt-14">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink">Related programmes</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.id} course={{ ...c, mentorName: c.mentor?.displayName }} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
