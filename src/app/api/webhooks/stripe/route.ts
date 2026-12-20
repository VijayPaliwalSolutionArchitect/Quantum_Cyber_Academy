import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

/**
 * Stripe Webhook Endpoint (Idempotent via WebhookEvent.eventId).
 * Verify STRIPE_WEBHOOK_SECRET HMAC signature in production.
 */
export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  if (secret) {
    if (!sig) {
      return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
    }
    const hmac = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    if (!sig.includes(hmac) && process.env.NODE_ENV === "production") {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
    }
  }

  let event: { id?: string; type?: string; data?: Record<string, unknown> };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Malformed JSON." }, { status: 400 });
  }

  if (!event.id || !event.type) {
    return NextResponse.json({ error: "Missing event id or type." }, { status: 400 });
  }

  // Idempotency guard
  const existing = await prisma.webhookEvent.findUnique({ where: { eventId: event.id } });
  if (existing) {
    return NextResponse.json({ received: true, duplicate: true });
  }

  await prisma.webhookEvent.create({
    data: {
      provider: "STRIPE",
      eventId: event.id,
      eventType: event.type,
      payloadJson: rawBody.slice(0, 4000),
      status: "PROCESSED",
    },
  });

  await prisma.auditLog.create({
    data: {
      action: `WEBHOOK_${event.type.toUpperCase()}`,
      entityType: "WEBHOOK",
      entityId: event.id,
      details: JSON.stringify({ provider: "STRIPE" }),
    },
  });

  return NextResponse.json({ received: true, duplicate: false });
}
