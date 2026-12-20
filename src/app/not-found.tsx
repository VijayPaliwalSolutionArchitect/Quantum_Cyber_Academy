import Link from "next/link";
import { Compass } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="qca-shell py-24 text-center">
      <div className="mx-auto max-w-md qca-feature p-8">
        <Compass className="mx-auto h-12 w-12 text-quantum-cyan" />
        <p className="qca-eyebrow mt-4">404 · Route Not Found</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-ink">
          This frontier isn&apos;t mapped yet.
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Try exploring the course catalogue or press <kbd className="rounded bg-navy-800 px-1.5 py-0.5 text-quantum-cyan">Ctrl+K</kbd> to search anywhere.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/courses" className={buttonClasses("primary", "md")}>
            Explore Courses
          </Link>
          <Link href="/" className={buttonClasses("secondary", "md")}>
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
