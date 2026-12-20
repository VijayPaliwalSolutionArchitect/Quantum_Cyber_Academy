import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const schema = z.object({
  planId: z.string().min(1),
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to subscribe." }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid plan request." }, { status: 400 });

  const plan = await prisma.subscriptionPlan.findUnique({ where: { id: parsed.data.planId } });
  if (!plan) return NextResponse.json({ error: "Plan not found." }, { status: 404 });

  const currentEnd = new Date();
  currentEnd.setDate(currentEnd.getDate() + (plan.interval === "YEAR" ? 365 : plan.interval === "TERM" ? 90 : 30));

  const sub = await prisma.userSubscription.create({
    data: {
      userId: user.id,
      planId: plan.id,
      currency: parsed.data.currency,
      status: "ACTIVE",
      currentEnd,
    },
  });

  if (plan.liveCredits > 0) {
    await prisma.creditTransaction.create({
      data: {
        userId: user.id,
        delta: plan.liveCredits,
        reason: `Monthly allowance: ${plan.name}`,
        referenceId: sub.id,
      },
    });
  }

  return NextResponse.json({ ok: true, subscription: sub, planName: plan.name }, { status: 201 });
}
