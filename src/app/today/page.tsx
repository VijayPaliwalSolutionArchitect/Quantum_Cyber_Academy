import React from "react";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CalendarClock,
  FlaskConical,
  HeartHandshake,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import {
  AnimatedCounter,
  AnimatedProgressBar,
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Today Cockpit | Quantum Cyber Academy",
  description:
    "Your calm daily learning cockpit: next live session, spaced-repetition queue, adaptive practice, and Bayesian mastery overview.",
};

export default async function TodayPage() {
  const user = await getCurrentUser();

  const [nodes, estimates, dueReviews, nextBooking, enrolments, accommodation, vcDemo] =
    await Promise.all([
      prisma.skillNode.findMany({ orderBy: { difficulty: "asc" }, take: 6 }),
      user ? prisma.masteryEstimate.findMany({ where: { userId: user.id } }) : [],
      user
        ? prisma.spacedRepetitionItem.count({
            where: { userId: user.id, nextReviewAt: { lte: new Date() } },
          })
        : prisma.spacedRepetitionItem.count(),
      user
        ? prisma.booking.findFirst({
            where: { studentId: user.id, status: "CONFIRMED", startAtUtc: { gte: new Date() } },
            orderBy: { startAtUtc: "asc" },
            include: { mentor: { select: { displayName: true } } },
          })
        : null,
      user
        ? prisma.enrolment.findMany({
            where: { userId: user.id },
            include: { course: { select: { slug: true, title: true } } },
            take: 3,
          })
        : [],
      user ? prisma.accommodationPlan.findUnique({ where: { userId: user.id } }) : null,
      prisma.verifiableCredential.findFirst({
        where: user ? { userId: user.id } : { credentialId: "QCA-VC-DEMO-2026" },
        orderBy: { issuedAt: "desc" },
      }),
    ]);

  const estMap = new Map(estimates.map((e) => [e.skillCode, e.probability]));
  const avgMastery =
    nodes.length > 0
      ? Math.round(
          (nodes.reduce((sum, n) => sum + (estMap.get(n.code) ?? 0.25), 0) / nodes.length) * 100
        )
      : 25;

  return (
    <main className="qca-shell py-12 lg:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone="cyan">UX-02 · Today Cockpit</Badge>
            <Badge tone="green">Calm Forgiving Streak — Rest Days Included</Badge>
          </div>
          <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            {user ? `Welcome back, ${user.fullName.split(" ")[0]}` : "Today's Learning Cockpit"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            One quiet view for your next live session, 10-minute review queue, adaptive practice,
            and accessibility preferences — zero addictive streak pressure.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/practice" className={buttonClasses("primary", "md")}>
            Start Adaptive Practice
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/accommodations" className={buttonClasses("secondary", "md")}>
            <Accessibility className="h-4 w-4" />
            Accommodations
          </Link>
        </div>
      </div>

      {/* Top 4 KPI cards */}
      <StaggerGroup className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <SpotlightCard className="h-full p-5">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Average Skill Mastery</span>
              <Brain className="h-4 w-4 text-quantum-cyan" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-ink">
              <AnimatedCounter value={avgMastery} suffix="%" />
            </p>
            <p className="mt-1 text-xs text-ink-muted">Bayesian P(L) across {nodes.length} nodes</p>
          </SpotlightCard>
        </StaggerItem>

        <StaggerItem>
          <SpotlightCard className="h-full p-5" spotlightColor="rgba(139,124,255,0.16)">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>10-Min Review Queue</span>
              <RefreshCw className="h-4 w-4 text-quantum-violet" />
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-ink">
              <AnimatedCounter value={dueReviews} />
            </p>
            <Link
              href="/review"
              className="mt-1 inline-block text-xs text-quantum-cyan hover:underline"
            >
              Open SM-2 spaced review →
            </Link>
          </SpotlightCard>
        </StaggerItem>

        <StaggerItem>
          <SpotlightCard className="h-full p-5" spotlightColor="rgba(66,214,170,0.16)">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Next Live Session</span>
              <CalendarClock className="h-4 w-4 text-quantum-green" />
            </div>
            {nextBooking ? (
              <>
                <p className="mt-2 text-sm font-semibold text-ink">
                  {new Date(nextBooking.startAtUtc).toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
                <Link
                  href={`/classroom/${nextBooking.id}`}
                  className="mt-1 inline-block text-xs text-quantum-green hover:underline"
                >
                  With {nextBooking.mentor.displayName} · Enter classroom →
                </Link>
              </>
            ) : (
              <>
                <p className="mt-2 text-sm font-semibold text-ink-secondary">No session booked</p>
                <Link
                  href="/live-tuition/book"
                  className="mt-1 inline-block text-xs text-quantum-cyan hover:underline"
                >
                  Book 1:1 mentor slot →
                </Link>
              </>
            )}
          </SpotlightCard>
        </StaggerItem>

        <StaggerItem>
          <SpotlightCard className="h-full p-5" spotlightColor="rgba(255,189,89,0.15)">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>Active Accommodations</span>
              <HeartHandshake className="h-4 w-4 text-quantum-amber" />
            </div>
            <p className="mt-2 text-lg font-semibold text-ink">
              {accommodation
                ? `+${accommodation.extraTimePct}% time · ${accommodation.readerMode}`
                : "Standard timing"}
            </p>
            <Link
              href="/accommodations"
              className="mt-1 inline-block text-xs text-quantum-amber hover:underline"
            >
              Update access arrangements →
            </Link>
          </SpotlightCard>
        </StaggerItem>
      </StaggerGroup>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="qca-card p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-ink">
              Skill Mastery Snapshot (BKT)
            </h2>
            <Link href="/practice" className="text-xs text-quantum-cyan hover:underline">
              Open full practice →
            </Link>
          </div>
          <div className="space-y-3.5">
            {nodes.map((node, idx) => {
              const pct = Math.round((estMap.get(node.code) ?? 0.25) * 100);
              return (
                <div key={node.code}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-secondary">{node.title}</span>
                    <span className="font-mono text-quantum-cyan">
                      {pct}% · {node.bloomLevel}
                    </span>
                  </div>
                  <AnimatedProgressBar
                    percent={pct}
                    heightClass="h-2.5"
                    delay={idx * 0.06}
                    colorClass={
                      pct >= 80
                        ? "bg-quantum-green"
                        : pct >= 50
                        ? "bg-quantum-cyan"
                        : "bg-quantum-violet"
                    }
                  />
                </div>
              );
            })}
          </div>
        </Reveal>

        <section className="space-y-4 lg:col-span-5">
          <div className="qca-card p-6">
            <h2 className="mb-3 font-display text-lg font-semibold text-ink">Quick Launch</h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <Link
                href="/courses"
                className="flex items-center gap-2.5 rounded-xl border border-line bg-navy-900/70 p-3 text-xs text-ink-secondary hover:border-quantum-cyan"
              >
                <BookOpen className="h-4 w-4 text-quantum-cyan" />
                Browse Courses
              </Link>
              <Link
                href="/labs"
                className="flex items-center gap-2.5 rounded-xl border border-line bg-navy-900/70 p-3 text-xs text-ink-secondary hover:border-quantum-cyan"
              >
                <FlaskConical className="h-4 w-4 text-quantum-violet" />
                Coding &amp; Math Labs
              </Link>
              <Link
                href="/quantum-lab"
                className="flex items-center gap-2.5 rounded-xl border border-line bg-navy-900/70 p-3 text-xs text-ink-secondary hover:border-quantum-cyan"
              >
                <Sparkles className="h-4 w-4 text-quantum-green" />
                Quantum Qubit Lab
              </Link>
              <Link
                href="/mock-exams"
                className="flex items-center gap-2.5 rounded-xl border border-line bg-navy-900/70 p-3 text-xs text-ink-secondary hover:border-quantum-cyan"
              >
                <ShieldCheck className="h-4 w-4 text-quantum-amber" />
                Mock Exams
              </Link>
            </div>
          </div>

          {enrolments.length > 0 && (
            <div className="qca-card p-6">
              <h2 className="mb-3 font-display text-lg font-semibold text-ink">
                Resume Active Courses
              </h2>
              <ul className="space-y-2">
                {enrolments.map((enr) => (
                  <li key={enr.id}>
                    <Link
                      href={`/learn/${enr.course.slug}`}
                      className="flex items-center justify-between rounded-xl border border-line bg-navy-900/60 px-3.5 py-2.5 text-xs text-ink-secondary hover:border-quantum-cyan"
                    >
                      <span className="truncate font-medium">{enr.course.title}</span>
                      <span className="text-quantum-cyan">Resume →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {vcDemo && (
            <div className="rounded-2xl border border-quantum-green/35 bg-quantum-green/10 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-quantum-green">
                <Award className="h-4 w-4" />
                Verifiable Credential Preview (W3C VC / Open Badges 3.0)
              </div>
              <p className="mt-2 text-sm font-medium text-ink">{vcDemo.courseTitle}</p>
              <p className="mt-1 font-mono text-[11px] text-ink-secondary">{vcDemo.credentialId}</p>
              <Link
                href={`/credentials/verify/${vcDemo.credentialId}`}
                className="mt-3 inline-block text-xs text-quantum-cyan underline hover:text-ink"
              >
                Open public signature verifier →
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
