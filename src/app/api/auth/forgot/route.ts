import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateCode } from "@/lib/utils";

const schema = z.object({ email: z.string().trim().email() });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });
    if (user) {
      const token = generateCode("RST");
      const expires = new Date(Date.now() + 60 * 60 * 1000);
      await prisma.user.update({
        where: { id: user.id },
        data: { resetToken: token, resetTokenExpiresAt: expires },
      });
      // Console email adapter stub
      console.log(`[EMAIL STUB] Password reset token for ${email}: ${token}`);
    }

    return NextResponse.json({
      ok: true,
      message:
        "If an account exists for that email, a password recovery token has been generated (logged to server console in local dev mode).",
    });
  } catch (err) {
    console.error("Forgot error:", err);
    return NextResponse.json({ error: "Request failed." }, { status: 500 });
  }
}
