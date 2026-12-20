import { fromZonedTime } from "date-fns-tz";
import { prisma } from "./prisma";

export interface OpenSlot {
  startUtc: string;
  endUtc: string;
  mentorTimeLabel: string;
  mentorTimezone: string;
}

/**
 * Computes available booking slots for a given mentor and YYYY-MM-DD date
 * in the mentor's configured timezone, filtering out overrides and conflicts.
 */
export async function getAvailableSlotsForMentorDate(params: {
  mentorId: string;
  dateStr: string; // YYYY-MM-DD
  durationMins: number;
}): Promise<OpenSlot[]> {
  const { mentorId, dateStr, durationMins } = params;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return [];

  // Parse dayOfWeek using UTC noon to avoid local TZ drift
  const dayDate = new Date(`${dateStr}T12:00:00Z`);
  if (Number.isNaN(dayDate.getTime())) return [];
  const dayOfWeek = dayDate.getUTCDay();

  const [rules, overrides] = await Promise.all([
    prisma.tutorAvailabilityRule.findMany({
      where: { mentorId, dayOfWeek, isActive: true },
    }),
    prisma.tutorAvailabilityOverride.findMany({
      where: { mentorId, date: dateStr },
    }),
  ]);

  if (overrides.some((o) => o.isBlocked && !o.startTime)) {
    return [];
  }

  const windows: Array<{ startTime: string; endTime: string; timezone: string }> = [
    ...rules.map((r) => ({ startTime: r.startTime, endTime: r.endTime, timezone: r.timezone })),
    ...overrides
      .filter((o) => !o.isBlocked && o.startTime && o.endTime)
      .map((o) => ({ startTime: o.startTime!, endTime: o.endTime!, timezone: rules[0]?.timezone || "Europe/London" })),
  ];

  if (windows.length === 0) return [];

  // Load potentially conflicting bookings for the surrounding 48h UTC window
  const rangeStart = new Date(dayDate.getTime() - 24 * 60 * 60 * 1000);
  const rangeEnd = new Date(dayDate.getTime() + 24 * 60 * 60 * 1000);
  const existingBookings = await prisma.booking.findMany({
    where: {
      mentorId,
      status: { in: ["PENDING_PAYMENT", "CONFIRMED"] },
      startAtUtc: { lt: rangeEnd },
      endAtUtc: { gt: rangeStart },
    },
    select: { startAtUtc: true, endAtUtc: true },
  });

  const now = Date.now();
  const stepMs = durationMins * 60 * 1000;
  const slots: OpenSlot[] = [];

  for (const w of windows) {
    const startUtcDate = fromZonedTime(`${dateStr}T${w.startTime}:00`, w.timezone);
    const endUtcDate = fromZonedTime(`${dateStr}T${w.endTime}:00`, w.timezone);
    let cursor = startUtcDate.getTime();

    while (cursor + stepMs <= endUtcDate.getTime()) {
      const slotEnd = cursor + stepMs;
      // Only show future slots (at least 1 hour ahead)
      if (cursor > now + 60 * 60 * 1000) {
        const hasConflict = existingBookings.some(
          (b) => cursor < b.endAtUtc.getTime() && slotEnd > b.startAtUtc.getTime()
        );
        if (!hasConflict) {
          const sDate = new Date(cursor);
          const mentorTimeLabel = new Intl.DateTimeFormat("en-GB", {
            timeZone: w.timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(sDate);
          slots.push({
            startUtc: sDate.toISOString(),
            endUtc: new Date(slotEnd).toISOString(),
            mentorTimeLabel,
            mentorTimezone: w.timezone,
          });
        }
      }
      cursor += 60 * 60 * 1000; // Hourly start increments
    }
  }

  return slots.sort((a, b) => a.startUtc.localeCompare(b.startUtc));
}
