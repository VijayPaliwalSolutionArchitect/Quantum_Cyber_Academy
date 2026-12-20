import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [enrolments, bookings, notes, certificates, orders] = await Promise.all([
    prisma.enrolment.findMany({ where: { userId: user.id }, include: { course: { select: { title: true, code: true } } } }),
    prisma.booking.findMany({ where: { studentId: user.id } }),
    prisma.studyNote.findMany({ where: { userId: user.id } }),
    prisma.certificate.findMany({ where: { userId: user.id } }),
    prisma.order.findMany({ where: { userId: user.id }, include: { items: true } }),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    standard: "UK GDPR / Privacy Act Self-Service Export",
    profile: user,
    enrolments,
    bookings,
    studyNotes: notes,
    certificates,
    orders,
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="qca-data-export-${user.id.slice(0, 8)}.json"`,
    },
  });
}
