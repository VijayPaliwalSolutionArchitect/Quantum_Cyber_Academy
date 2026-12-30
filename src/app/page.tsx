import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Hammer,
  Lightbulb,
  Target,
  FileCheck2,
  Clock,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { safeJsonParse } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { QuantumThreeHero } from "@/components/motion/QuantumThreeHero";
import { DIVISION_COVERS, METHOD_COVERS, getCourseCover } from "@/lib/courseImages";
import {
  AnimatedCounter,
  AuroraBackdrop,
  KineticMarquee,
  MagneticButton,
  QuantumPulseBadge,
  Reveal,
  SectionHeading,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
  TiltCard,
} from "@/components/motion/MotionPrimitives";
import {
  AudiencePathways,
  FaqAccordion,
  MentorScriptButton,
} from "@/components/home/HomeClientSections";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

const HOMEPAGE_FAQS = [
  {
    question: "What is the difference between AI and generative AI?",
    answer:
      "Artificial Intelligence is the broad field of building computer systems that perform tasks associated with intelligent behaviour. Generative AI is a modern subset of deep learning focused on producing new content — text, code, images or audio — based on learned statistical patterns.",
  },
  {
    question: "What should I learn before studying AI engineering?",
    answer:
      "Start with core programming logic (ideally Python), working with JSON and HTTP APIs, and basic intuition for vectors and probability. You do not need advanced research mathematics to build reliable LLM, RAG and agent applications.",
  },
  {
    question: "How does one-to-one online tuition work across international timezones?",
    answer:
      "Mentors publish availability in their home timezone and the booking platform automatically converts every open slot into your local IANA timezone — covering UK (GMT/BST), USA (ET/CT/PT) and Australia (AEST/AEDT/AWST).",
  },
  {
    question: "How do you safeguard school students under 18?",
    answer:
      "School learners have a dedicated onboarding and consent pathway requiring parent or legal guardian details and recorded consent before joining live sessions. All communication stays inside structured academy channels.",
  },
  {
    question: "Can I combine recorded courses and live mentoring in one account?",
    answer:
      "Yes. Quantum Cyber Academy is designed so one student account holds your self-paced courses, lesson progress, quizzes, certificates and scheduled live tuition sessions together.",
  },
  {
    question: "Why don't I see fake student reviews or inflated enrolment counts?",
    answer:
      "Integrity is central to our academy. We publish only genuine, verified learner outcomes and moderated testimonials with proper consent — never invented numbers or stock quotes.",
  },
];

const DIVISION_ICONS: Record<string, typeof Cpu> = {
  cpu: Cpu,
  atom: Atom,
  compass: Compass,
};

export default async function HomePage() {
  const [divisions, flagships, mentors, articles, testimonials, courseCounts] =
    await Promise.all([
      prisma.division.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
        include: {
          _count: { select: { subjects: true, courses: true } },
        },
      }),
      prisma.course.findMany({
        where: { isFlagship: true, status: "PUBLISHED" },
        orderBy: { code: "asc" },
        include: { mentor: true, division: true },
      }),
      prisma.mentorProfile.findMany({
        where: { isPublic: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.article.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
        take: 4,
      }),
      prisma.testimonial.findMany({
        where: { status: "APPROVED", isVerified: true },
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.course.groupBy({
        by: ["status"],
        _count: true,
      }),
    ]);

  const publishedCount =
    courseCounts.find((c) => c.status === "PUBLISHED")?._count ?? 0;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: SITE.name,
          description: SITE.tagline,
          url: SITE.defaultUrl,
          parentOrganization: {
            "@type": "Organization",
            name: SITE.operator,
          },
          founder: mentors.map((m) => ({
            "@type": "Person",
            name: m.displayName,
            jobTitle: m.title,
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOMEPAGE_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />

      {/* ========== SECTION 03: HERO ========== */}
      <section className="relative overflow-hidden pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <AuroraBackdrop />
        <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]" />
        <div className="qca-shell relative">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal delay={0.05}>
                <QuantumPulseBadge>Learn Beyond the Boundaries</QuantumPulseBadge>
              </Reveal>

              <Reveal delay={0.12}>
                <h1 className="mt-6 font-display text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[56px] lg:text-[64px]">
                  Think Deeper.
                  <br />
                  Learn Smarter.
                  <br />
                  <span className="qca-shimmer-text">Build the Future.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  Where <strong className="text-ink">Artificial Intelligence, Science, Technology and Human Understanding</strong> come
                  together. Structured online courses, live 1:1 mentoring and practical projects taught by
                  experienced practitioners.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <MagneticButton>
                    <Link href="/courses" className={buttonClasses("primary", "lg")}>
                      Explore Courses
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </MagneticButton>
                  <MagneticButton strength={0.16}>
                    <Link href="/live-tuition" className={buttonClasses("secondary", "lg")}>
                      Book Live Mentoring
                    </Link>
                  </MagneticButton>
                  <Link href="/diagnostic" className={buttonClasses("ghost", "lg", "text-quantum-cyan")}>
                    Free Readiness Quiz →
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.36}>
                <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line/80 pt-6">
                  <div>
                    <p className="font-display text-2xl font-extrabold text-ink">
                      <AnimatedCounter value={divisions.length} />
                    </p>
                    <p className="text-xs text-ink-muted">Connected Divisions</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-quantum-cyan">
                      <AnimatedCounter value={publishedCount} />
                    </p>
                    <p className="text-xs text-ink-muted">Launch Courses</p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold text-ink">1:1</p>
                    <p className="text-xs text-ink-muted">Global Live Tuition</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <QuantumThreeHero />
            </div>
          </div>
        </div>
      </section>

      {/* ========== SECTION 04: TRUST STRIP ========== */}
      <section className="border-y border-line-subtle bg-navy-900/75 py-6 backdrop-blur-md">
        <div className="qca-shell">
          <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm lg:grid-cols-4">
            {[
              { icon: Users, text: "Practitioner-led by Vijay & Ajay Paliwal" },
              { icon: Globe2, text: "UK · USA · Australia (GBP / USD / AUD)" },
              { icon: ShieldCheck, text: "Minor safeguarding & guardian consent" },
              { icon: FileCheck2, text: "Zero fake reviews or inflated metrics" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2.5 text-ink-secondary">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-quantum-cyan/25 bg-quantum-cyan/10 text-quantum-cyan">
                  <item.icon className="h-4 w-4" />
                </div>
                <span className="leading-snug">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== KINETIC DISCIPLINE MARQUEE ========== */}
      <section aria-label="Disciplines and exam boards covered" className="border-b border-line-subtle bg-navy-950/80 py-2">
        <KineticMarquee
          items={[
            "Artificial Intelligence & LLMs",
            "Quantum Literacy (QC01)",
            "Python · TypeScript · C#/.NET",
            "UK GCSE & A-Level",
            "US AP & IB Pathways",
            "AU HSC & ATAR",
            "CBSE · ICSE Foundations",
            "Adaptive Bayesian Practice",
            "W3C Verifiable Credentials",
            "Rational Inquiry & Logic",
            "Zero Biometric Emotion AI",
          ]}
        />
      </section>

      {/* ========== SECTION 05: SUBJECT UNIVERSE (3 DIVISIONS) ========== */}
      <section className="qca-shell py-20 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Explore the Universe of Knowledge"
            title={
              <>
                Three worlds. <span className="qca-gradient-text">One connected mind.</span>
              </>
            }
            description="Every subject is taught through first principles, clear visual reasoning and hands-on application."
          />
          <Link
            href="/subjects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-quantum-cyan hover:underline"
          >
            View all subjects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {divisions.map((div) => {
            const Icon = DIVISION_ICONS[div.icon] ?? Layers;
            const subjCount = div._count.subjects;
            const crsCount = div._count.courses;
            const cover = DIVISION_COVERS[div.slug] ?? "/images/division-ai-tech.jpg";
            return (
              <StaggerItem key={div.id}>
                <Link href={`/subjects/${div.slug}`} className="block h-full">
                  <TiltCard
                    className="qca-accent-ring flex h-full flex-col overflow-hidden rounded-2xl border border-line/85 bg-navy-850/90 backdrop-blur-md transition-colors duration-300 hover:border-quantum-cyan/45 hover:shadow-[0_22px_55px_rgba(0,0,0,0.48)]"
                    spotlightColor={`${div.accentColor}26`}
                  >
                    <div className="relative h-44 w-full overflow-hidden border-b border-line/60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cover}
                        alt={`${div.name} visual cover`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent" />
                      <div
                        className="absolute bottom-3 left-5 grid h-11 w-11 place-items-center rounded-xl border border-white/15 backdrop-blur-md"
                        style={{
                          backgroundColor: `${div.accentColor}2e`,
                          color: div.accentColor,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <Badge tone="neutral" className="mb-3 w-fit">
                        {div.shortName}
                      </Badge>
                      <h3 className="font-display text-2xl font-bold text-ink transition group-hover:text-quantum-cyan">
                        {div.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {div.description}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 text-xs">
                        <span className="text-ink-secondary">
                          {subjCount} {subjCount === 1 ? "subject" : "subjects"} · {crsCount}{" "}
                          {crsCount === 1 ? "course" : "courses"}
                        </span>
                        <span className="font-semibold text-quantum-cyan transition group-hover:translate-x-1">
                          Explore →
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* ========== AUDIENCE PATHWAYS (SCHOOL / UNI / PRO) ========== */}
      <section className="qca-shell pb-20 lg:pb-24">
        <SectionHeading
          eyebrow="Built Around Your Stage"
          title="Three distinct learning paths."
          description="Whether you're preparing for school exams, building a university portfolio or architecting production AI systems."
          className="mb-8"
        />
        <AudiencePathways />
      </section>

      {/* ========== SECTION 06: FEATURED FLAGSHIP PROGRAMMES ========== */}
      <section className="border-y border-line-subtle bg-navy-950/60 py-20 lg:py-24">
        <div className="qca-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Flagship Programmes"
              title={
                <>
                  Structured paths from{" "}
                  <span className="qca-gradient-text">concept to capstone.</span>
                </>
              }
              description="Deep, multi-week programmes combining recorded lessons, practical builds and mentor guidance."
            />
            <Link href="/courses" className={buttonClasses("secondary", "sm")}>
              Browse full catalogue →
            </Link>
          </div>

          <StaggerGroup className="grid gap-6 lg:grid-cols-3">
            {flagships.map((course) => {
              const outcomes = safeJsonParse<string[]>(course.learningOutcomes, []).slice(0, 3);
              const cover = getCourseCover({
                code: course.code,
                slug: course.slug,
                title: course.title,
                divisionSlug: course.division.slug,
              });
              return (
                <StaggerItem key={course.id}>
                  <SpotlightCard className="qca-accent-ring flex h-full flex-col p-0" spotlightColor="rgb(var(--qca-cyan) / 0.20)">
                    <div className="relative h-44 w-full overflow-hidden border-b border-line/60">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={cover}
                        alt={`${course.title} preview artwork`}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                        <Badge tone="cyan" className="backdrop-blur-md">
                          <Sparkles className="h-3 w-3" />
                          Flagship
                        </Badge>
                        <span className="inline-flex items-center gap-1 rounded-full bg-navy-950/75 px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary backdrop-blur-md">
                          <Clock className="h-3 w-3 text-quantum-cyan" />
                          {course.durationLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-extrabold leading-snug text-ink">
                        {course.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {course.subtitle}
                      </p>

                      <ul className="mt-5 space-y-2.5 border-t border-line/70 pt-5">
                        {outcomes.map((out) => (
                          <li key={out} className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-quantum-green" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <div className="mb-4 flex items-baseline justify-between">
                          <PriceDisplay
                            priceGbp={course.priceGbp}
                            priceUsd={course.priceUsd}
                            priceAud={course.priceAud}
                            className="font-display text-2xl font-extrabold text-ink"
                          />
                          <span className="text-[11px] text-ink-faint">Draft fee</span>
                        </div>
                        <Link
                          href={`/courses/${course.slug}`}
                          className={buttonClasses("primary", "md", "w-full")}
                        >
                          Explore Programme
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* ========== SECTION 07: LEARN YOUR WAY ========== */}
      <section className="qca-shell py-20 lg:py-24">
        <SectionHeading
          align="center"
          eyebrow="Learn Your Way"
          title="Recorded depth. Personal live guidance."
          description="Combine self-paced structured courses with focused one-to-one mentoring or small-group cohorts under a single account."
          className="mb-12"
        />
        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {[
            {
              badge: "SELF-PACED",
              tone: "cyan" as const,
              title: "Recorded Courses",
              image: METHOD_COVERS.recorded,
              desc: "Learn on your schedule with structured modules, worked notes, code, LaTeX maths, downloadable worksheets and quizzes.",
              bullets: ["Pause, rewind & resume anywhere", "Auto-graded module checks", "Completion certificates"],
              href: "/courses",
              cta: "Browse courses",
            },
            {
              badge: "PRIVATE · 1-ON-1",
              tone: "amber" as const,
              title: "Personal Mentoring",
              image: METHOD_COVERS.live,
              desc: "Focused one-to-one sessions tailored around your goals, weak areas, projects or upcoming school/university exams.",
              bullets: ["Timezone-aware booking", "Architecture & code reviews", "Post-session action feedback"],
              href: "/live-tuition",
              cta: "Explore 1:1 tuition",
            },
            {
              badge: "SMALL GROUP",
              tone: "violet" as const,
              title: "Guided Cohorts",
              image: METHOD_COVERS.quantum,
              desc: "Structured weekly cohorts with capped seats, peer discussion, live walkthroughs and clear start/end schedules.",
              bullets: ["Limited participant capacity", "Collaborative problem solving", "Live Q&A with mentors"],
              href: "/live-tuition#cohorts",
              cta: "View cohort schedule",
            },
          ].map((mode) => (
            <StaggerItem key={mode.title}>
              <SpotlightCard className="flex h-full flex-col p-0">
                <div className="relative h-40 w-full overflow-hidden border-b border-line/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mode.image}
                    alt={mode.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent" />
                  <Badge tone={mode.tone} className="absolute bottom-3 left-5 w-fit backdrop-blur-md">
                    {mode.badge}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-ink">{mode.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{mode.desc}</p>
                  <ul className="mt-5 space-y-2 border-t border-line/70 pt-5 text-sm text-ink-secondary">
                    {mode.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-quantum-cyan" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={mode.href}
                    className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-quantum-cyan hover:underline"
                  >
                    {mode.cta} →
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ========== SECTION 08: MENTOR INTRODUCTION ========== */}
      <section className="border-y border-line-subtle bg-navy-950/60 py-20 lg:py-24">
        <div className="qca-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Meet Your Mentors"
              title={
                <>
                  Learn from people who{" "}
                  <span className="qca-gradient-text">build and think.</span>
                </>
              }
              description="Not anonymous recorded voices — two complementary technology leaders dedicated to clear, practical teaching."
            />
            <Link href="/mentors" className={buttonClasses("secondary", "sm")}>
              Compare mentors →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {mentors.map((m) => {
              const specs = safeJsonParse<string[]>(m.specialisations, []).slice(0, 4);
              return (
                <Reveal key={m.id}>
                  <SpotlightCard className="flex h-full flex-col p-7 sm:p-8">
                    <div className="flex items-center gap-5">
                      <div
                        className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br ${m.accentGradient} font-display text-2xl font-extrabold text-white shadow-glow`}
                      >
                        {m.initials}
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-extrabold text-ink">
                          {m.displayName}
                        </h3>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-quantum-cyan">
                          {m.title}
                        </p>
                        {m.experienceNote && (
                          <p className="mt-1 text-xs text-ink-muted">{m.experienceNote}</p>
                        )}
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                      {m.shortBio}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {specs.map((s) => (
                        <Badge key={s} tone="neutral">
                          {s}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-5 mt-7">
                      <Link href={`/mentors/${m.slug}`} className={buttonClasses("secondary", "sm")}>
                        Full Profile
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {m.videoIntroScript && (
                        <MentorScriptButton
                          mentorName={m.displayName}
                          title={m.title}
                          script={m.videoIntroScript}
                        />
                      )}
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== SECTION 09: HOW LEARNING WORKS ========== */}
      <section className="qca-shell py-20 lg:py-24">
        <SectionHeading
          align="center"
          eyebrow="Our Methodology"
          title="More than watching a video lesson."
          description="Every course and mentoring session moves deliberately through four stages."
          className="mb-12"
        />
        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "01", icon: Compass, title: "Discover", desc: "Pick your division, check readiness with a free diagnostic, and set clear goals." },
            { step: "02", icon: Lightbulb, title: "Understand", desc: "Learn the why behind every formula, algorithm or system architecture." },
            { step: "03", icon: Target, title: "Practise", desc: "Reinforce ideas with worked examples, exercises, quizzes and live feedback." },
            { step: "04", icon: Hammer, title: "Build", desc: "Apply knowledge in capstones, scripts, experiments and demonstrable outcomes." },
          ].map((item) => (
            <StaggerItem key={item.step}>
              <div className="qca-card h-full p-6">
                <div className="flex items-center justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-quantum-cyan/30 bg-quantum-cyan/10 text-quantum-cyan">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-ink-faint">{item.step}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ========== SECTION 10: STUDENT OUTCOMES (HONEST VERIFIED-ONLY POLICY) ========== */}
      <section className="qca-shell pb-20 lg:pb-24">
        <Reveal>
          <div className="qca-feature">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Badge tone="green" className="mb-4">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Verified Outcomes Only
                </Badge>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {testimonials.length > 0
                    ? "Real learner stories, moderated & verified."
                    : "Built on trust — zero invented reviews or fake stats."}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {testimonials.length > 0
                    ? "Every review displayed here is submitted by a real learner with recorded consent."
                    : "As our inaugural cohorts complete projects and tuition sessions, verified student stories and real capstone demos will appear here — never fabricated placeholder testimonials."}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/student-projects" className={buttonClasses("secondary", "sm")}>
                    Explore Showcase Format
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link href="/diagnostic" className={buttonClasses("ghost", "sm", "text-quantum-cyan")}>
                    Test Your Readiness →
                  </Link>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                {[
                  { icon: Video, label: "Authentic mentor lessons", sub: "Real explanations, zero AI avatars" },
                  { icon: BookOpen, label: "Transparent pricing", sub: "GBP, USD & AUD clearly shown" },
                  { icon: Layers, label: "Capstone-first learning", sub: "Build working projects & proofs" },
                  { icon: ShieldCheck, label: "Guardian-safe minors", sub: "Explicit under-18 consent flow" },
                ].map((b) => (
                  <div key={b.label} className="rounded-2xl border border-line/70 bg-navy-900/65 p-4">
                    <b.icon className="h-4 w-4 text-quantum-cyan" />
                    <p className="mt-2 text-xs font-bold text-ink">{b.label}</p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">{b.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ========== SECTION 11: LEARNING RESOURCES ========== */}
      <section className="border-y border-line-subtle bg-navy-950/60 py-20 lg:py-24">
        <div className="qca-shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Learning Resources"
              title="Original guides to deepen understanding."
              description="Clear, first-principles articles across Learn, Understand, Build and Explore."
            />
            <Link href="/resources" className={buttonClasses("secondary", "sm")}>
              All articles →
            </Link>
          </div>
          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {articles.map((a) => (
              <StaggerItem key={a.id}>
                <Link href={`/resources/${a.slug}`} className="block h-full">
                  <SpotlightCard className="flex h-full flex-col p-5">
                    <Badge tone="blue" className="mb-3 w-fit">
                      {a.pillar}
                    </Badge>
                    <h3 className="font-display text-base font-bold leading-snug text-ink transition group-hover:text-quantum-cyan">
                      {a.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-muted">
                      {a.excerpt}
                    </p>
                    <p className="mt-auto pt-4 text-[11px] text-ink-faint">
                      {a.authorName} · {a.readingMins} min read
                    </p>
                  </SpotlightCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ========== SECTION 12: FAQ ========== */}
      <section className="qca-shell py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Knowledge FAQ"
              title="Clear answers before you begin."
              description="Common questions from students, parents and engineering leaders across the UK, USA and Australia."
            />
            <div className="mt-6">
              <Link href="/contact" className={buttonClasses("secondary", "sm")}>
                Ask us a question →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={HOMEPAGE_FAQS} />
          </div>
        </div>
      </section>

      {/* ========== SECTION 13: FINAL CTA ========== */}
      <section className="qca-shell pb-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-quantum-cyan/35 bg-gradient-to-br from-[#0e2d4f] via-[#122044] to-[#1a163d] p-10 text-center shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-14">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-quantum-cyan/20 blur-[90px]" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <QuantumPulseBadge className="mb-5">Start Your Journey</QuantumPulseBadge>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Ready to learn beyond <span className="qca-gradient-text">memorisation?</span>
              </h2>
              <p className="mt-4 text-base text-ink-secondary">
                Take a 3-minute readiness check, browse our curated launch courses, or send an
                enquiry for personalised mentoring in your timezone.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link href="/courses" className={buttonClasses("primary", "lg")}>
                  Explore Courses
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/diagnostic" className={buttonClasses("secondary", "lg")}>
                  Free Diagnostic Quiz
                </Link>
                <Link href="/contact" className={buttonClasses("outline", "lg")}>
                  Contact &amp; Enquiries
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
