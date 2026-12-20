import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getPaymentProvider } from "@/lib/payments";
import { generateCode, getPriceForCurrency } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

const schema = z.object({
  courseId: z.string().min(1),
  currency: z.enum(["GBP", "USD", "AUD", "INR"]).default("GBP"),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in to enrol." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid checkout request." }, { status: 400 });
    }

    const course = await prisma.course.findUnique({ where: { id: parsed.data.courseId } });
    if (!course || course.status !== "PUBLISHED") {
      return NextResponse.json({ error: "Course is not currently open for enrolment." }, { status: 404 });
    }

    const already = await prisma.enrolment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
    });
    if (already && already.status === "ACTIVE") {
      return NextResponse.json({
        ok: true,
        alreadyEnrolled: true,
        courseSlug: course.slug,
      });
    }

    const currency = parsed.data.currency as CurrencyCode;
    const amountMinor = getPriceForCurrency(course, currency);
    const orderNumber = generateCode("QCA");

    const provider = getPaymentProvider();
    const charge = await provider.charge({
      orderNumber,
      amountMinor,
      currency,
      customerEmail: user.email,
      description: `Enrolment: ${course.title}`,
    });

    if (!charge.success) {
      return NextResponse.json({ error: "Payment was declined." }, { status: 402 });
    }

    const order = await prisma.order.create({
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
            itemType: "COURSE",
            courseId: course.id,
            title: course.title,
            unitPrice: amountMinor,
            quantity: 1,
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

    await prisma.enrolment.upsert({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
      update: { status: "ACTIVE", orderId: order.id },
      create: {
        userId: user.id,
        courseId: course.id,
        orderId: order.id,
        status: "ACTIVE",
      },
    });

    await prisma.notification.create({
      data: {
        userId: user.id,
        title: `Enrolled in ${course.title}`,
        body: `Order ${order.orderNumber} confirmed. Start learning whenever you're ready!`,
        linkUrl: `/learn/${course.slug}`,
      },
    });

    await prisma.auditLog.create({
      data: {
        actorId: user.id,
        action: "COURSE_PURCHASED",
        entityType: "ORDER",
        entityId: order.id,
        details: JSON.stringify({ orderNumber, courseSlug: course.slug, currency, amountMinor }),
      },
    });

    return NextResponse.json({
      ok: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
      courseSlug: course.slug,
    }, { status: 201 });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}
