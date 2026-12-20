import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();

  const [courses, articles, mentors, divisions] = await Promise.all([
    prisma.course.findMany({
      where: { status: { in: ["PUBLISHED", "UPCOMING"] } },
      select: { slug: true, code: true, title: true, subtitle: true, status: true },
      take: 40,
    }),
    prisma.article.findMany({
      where: { isPublished: true },
      select: { slug: true, title: true, pillar: true, excerpt: true },
      take: 20,
    }),
    prisma.mentorProfile.findMany({
      where: { isPublic: true },
      select: { slug: true, displayName: true, title: true },
    }),
    prisma.division.findMany({
      where: { isPublished: true },
      select: { slug: true, name: true, tagline: true },
    }),
  ]);

  const match = (text: string) => !q || text.toLowerCase().includes(q);

  const results = [
    ...courses
      .filter((c) => match(`${c.title} ${c.subtitle} ${c.code}`))
      .slice(0, 6)
      .map((c) => ({
        type: "Course",
        title: c.title,
        subtitle: `${c.code} · ${c.status}`,
        href: `/courses/${c.slug}`,
      })),
    ...divisions
      .filter((d) => match(`${d.name} ${d.tagline}`))
      .map((d) => ({
        type: "Division",
        title: d.name,
        subtitle: d.tagline,
        href: `/subjects/${d.slug}`,
      })),
    ...mentors
      .filter((m) => match(`${m.displayName} ${m.title}`))
      .map((m) => ({
        type: "Mentor",
        title: m.displayName,
        subtitle: m.title,
        href: `/mentors/${m.slug}`,
      })),
    ...articles
      .filter((a) => match(`${a.title} ${a.excerpt} ${a.pillar}`))
      .slice(0, 4)
      .map((a) => ({
        type: "Resource",
        title: a.title,
        subtitle: `${a.pillar} Guide`,
        href: `/resources/${a.slug}`,
      })),
  ];

  // Quick static action shortcuts
  if (match("labs python sql graphing sandbox")) {
    results.push({ type: "Lab", title: "Interactive STEM & AI Labs", subtitle: "Python, SQL, JS & Graphing", href: "/labs" });
  }
  if (match("diagnostic quiz readiness")) {
    results.push({ type: "Tool", title: "Free Diagnostic Readiness Quiz", subtitle: "2-min subject roadmap", href: "/diagnostic" });
  }
  if (match("parent guardian minor safeguarding")) {
    results.push({ type: "Portal", title: "Parent / Guardian Portal", subtitle: "Safeguarding & attendance", href: "/parent" });
  }
  if (match("b2b corporate school enterprise team")) {
    results.push({ type: "B2B", title: "Schools & Corporate Licensing", subtitle: "Multi-seat training", href: "/b2b" });
  }
  if (match("today cockpit daily review mastery")) {
    results.push({ type: "Cockpit", title: "Today Learning Cockpit", subtitle: "Next session, review & BKT", href: "/today" });
  }
  if (match("practice adaptive skill graph mcq numeric")) {
    results.push({ type: "Practice", title: "Adaptive Practice & Skill Graph", subtitle: "Multi-type BKT practice", href: "/practice" });
  }
  if (match("accessibility wcag accommodations sen iep 504 jcq")) {
    results.push({ type: "Access", title: "Accommodations & Accessibility", subtitle: "Extra time, Reader+ & WCAG 2.2", href: "/accommodations" });
  }
  if (match("apply tutor mentor teach jobs careers")) {
    results.push({ type: "Careers", title: "Apply as a Mentor", subtitle: "Safer-recruitment pipeline", href: "/tutor/apply" });
  }

  return NextResponse.json({ results: results.slice(0, 12) });
}
