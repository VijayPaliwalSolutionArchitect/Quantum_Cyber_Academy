import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { BookingFlowClient } from "@/components/booking/BookingFlowClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Book a Live Mentoring Session",
  description:
    "Choose a subject, mentor and timezone-converted slot for one-to-one or small-group live tuition.",
};

export default async function BookSessionPage({
  searchParams,
}: {
  searchParams: Promise<{ offering?: string }>;
}) {
  const sp = await searchParams;
  const [offerings, mentors, user] = await Promise.all([
    prisma.tuitionOffering.findMany({
      where: { isPublished: true },
      orderBy: [{ isFeatured: "desc" }, { sortOrder: "asc" }],
    }),
    prisma.mentorProfile.findMany({
      where: { isPublic: true },
      orderBy: { sortOrder: "asc" },
    }),
    getCurrentUser(),
  ]);

  const initialOffering = sp.offering
    ? offerings.find((o) => o.slug === sp.offering)?.id
    : undefined;

  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Live Session Booking"
        title={
          <>
            Book your <span className="qca-gradient-text">live mentor slot.</span>
          </>
        }
        description="Discover subjects and open times in your local timezone first — sign in only at checkout."
        className="mb-10"
      />
      <BookingFlowClient
        offerings={offerings.map((o) => ({
          id: o.id,
          slug: o.slug,
          title: o.title,
          subtitle: o.subtitle,
          deliveryFormat: o.deliveryFormat,
          durationMins: o.durationMins,
          priceGbp: o.priceGbp,
          priceUsd: o.priceUsd,
          priceAud: o.priceAud,
          defaultMentorId: o.mentorId,
        }))}
        mentors={mentors.map((m) => ({
          id: m.id,
          displayName: m.displayName,
          title: m.title,
          initials: m.initials,
          accentGradient: m.accentGradient,
        }))}
        isLoggedIn={Boolean(user)}
        initialOfferingId={initialOffering}
      />
    </main>
  );
}
