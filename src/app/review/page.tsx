import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { buttonClasses } from "@/components/ui/button";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { SpacedReviewClient } from "@/components/review/SpacedReviewClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Spaced Repetition Review (SM-2)",
};

export default async function ReviewPage() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <main className="qca-shell py-20 text-center">
        <div className="mx-auto max-w-md qca-feature p-8">
          <h1 className="font-display text-2xl font-bold text-ink">Sign in to review flashcards</h1>
          <p className="mt-2 text-sm text-ink-muted">Your SM-2 spaced-repetition deck is personalised to your account.</p>
          <Link href="/login?next=/review" className={buttonClasses("primary", "md", "mt-5")}>Sign In</Link>
        </div>
      </main>
    );
  }

  const due = await prisma.spacedRepetitionItem.findMany({
    where: { userId: user.id },
    orderBy: { nextReviewAt: "asc" },
    take: 20,
  });

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="EDU-03 · Memory Science"
        title={
          <>
            Daily <span className="qca-gradient-text">Spaced Repetition.</span>
          </>
        }
        description="SM-2 scheduling adapts review intervals automatically to how confidently you recall each concept."
        className="mb-10"
      />
      <SpacedReviewClient
        initialCards={due.map((d) => ({
          id: d.id,
          topic: d.topic,
          prompt: d.prompt,
          answer: d.answer,
          intervalDays: d.intervalDays,
        }))}
      />
    </main>
  );
}
