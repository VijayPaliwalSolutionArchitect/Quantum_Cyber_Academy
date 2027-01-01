import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { generateCode } from "@/lib/utils";

const schema = z.object({
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
  amountMinor: z.number().int().min(1000).max(500000),
  recipient: z.string().trim().max(120).optional(),
});

/**
 * Gift Card issuance — Fail-Closed Hardened:
 * Requires authenticated ADMIN role until live payment capture is verified for public purchases.
 */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json(
      { error: "Only administrators can issue complimentary gift cards without verified payment capture." },
      { status: 403 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid gift card request." }, { status: 400 });
  }

  const code = generateCode("QCA-GIFT");
  const card = await prisma.giftCard.create({
    data: {
      code,
      currency: parsed.data.currency,
      initialMinor: parsed.data.amountMinor,
      balanceMinor: parsed.data.amountMinor,
      recipient: parsed.data.recipient || "",
      status: "ACTIVE",
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: user.id,
      action: "GIFT_CARD_ISSUED",
      entityType: "GIFT_CARD",
      entityId: card.id,
      details: JSON.stringify({ currency: card.currency, amountMinor: card.initialMinor }),
    },
  });

  return NextResponse.json({ ok: true, giftCard: card }, { status: 201 });
}
