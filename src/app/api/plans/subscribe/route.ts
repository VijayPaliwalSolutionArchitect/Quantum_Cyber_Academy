import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getPaymentProvider } from "@/lib/payments";
import { generateCode, getPriceForCurrency } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

const schema = z.object({
  planId: z.string().min(1),
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to subscribe." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid plan request." }, { status: 400 });

  const plan = await prisma.subscriptionPlan.findUnique({ where: { id: parsed.data.planId } });
  if (!plan) return NextResponse.json({ error: "Plan not found." }, { status: 404 });

  const currency = parsed.data.currency as CurrencyCode;
  const amountMinor = getPriceForCurrency(plan, currency);
  const orderNumber = generateCode("QCA-SUB");

  const charge = await getPaymentProvider().charge({
    orderNumber,
    amountMinor,
    currency,
    customerEmail: user.email,
    description: `Subscription: ${plan.name}`,
  });

  if (!charge.success) {
    return NextResponse.json(
      { error: "Subscription payment was not confirmed.", details: charge.rawPayload },
      { status: 402 }
    );
  }

  const currentEnd = new Date();
  currentEnd.setDate(currentEnd.getDate() + (plan.interval === "YEAR" ? 365 : plan.interval === "TERM" ? 90 : 30));

  const sub = await prisma.$transaction(async (tx) => {
    await tx.order.create({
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
            itemType: "SUBSCRIPTION",
            title: plan.name,
            unitPrice: amountMinor,
            quantity: 1,
          },
        },
        transactions: {
          create: {
            provider: charge.provider,
            providerRef: charge.providerRef,
            amountMinor,
            currency,
            status: "SUCCEEDED",
            rawPayloadJson: JSON.stringify(charge.rawPayload),
          },
        },
      },
    });

    const createdSub = await tx.userSubscription.create({
      data: {
        userId: user.id,
        planId: plan.id,
        currency,
        status: "ACTIVE",
        currentEnd,
      },
    });

    if (plan.liveCredits > 0) {
      await tx.creditTransaction.create({
        data: {
          userId: user.id,
          delta: plan.liveCredits,
          reason: `Monthly allowance: ${plan.name}`,
          referenceId: createdSub.id,
        },
      });
    }

    return createdSub;
  });

  return NextResponse.json({ ok: true, subscription: sub, planName: plan.name, orderNumber }, { status: 201 });
}
