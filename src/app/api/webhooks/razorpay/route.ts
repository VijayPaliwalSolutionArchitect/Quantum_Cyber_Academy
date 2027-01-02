import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { getQcaRuntimeSecret } from "@/lib/settings-vault";

/**
 * Razorpay Webhook Endpoint — Fail-closed HMAC-SHA256 verification + race-safe idempotency.
 */
export async function POST(req: NextRequest) {
  const raw = await req.text();
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim() || getQcaRuntimeSecret("RAZORPAY_KEY_SECRET");
  if (!secret) {
    return NextResponse.json(
      { error: "Razorpay webhook secret is not configured (fail-closed)." },
      { status: 503 }
    );
  }

  const providedSig = req.headers.get("x-razorpay-signature")?.trim() || "";
  if (!providedSig) {
    return NextResponse.json({ error: "Missing x-razorpay-signature header." }, { status: 400 });
  }

  const expectedSig = crypto.createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(expectedSig, "hex");
  const b = Buffer.from(providedSig, "hex");
  if (a.length === 0 || a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let payload: { id?: string; event?: string };
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const eventId = payload.id || `rzp-${crypto.createHash("sha256").update(raw).digest("hex").slice(0, 24)}`;

  try {
    await prisma.webhookEvent.create({
      data: {
        provider: "RAZORPAY",
        eventId,
        eventType: payload.event || "unknown",
        payloadJson: raw.slice(0, 4000),
        status: "PROCESSED",
      },
    });
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") return NextResponse.json({ received: true, duplicate: true });
    throw err;
  }

  return NextResponse.json({ received: true, duplicate: false });
}
