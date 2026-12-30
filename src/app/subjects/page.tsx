import Link from "next/link";
import { Atom, Compass, Cpu, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard, StaggerGroup, StaggerItem, SectionHeading } from "@/components/motion/MotionPrimitives";
import { DIVISION_COVERS } from "@/lib/courseImages";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Explore Learning Divisions & Subjects",
  description:
    "Explore Quantum Cyber Academy's three learning divisions: Intelligence & Technology, Science & Mathematics, and Consciousness & Philosophy.",
};

const ICONS: Record<string, typeof Cpu> = { cpu: Cpu, atom: Atom, compass: Compass };

export default async function SubjectsIndexPage() {
  const divisions = await prisma.division.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: "asc" },
    include: {
      subjects: { orderBy: { sortOrder: "asc" } },
      _count: { select: { courses: true } },
    },
  });

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Academic Universe"
        title={
          <>
            Three divisions. <span className="qca-gradient-text">Nine core subjects.</span>
          </>
        }
        description="Structured learning pathways connecting modern engineering, foundational science and rigorous philosophical inquiry."
        className="mb-12"
      />

      <StaggerGroup className="grid gap-7 lg:grid-cols-3">
        {divisions.map((div) => {
          const Icon = ICONS[div.icon] ?? Cpu;
          const cover = DIVISION_COVERS[div.slug] ?? "/images/division-ai-tech.jpg";
          return (
            <StaggerItem key={div.id}>
              <SpotlightCard className="qca-accent-ring flex h-full flex-col p-0" spotlightColor={`${div.accentColor}24`}>
                <div className="relative h-44 w-full overflow-hidden border-b border-line/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cover}
                    alt={`${div.name} division artwork`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/35 to-transparent" />
                  <div
                    className="absolute bottom-3 left-5 grid h-11 w-11 place-items-center rounded-xl border border-white/15 backdrop-blur-md"
                    style={{ backgroundColor: `${div.accentColor}2e`, color: div.accentColor }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <Badge tone="neutral" className="mb-3 w-fit">
                    {div.shortName} · {div._count.courses} courses
                  </Badge>
                  <h2 className="font-display text-2xl font-bold text-ink">{div.name}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{div.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line/70 pt-5">
                    {div.subjects.map((s) => (
                      <Link
                        key={s.id}
                        href={`/courses?subject=${s.slug}`}
                        className="rounded-lg border border-line bg-navy-900/70 px-2.5 py-1 text-xs text-ink-secondary transition hover:border-quantum-cyan/50 hover:text-quantum-cyan"
                      >
                        {s.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/subjects/${div.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-quantum-cyan hover:underline"
                  >
                    Open division page
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </main>
  );
}
