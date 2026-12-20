import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CURRENCIES, type CurrencyCode } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function safeJsonParse<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function formatMoney(amountMinor: number, currency: CurrencyCode = "GBP"): string {
  if (amountMinor <= 0) return "Free";
  const cfg = CURRENCIES[currency] ?? CURRENCIES.GBP;
  return new Intl.NumberFormat(cfg.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: amountMinor % 100 === 0 ? 0 : 2,
  }).format(amountMinor / 100);
}

export function getPriceForCurrency(
  item: { priceGbp: number; priceUsd: number; priceAud: number },
  currency: CurrencyCode
): number {
  if (currency === "USD") return item.priceUsd;
  if (currency === "AUD") return item.priceAud;
  if (currency === "INR") return Math.round(item.priceGbp * 106 / 100) * 100; // Indicative draft conversion
  return item.priceGbp;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDateInTz(
  date: Date | string,
  timeZone: string,
  options?: Intl.DateTimeFormatOptions
): string {
  const d = typeof date === "string" ? new Date(date) : date;
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      ...options,
    }).format(d);
  } catch {
    return d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
  }
}

export function generateCode(prefix: string): string {
  const rand = Math.random().toString(36).substring(2, 8).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}
