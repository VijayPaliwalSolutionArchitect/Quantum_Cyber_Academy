import { Mail, Globe2, ShieldCheck, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Contact & Enquiries",
  description:
    "Send an enquiry about recorded courses, 1-on-1 live tuition, school programmes or corporate AI training.",
};

export default function ContactPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Get in Touch"
            title={
              <>
                Let&apos;s plan your{" "}
                <span className="qca-gradient-text">learning path.</span>
              </>
            }
            description="Questions about course suitability, UK/US/AU school curriculum fit, 1-on-1 mentoring or corporate AI workshops? Share a short note below."
          />

          <div className="mt-8 space-y-4">
            {[
              { icon: Mail, title: "Direct Email (placeholder)", text: SITE.contactEmail },
              { icon: Globe2, title: "Primary Markets", text: "UK (GMT/BST) · USA (ET/CT/PT) · Australia (AEST/AEDT/AWST)" },
              { icon: Clock, title: "Enquiry Pipeline", text: "Saved directly to our CRM (`NEW → CONTACTED → QUALIFIED`)." },
              { icon: ShieldCheck, title: "School Learners", text: "Parent/guardian enquiry required for learners under 18." },
            ].map((item) => (
              <div key={item.title} className="qca-card flex items-start gap-3.5 p-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-quantum-cyan/25 bg-quantum-cyan/10 text-quantum-cyan">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
