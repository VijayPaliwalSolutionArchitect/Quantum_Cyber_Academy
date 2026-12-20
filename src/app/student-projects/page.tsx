import Link from "next/link";
import { ArrowRight, Code2, FlaskConical, ShieldCheck, Sigma, Sparkles } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { SectionHeading, SpotlightCard } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Student Work, Projects & Verified Stories",
  description:
    "Explore genuine learner achievements, capstone projects and verified testimonials submitted with explicit consent.",
};

export default async function StudentProjectsPage() {
  const [projects, testimonials] = await Promise.all([
    prisma.studentProject.findMany({
      where: { status: "PUBLISHED", isVerified: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.testimonial.findMany({
      where: { status: "APPROVED", isVerified: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const categories = [
    { icon: Sparkles, title: "AI Applications", desc: "Grounded RAG assistants, evaluation harnesses and tool-calling agents." },
    { icon: Code2, title: "Python & Full-Stack", desc: "Automation scripts, REST APIs, ASP.NET Core backends and web apps." },
    { icon: Sigma, title: "Mathematics Walkthroughs", desc: "Visual proofs, calculus models and structured problem portfolios." },
    { icon: FlaskConical, title: "Science Investigations", desc: "Home-safe experiments, lab analysis and hypothesis journals." },
  ];

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Learning Showcase"
        title={
          <>
            Real work &amp; <span className="qca-gradient-text">verified outcomes.</span>
          </>
        }
        description="Instead of invented star ratings, Quantum Cyber Academy showcases genuine learner capstones and consented feedback."
        className="mb-10"
      />

      {projects.length === 0 && testimonials.length === 0 ? (
        <div className="qca-feature mb-14">
          <Badge tone="green" className="mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            Honest Launch State
          </Badge>
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            First cohort submissions open soon.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            We do not publish fake placeholder reviews, stock portraits or invented student projects.
            Every showcase item and testimonial is moderated inside our Admin CMS and requires
            explicit learner (or parent/guardian for minors) consent before going live.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/courses" className={buttonClasses("primary", "md")}>
              Explore Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className={buttonClasses("secondary", "md")}>
              Join Founding Cohort Enquiries
            </Link>
          </div>
        </div>
      ) : (
        <div className="mb-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <SpotlightCard key={p.id} className="p-6">
              <Badge tone="cyan" className="mb-3">{p.category}</Badge>
              <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm text-ink-muted">{p.summary}</p>
              <p className="mt-4 text-xs text-ink-secondary">Built by {p.studentName} · Verified</p>
            </SpotlightCard>
          ))}
        </div>
      )}

      {testimonials.length > 0 && (
        <section className="mb-14">
          <h2 className="mb-5 font-display text-2xl font-bold text-ink">Verified Learner Feedback</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <SpotlightCard key={t.id} className="p-6">
                <p className="text-sm leading-relaxed text-ink-secondary">“{t.quote}”</p>
                <div className="mt-4 border-t border-line/70 pt-3">
                  <p className="text-sm font-bold text-ink">{t.authorName}</p>
                  <p className="text-xs text-ink-muted">{t.authorRole}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-5 font-display text-2xl font-bold text-ink">What Learners Will Build</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <div key={c.title} className="qca-card p-6">
              <c.icon className="h-6 w-6 text-quantum-cyan" />
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{c.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
