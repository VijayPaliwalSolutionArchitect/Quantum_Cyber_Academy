import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const raw = await req.text();
  let payload: { id?: string; event_type?: string };
  try {
    payload = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const eventId = payload.id || `pp-${Buffer.from(raw).toString("base64").slice(0, 16)}`;
  const existing = await prisma.webhookEvent.findUnique({ where: { eventId } });
  if (existing) return NextResponse.json({ received: true, duplicate: true });

  await prisma.webhookEvent.create({
    data: {
      provider: "PAYPAL",
      eventId,
      eventType: payload.event_type || "unknown",
      payloadJson: raw.slice(0, 4000),
    },
  });
  return NextResponse.json({ received: true, duplicate: false });
}
