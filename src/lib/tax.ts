/**
 * Country-Aware Tax Determination Engine (PAY-03).
 *
 * IMPORTANT: Rates and exemption logic are indicative engineering defaults only.
 * Qualified tax/VAT counsel MUST approve each market rule before live billing.
 * In particular, UK education-exemption VAT treatment on live tuition is flagged as a
 * blocking opinion gate (`opinionGateRequired: true`).
 */
export interface TaxCalculationInput {
  marketCode: "GB" | "US" | "AU" | "IN" | "EU";
  productType: "RECORDED_COURSE" | "LIVE_TUITION" | "B2B";
  subtotalMinor: number;
  currency: string;
}

export interface TaxCalculationResult {
  marketCode: string;
  regime: string;
  taxRatePct: number;
  taxMinor: number;
  totalMinor: number;
  invoiceNote: string;
  opinionGateRequired: boolean;
}

export function calculateTax(input: TaxCalculationInput): TaxCalculationResult {
  const { marketCode, productType, subtotalMinor } = input;
  let regime = "STANDARD";
  let taxRatePct = 0;
  let invoiceNote = "";
  let opinionGateRequired = false;

  switch (marketCode) {
    case "GB":
      regime = "UK_VAT";
      if (productType === "LIVE_TUITION") {
        // Flagged blocking dependency: UK private tuition VAT exemption requires counsel opinion
        taxRatePct = 0;
        opinionGateRequired = true;
        invoiceNote =
          "Indicative 0% pending specialist UK VAT education-exemption opinion before live charging.";
      } else {
        taxRatePct = 20;
        invoiceNote = "Indicative UK VAT (20%). Confirm VAT registration threshold & treatment prior to launch.";
      }
      break;
    case "AU":
      regime = "AU_GST";
      taxRatePct = 10;
      invoiceNote =
        "Indicative AU GST (10%) — ATO covers imported digital courses and live webinars.";
      break;
    case "IN":
      regime = "IN_GST";
      taxRatePct = 18;
      invoiceNote = "Indicative India GST (18%) on edtech/online educational services.";
      break;
    case "US":
      regime = "US_SALES_TAX";
      taxRatePct = 0;
      opinionGateRequired = true;
      invoiceNote =
        "State-level sales tax varies by buyer ZIP/nexus — plug in Stripe Tax / Avalara before live US billing.";
      break;
    case "EU":
      regime = "EU_VAT_OSS";
      taxRatePct = productType === "RECORDED_COURSE" ? 21 : 0;
      opinionGateRequired = true;
      invoiceNote = "Indicative EU VAT OSS placeholder; member-state rate applies on B2C digital services.";
      break;
  }

  const taxMinor = Math.round((subtotalMinor * taxRatePct) / 100);
  return {
    marketCode,
    regime,
    taxRatePct,
    taxMinor,
    totalMinor: subtotalMinor + taxMinor,
    invoiceNote,
    opinionGateRequired,
  };
}
