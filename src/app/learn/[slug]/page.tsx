import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";
import { LmsWorkspaceClient } from "@/components/lms/LmsWorkspaceClient";

export const dynamic = "force-dynamic";

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const user = await getCurrentUser();
  const { slug } = await params;
  if (!user) redirect(`/login?next=/learn/${slug}`);

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      modules: {
        orderBy: { sortOrder: "asc" },
        include: {
          lessons: { orderBy: { sortOrder: "asc" } },
          quizzes: {
            include: { questions: { orderBy: { sortOrder: "asc" } } },
          },
        },
      },
      resources: { orderBy: { sortOrder: "asc" } },
      assignments: {
        include: {
          submissions: { where: { userId: user.id } },
        },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!course) notFound();

  const enrolment = await prisma.enrolment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
  });

  if (!enrolment && user.role !== "ADMIN" && user.role !== "TUTOR") {
    return (
      <main className="qca-shell py-20 text-center">
        <div className="mx-auto max-w-md qca-feature p-8">
          <h1 className="font-display text-2xl font-bold text-ink">Enrolment Required</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Enrol in <strong>{course.title}</strong> to unlock the full learning workspace and certificate.
          </p>
          <Link href={`/checkout/${course.slug}`} className={buttonClasses("primary", "md", "mt-5")}>
            Enrol Now →
          </Link>
        </div>
      </main>
    );
  }

  const allLessonIds = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const [progressRows, cert] = await Promise.all([
    prisma.lessonProgress.findMany({
      where: { userId: user.id, lessonId: { in: allLessonIds }, completed: true },
    }),
    prisma.certificate.findUnique({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
    }),
  ]);
  const completedSet = new Set(progressRows.map((p) => p.lessonId));

  return (
    <main className="qca-shell py-8 lg:py-10">
      <LmsWorkspaceClient
        courseId={course.id}
        courseTitle={course.title}
        initialProgressPct={enrolment?.progressPct ?? 0}
        initialLessonId={enrolment?.lastLessonId}
        initialCertCode={cert?.verificationCode}
        modules={course.modules.map((m) => ({
          id: m.id,
          title: m.title,
          lessons: m.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            durationMins: l.durationMins,
            summary: l.summary,
            contentMd: l.contentMd,
            videoRef: l.videoRef,
            transcript: l.transcript,
            completed: completedSet.has(l.id),
          })),
          quizzes: m.quizzes.map((q) => ({
            id: q.id,
            title: q.title,
            passPercent: q.passPercent,
            questions: q.questions.map((qn) => ({
              id: qn.id,
              prompt: qn.prompt,
              options: safeJsonParse<string[]>(qn.optionsJson, []),
            })),
          })),
        }))}
        resources={course.resources}
        assignments={course.assignments.map((a) => ({
          id: a.id,
          title: a.title,
          instructions: a.instructions,
          dueLabel: a.dueLabel,
          maxPoints: a.maxPoints,
          submitted: a.submissions.length > 0,
          status: a.submissions[0]?.status,
          score: a.submissions[0]?.score ?? null,
          tutorFeedback: a.submissions[0]?.tutorFeedback,
        }))}
      />
    </main>
  );
}
