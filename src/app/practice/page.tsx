import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { hasSkillGraphCycle } from "@/lib/mastery";
import { safeJsonParse } from "@/lib/utils";
import { AdaptivePracticeClient } from "@/components/practice/AdaptivePracticeClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Adaptive Practice & Skill Graph | Quantum Cyber Academy",
  description:
    "Multi-type adaptive question bank (MCQ, multi-select, numeric tolerance, fill-blank) with hint ladders and Bayesian mastery tracking.",
};

export default async function PracticePage() {
  const user = await getCurrentUser();
  const [nodes, edges, items, estimates] = await Promise.all([
    prisma.skillNode.findMany({ orderBy: { difficulty: "asc" } }),
    prisma.skillEdge.findMany(),
    prisma.questionBankItem.findMany({
      where: { status: "ACTIVE" },
      orderBy: { difficulty: "asc" },
    }),
    user ? prisma.masteryEstimate.findMany({ where: { userId: user.id } }) : [],
  ]);

  const estMap = new Map(estimates.map((e) => [e.skillCode, e.probability]));
  const nodeTitleMap = new Map(nodes.map((n) => [n.code, n.title]));

  return (
    <main className="qca-shell py-12 lg:py-16">
      <div className="mb-8">
        <Link
          href="/today"
          className="mb-4 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-quantum-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Today Cockpit
        </Link>
        <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
          Adaptive Practice &amp; <span className="qca-gradient-text">Skill Graph</span>
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-ink-secondary">
          Practise across MCQ, multi-select, numeric (tolerance-checked), and fill-blank items.
          Graded items are verified server-side, hint ladders scaffold thinking before revealing
          worked steps, and signed-in learners automatically update their Bayesian Knowledge Tracing
          (BKT) mastery profile.
        </p>
      </div>

      <AdaptivePracticeClient
        initialItems={items.map((i) => ({
          id: i.id,
          code: i.code,
          skillCode: i.skillCode,
          skillTitle: nodeTitleMap.get(i.skillCode) ?? i.skillCode,
          itemType: i.itemType,
          difficulty: i.difficulty,
          prompt: i.prompt,
          options: safeJsonParse<string[]>(i.optionsJson, []),
          hints: safeJsonParse<string[]>(i.hintsJson, []),
          exposureCount: i.exposureCount,
          exposureCap: i.exposureCap,
        }))}
        initialNodes={nodes.map((n) => ({
          code: n.code,
          title: n.title,
          subjectSlug: n.subjectSlug,
          boardCode: n.boardCode,
          bloomLevel: n.bloomLevel,
          difficulty: n.difficulty,
          mastery: estMap.get(n.code) ?? 0.25,
        }))}
        edges={edges.map((e) => ({ fromCode: e.fromCode, toCode: e.toCode }))}
        acyclic={!hasSkillGraphCycle(edges)}
        isSignedIn={Boolean(user)}
      />
    </main>
  );
}
