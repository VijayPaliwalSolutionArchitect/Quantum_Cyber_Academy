import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  country: z.string().min(2).max(10).default("GB"),
  timezone: z.string().min(2).max(60).default("Europe/London"),
  subjects: z.string().min(2).max(400),
  qualifications: z.string().max(1000).optional(),
  demoUrl: z.string().url().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please complete your name, email, country, timezone, and subjects." },
      { status: 400 }
    );
  }

  const app = await prisma.tutorApplication.create({
    data: {
      fullName: parsed.data.fullName.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      country: parsed.data.country.toUpperCase(),
      timezone: parsed.data.timezone.trim(),
      subjects: parsed.data.subjects.trim(),
      qualifications: parsed.data.qualifications?.trim() ?? "",
      demoUrl: parsed.data.demoUrl?.trim() ?? "",
      status: "APPLIED",
    },
    select: {
      id: true,
      fullName: true,
      status: true,
      createdAt: true,
    },
  });

  return NextResponse.json({
    ok: true,
    application: app,
    message:
      "Application received. Next stages: subject proof → scored demo lesson → safer-recruitment background checks.",
  });
}
