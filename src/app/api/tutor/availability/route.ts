import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hasRole } from "@/lib/auth";

const ruleSchema = z.object({
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  endTime: z.string().regex(/^\d{2}:\d{2}$/),
  timezone: z.string().min(2).default("Europe/London"),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["TUTOR", "ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!user.mentorProfile) {
    return NextResponse.json({ error: "No mentor profile linked." }, { status: 400 });
  }

  const body = await req.json();
  const parsed = ruleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid availability window." }, { status: 400 });
  }
  if (parsed.data.startTime >= parsed.data.endTime) {
    return NextResponse.json({ error: "End time must be after start time." }, { status: 400 });
  }

  const rule = await prisma.tutorAvailabilityRule.create({
    data: {
      mentorId: user.mentorProfile.id,
      dayOfWeek: parsed.data.dayOfWeek,
      startTime: parsed.data.startTime,
      endTime: parsed.data.endTime,
      timezone: parsed.data.timezone,
      isSample: false,
    },
  });

  return NextResponse.json({ ok: true, rule }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["TUTOR", "ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing rule id." }, { status: 400 });

  const rule = await prisma.tutorAvailabilityRule.findUnique({ where: { id } });
  if (!rule) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (user.role !== "ADMIN" && rule.mentorId !== user.mentorProfile?.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.tutorAvailabilityRule.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
