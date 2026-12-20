import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const waitlistSchema = z.object({
  courseId: z.string().min(1),
  email: z.string().trim().email("Please enter a valid email address."),
  name: z.string().trim().max(120).optional(),
  country: z.string().trim().max(60).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = waitlistSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid waitlist request." },
        { status: 400 }
      );
    }

    const course = await prisma.course.findUnique({ where: { id: parsed.data.courseId } });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    await prisma.waitlistEntry.upsert({
      where: {
        courseId_email: {
          courseId: parsed.data.courseId,
          email: parsed.data.email.toLowerCase(),
        },
      },
      update: {
        name: parsed.data.name || "",
        country: parsed.data.country || "",
      },
      create: {
        courseId: parsed.data.courseId,
        email: parsed.data.email.toLowerCase(),
        name: parsed.data.name || "",
        country: parsed.data.country || "",
      },
    });

    return NextResponse.json({
      ok: true,
      message: `You're on the waitlist for ${course.title}. We'll notify you when enrolment opens.`,
    });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json({ error: "Could not join waitlist." }, { status: 500 });
  }
}
