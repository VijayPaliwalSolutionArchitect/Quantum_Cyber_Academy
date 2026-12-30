import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { AdminSectionShell } from "@/components/layout/PageShells";
import { InternationalOpsClient } from "@/components/admin/InternationalOpsClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "International Operations Console",
};

export default async function InternationalAdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/admin/international");
  if (user.role !== "ADMIN") redirect("/dashboard");

  const [markets, taxRules, flags, docs, mentors, packs, dsar, retentions, aiCount] =
    await Promise.all([
      prisma.marketProfile.findMany({ orderBy: { launchPhase: "asc" } }),
      prisma.taxRule.findMany({ orderBy: { marketCode: "asc" } }),
      prisma.featureFlag.findMany({ orderBy: { scope: "asc" } }),
      prisma.tutorComplianceDoc.findMany(),
      prisma.mentorProfile.findMany({ select: { id: true, displayName: true } }),
      prisma.safeguardingPolicyPack.findMany({ orderBy: { marketCode: "asc" } }),
      prisma.dsarRequest.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.retentionPolicy.findMany(),
      prisma.aiUsageLog.count(),
    ]);

  const mentorMap = new Map(mentors.map((m) => [m.id, m.displayName]));

  return (
    <AdminSectionShell
      backHref="/admin"
      backLabel="Back to QCA Studio Dashboard"
      eyebrow="QCA Studio · v2.0 International Ops"
      title={
        <>
          Markets, Tax, Compliance &amp; <span className="qca-gradient-text">Kill-Switches.</span>
        </>
      }
      description="Manage phased P0→P4 market activation, VAT/GST opinion gates, FX margins, background checks and feature flags."
    >
      <InternationalOpsClient
        markets={markets}
        taxRules={taxRules}
        flags={flags}
        complianceDocs={docs.map((d) => ({
          id: d.id,
          mentorName: mentorMap.get(d.mentorId) ?? d.mentorId,
          marketCode: d.marketCode,
          checkType: d.checkType,
          status: d.status,
          referenceId: d.referenceId,
        }))}
        policyPacks={packs}
        dsarRequests={dsar.map((r) => ({
          id: r.id,
          email: r.email,
          requestType: r.requestType,
          status: r.status,
          dueAt: r.dueAt.toISOString(),
        }))}
        retentions={retentions}
        aiCount={aiCount}
      />
    </AdminSectionShell>
  );
}
