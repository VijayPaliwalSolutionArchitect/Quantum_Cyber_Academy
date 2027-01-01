import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getPaymentProvider } from "@/lib/payments";
import { generateCode, getPriceForCurrency } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

const schema = z.object({
  packId: z.string().min(1),
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });

  const pack = await prisma.tuitionCreditPack.findUnique({ where: { id: parsed.data.packId } });
  if (!pack || !pack.isPublished) return NextResponse.json({ error: "Credit pack not found." }, { status: 404 });

  const currency = parsed.data.currency as CurrencyCode;
  const amountMinor = getPriceForCurrency(pack, currency);
  const orderNumber = generateCode("QCA-PK");

  const charge = await getPaymentProvider().charge({
    orderNumber,
    amountMinor,
    currency,
    customerEmail: user.email,
    description: pack.title,
  });

  if (
    process.env.NODE_ENV === "production" &&
    process.env.ALLOW_MOCK_PAYMENTS !== "true" &&
    String(charge.provider).toUpperCase().includes("MOCK")
  ) {
    return NextResponse.json(
      { error: "Live payment gateway is not configured; mock credit purchases are disabled in production." },
      { status: 503 }
    );
  }

  if (!charge.success) return NextResponse.json({ error: "Payment failed." }, { status: 402 });

  const order = await prisma.order.create({
    data: {
      orderNumber,
      userId: user.id,
      currency,
      subtotal: amountMinor,
      total: amountMinor,
      status: "PAID",
      provider: charge.provider,
      paidAt: new Date(),
      items: {
        create: {
          itemType: "TUITION_PACK",
          title: pack.title,
          unitPrice: amountMinor,
          quantity: 1,
        },
      },
    },
  });

  await prisma.creditTransaction.create({
    data: {
      userId: user.id,
      delta: pack.credits,
      reason: `Purchased ${pack.title}`,
      referenceId: order.id,
    },
  });

  return NextResponse.json({ ok: true, orderId: order.id, creditsAdded: pack.credits }, { status: 201 });
}
