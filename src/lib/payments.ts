import type { CurrencyCode } from "./constants";
import { generateCode } from "./utils";

export interface ChargeRequest {
  orderNumber: string;
  amountMinor: number;
  currency: CurrencyCode;
  customerEmail: string;
  description: string;
}

export interface ChargeResult {
  success: boolean;
  provider: "MOCK" | "STRIPE";
  providerRef: string;
  rawPayload: Record<string, unknown>;
}

export interface PaymentProvider {
  charge(req: ChargeRequest): Promise<ChargeResult>;
}

/**
 * Local Sandbox / Demo Payment Provider.
 * Active when PAYMENT_PROVIDER="mock" (default in local development).
 */
class MockPaymentProvider implements PaymentProvider {
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    return {
      success: true,
      provider: "MOCK",
      providerRef: generateCode("MOCKTX"),
      rawPayload: {
        mode: "sandbox",
        orderNumber: req.orderNumber,
        amountMinor: req.amountMinor,
        currency: req.currency,
        processedAt: new Date().toISOString(),
      },
    };
  }
}

/**
 * Stripe Adapter Stub.
 * Activate in production by setting PAYMENT_PROVIDER="stripe" and STRIPE_SECRET_KEY.
 */
class StripePaymentProvider implements PaymentProvider {
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error("STRIPE_SECRET_KEY is not configured.");
    }
    // Production integration hook: create Stripe Checkout Session / PaymentIntent here
    return {
      success: true,
      provider: "STRIPE",
      providerRef: generateCode("PI"),
      rawPayload: { note: "Stripe adapter stub", orderNumber: req.orderNumber },
    };
  }
}

export function getPaymentProvider(): PaymentProvider {
  const mode = (process.env.PAYMENT_PROVIDER || "mock").toLowerCase();
  if (mode === "stripe" && process.env.STRIPE_SECRET_KEY) {
    return new StripePaymentProvider();
  }
  return new MockPaymentProvider();
}
