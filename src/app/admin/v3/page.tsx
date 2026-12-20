import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { AdminV3Client } from "@/components/admin/AdminV3Client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Enterprise v3.0 Governance Console | Quantum Cyber Academy",
};

export default async function AdminV3Page() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin/v3");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const [
    aiActRecords,
    prompts,
    evalRuns,
    aiCosts,
    entitlements,
    ageTransitions,
    jobRuns,
    outboxCount,
    idempotencyCount,
    tutorApps,
    trainingRecords,
    credentials,
    skillNodeCount,
    questionCount,
    crisisCount,
    moderationCount,
  ] = await Promise.all([
    prisma.aiActRiskRecord.findMany({ orderBy: { systemName: "asc" } }),
    prisma.promptVersion.findMany({ orderBy: [{ promptKey: "asc" }, { version: "desc" }] }),
    prisma.evalRun.findMany({ orderBy: { createdAt: "desc" }, take: 15 }),
    prisma.aiCostLedger.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
    prisma.entitlement.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.ageTransitionEvent.findMany({ orderBy: { turns18On: "asc" }, take: 20 }),
    prisma.jobRun.findMany({ orderBy: { updatedAt: "desc" }, take: 25 }),
    prisma.eventOutbox.count(),
    prisma.idempotencyRecord.count(),
    prisma.tutorApplication.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.tutorTrainingRecord.findMany({ take: 25 }),
    prisma.verifiableCredential.findMany({ orderBy: { issuedAt: "desc" }, take: 20 }),
    prisma.skillNode.count(),
    prisma.questionBankItem.count(),
    prisma.crisisEscalation.count(),
    prisma.moderationCase.count(),
  ]);

  return (
    <main className="qca-shell py-12 lg:py-16">
      <div className="mb-8">
        <Link
          href="/admin"
          className="mb-4 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-quantum-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Admin Console
        </Link>
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge tone="cyan">QCA v3.0 MASTER CONSOLE</Badge>
          <Badge tone="amber">Local Sandbox · Legal Gates Flagged</Badge>
        </div>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Enterprise Governance, AI Safety &amp; <span className="qca-gradient-text">Ops v3.0</span>
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-ink-secondary">
          EU AI Act Annex III register, hard emotion-recognition ban, golden-set AI evals, crisis
          hotline scanner, entitlements &amp; age-18 transition queue, DLQ job replay, cooling-off
          refund calculator, ASA/CAP/FTC ad-claims linter, tutor pipeline, and VC revocation.
        </p>
      </div>

      <AdminV3Client
        aiActRecords={aiActRecords}
        prompts={prompts}
        evalRuns={evalRuns.map((e) => ({ ...e, createdAt: e.createdAt.toISOString() }))}
        aiCosts={aiCosts}
        entitlements={entitlements}
        ageTransitions={ageTransitions.map((a) => ({
          id: a.id,
          userId: a.userId,
          turns18On: a.turns18On.toISOString().slice(0, 10),
          status: a.status,
        }))}
        jobRuns={jobRuns}
        outboxCount={outboxCount}
        idempotencyCount={idempotencyCount}
        tutorApps={tutorApps}
        trainingRecords={trainingRecords}
        credentials={credentials.map((c) => ({
          credentialId: c.credentialId,
          recipientName: c.recipientName,
          courseTitle: c.courseTitle,
          tier: c.tier,
          revokedAt: c.revokedAt ? c.revokedAt.toISOString() : null,
        }))}
        skillNodeCount={skillNodeCount}
        questionCount={questionCount}
        crisisCount={crisisCount}
        moderationCount={moderationCount}
      />
    </main>
  );
}
