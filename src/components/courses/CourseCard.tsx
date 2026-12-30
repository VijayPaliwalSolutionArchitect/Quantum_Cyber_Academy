"use client";

import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PriceDisplay } from "@/components/ui/PriceDisplay";
import { SpotlightCard } from "@/components/motion/MotionPrimitives";
import { FORMAT_LABELS, LEVEL_LABELS } from "@/lib/constants";
import { getCourseCover } from "@/lib/courseImages";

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
  divisionSlug?: string;
  mentorName?: string | null;
}

export function CourseCard({ course }: { course: CourseCardData }) {
  const isUpcoming = course.status === "UPCOMING";
  const cover = getCourseCover({
    code: course.code,
    slug: course.slug,
    title: course.title,
    divisionSlug: course.divisionSlug,
  });

  return (
    <Link href={`/courses/${course.slug}`} className="block h-full">
      <SpotlightCard
        className="qca-accent-ring flex h-full flex-col p-0"
        spotlightColor={
          course.isFlagship
            ? "rgb(var(--qca-cyan) / 0.20)"
            : isUpcoming
            ? "rgb(var(--qca-violet) / 0.16)"
            : "rgb(var(--qca-blue) / 0.15)"
        }
      >
        {/* Visual Cover Thumbnail */}
        <div className="relative h-36 w-full overflow-hidden border-b border-line/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt={`${course.title} illustration`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
          <div className="absolute left-3.5 right-3.5 top-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {course.isFlagship && (
                <Badge tone="cyan" className="backdrop-blur-md">
                  <Sparkles className="h-3 w-3" />
                  Flagship
                </Badge>
              )}
              {isUpcoming ? (
                <Badge tone="violet" className="backdrop-blur-md">
                  Upcoming
                </Badge>
              ) : (
                <Badge tone="neutral" className="backdrop-blur-md">
                  {LEVEL_LABELS[course.level] ?? course.level}
                </Badge>
              )}
            </div>
            <span className="rounded bg-navy-950/75 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-ink-secondary backdrop-blur-md">
              {course.code}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold leading-snug text-ink transition group-hover:text-quantum-cyan">
            {course.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {course.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-secondary">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-quantum-cyan" />
              {course.durationLabel}
            </span>
            <span>{FORMAT_LABELS[course.format] ?? course.format}</span>
            {course.mentorName && <span className="text-ink-muted">· {course.mentorName}</span>}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
            <div>
              {isUpcoming ? (
                <span className="text-xs font-semibold text-quantum-violet">Join waitlist</span>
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
        </div>
      </SpotlightCard>
    </Link>
  );
}
