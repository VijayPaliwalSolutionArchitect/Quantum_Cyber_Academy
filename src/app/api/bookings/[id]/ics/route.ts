import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { buildBookingIcs } from "@/lib/ics";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { mentor: true },
  });
  if (!booking) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const isOwner = booking.studentId === user.id || booking.mentor.userId === user.id;
  if (!isOwner && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ics = buildBookingIcs({
    bookingRef: booking.bookingRef,
    title: `${booking.subjectLabel} — ${booking.mentor.displayName}`,
    description: `Quantum Cyber Academy live session.\nObjective: ${booking.learningObjective}`,
    startAtUtc: booking.startAtUtc,
    endAtUtc: booking.endAtUtc,
    meetingUrl: booking.meetingUrl,
  });

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${booking.bookingRef}.ics"`,
    },
  });
}
