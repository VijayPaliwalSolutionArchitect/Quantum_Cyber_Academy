"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="qca-shell py-24 text-center">
      <div className="mx-auto max-w-md qca-feature p-8">
        <AlertTriangle className="mx-auto h-10 w-10 text-quantum-amber" />
        <h1 className="mt-4 font-display text-2xl font-extrabold text-ink">
          Something drifted off course.
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          An unexpected error occurred while loading this page. You can retry safely below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Retry
          </Button>
          <Link href="/" className={buttonClasses("secondary", "md")}>
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
