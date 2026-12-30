import React, { Suspense } from "react";
import { AdminDrawerShell } from "@/components/admin/AdminDrawerShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="qca-shell py-12 text-xs text-ink-muted">Loading Admin Studio…</div>
      }
    >
      <AdminDrawerShell>{children}</AdminDrawerShell>
    </Suspense>
  );
}
