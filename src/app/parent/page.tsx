import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { ParentPortalClient } from "@/components/parent/ParentPortalClient";
import { BookOpen, Calendar } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Parent & Guardian Portal",
  description: "Calm, safeguarding-first read-only overview for parents and legal guardians.",
};

export default async function ParentPortalPage() {
  const user = await getCurrentUser();
  const [enrolments, bookings] = user
    ? await Promise.all([
        prisma.enrolment.findMany({ where: { userId: user.id }, include: { course: true } }),
        prisma.booking.findMany({ where: { studentId: user.id }, include: { mentor: true, feedback: true }, orderBy: { startAtUtc: "desc" }, take: 5 }),
      ])
    : [[], []];

  return (
    <main className="qca-shell py-14 lg:py-20 space-y-10">
      <SectionHeading
        eyebrow="Parent / Guardian Portal"
        title={
          <>
            Calm oversight &amp; <span className="qca-gradient-text">safeguarding control.</span>
          </>
        }
        description="Review attendance, upcoming live lessons, tutor notes, and manage recording/showcase consent toggles anytime."
      />

      {user && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="qca-card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <BookOpen className="h-4 w-4 text-quantum-cyan" />
              Course Progress ({enrolments.length})
            </h2>
            <div className="mt-4 space-y-3">
              {enrolments.length === 0 ? (
                <p className="text-xs text-ink-muted">No active courses yet.</p>
              ) : (
                enrolments.map((e) => (
                  <div key={e.id} className="rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                    <div className="flex justify-between font-bold text-ink">
                      <span>{e.course.title}</span>
                      <span className="text-quantum-cyan">{e.progressPct}%</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="qca-card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Calendar className="h-4 w-4 text-quantum-cyan" />
              Recent &amp; Upcoming Tuition
            </h2>
            <div className="mt-4 space-y-3">
              {bookings.length === 0 ? (
                <p className="text-xs text-ink-muted">No tuition sessions scheduled yet.</p>
              ) : (
                bookings.map((b) => (
                  <div key={b.id} className="rounded-xl border border-line/70 bg-navy-900/60 p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <strong className="text-ink">{b.subjectLabel}</strong>
                      <Badge tone={b.status === "COMPLETED" ? "green" : "cyan"}>{b.status}</Badge>
                    </div>
                    <p className="mt-1 text-ink-muted">{b.mentor.displayName}</p>
                    {b.feedback && (
                      <p className="mt-1.5 text-ink-secondary">Tutor note: {b.feedback.summary}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <ParentPortalClient
        hasConsent={Boolean(user?.guardianConsent)}
        recordingAllowed={Boolean(user?.guardianConsent?.recordingAllowed)}
        showcaseAllowed={Boolean(user?.guardianConsent?.showcaseAllowed)}
      />
    </main>
  );
}
