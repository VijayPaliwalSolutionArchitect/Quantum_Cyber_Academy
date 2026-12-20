import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { SplitLessonEditor } from "@/components/admin/SplitLessonEditor";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Split-Pane Lesson Editor",
};

export default async function AdminEditorPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin/editor");
  if (!hasRole(user.role, ["ADMIN", "TUTOR"])) redirect("/dashboard");

  const lessons = await prisma.lesson.findMany({
    take: 25,
    include: {
      module: { include: { course: { select: { title: true } } } },
      versions: { orderBy: { version: "desc" }, take: 5 },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="qca-shell py-12 lg:py-16">
      <SectionHeading
        eyebrow="Admin CMS · Studio"
        title={
          <>
            Split-Pane <span className="qca-gradient-text">Lesson &amp; Quiz Editor.</span>
          </>
        }
        description="Edit Markdown, code and LaTeX side-by-side with version snapshots and human-reviewed draft quiz generation."
        className="mb-8"
      />
      <SplitLessonEditor
        lessons={lessons.map((l) => ({
          id: l.id,
          title: l.title,
          courseTitle: l.module.course.title,
          contentMd: l.contentMd,
          currentVersion: l.currentVersion,
          versions: l.versions.map((v) => ({
            id: v.id,
            version: v.version,
            changeNote: v.changeNote,
            contentMd: v.contentMd,
            createdAt: v.createdAt.toISOString(),
          })),
        }))}
      />
    </main>
  );
}
