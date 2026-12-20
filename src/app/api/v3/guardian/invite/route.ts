import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  guardianEmail: z.string().email(),
  guardianName: z.string().min(2).max(120),
  role: z.enum(["PRIMARY", "SECONDARY"]).default("PRIMARY"),
});

/**
 * Initiates a verified guardian linkage invite (AGE-01..02).
 * Uses a SHA-256 hashed random token so raw invite secrets are never stored in DB.
 * Minors cannot self-approve their own link.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide a valid guardian name and email." }, { status: 400 });
  }

  if (parsed.data.guardianEmail.trim().toLowerCase() === user.email.trim().toLowerCase()) {
    return NextResponse.json(
      { error: "A learner cannot self-verify as their own guardian." },
      { status: 400 }
    );
  }

  const rawToken = crypto.randomBytes(24).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

  const link = await prisma.guardianLink.create({
    data: {
      minorUserId: user.id,
      guardianEmail: parsed.data.guardianEmail.trim().toLowerCase(),
      guardianName: parsed.data.guardianName.trim(),
      role: parsed.data.role,
      tokenHash,
      status: "PENDING",
    },
    select: {
      id: true,
      role: true,
      status: true,
      createdAt: true,
    },
  });

  // Anti-enumeration response; raw token returned only in non-production local sandbox
  return NextResponse.json({
    ok: true,
    message: "If eligible, a verification link has been queued for the guardian.",
    link,
    ...(process.env.NODE_ENV !== "production" ? { devPreviewToken: rawToken } : {}),
  });
}
