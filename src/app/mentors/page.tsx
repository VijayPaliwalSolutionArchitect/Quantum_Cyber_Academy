import Link from "next/link";
import { ArrowRight, CheckCircle2, Video } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { MentorScriptButton } from "@/components/home/HomeClientSections";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Mentors — Vijay Paliwal & Ajay Paliwal",
  description:
    "Learn directly from experienced technology practitioners: Vijay Paliwal (Principal AI & IT Architect) and Ajay Paliwal (CTO & Software Engineering Mentor).",
};

export default async function MentorsPage() {
  const mentors = await prisma.mentorProfile.findMany({
    where: { isPublic: true },
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { courses: true, tuitionOfferings: true } } },
  });

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Meet Your Mentors"
        title={
          <>
            Experienced practitioners who{" "}
            <span className="qca-gradient-text">build and teach.</span>
          </>
        }
        description="Quantum Cyber Academy sells access to real knowledge, engineering judgement and personal mentorship — not anonymous slide decks."
        className="mb-12"
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {mentors.map((m) => {
          const specs = safeJsonParse<string[]>(m.specialisations, []);
          return (
            <Reveal key={m.id}>
              <SpotlightCard className="flex h-full flex-col p-8">
                <div className="flex flex-wrap items-center gap-5">
                  <div
                    className={`grid h-24 w-24 shrink-0 place-items-center rounded-3xl border border-white/15 bg-gradient-to-br ${m.accentGradient} font-display text-3xl font-extrabold text-white shadow-glow`}
                  >
                    {m.initials}
                  </div>
                  <div>
                    <Badge tone="cyan" className="mb-2">{m.title}</Badge>
                    <h2 className="font-display text-3xl font-extrabold text-ink">{m.displayName}</h2>
                    <p className="mt-1 text-xs text-ink-muted">{m.headline}</p>
                  </div>
                </div>

                {m.experienceNote && (
                  <p className="mt-5 rounded-xl border border-quantum-cyan/25 bg-quantum-cyan/5 px-4 py-2.5 text-xs font-medium text-ink-secondary">
                    {m.experienceNote}
                  </p>
                )}

                <p className="mt-5 text-sm leading-relaxed text-ink-secondary">{m.shortBio}</p>

                <blockquote className="mt-5 rounded-r-xl border-l-2 border-quantum-cyan bg-navy-900/60 px-4 py-3 text-sm italic text-ink">
                  “{m.philosophy}”
                </blockquote>

                <div className="mt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Teaching Specialisations
                  </p>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {specs.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-xs text-ink-secondary">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-quantum-green" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-6 mt-8">
                  <div className="flex gap-2">
                    <Link href={`/mentors/${m.slug}`} className={buttonClasses("primary", "sm")}>
                      View Full Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link href="/live-tuition" className={buttonClasses("secondary", "sm")}>
                      <Video className="h-3.5 w-3.5" />
                      Mentoring
                    </Link>
                  </div>
                  {m.videoIntroScript && (
                    <MentorScriptButton
                      mentorName={m.displayName}
                      title={m.title}
                      script={m.videoIntroScript}
                    />
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-quantum-amber/35 bg-quantum-amber/10 px-5 py-4 text-xs leading-relaxed text-quantum-amber">
        <strong>Profile Accuracy Note:</strong> Unverified years of experience, qualifications or certifications
        are intentionally omitted until confirmed. Authentic mentor portraits and recorded introduction videos
        will replace placeholder monogram cards upon recording.
      </div>
    </main>
  );
}
