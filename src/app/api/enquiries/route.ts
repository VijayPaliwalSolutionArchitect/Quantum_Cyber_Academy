import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address."),
  country: z.string().trim().min(2).max(60).default("GB"),
  subjectInterest: z.string().trim().min(2, "Please select a subject.").max(120),
  learningLevel: z.string().trim().default("BEGINNER"),
  preferredFormat: z.enum(["RECORDED", "ONE_TO_ONE", "GROUP", "CORPORATE", "UNDECIDED"]).default("UNDECIDED"),
  intendedStart: z.string().trim().max(80).optional(),
  message: z.string().trim().min(10, "Please share a short note about your learning goals.").max(2000),
  consentGiven: z.literal(true, {
    errorMap: () => ({ message: "Please confirm permission to respond to your enquiry." }),
  }),
  source: z.string().trim().max(60).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid enquiry details." },
        { status: 400 }
      );
    }

    const enquiry = await prisma.enquiry.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        country: parsed.data.country,
        subjectInterest: parsed.data.subjectInterest,
        learningLevel: parsed.data.learningLevel,
        preferredFormat: parsed.data.preferredFormat,
        intendedStart: parsed.data.intendedStart || null,
        message: parsed.data.message,
        consentGiven: true,
        source: parsed.data.source || "WEBSITE",
        stage: "NEW",
      },
    });

    await prisma.auditLog.create({
      data: {
        action: "ENQUIRY_SUBMITTED",
        entityType: "ENQUIRY",
        entityId: enquiry.id,
        details: JSON.stringify({
          subject: enquiry.subjectInterest,
          format: enquiry.preferredFormat,
          country: enquiry.country,
        }),
      },
    });

    return NextResponse.json(
      { ok: true, id: enquiry.id, message: "Enquiry received! Our team will respond shortly." },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry POST error:", err);
    return NextResponse.json({ error: "Unable to submit enquiry right now." }, { status: 500 });
  }
}
