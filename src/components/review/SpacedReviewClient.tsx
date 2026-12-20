"use client";

import React, { useState } from "react";
import { CheckCircle2, Eye, RotateCcw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface ReviewCard {
  id: string;
  topic: string;
  prompt: string;
  answer: string;
  intervalDays: number;
}

export function SpacedReviewClient({ initialCards }: { initialCards: ReviewCard[] }) {
  const [cards, setCards] = useState(initialCards);
  const [revealed, setRevealed] = useState(false);
  const [doneCount, setDoneCount] = useState(0);

  const current = cards[0];

  const rate = async (quality: number) => {
    if (!current) return;
    await fetch("/api/spaced-review/complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: current.id, quality }),
    });
    setCards((prev) => prev.slice(1));
    setRevealed(false);
    setDoneCount((c) => c + 1);
  };

  if (!current) {
    return (
      <div className="mx-auto max-w-lg qca-feature p-10 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-quantum-green" />
        <h2 className="mt-4 font-display text-2xl font-bold text-ink">
          Review queue complete!
        </h2>
        <p className="mt-2 text-sm text-ink-secondary">
          {doneCount > 0
            ? `You reviewed ${doneCount} card(s). SM-2 intervals updated cleanly in SQLite.db.`
            : "All due spaced-repetition cards are scheduled for future review."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl qca-feature space-y-6 p-8">
      <div className="flex items-center justify-between">
        <Badge tone="cyan">{current.topic}</Badge>
        <span className="text-xs text-ink-muted">{cards.length} remaining · interval {current.intervalDays}d</span>
      </div>
      <h2 className="font-display text-2xl font-bold leading-snug text-ink">{current.prompt}</h2>

      {revealed ? (
        <div className="space-y-5">
          <div className="rounded-2xl border border-quantum-green/35 bg-quantum-green/5 p-5 text-sm text-ink-secondary">
            {current.answer}
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <Button variant="danger" size="sm" onClick={() => rate(1)}>
              <RotateCcw className="h-3.5 w-3.5" /> Again (1d)
            </Button>
            <Button variant="secondary" size="sm" onClick={() => rate(3)}>Hard</Button>
            <Button variant="outline" size="sm" onClick={() => rate(4)}>Good</Button>
            <Button variant="primary" size="sm" onClick={() => rate(5)}>Easy</Button>
          </div>
        </div>
      ) : (
        <Button variant="primary" size="lg" onClick={() => setRevealed(true)}>
          <Eye className="h-4 w-4" /> Reveal Answer
        </Button>
      )}
    </div>
  );
}
