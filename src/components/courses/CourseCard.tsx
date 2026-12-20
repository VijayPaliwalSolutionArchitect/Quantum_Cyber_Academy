"use client";

import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { FORMAT_LABELS, LEVEL_LABELS } from "@/lib/constants";

export interface CourseCardData {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  level: string;
  format: string;
  durationLabel: string;
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  status: string;
  isFlagship?: boolean;
  divisionName?: string;
  mentorName?: string | null;
}

export function CourseCard({ course }: { course: CourseCardData }) {
  const isUpcoming = course.status === "UPCOMING";

  return (
    <Link href={`/courses/${course.slug}`} className="block h-full">
      <SpotlightCard
        className="flex h-full flex-col"
        spotlightColor={
          course.isFlagship
            ? "rgba(50, 214, 255, 0.20)"
            : isUpcoming
            ? "rgba(139, 124, 255, 0.16)"
            : "rgba(0, 127, 255, 0.15)"
        }
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {course.isFlagship && (
              <Badge tone="cyan">
                <Sparkles className="h-3 w-3" />
                Flagship
              </Badge>
            )}
            {isUpcoming ? (
              <Badge tone="violet">Upcoming · Waitlist</Badge>
            ) : (
              <Badge tone="neutral">{LEVEL_LABELS[course.level] ?? course.level}</Badge>
            )}
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-wider text-ink-faint">
            {course.code}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-ink transition group-hover:text-quantum-cyan">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
          {course.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-quantum-cyan" />
            {course.durationLabel}
          </span>
          <span>{FORMAT_LABELS[course.format] ?? course.format}</span>
          {course.mentorName && <span className="text-ink-muted">· {course.mentorName}</span>}
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-6">
          <div>
            {isUpcoming ? (
              <span className="text-xs font-semibold text-violet-300">Join waitlist</span>
            ) : (
              <>
                <PriceDisplay
                  priceGbp={course.priceGbp}
                  priceUsd={course.priceUsd}
                  priceAud={course.priceAud}
                  className="font-display text-xl font-extrabold text-ink"
                />
                <span className="ml-1.5 text-[10px] uppercase tracking-wider text-ink-faint">
                  draft
                </span>
              </>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-quantum-cyan transition group-hover:translate-x-1">
            View details
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </SpotlightCard>
    </Link>
  );
}
