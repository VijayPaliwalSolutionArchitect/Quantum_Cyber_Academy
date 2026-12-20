import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  country: z.string().trim().min(2).max(60),
  timezone: z.string().trim().min(2).max(80),
  preferredCurrency: z.enum(["GBP", "USD", "AUD"]),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid profile values." }, { status: 400 });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: parsed.data,
    select: {
      id: true,
      fullName: true,
      country: true,
      timezone: true,
      preferredCurrency: true,
    },
  });

  return NextResponse.json({ ok: true, user: updated });
}
