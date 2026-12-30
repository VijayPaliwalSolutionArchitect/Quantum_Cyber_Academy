import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { computeCourseReadiness } from "@/lib/readiness";
import { AdminStudioClient } from "@/components/admin/AdminStudioClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "QCA Studio — Admin CMS, CRM & Metrics",
};

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const [
    courses,
    divisions,
    subjects,
    mentors,
    tuitionOfferings,
    articles,
    enquiries,
    orders,
    testimonials,
    cmsRows,
    auditLogs,
    safeguardingIncidents,
    b2bOrgs,
    enrolmentCount,
    bookingCount,
    diagnosticCount,
    usersCount,
  ] = await Promise.all([
    prisma.course.findMany({
      include: {
        division: true,
        modules: {
          include: {
            lessons: { select: { contentMd: true, videoRef: true } },
            quizzes: { include: { questions: { select: { id: true } } } },
          },
        },
      },
      orderBy: [{ status: "asc" }, { code: "asc" }],
    }),
    prisma.division.findMany({
      include: { _count: { select: { courses: true } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.subject.findMany({ select: { id: true, name: true, divisionId: true }, orderBy: { name: "asc" } }),
    prisma.mentorProfile.findMany({ select: { id: true, displayName: true }, orderBy: { sortOrder: "asc" } }),
    prisma.tuitionOffering.findMany({
      include: { subject: { select: { name: true } }, mentor: { select: { displayName: true } } },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.article.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.order.findMany({ include: { user: { select: { email: true } } }, orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.cmsSetting.findMany(),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.safeguardingIncident.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.b2BOrganisation.findMany({ orderBy: { createdAt: "desc" }, take: 50 }),
    prisma.enrolment.count(),
    prisma.booking.count(),
    prisma.diagnosticSubmission.count(),
    prisma.user.count(),
  ]);

  const revenueByCurrency: Record<string, number> = { GBP: 0, USD: 0, AUD: 0 };
  for (const o of orders) {
    if (o.status === "PAID") {
      revenueByCurrency[o.currency] = (revenueByCurrency[o.currency] ?? 0) + o.total;
    }
  }

  const cmsMap = new Map(cmsRows.map((r) => [r.key, r.value]));

  return (
    <Suspense fallback={<div className="p-8 text-xs text-ink-muted">Loading Studio…</div>}>
      <AdminStudioClient
        stats={{
          publishedCourses: courses.filter((c) => c.status === "PUBLISHED").length,
          upcomingCourses: courses.filter((c) => c.status === "UPCOMING").length,
          totalCourses: courses.length,
          enrolments: enrolmentCount,
          bookings: bookingCount,
          openEnquiries: enquiries.filter((e) => e.stage !== "CONVERTED" && e.stage !== "LOST").length,
          diagnostics: diagnosticCount,
          usersCount,
          revenueByCurrency,
        }}
        courses={courses.map((c) => ({
          id: c.id,
          code: c.code,
          slug: c.slug,
          title: c.title,
          subtitle: c.subtitle,
          description: c.description,
          status: c.status,
          level: c.level,
          format: c.format,
          durationLabel: c.durationLabel,
          isFlagship: c.isFlagship,
          divisionId: c.divisionId,
          divisionName: c.division.shortName,
          subjectId: c.subjectId,
          mentorId: c.mentorId,
          priceGbp: c.priceGbp,
          priceUsd: c.priceUsd,
          priceAud: c.priceAud,
          seoTitle: c.seoTitle ?? "",
          seoDescription: c.seoDescription ?? "",
          readiness: computeCourseReadiness(c),
        }))}
        tuitionOfferings={tuitionOfferings.map((t) => ({
          id: t.id,
          slug: t.slug,
          title: t.title,
          subtitle: t.subtitle,
          description: t.description,
          subjectId: t.subjectId,
          subjectName: t.subject.name,
          mentorId: t.mentorId,
          mentorName: t.mentor?.displayName ?? "Unassigned",
          deliveryFormat: t.deliveryFormat,
          durationMins: t.durationMins,
          priceGbp: t.priceGbp,
          priceUsd: t.priceUsd,
          priceAud: t.priceAud,
          isPublished: t.isPublished,
        }))}
        articles={articles.map((a) => ({
          id: a.id,
          slug: a.slug,
          title: a.title,
          pillar: a.pillar,
          excerpt: a.excerpt,
          contentMd: a.contentMd,
          readingMins: a.readingMins,
          isPublished: a.isPublished,
        }))}
        divisions={divisions.map((d) => ({
          id: d.id,
          name: d.name,
          count: d._count.courses,
        }))}
        subjects={subjects}
        mentors={mentors}
        enquiries={enquiries.map((e) => ({
          ...e,
          createdAt: e.createdAt.toISOString(),
        }))}
        orders={orders.map((o) => ({
          id: o.id,
          orderNumber: o.orderNumber,
          userEmail: o.user.email,
          currency: o.currency,
          total: o.total,
          status: o.status,
          provider: o.provider,
          createdAt: o.createdAt.toISOString(),
        }))}
        testimonials={testimonials}
        cmsSettings={{
          announcement_enabled: cmsMap.get("announcement_enabled") ?? "true",
          announcement_text: cmsMap.get("announcement_text") ?? "",
          announcement_link: cmsMap.get("announcement_link") ?? "/live-tuition",
        }}
        auditLogs={auditLogs.map((l) => ({
          id: l.id,
          action: l.action,
          entityType: l.entityType,
          details: l.details,
          createdAt: l.createdAt.toISOString(),
        }))}
        safeguardingIncidents={safeguardingIncidents.map((i) => ({
          id: i.id,
          category: i.category,
          severity: i.severity,
          summary: i.summary,
          status: i.status,
          reporterRole: i.reporterRole,
          createdAt: i.createdAt.toISOString(),
        }))}
        b2bOrgs={b2bOrgs.map((b) => ({
          id: b.id,
          orgName: b.orgName,
          orgType: b.orgType,
          contactName: b.contactName,
          contactEmail: b.contactEmail,
          seatCount: b.seatCount,
          focusArea: b.focusArea,
          status: b.status,
          createdAt: b.createdAt.toISOString(),
        }))}
      />
    </Suspense>
  );
}
