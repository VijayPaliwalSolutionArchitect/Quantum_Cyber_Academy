import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Calendar } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatMoney } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { PrintButton } from "@/components/ui/PrintButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Order Receipt",
};

export default async function OrderReceiptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { course: true } },
      transactions: true,
    },
  });

  if (!order) notFound();
  if (order.userId !== user.id && user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const courseItem = order.items.find((i) => i.course);
  const booking = await prisma.booking.findFirst({ where: { orderId: order.id } });

  return (
    <main className="qca-shell max-w-2xl py-14 lg:py-20">
      <div className="qca-feature p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
          <div>
            <Badge tone="green" className="mb-2">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {order.status} · {order.provider}
            </Badge>
            <h1 className="font-display text-2xl font-extrabold text-ink">
              Order Receipt
            </h1>
            <p className="mt-1 font-mono text-xs text-quantum-cyan">{order.orderNumber}</p>
          </div>
          <PrintButton />
        </div>

        <div className="mt-6 space-y-3 text-sm">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl border border-line/70 bg-navy-900/60 px-4 py-3">
              <div>
                <p className="font-semibold text-ink">{item.title}</p>
                <p className="text-[11px] uppercase tracking-wider text-ink-faint">{item.itemType}</p>
              </div>
              <span className="font-display font-bold text-ink">
                {formatMoney(item.unitPrice, order.currency as CurrencyCode)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm font-semibold text-ink-muted">Total Paid</span>
          <span className="font-display text-2xl font-extrabold text-quantum-cyan">
            {formatMoney(order.total, order.currency as CurrencyCode)}
          </span>
        </div>

        <p className="mt-4 text-xs text-ink-faint">
          Transaction ref: {order.transactions[0]?.providerRef ?? "N/A"} · Date:{" "}
          {order.createdAt.toISOString().slice(0, 16).replace("T", " ")} UTC
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {courseItem?.course && (
            <Link href={`/learn/${courseItem.course.slug}`} className={buttonClasses("primary", "md")}>
              Start Learning Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {booking && (
            <a href={`/api/bookings/${booking.id}/ics`} className={buttonClasses("primary", "md")}>
              <Calendar className="h-4 w-4" />
              Download .ics Invite
            </a>
          )}
          <Link href="/dashboard" className={buttonClasses("secondary", "md")}>
            Go to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
