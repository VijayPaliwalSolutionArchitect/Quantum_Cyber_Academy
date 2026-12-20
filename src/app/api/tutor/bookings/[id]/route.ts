import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hasRole } from "@/lib/auth";

const schema = z.object({
  meetingUrl: z.string().url().optional().or(z.literal("")),
  status: z.enum(["CONFIRMED", "COMPLETED", "CANCELLED", "NO_SHOW"]).optional(),
  attendanceStatus: z.enum(["PRESENT", "ABSENT"]).optional(),
  feedback: z
    .object({
      summary: z.string().trim().min(5),
      strengths: z.string().trim().optional(),
      nextSteps: z.string().trim().optional(),
      resources: z.string().trim().optional(),
    })
    .optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["TUTOR", "ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { mentor: true },
  });
  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  if (user.role !== "ADMIN" && booking.mentor.userId !== user.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  const updated = await prisma.booking.update({
    where: { id },
    data: {
      ...(parsed.data.meetingUrl !== undefined ? { meetingUrl: parsed.data.meetingUrl || null } : {}),
      ...(parsed.data.status ? { status: parsed.data.status } : {}),
      ...(parsed.data.attendanceStatus ? { attendanceStatus: parsed.data.attendanceStatus } : {}),
    },
  });

  if (parsed.data.feedback) {
    await prisma.sessionFeedback.upsert({
      where: { bookingId: booking.id },
      update: {
        summary: parsed.data.feedback.summary,
        strengths: parsed.data.feedback.strengths || "",
        nextSteps: parsed.data.feedback.nextSteps || "",
        resources: parsed.data.feedback.resources || "",
      },
      create: {
        bookingId: booking.id,
        studentId: booking.studentId,
        summary: parsed.data.feedback.summary,
        strengths: parsed.data.feedback.strengths || "",
        nextSteps: parsed.data.feedback.nextSteps || "",
        resources: parsed.data.feedback.resources || "",
      },
    });

    await prisma.notification.create({
      data: {
        userId: booking.studentId,
        title: `New mentor feedback for ${booking.subjectLabel}`,
        body: `${booking.mentor.displayName} posted your session summary and next steps.`,
        linkUrl: "/dashboard",
      },
    });
  }

  return NextResponse.json({ ok: true, booking: updated });
}
