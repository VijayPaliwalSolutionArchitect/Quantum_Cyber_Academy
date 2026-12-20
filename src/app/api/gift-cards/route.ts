import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateCode } from "@/lib/utils";

const schema = z.object({
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
  amountMinor: z.number().int().min(1000).max(500000),
  recipient: z.string().trim().max(120).optional(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid gift card request." }, { status: 400 });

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
  return NextResponse.json({ ok: true, giftCard: card }, { status: 201 });
}
