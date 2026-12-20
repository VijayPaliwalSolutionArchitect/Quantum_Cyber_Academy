/**
 * Generates an RFC 5545 .ics calendar invite for a confirmed live tuition session.
 */
function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcs(str: string): string {
  return str.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

export function buildBookingIcs(params: {
  bookingRef: string;
  title: string;
  description: string;
  startAtUtc: Date;
  endAtUtc: Date;
  meetingUrl?: string | null;
}): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Quantum Cyber Academy//Live Tuition//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${params.bookingRef}@quantumcyberacademy.example`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(params.startAtUtc)}`,
    `DTEND:${toIcsUtc(params.endAtUtc)}`,
    `SUMMARY:${escapeIcs(params.title)}`,
    `DESCRIPTION:${escapeIcs(params.description)}`,
    params.meetingUrl ? `LOCATION:${escapeIcs(params.meetingUrl)}` : "LOCATION:Online (Quantum Cyber Academy)",
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}
