import type { CurrencyCode } from "./constants";
import { getQcaRuntimeSecret } from "./settings-vault";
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
 * Stripe PaymentIntent Adapter — uses live Stripe REST API with vault-backed secret key.
 */
class StripePaymentProvider implements PaymentProvider {
  async charge(req: ChargeRequest): Promise<ChargeResult> {
    const secretKey = getQcaRuntimeSecret("STRIPE_SECRET_KEY");
    if (!secretKey) {
      return {
        success: false,
        provider: "STRIPE",
        providerRef: "",
        rawPayload: { error: "STRIPE_SECRET_KEY is not configured." },
      };
    }

    const params = new URLSearchParams({
      amount: String(req.amountMinor),
      currency: req.currency.toLowerCase(),
      description: req.description,
      receipt_email: req.customerEmail,
      "metadata[orderNumber]": req.orderNumber,
      "automatic_payment_methods[enabled]": "true",
    });

    const resp = await fetch("https://api.stripe.com/v1/payment_intents", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });
    const data = (await resp.json().catch(() => ({}))) as {
      id?: string;
      status?: string;
      client_secret?: string;
      error?: { message?: string };
    };
    if (!resp.ok || !data.id) {
      return {
        success: false,
        provider: "STRIPE",
        providerRef: "",
        rawPayload: { error: data.error?.message ?? `Stripe HTTP ${resp.status}` },
      };
    }

    // Do NOT treat an uncaptured PaymentIntent as already succeeded; webhook confirms capture.
    return {
      success: data.status === "succeeded",
      provider: "STRIPE",
      providerRef: data.id,
      rawPayload: {
        id: data.id,
        status: data.status ?? "requires_payment_method",
        clientSecret: data.client_secret ?? null,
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
