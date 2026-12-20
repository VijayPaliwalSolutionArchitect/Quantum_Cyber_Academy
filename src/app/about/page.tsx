import Link from "next/link";
import { ArrowRight, BrainCircuit, Eye, Hammer, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";
import { SITE } from "@/lib/constants";

export const metadata = {
  title: "Our Philosophy & Mission",
  description:
    "How Quantum Cyber Academy teaches first principles, evidence-based reasoning and practical building across AI, science and philosophy.",
};

export default function AboutPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <Reveal>
        <div className="max-w-3xl">
          <Badge tone="cyan" className="mb-4">Our Learning Philosophy</Badge>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Curiosity is the beginning.
            <br />
            <span className="qca-gradient-text">Understanding is the goal.</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-secondary">
            Quantum Cyber Academy was created to replace rushed tutorial-copying and exam memorisation
            with deep conceptual clarity, evidence-based thinking and real-world creation.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            num: "01",
            icon: BrainCircuit,
            title: "First Principles",
            desc: "Understand why an equation, algorithm or architecture behaves the way it does before memorising steps.",
          },
          {
            num: "02",
            icon: Eye,
            title: "Evidence & Reasoning",
            desc: "Question assumptions, weigh scientific evidence carefully and distinguish empirical facts from open philosophical questions.",
          },
          {
            num: "03",
            icon: Hammer,
            title: "Learning by Building",
            desc: "Turn ideas into deployed applications, solved problems, clear proofs and meaningful experiments.",
          },
        ].map((p) => (
          <SpotlightCard key={p.num} className="p-7">
            <div className="flex items-center justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-quantum-cyan/30 bg-quantum-cyan/10 text-quantum-cyan">
                <p.icon className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-bold text-ink-faint">{p.num}</span>
            </div>
            <h2 className="mt-5 font-display text-xl font-bold text-ink">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
          </SpotlightCard>
        ))}
      </div>

      <Reveal className="mt-14">
        <div className="qca-feature">
          <p className="qca-eyebrow mb-3">A Note From the Mentors</p>
          <blockquote className="max-w-3xl font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
            “Our goal is not simply to give you the answer. It is to help you build the
            understanding and confidence to discover the answer yourself.”
          </blockquote>
          <p className="mt-4 text-sm text-ink-muted">Vijay Paliwal &amp; Ajay Paliwal</p>
        </div>
      </Reveal>

      <section className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="qca-card">
          <Badge tone="blue" className="mb-3">Independent Brand</Badge>
          <h2 className="font-display text-xl font-bold text-ink">Relationship With {SITE.operator}</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Quantum Cyber Academy operates as an independent international education brand, operated
            by <strong className="text-ink">{SITE.operator}</strong>. Our student-facing experience
            remains focused exclusively on learning, mentoring and educational outcomes.
          </p>
        </div>

        <div className="qca-card">
          <Badge tone="green" className="mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Our Integrity Pledge
          </Badge>
          <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
            <li>• Zero fabricated reviews, ratings or enrolment numbers</li>
            <li>• Transparent distinction between science and philosophy</li>
            <li>• Clear draft-status labelling before commercial finalisation</li>
            <li>• Guardian consent &amp; safeguarding built in for minors</li>
          </ul>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/courses" className={buttonClasses("primary", "lg")}>
          Explore Courses
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/mentors" className={buttonClasses("secondary", "lg")}>
          Meet the Mentors
        </Link>
      </div>
    </main>
  );
}
