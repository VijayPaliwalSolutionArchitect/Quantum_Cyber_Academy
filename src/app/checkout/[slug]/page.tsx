import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Checkout",
};

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, user] = await Promise.all([
    prisma.course.findUnique({ where: { slug } }),
    getCurrentUser(),
  ]);

  if (!course || course.status !== "PUBLISHED") notFound();

  const existing = user
    ? await prisma.enrolment.findUnique({
        where: { userId_courseId: { userId: user.id, courseId: course.id } },
      })
    : null;

  return (
    <main className="qca-shell py-14 lg:py-20">
      <CheckoutClient
        course={{
          id: course.id,
          slug: course.slug,
          code: course.code,
          title: course.title,
          subtitle: course.subtitle,
          priceGbp: course.priceGbp,
          priceUsd: course.priceUsd,
          priceAud: course.priceAud,
          durationLabel: course.durationLabel,
        }}
        isLoggedIn={Boolean(user)}
        alreadyEnrolled={existing?.status === "ACTIVE"}
        userEmail={user?.email}
      />
    </main>
  );
}
