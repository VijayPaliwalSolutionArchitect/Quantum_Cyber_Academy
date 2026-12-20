import { ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Honest Learning Outcomes",
  description: "Live, database-verified Quantum Cyber Academy aggregates — zero inflated or fabricated claims.",
};

export default async function OutcomesPage() {
  const [published, enrolments, completed, certs, diagnostics, verifiedTestimonials] =
    await Promise.all([
      prisma.course.count({ where: { status: "PUBLISHED" } }),
      prisma.enrolment.count(),
      prisma.enrolment.count({ where: { status: "COMPLETED" } }),
      prisma.certificate.count(),
      prisma.diagnosticSubmission.count(),
      prisma.testimonial.count({ where: { status: "APPROVED", isVerified: true } }),
    ]);

  const metrics = [
    { label: "Published Launch Courses", value: published },
    { label: "Total Recorded Enrolments", value: enrolments },
    { label: "Completed Enrolments", value: completed },
    { label: "Issued Verifiable Certificates", value: certs },
    { label: "Diagnostic Checks Taken", value: diagnostics },
    { label: "Verified Consented Testimonials", value: verifiedTestimonials },
  ];

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Transparent Metrics"
        title={
          <>
            Honest <span className="qca-gradient-text">Outcomes Ledger.</span>
          </>
        }
        description="Every figure below comes straight from live verified database counts — never estimates, cherry-picked cohorts, or placeholder numbers."
        className="mb-10"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => (
          <SpotlightCard key={m.label} className="p-6">
            <p className="text-xs text-ink-muted">{m.label}</p>
            <p className="mt-2 font-display text-4xl font-extrabold text-quantum-cyan">{m.value}</p>
          </SpotlightCard>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-quantum-green/35 bg-quantum-green/5 p-5 text-xs text-ink-secondary">
        <Badge tone="green" className="mb-2"><ShieldCheck className="h-3.5 w-3.5" /> Methodology Note</Badge>
        <p>
          As real cohorts graduate, completion rates, post-session CSAT and NPS scores will appear here
          once sample sizes are statistically meaningful. Until then, exact zero/baseline figures are shown honestly.
        </p>
      </div>
    </main>
  );
}
