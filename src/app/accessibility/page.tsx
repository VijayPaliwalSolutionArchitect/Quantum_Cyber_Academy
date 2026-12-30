import React from "react";
import Link from "next/link";
import { Accessibility, CheckCircle2, Keyboard, Mail, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SubPageShell } from "@/components/layout/PageShells";

export const metadata = {
  title: "Accessibility Statement (WCAG 2.2 AA) | Quantum Cyber Academy",
  description:
    "Our target conformance statement for WCAG 2.2 AA, EAA/EN 301 549, UK Equality Act, and US Section 508/ADA.",
};

export default function AccessibilityPage() {
  return (
    <SubPageShell
      backHref="/"
      backLabel="Back to Homepage"
      eyebrow="Standards & Inclusion"
      narrow
      badges={
        <>
          <Badge tone="cyan">DSN-08 · LGL-07</Badge>
          <Badge tone="amber">Independent Assistive-Tech Audit Pending</Badge>
        </>
      }
      title="Accessibility Statement"
      description="Quantum Cyber Academy (operated by SHIVAM ITCS) is designed toward WCAG 2.2 Level AA, aligned with the EU European Accessibility Act (EAA / EN 301 549), UK Equality Act 2010, and US Section 508 / ADA expectations."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <section className="qca-card p-6">
          <div className="mb-3 flex items-center gap-2 text-ink">
            <Accessibility className="h-5 w-5 text-quantum-cyan" />
            <h2 className="font-display text-lg font-semibold">Themes &amp; Reader+ Modes</h2>
          </div>
          <ul className="space-y-2 text-sm text-ink-secondary">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              Symmetrical Dual Themes (Azure &amp; Amber) plus Warm Paper and High Contrast study modes.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              Global reduced-motion support across Framer Motion primitives and Three.js 3D hero.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              Status indicators and mastery bands pair color with text labels and percentages.
            </li>
          </ul>
        </section>

        <section className="qca-card p-6">
          <div className="mb-3 flex items-center gap-2 text-ink">
            <Keyboard className="h-5 w-5 text-quantum-violet" />
            <h2 className="font-display text-lg font-semibold">Keyboard &amp; Focus</h2>
          </div>
          <ul className="space-y-2 text-sm text-ink-secondary">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              Global command palette (
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">⌘K</kbd> /{" "}
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">Ctrl+K</kbd>).
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              LMS lesson shortcuts (
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">J</kbd> next,{" "}
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">K</kbd> prev,{" "}
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">M</kbd> complete,{" "}
              <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-xs">F</kbd> focus).
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-quantum-green" />
              Visible theme-synced focus rings with offset across all interactive controls.
            </li>
          </ul>
        </section>
      </div>

      <section className="mt-6 rounded-2xl border border-quantum-amber/35 bg-quantum-amber/10 p-6">
        <div className="mb-2 flex items-center gap-2 font-semibold text-quantum-amber">
          <ShieldCheck className="h-5 w-5" />
          Honest Conformance Status &amp; Known Gaps
        </div>
        <ul className="list-inside list-disc space-y-1.5 text-sm text-ink-secondary">
          <li>
            <strong className="text-ink">Math &amp; graphs:</strong> KaTeX formulas and SVG graphs
            are being extended with full MathML speech-rule explorer and automated data-table
            descriptions (DSN-06).
          </li>
          <li>
            <strong className="text-ink">Manual screen-reader audit:</strong> NVDA / VoiceOver
            end-to-end assessment certification and a formal Accessibility Conformance Report
            (ACR/VPAT) are scheduled before commercial EU/US school launches.
          </li>
          <li>
            <strong className="text-ink">Video captions:</strong> Human-reviewed caption QA (≥99%
            accuracy) is a mandatory pre-publish gate for recorded lessons.
          </li>
        </ul>
      </section>

      <section className="qca-card mt-6 p-6 text-sm text-ink-secondary">
        <div className="mb-2 flex items-center gap-2 font-semibold text-ink">
          <Mail className="h-4 w-4 text-quantum-cyan" />
          Request an Alternative Format or Report a Barrier
        </div>
        <p>
          Configure your personal preferences on the{" "}
          <Link href="/accommodations" className="text-quantum-cyan hover:underline">
            Accommodations page
          </Link>{" "}
          or reach our support team via the{" "}
          <Link href="/contact" className="text-quantum-cyan hover:underline">
            Contact page
          </Link>
          . We aim to acknowledge accessibility feedback within 3 working days.
        </p>
      </section>
    </SubPageShell>
  );
}
