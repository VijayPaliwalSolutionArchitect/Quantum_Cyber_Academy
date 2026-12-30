import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { MajorPageShell } from "@/components/layout/PageShells";
import { CourseCatalogClient } from "@/components/courses/CourseCatalogClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Course Catalogue — AI, Programming, Science & Mathematics",
  description:
    "Browse flagship programmes, self-paced recorded courses and upcoming waitlist offerings across UK, US and Australian pathways.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; subject?: string; audience?: string }>;
}) {
  const sp = await searchParams;
  const [courses, divisions] = await Promise.all([
    prisma.course.findMany({
      where: { status: { in: ["PUBLISHED", "UPCOMING"] } },
      include: { division: true, subject: true, mentor: true },
      orderBy: [{ isFlagship: "desc" }, { status: "asc" }, { code: "asc" }],
    }),
    prisma.division.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      select: { slug: true, shortName: true },
    }),
  ]);

  const mapped = courses.map((c) => ({
    slug: c.slug,
    code: c.code,
    title: c.title,
    subtitle: c.subtitle,
    level: c.level,
    format: c.format,
    durationLabel: c.durationLabel,
    priceGbp: c.priceGbp,
    priceUsd: c.priceUsd,
    priceAud: c.priceAud,
    status: c.status,
    isFlagship: c.isFlagship,
    divisionName: c.division.shortName,
    divisionSlug: c.division.slug,
    subjectSlug: c.subject.slug,
    subjectName: c.subject.name,
    mentorName: c.mentor?.displayName ?? null,
    audienceTags: safeJsonParse<string[]>(c.audienceTags, []),
    curriculumTags: safeJsonParse<string[]>(c.curriculumTags, []),
    estimatedHours: c.estimatedHours,
  }));

  return (
    <MajorPageShell
      eyebrow="The Course Catalogue"
      title={
        <>
          Find your next <span className="qca-gradient-text">frontier.</span>
        </>
      }
      description="Structured courses, flagship capstone programmes and clearly labelled upcoming waitlist titles."
    >
      <CourseCatalogClient
        courses={mapped}
        divisions={divisions}
        initialDivision={sp.division || "ALL"}
        initialSubject={sp.subject || "ALL"}
        initialAudience={sp.audience || "ALL"}
      />
      <div className="mt-10 rounded-2xl border border-quantum-amber/35 bg-quantum-amber/10 px-5 py-4 text-xs leading-relaxed text-ink-secondary">
        <strong className="text-quantum-amber">Catalogue Note:</strong> Launch pricing is draft regional pricing pending final commercial
        confirmation. Upcoming courses are honestly labelled as waitlist opportunities rather than active enrolments.
      </div>
    </MajorPageShell>
  );
}
