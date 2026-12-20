import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const [publishedCourses, enrolments, completed, certificates, diagnostics, verifiedTestimonials] =
    await Promise.all([
      prisma.course.count({ where: { status: "PUBLISHED" } }),
      prisma.enrolment.count(),
      prisma.enrolment.count({ where: { status: "COMPLETED" } }),
      prisma.certificate.count(),
      prisma.diagnosticSubmission.count(),
      prisma.testimonial.count({ where: { status: "APPROVED", isVerified: true } }),
    ]);

  return NextResponse.json({
    methodology: "Live database aggregates only — zero invented, estimated, or cherry-picked claims.",
    publishedCourses,
    enrolments,
    completed,
    certificates,
    diagnostics,
    verifiedTestimonials,
    generatedAt: new Date().toISOString(),
  });
}
