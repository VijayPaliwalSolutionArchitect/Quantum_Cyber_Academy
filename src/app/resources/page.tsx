import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { SectionHeading, SpotlightCard, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Learning Resources & Technical Guides",
  description:
    "Original, first-principles articles across AI, RAG, Python, Mathematics, Physics and Philosophy of Mind.",
};

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ pillar?: string }>;
}) {
  const sp = await searchParams;
  const activePillar = sp.pillar?.toUpperCase() || "ALL";

  const articles = await prisma.article.findMany({
    where: {
      isPublished: true,
      ...(activePillar !== "ALL" ? { pillar: activePillar } : {}),
    },
    orderBy: { publishedAt: "desc" },
  });

  const pillars = ["ALL", "LEARN", "UNDERSTAND", "BUILD", "EXPLORE"];

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Learning Resources"
        title={
          <>
            Clear explanations. <span className="qca-gradient-text">Zero fluff.</span>
          </>
        }
        description="Original guides organised around four content pillars: Learn, Understand, Build and Explore."
        className="mb-8"
      />

      <div className="mb-8 flex flex-wrap gap-2">
        {pillars.map((p) => (
          <Link
            key={p}
            href={p === "ALL" ? "/resources" : `/resources?pillar=${p}`}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              activePillar === p
                ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong hover:text-ink"
            }`}
          >
            {p === "ALL" ? "All Pillars" : p}
          </Link>
        ))}
      </div>

      <StaggerGroup className="grid gap-6 md:grid-cols-2">
        {articles.map((a) => (
          <StaggerItem key={a.id}>
            <Link href={`/resources/${a.slug}`} className="block h-full">
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Badge tone="blue">{a.pillar}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-ink-faint">
                    <Clock className="h-3.5 w-3.5" />
                    {a.readingMins} min read
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold leading-snug text-ink transition group-hover:text-quantum-cyan">
                  {a.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{a.excerpt}</p>
                <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-6 text-xs">
                  <span className="text-ink-secondary">By {a.authorName}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-quantum-cyan">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </SpotlightCard>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </main>
  );
}
