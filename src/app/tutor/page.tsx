import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { TutorWorkspaceClient } from "@/components/tutor/TutorWorkspaceClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tutor Workspace",
};

export default async function TutorPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/tutor");
  if (!hasRole(user.role, ["TUTOR", "ADMIN"])) redirect("/dashboard");

  const mentor = user.mentorProfile
    ? await prisma.mentorProfile.findUnique({
        where: { id: user.mentorProfile.id },
        include: {
          availabilityRules: { orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }] },
          bookings: {
            include: { student: true, feedback: true },
            orderBy: { startAtUtc: "asc" },
          },
        },
      })
    : await prisma.mentorProfile.findFirst({
        include: {
          availabilityRules: { orderBy: [{ dayOfWeek: "asc" }, { startTime: "asc" }] },
          bookings: {
            include: { student: true, feedback: true },
            orderBy: { startAtUtc: "asc" },
          },
        },
      });

  if (!mentor) {
    return (
      <main className="qca-shell py-16">
        <p className="text-sm text-ink-muted">No mentor profile linked to this account.</p>
      </main>
    );
  }

  return (
    <main className="qca-shell py-12 lg:py-16">
      <SectionHeading
        eyebrow="Mentor Workspace"
        title={
          <>
            {mentor.displayName} · <span className="qca-gradient-text">Live Sessions</span>
          </>
        }
        description="Manage recurring availability, add meeting links and publish post-session feedback directly to learners."
        className="mb-8"
      />
      <TutorWorkspaceClient
        mentorName={mentor.displayName}
        rules={mentor.availabilityRules}
        bookings={mentor.bookings.map((b) => ({
          id: b.id,
          bookingRef: b.bookingRef,
          subjectLabel: b.subjectLabel,
          studentName: b.student.fullName,
          studentEmail: b.student.email,
          learningObjective: b.learningObjective,
          startAtUtc: b.startAtUtc.toISOString(),
          studentTimezone: b.studentTimezone,
          durationMins: b.durationMins,
          status: b.status,
          meetingUrl: b.meetingUrl,
          attendanceStatus: b.attendanceStatus,
          feedbackSummary: b.feedback?.summary ?? null,
        }))}
      />
    </main>
  );
}
