import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlotsForMentorDate } from "@/lib/slots";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const mentorId = req.nextUrl.searchParams.get("mentorId");
  const dateStr = req.nextUrl.searchParams.get("date");
  const durationMins = Number(req.nextUrl.searchParams.get("duration") || "60");

  if (!mentorId || !dateStr) {
    return NextResponse.json({ error: "mentorId and date are required." }, { status: 400 });
  }

  const slots = await getAvailableSlotsForMentorDate({
    mentorId,
    dateStr,
    durationMins: Number.isFinite(durationMins) && durationMins >= 30 ? durationMins : 60,
  });

  return NextResponse.json({ slots });
}
