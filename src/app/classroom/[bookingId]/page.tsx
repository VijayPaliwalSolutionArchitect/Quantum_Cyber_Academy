import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ClassroomClient } from "@/components/classroom/ClassroomClient";

export const dynamic = "force-dynamic";

export default async function ClassroomPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { bookingId } = await params;
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: {
      mentor: true,
      student: { include: { guardianConsent: true } },
    },
  });

  if (!booking) {
    return (
      <main className="qca-shell py-20 text-center text-sm text-ink-muted">
        Classroom session not found.
      </main>
    );
  }

  const isAllowed =
    user.role === "ADMIN" ||
    booking.studentId === user.id ||
    booking.mentor.userId === user.id;
  if (!isAllowed) redirect("/dashboard");

  const recordingAllowed = Boolean(booking.student.guardianConsent?.recordingAllowed);

  return (
    <main className="qca-shell py-10 lg:py-14">
      <ClassroomClient
        bookingRef={booking.bookingRef}
        subjectLabel={booking.subjectLabel}
        recordingAllowed={recordingAllowed}
      />
    </main>
  );
}
