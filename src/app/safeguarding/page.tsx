import { ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Safeguarding & Minor Learner Policy",
  description: "How Quantum Cyber Academy protects learners under 18 with guardian consent and safe communication.",
};

export default function SafeguardingPage() {
  return (
    <main className="qca-shell max-w-4xl py-14 lg:py-20">
      <Badge tone="green" className="mb-4">
        <ShieldCheck className="h-3.5 w-3.5" />
        Safeguarding Draft Policy
      </Badge>
      <h1 className="font-display text-4xl font-extrabold text-ink">
        Safeguarding &amp; Protecting Young Learners
      </h1>
      <div className="qca-prose mt-8 space-y-4">
        <p>
          Quantum Cyber Academy welcomes school learners internationally alongside university
          students and working professionals. Because minors deserve dedicated protections, adult
          and under-18 pathways are intentionally separated.
        </p>
        <h2>Core Safeguarding Principles</h2>
        <ul>
          <li><strong>Ages 10–13 (Foundation Learning):</strong> Account registration and live booking require active parent or legal guardian involvement and recorded consent.</li>
          <li><strong>Ages 14–17 (School Programmes):</strong> Supervised learning pathway with recorded guardian email, consent timestamp and explicit permissions.</li>
          <li><strong>Recording Permissions:</strong> Live sessions are never recorded without explicit guardian opt-in where minors participate.</li>
          <li><strong>Communication Boundaries:</strong> All tutor-student communication stays inside documented academy channels — never private unmonitored messaging.</li>
          <li><strong>Showcase Consent:</strong> Student work and testimonials are never published for minors without verifiable guardian permission and minimal personal details.</li>
        </ul>
        <blockquote>
          Draft operational policy — review with qualified safeguarding and legal counsel in each
          target jurisdiction (UK, USA, Australia) prior to accepting paid enrolments from minors.
        </blockquote>
      </div>
    </main>
  );
}
