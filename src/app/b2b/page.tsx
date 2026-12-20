import { Building2, ShieldCheck, Users } from "lucide-react";
import { SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { B2bForm } from "@/components/b2b/B2bForm";

export const metadata = {
  title: "Schools & Corporate Team Licensing (B2B)",
  description: "Multi-seat AI engineering, software architecture and school STEM cohort programmes.",
};

export default function B2bPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeading
            eyebrow="Institutional & B2B"
            title={
              <>
                Team &amp; school <span className="qca-gradient-text">licensing.</span>
              </>
            }
            description="Practical AI engineering workshops, software architecture clinics and school-wide STEM cohorts with dedicated reporting."
          />
          <div className="space-y-3">
            {[
              { icon: Users, title: "Multi-Seat Cohort Dashboards", desc: "Track attendance, module progress and completion per cohort." },
              { icon: Building2, title: "PO Invoicing & Custom Terms", desc: "GBP, USD, AUD & INR invoicing options upon commercial agreement." },
              { icon: ShieldCheck, title: "SSO-Ready Architecture", desc: "SAML / OIDC & Google Workspace integration scheduled on Phase 4 roadmap." },
            ].map((item) => (
              <SpotlightCard key={item.title} className="flex items-start gap-3 p-4">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-quantum-cyan" />
                <div>
                  <p className="text-sm font-bold text-ink">{item.title}</p>
                  <p className="text-xs text-ink-muted">{item.desc}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <B2bForm />
        </div>
      </div>
    </main>
  );
}
