import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  newStartUtc: z.string().datetime(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const booking = await prisma.booking.findUnique({ where: { id } });
  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  if (booking.studentId !== user.id && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const hoursUntil = (booking.startAtUtc.getTime() - Date.now()) / (1000 * 60 * 60);
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid target date." }, { status: 400 });

  const newStart = new Date(parsed.data.newStartUtc);
  const newEnd = new Date(newStart.getTime() + booking.durationMins * 60 * 1000);

  const conflict = await prisma.booking.findFirst({
    where: {
      id: { not: booking.id },
      mentorId: booking.mentorId,
      status: { in: ["PENDING_PAYMENT", "CONFIRMED"] },
      startAtUtc: { lt: newEnd },
      endAtUtc: { gt: newStart },
    },
  });
  if (conflict) {
    return NextResponse.json({ error: "Requested slot conflicts with an existing booking." }, { status: 409 });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: { startAtUtc: newStart, endAtUtc: newEnd },
  });

  return NextResponse.json({
    ok: true,
    freeReschedule: hoursUntil >= 24,
    policyNote:
      hoursUntil >= 24
        ? "Rescheduled free under the 24h flexible policy."
        : "Notice: within 24h window — subject to late-reschedule policy.",
    booking: updated,
  });
}
