import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { StudentDashboardClient } from "@/components/dashboard/StudentDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Student Dashboard",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/dashboard");

  const [enrolments, bookings, certificates, orders, notifications] = await Promise.all([
    prisma.enrolment.findMany({
      where: { userId: user.id },
      include: { course: { include: { mentor: true } } },
      orderBy: { enrolledAt: "desc" },
    }),
    prisma.booking.findMany({
      where: { studentId: user.id },
      include: { mentor: true, feedback: true },
      orderBy: { startAtUtc: "asc" },
    }),
    prisma.certificate.findMany({
      where: { userId: user.id },
      orderBy: { issuedAt: "desc" },
    }),
    prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 15,
    }),
  ]);

  return (
    <main className="qca-shell py-12 lg:py-16">
      <SectionHeading
        eyebrow="Your Learning Space"
        title={
          <>
            Welcome back, <span className="qca-gradient-text">{user.fullName.split(" ")[0]}.</span>
          </>
        }
        className="mb-8"
      />
      <StudentDashboardClient
        user={{
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          country: user.country,
          timezone: user.timezone,
          preferredCurrency: user.preferredCurrency,
          audienceType: user.audienceType,
          ageGroup: user.ageGroup,
          guardianName: user.guardianConsent?.guardianName,
          guardianEmail: user.guardianConsent?.guardianEmail,
        }}
        enrolments={enrolments.map((e) => ({
          id: e.id,
          progressPct: e.progressPct,
          status: e.status,
          course: {
            slug: e.course.slug,
            code: e.course.code,
            title: e.course.title,
            durationLabel: e.course.durationLabel,
            mentorName: e.course.mentor?.displayName ?? null,
          },
        }))}
        bookings={bookings.map((b) => ({
          id: b.id,
          bookingRef: b.bookingRef,
          subjectLabel: b.subjectLabel,
          mentorName: b.mentor.displayName,
          startAtUtc: b.startAtUtc.toISOString(),
          durationMins: b.durationMins,
          status: b.status,
          meetingUrl: b.meetingUrl,
          feedback: b.feedback
            ? { summary: b.feedback.summary, nextSteps: b.feedback.nextSteps }
            : null,
        }))}
        certificates={certificates.map((c) => ({
          verificationCode: c.verificationCode,
          courseTitle: c.courseTitle,
          issuedAt: c.issuedAt.toISOString(),
        }))}
        orders={orders.map((o) => ({
          id: o.id,
          orderNumber: o.orderNumber,
          currency: o.currency,
          total: o.total,
          status: o.status,
          createdAt: o.createdAt.toISOString(),
        }))}
        notifications={notifications.map((n) => ({
          id: n.id,
          title: n.title,
          body: n.body,
          linkUrl: n.linkUrl,
          isRead: n.isRead,
          createdAt: n.createdAt.toISOString(),
        }))}
      />
    </main>
  );
}
