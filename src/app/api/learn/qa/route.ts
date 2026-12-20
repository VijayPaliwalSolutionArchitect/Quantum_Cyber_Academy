import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const courseId = req.nextUrl.searchParams.get("courseId");
  if (!courseId) return NextResponse.json({ error: "courseId required" }, { status: 400 });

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

  const raw = await req.json();
  const parsed = postSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Invalid question." }, { status: 400 });

  // Under-13 cohorts go to pre-moderated queue per safeguarding spec
  const initialStatus = user.ageGroup === "AGE_10_13" ? "PENDING" : "PUBLISHED";

  const question = await prisma.courseQuestion.create({
    data: {
      courseId: parsed.data.courseId,
      userId: user.id,
      title: parsed.data.title,
      body: parsed.data.body,
      status: initialStatus,
    },
    include: {
      user: { select: { fullName: true, role: true } },
      answers: true,
    },
  });

  return NextResponse.json({
    ok: true,
    moderated: initialStatus === "PENDING",
    question,
  }, { status: 201 });
}
