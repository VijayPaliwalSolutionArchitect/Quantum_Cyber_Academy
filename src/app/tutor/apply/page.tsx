import React from "react";
import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SubPageShell } from "@/components/layout/PageShells";
import { TutorApplyClient } from "@/components/tutor/TutorApplyClient";

export const metadata = {
  title: "Apply to Teach | Quantum Cyber Academy",
  description:
    "Safer-recruitment mentor application pipeline: subject proof, demo lesson review, and jurisdiction-specific background checks.",
};

export default function TutorApplyPage() {
  return (
    <SubPageShell
      backHref="/mentors"
      backLabel="Back to Mentors"
      eyebrow="Careers & Safer Recruitment"
      narrow
      badges={
        <>
          <Badge tone="cyan">TUT-01 · SFG-06</Badge>
          <Badge tone="amber">Safer Recruitment Required</Badge>
        </>
      }
      title="Apply as a Quantum Cyber Academy Mentor"
      description="Our teaching capacity gates every market launch. All applicants progress through a transparent safer-recruitment pipeline before booking access is enabled."
    >
      <div className="mb-6 grid gap-3 sm:grid-cols-4">
        {[
          { step: "1", label: "Subject Proof" },
          { step: "2", label: "Scored Demo Lesson" },
          { step: "3", label: "DBS / WWCC / Checks" },
          { step: "4", label: "Safeguarding & AI Policy" },
        ].map((s) => (
          <div key={s.step} className="qca-card p-4 text-center">
            <span className="font-mono text-xs text-quantum-cyan">Stage {s.step}</span>
            <p className="mt-1 text-xs font-semibold text-ink">{s.label}</p>
          </div>
        ))}
      </div>

      <TutorApplyClient />

      <p className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
        <ShieldCheck className="h-4 w-4 text-quantum-green" />
        Fail-closed gate (SFG-11): expired or missing background checks and safeguarding modules
        automatically block live booking eligibility.
      </p>
    </SubPageShell>
  );
}
