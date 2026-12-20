import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { hashPassword, setSessionCookie, signSessionToken } from "@/lib/auth";
import { generateCode } from "@/lib/utils";

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.").max(128),
  audienceType: z.enum(["SCHOOL", "UNIVERSITY", "PROFESSIONAL"]).default("PROFESSIONAL"),
  ageGroup: z.enum(["AGE_10_13", "AGE_14_17", "ADULT_18_PLUS"]).default("ADULT_18_PLUS"),
  country: z.string().trim().default("GB"),
  timezone: z.string().trim().default("Europe/London"),
  preferredCurrency: z.enum(["GBP", "USD", "AUD"]).default("GBP"),
  guardianName: z.string().trim().optional(),
  guardianEmail: z.string().trim().email().optional().or(z.literal("")),
  guardianConsent: z.boolean().optional(),
  recordingAllowed: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid registration details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const isMinor = d.ageGroup === "AGE_10_13" || d.ageGroup === "AGE_14_17";

    if (isMinor) {
      if (!d.guardianName || !d.guardianEmail || !d.guardianConsent) {
        return NextResponse.json(
          {
            error:
              "Learners under 18 require parent/guardian name, email and recorded safeguarding consent.",
          },
          { status: 400 }
        );
      }
    }

    const email = d.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(d.password);
    const verificationToken = generateCode("VER");

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        fullName: d.fullName,
        role: "STUDENT",
        audienceType: d.audienceType,
        ageGroup: d.ageGroup,
        country: d.country,
        timezone: d.timezone,
        preferredCurrency: d.preferredCurrency,
        emailVerified: false,
        verificationToken,
        ...(isMinor
          ? {
              guardianConsent: {
                create: {
                  guardianName: d.guardianName!,
                  guardianEmail: d.guardianEmail!.toLowerCase(),
                  consentGiven: true,
                  recordingAllowed: Boolean(d.recordingAllowed),
                  consentedAt: new Date(),
                },
              },
            }
          : {}),
      },
    });

    await prisma.notification.create({
      data: {
        userId: user.id,
        title: "Welcome to Quantum Cyber Academy!",
        body: isMinor
          ? "Your school learner account is created with guardian consent recorded."
          : "Explore courses or book your first live mentoring session from your dashboard.",
        linkUrl: "/courses",
      },
    });

    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "USER_REGISTERED",
        entityType: "USER",
        entityId: user.id,
        details: JSON.stringify({ role: user.role, ageGroup: user.ageGroup, isMinor }),
      },
    });

    const token = await signSessionToken({
      sub: user.id,
      email: user.email,
      role: "STUDENT",
      fullName: user.fullName,
    });
    await setSessionCookie(token);

    return NextResponse.json({
      ok: true,
      user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role },
    }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
