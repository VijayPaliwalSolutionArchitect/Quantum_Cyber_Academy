"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { formatMoney, getPriceForCurrency } from "@/lib/utils";
import type { CurrencyCode } from "@/lib/constants";

export function PriceDisplay({
  priceGbp,
  priceUsd,
  priceAud,
  overrideCurrency,
  className,
}: {
  priceGbp: number;
  priceUsd: number;
  priceAud: number;
  overrideCurrency?: CurrencyCode;
  className?: string;
}) {
  const { currency } = usePreferences();
  const active = overrideCurrency ?? currency;
  const amount = getPriceForCurrency({ priceGbp, priceUsd, priceAud }, active);
  return <span className={className}>{formatMoney(amount, active)}</span>;
}
