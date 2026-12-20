import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";
import { MARKET_PAGES } from "@/lib/markets";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.defaultUrl.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/subjects",
    "/courses",
    "/live-tuition",
    "/mentors",
    "/about",
    "/pricing",
    "/student-projects",
    "/resources",
    "/diagnostic",
    "/labs",
    "/quantum-lab",
    "/mock-exams",
    "/today",
    "/practice",
    "/accommodations",
    "/accessibility",
    "/tutor/apply",
    "/outcomes",
    "/plans",
    "/gift-cards",
    "/status",
    "/privacy/vendors",
    "/b2b",
    "/parent",
    "/contact",
    "/safeguarding",
    "/privacy",
    "/terms",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  try {
    const [divisions, courses, mentors, articles] = await Promise.all([
      prisma.division.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
      prisma.course.findMany({ where: { status: { in: ["PUBLISHED", "UPCOMING"] } }, select: { slug: true, updatedAt: true } }),
      prisma.mentorProfile.findMany({ where: { isPublic: true }, select: { slug: true, updatedAt: true } }),
      prisma.article.findMany({ where: { isPublished: true }, select: { slug: true, updatedAt: true } }),
    ]);

    return [
      ...staticRoutes,
      ...MARKET_PAGES.map((m) => ({
        url: `${base}/markets/${m.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
      ...divisions.map((d) => ({
        url: `${base}/subjects/${d.slug}`,
        lastModified: d.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
      ...courses.map((c) => ({
        url: `${base}/courses/${c.slug}`,
        lastModified: c.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      })),
      ...mentors.map((m) => ({
        url: `${base}/mentors/${m.slug}`,
        lastModified: m.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.75,
      })),
      ...articles.map((a) => ({
        url: `${base}/resources/${a.slug}`,
        lastModified: a.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}
