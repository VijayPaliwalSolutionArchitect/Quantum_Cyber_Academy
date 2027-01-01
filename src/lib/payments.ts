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
 * Active ONLY outside production or when ALLOW_MOCK_PAYMENTS="true".
 */
class MockPaymentProvider implements PaymentProvider {
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    if (process.env.NODE_ENV === "production" && process.env.ALLOW_MOCK_PAYMENTS !== "true") {
      return {
        success: false,
        provider: "MOCK",
        providerRef: "",
        rawPayload: { error: "Mock payments are disabled in production." },
      };
    }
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
 * Stripe Adapter — Fail-Closed until real Stripe PaymentIntent API is wired.
 */
class StripePaymentProvider implements PaymentProvider {
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    if (!process.env.STRIPE_SECRET_KEY) {
      return {
        success: false,
        provider: "STRIPE",
        providerRef: "",
        rawPayload: { error: "STRIPE_SECRET_KEY is not configured." },
      };
    }
    // Fail closed: do NOT report success=true before live Stripe PaymentIntent capture is implemented.
    return {
      success: false,
      provider: "STRIPE",
      providerRef: "",
      rawPayload: {
        error: "Stripe live capture adapter is not yet implemented.",
        orderNumber: req.orderNumber,
      },
    };
  }
}

export function getPaymentProvider(): PaymentProvider {
  const mode = (process.env.PAYMENT_PROVIDER || "mock").toLowerCase();
  if (mode === "stripe") {
    return new StripePaymentProvider();
  }
  return new MockPaymentProvider();
}
