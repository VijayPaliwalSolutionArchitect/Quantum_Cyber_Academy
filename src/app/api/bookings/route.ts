import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getPaymentProvider } from "@/lib/payments";
import { generateCode, getPriceForCurrency } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

const schema = z.object({
  tuitionOfferingId: z.string().min(1),
  mentorId: z.string().min(1),
  startUtc: z.string().datetime(),
  studentTimezone: z.string().min(1),
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
  sessionType: z.enum(["ONE_TO_ONE", "GROUP"]).default("ONE_TO_ONE"),
  learningObjective: z.string().trim().min(5, "Please share a short learning objective.").max(1000),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in to confirm your booking." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid booking details." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const [offering, mentor] = await Promise.all([
      prisma.tuitionOffering.findUnique({ where: { id: d.tuitionOfferingId } }),
      prisma.mentorProfile.findUnique({ where: { id: d.mentorId } }),
    ]);

    if (!offering || !mentor) {
      return NextResponse.json({ error: "Selected offering or mentor not found." }, { status: 404 });
    }

    // Fail-closed minor safeguarding check: require verified GuardianLink AND active tutor SAFEGUARDING
    // training whenever the learner is a minor (even if no GuardianLink record exists yet) or has a GuardianLink.
    const isMinor = user.ageGroup === "AGE_10_13" || user.ageGroup === "AGE_14_17";
    const guardianLink = await prisma.guardianLink.findFirst({
      where: { minorUserId: user.id },
      orderBy: { createdAt: "desc" },
    });
    if (isMinor || guardianLink) {
      if (!guardianLink || guardianLink.status !== "VERIFIED" || !guardianLink.verifiedAt) {
        return NextResponse.json(
          { error: "Verified guardian consent is required before confirming live-tuition bookings." },
          { status: 403 }
        );
      }
      // Enforce tutor safeguarding training completion for minor bookings
      const safeguardingRecord = await prisma.tutorTrainingRecord.findUnique({
        where: { mentorId_moduleKey: { mentorId: mentor.id, moduleKey: "SAFEGUARDING" } },
      });
      const expired =
        safeguardingRecord?.expiresAt ? safeguardingRecord.expiresAt.getTime() < Date.now() : false;
      if (!safeguardingRecord || safeguardingRecord.status !== "COMPLETED" || expired) {
        return NextResponse.json(
          { error: "This tutor has not completed active safeguarding verification for minor sessions." },
          { status: 403 }
        );
      }
    }

    const startAtUtc = new Date(d.startUtc);
    const endAtUtc = new Date(startAtUtc.getTime() + offering.durationMins * 60 * 1000);
    if (startAtUtc.getTime() <= Date.now()) {
      return NextResponse.json({ error: "Please choose a future session slot." }, { status: 400 });
    }

    const currency = d.currency as CurrencyCode;
    const amountMinor = getPriceForCurrency(offering, currency);
    const orderNumber = generateCode("QCA");
    const bookingRef = generateCode("BKG");

    const charge = await getPaymentProvider().charge({
      orderNumber,
      amountMinor,
      currency,
      customerEmail: user.email,
      description: `Live Tuition: ${offering.title} with ${mentor.displayName}`,
    });

    if (!charge.success) {
      return NextResponse.json({ error: "Payment was declined." }, { status: 402 });
    }

    // Atomic conflict check + order + booking creation inside a single DB transaction
    const txResult = await prisma.$transaction(async (tx) => {
      const conflict = await tx.booking.findFirst({
        where: {
          mentorId: mentor.id,
          status: { in: ["PENDING_PAYMENT", "CONFIRMED"] },
          startAtUtc: { lt: endAtUtc },
          endAtUtc: { gt: startAtUtc },
        },
      });
      if (conflict) {
        return { conflict: true as const };
      }

      const order = await tx.order.create({
        data: {
          orderNumber,
          userId: user.id,
          currency,
          subtotal: amountMinor,
          total: amountMinor,
          status: "PAID",
          provider: charge.provider,
          paidAt: new Date(),
          items: {
            create: {
              itemType: "TUITION",
              title: `${offering.title} — ${mentor.displayName}`,
              unitPrice: amountMinor,
              quantity: 1,
              metaJson: JSON.stringify({ bookingRef, startUtc: startAtUtc.toISOString() }),
            },
          },
          transactions: {
            create: {
              provider: charge.provider,
              providerRef: charge.providerRef,
              amountMinor,
              currency,
              status: "SUCCEEDED",
              rawPayloadJson: JSON.stringify(charge.rawPayload),
            },
          },
        },
      });

      const booking = await tx.booking.create({
        data: {
          bookingRef,
          studentId: user.id,
          mentorId: mentor.id,
          tuitionOfferingId: offering.id,
          orderId: order.id,
          sessionType: d.sessionType,
          subjectLabel: offering.title,
          startAtUtc,
          endAtUtc,
          studentTimezone: d.studentTimezone,
          durationMins: offering.durationMins,
          learningObjective: d.learningObjective,
          status: "CONFIRMED",
          currency,
          amountMinor,
        },
      });

      return { conflict: false as const, order, booking };
    });

    if (txResult.conflict) {
      return NextResponse.json(
        { error: "That time slot was just reserved. Please pick another available time." },
        { status: 409 }
      );
    }
    const { order, booking } = txResult;

    await prisma.notification.createMany({
      data: [
        {
          userId: user.id,
          title: `Live session confirmed (${bookingRef})`,
          body: `${offering.title} with ${mentor.displayName} is scheduled. Download the .ics invite from your dashboard.`,
          linkUrl: "/dashboard",
        },
        {
          userId: mentor.userId,
          title: `New booking from ${user.fullName}`,
          body: `${offering.title} (${bookingRef}). Check your Tutor workspace to add a meeting link.`,
          linkUrl: "/tutor",
        },
      ],
    });

    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "BOOKING_CONFIRMED",
        entityType: "BOOKING",
        entityId: booking.id,
        details: JSON.stringify({ bookingRef, mentor: mentor.displayName, orderNumber }),
      },
    });

    return NextResponse.json({
      ok: true,
      booking: {
        id: booking.id,
        bookingRef: booking.bookingRef,
        startAtUtc: booking.startAtUtc.toISOString(),
        endAtUtc: booking.endAtUtc.toISOString(),
        mentorName: mentor.displayName,
        subjectLabel: booking.subjectLabel,
      },
      orderId: order.id,
      orderNumber: order.orderNumber,
    }, { status: 201 });
  } catch (err) {
    console.error("Booking POST error:", err);
    return NextResponse.json({ error: "Could not complete booking." }, { status: 500 });
  }
}
