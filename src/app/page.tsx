import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/constants";
import { Database, Layers, Users, BookOpen, Video, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [divisionCount, publishedCourses, upcomingCourses, mentorCount, tuitionCount, articleCount] =
    await Promise.all([
      prisma.division.count(),
      prisma.course.count({ where: { status: "PUBLISHED" } }),
      prisma.course.count({ where: { status: "UPCOMING" } }),
      prisma.mentorProfile.count(),
      prisma.tuitionOffering.count(),
      prisma.article.count(),
    ]);

  const divisions = await prisma.division.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { courses: true, subjects: true } } },
  });

  return (
    <main className="qca-shell py-14">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line-subtle pb-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-quantum-cyan/50 bg-navy-800 font-display text-lg font-extrabold text-quantum-cyan shadow-glow">
            Q
          </div>
          <div>
            <p className="font-display text-sm font-extrabold tracking-wide text-ink">
              QUANTUM <span className="text-quantum-cyan">CYBER</span> ACADEMY
            </p>
            <p className="text-xs text-ink-muted">{SITE.relationship}</p>
          </div>
        </div>
        <Badge tone="green">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Step 1 Foundation Ready · Local SQLite.db
        </Badge>
      </div>

      <section className="mb-12 max-w-3xl">
        <p className="qca-eyebrow mb-3">{SITE.tagline}</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Foundation, Design System &{" "}
          <span className="qca-gradient-text">Database Seed Verified</span>
        </h1>
        <p className="mt-4 text-base text-ink-secondary">
          Step 1 is complete. Next.js 15, Tailwind Quantum Cyber tokens, and the PostgreSQL-ready
          Prisma schema backed by local <code className="rounded bg-navy-800 px-1.5 py-0.5 text-quantum-cyan">data/SQLite.db</code> are live.
          Approve Step 1 to proceed to Step 2 (full 14-section public website, mentors, divisions, pricing &amp; CRM contact form).
        </p>
      </section>

      <section className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "Learning Divisions", value: divisionCount, icon: Layers, tone: "cyan" as const },
          { label: "Launch Courses (Published)", value: publishedCourses, icon: BookOpen, tone: "blue" as const },
          { label: "Upcoming Waitlist Courses", value: upcomingCourses, icon: Database, tone: "violet" as const },
          { label: "Mentor Profiles", value: mentorCount, icon: Users, tone: "amber" as const },
          { label: "Live Tuition Offerings", value: tuitionCount, icon: Video, tone: "green" as const },
          { label: "Starter SEO/GEO Articles", value: articleCount, icon: CheckCircle2, tone: "cyan" as const },
        ].map((stat) => (
          <div key={stat.label} className="qca-card flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-ink-muted">{stat.label}</p>
              <p className="mt-2 font-display text-3xl font-extrabold text-ink">{stat.value}</p>
            </div>
            <Badge tone={stat.tone}>
              <stat.icon className="h-3.5 w-3.5" />
            </Badge>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 font-display text-xl font-bold text-ink">Seeded Learning Divisions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {divisions.map((div) => (
            <div key={div.id} className="qca-card">
              <Badge tone="cyan" className="mb-3">
                {div.shortName}
              </Badge>
              <h3 className="font-display text-lg font-bold text-ink">{div.name}</h3>
              <p className="mt-2 text-sm text-ink-muted">{div.description}</p>
              <p className="mt-4 text-xs text-ink-secondary">
                {div._count.subjects} subjects · {div._count.courses} courses
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
