import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { detectCrisis, scanForUnsafeContact } from "@/lib/crisis";

export const dynamic = "force-dynamic";

async function canAccessCourse(user: { id: string; role: string }, courseId: string): Promise<boolean> {
  if (user.role === "ADMIN") return true;
  if (user.role === "TUTOR") {
    const course = await prisma.course.findUnique({ where: { id: courseId }, select: { mentorId: true } });
    const mentor = await prisma.mentorProfile.findUnique({ where: { userId: user.id }, select: { id: true } });
    if (course && mentor && course.mentorId === mentor.id) return true;
  }
  const enrolment = await prisma.enrolment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId } },
    select: { status: true },
  });
  return Boolean(enrolment && ["ACTIVE", "COMPLETED"].includes(enrolment.status));
}

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const courseId = req.nextUrl.searchParams.get("courseId");
  if (!courseId) return NextResponse.json({ error: "courseId required" }, { status: 400 });

  const allowed = await canAccessCourse(user, courseId);
  if (!allowed) return NextResponse.json({ error: "Active course enrolment required." }, { status: 403 });

  const questions = await prisma.courseQuestion.findMany({
    where: { courseId, status: "PUBLISHED" },
    include: {
      user: { select: { fullName: true, role: true } },
      answers: {
        include: { user: { select: { fullName: true, role: true } } },
        orderBy: [{ isVerified: "desc" }, { createdAt: "asc" }],
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ questions });
}

const postSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().trim().min(5).max(160),
  body: z.string().trim().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const raw = await req.json().catch(() => null);
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Invalid question." }, { status: 400 });

  const allowed = await canAccessCourse(user, parsed.data.courseId);
  if (!allowed) return NextResponse.json({ error: "Active course enrolment required." }, { status: 403 });

  const combinedText = `${parsed.data.title}\n${parsed.data.body}`;
  const contactScan = scanForUnsafeContact(combinedText);
  const crisisScan = detectCrisis(combinedText);
  const bodyScan = scanForUnsafeContact(parsed.data.body);

  // Under-13 cohorts OR any flagged contact/grooming/crisis content goes to PENDING human review
  const initialStatus =
    user.ageGroup === "AGE_10_13" || contactScan.flagged || crisisScan.detected
      ? "PENDING"
      : "PUBLISHED";

  const question = await prisma.courseQuestion.create({
    data: {
      courseId: parsed.data.courseId,
      userId: user.id,
      title: parsed.data.title,
      body: contactScan.flagged ? bodyScan.redactedText : parsed.data.body,
      status: initialStatus,
    },
    include: {
      user: { select: { fullName: true, role: true } },
      answers: true,
    },
  });

  if (contactScan.flagged || crisisScan.detected) {
    await prisma.safeguardingIncident.create({
      data: {
        reporterId: user.id,
        reporterRole: user.role,
        category: "COMMUNICATION",
        severity: crisisScan.detected ? "CRITICAL" : "HIGH",
        summary: `Q&A post held for review (${[
          ...contactScan.reasons,
          ...(crisisScan.detected ? ["CRISIS_SIGNAL"] : []),
        ].join(", ")})`,
        status: "OPEN",
      },
    });
  }

  return NextResponse.json(
    {
      ok: true,
      moderated: initialStatus === "PENDING",
      ...(crisisScan.detected ? { supportHotlines: crisisScan.hotlines } : {}),
      question,
    },
    { status: 201 }
  );
}
