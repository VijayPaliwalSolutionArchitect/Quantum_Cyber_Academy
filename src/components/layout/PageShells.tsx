import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/MotionPrimitives";

export interface MajorPageShellProps {
  readonly eyebrow: string;
  readonly title: React.ReactNode;
  readonly description?: string;
  readonly badges?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * TIER 2 — Major Hub Page Shell
 * Enforces identical spacing, eyebrow/title scale, header divider, and theme tokens
 * across all major public and learner hub pages.
 */
export function MajorPageShell({
  eyebrow,
  title,
  description,
  badges,
  actions,
  children,
  className,
}: MajorPageShellProps) {
  return (
    <main className={cn("qca-shell py-12 lg:py-16", className)}>
      <Reveal className="mb-10 border-b border-line-subtle pb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="qca-eyebrow mb-3">{eyebrow}</p>
            {badges ? <div className="mb-3 flex flex-wrap items-center gap-2">{badges}</div> : null}
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
              {title}
            </h1>
            {description ? (
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div> : null}
        </div>
      </Reveal>
      {children}
    </main>
  );
}

export interface SubPageShellProps {
  readonly backHref: string;
  readonly backLabel: string;
  readonly eyebrow?: string;
  readonly title: React.ReactNode;
  readonly description?: string;
  readonly badges?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly narrow?: boolean;
  readonly children: React.ReactNode;
  readonly className?: string;
}

/**
 * TIER 3 — Internal Sub-Page Shell
 * Enforces identical back-breadcrumb, title hierarchy, reading measure, and border rhythm
 * across legal, forms, detail, account, and verification sub-pages.
 */
export function SubPageShell({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  badges,
  actions,
  narrow = false,
  children,
  className,
}: SubPageShellProps) {
  return (
    <main className={cn("qca-shell py-10 lg:py-14", className)}>
      <div className={narrow ? "mx-auto max-w-4xl" : "w-full"}>
        <Link
          href={backHref}
          className="mb-5 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition hover:text-quantum-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {backLabel}
        </Link>

        <Reveal className="mb-8 border-b border-line-subtle pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              {eyebrow ? <p className="qca-eyebrow mb-2.5">{eyebrow}</p> : null}
              {badges ? <div className="mb-3 flex flex-wrap items-center gap-2">{badges}</div> : null}
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                {title}
              </h1>
              {description ? (
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2.5">{actions}</div> : null}
          </div>
        </Reveal>

        {children}
      </div>
    </main>
  );
}

export interface AdminSectionShellProps {
  readonly eyebrow: string;
  readonly title: React.ReactNode;
  readonly description?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly badges?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly children: React.ReactNode;
}

/**
 * TIER 3 (Admin Studio) — Symmetrical Admin Console Wrapper
 * Aligns /admin, /admin/editor, /admin/international, and /admin/v3 to identical geometry.
 */
export function AdminSectionShell({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
  badges,
  actions,
  children,
}: AdminSectionShellProps) {
  return (
    <div className="mx-auto max-w-[1360px] space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {backHref && backLabel ? (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition hover:text-quantum-cyan"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {backLabel}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-subtle pb-5">
        <div className="max-w-3xl">
          <p className="qca-eyebrow mb-1.5">{eyebrow}</p>
          {badges ? <div className="mb-2 flex flex-wrap gap-2">{badges}</div> : null}
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{description}</p>
          ) : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
      {children}
    </div>
  );
}
