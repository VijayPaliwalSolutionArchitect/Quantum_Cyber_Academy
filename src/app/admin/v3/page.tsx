import React from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { AdminSectionShell } from "@/components/layout/PageShells";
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
    <AdminSectionShell
      backHref="/admin"
      backLabel="Back to QCA Studio Dashboard"
      eyebrow="QCA Studio · AI & Governance"
      badges={
        <>
          <Badge tone="cyan">QCA v3.0 MASTER CONSOLE</Badge>
          <Badge tone="amber">Local Sandbox · Legal Gates Flagged</Badge>
        </>
      }
      title={
        <>
          Enterprise Governance, AI Safety &amp; <span className="qca-gradient-text">Ops v3.0</span>
        </>
      }
      description="EU AI Act Annex III register, hard emotion-recognition ban, golden-set AI evals, crisis hotline scanner, entitlements & age-18 transition queue, DLQ job replay, cooling-off refund calculator, ASA/CAP/FTC ad-claims linter, tutor pipeline, and VC revocation."
    >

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
    </AdminSectionShell>
  );
}
