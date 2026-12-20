import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { calculateTax } from "@/lib/tax";

const schema = z.object({
  marketCode: z.enum(["GB", "US", "AU", "IN", "EU"]),
  productType: z.enum(["RECORDED_COURSE", "LIVE_TUITION", "B2B"]),
  subtotalMinor: z.number().int().min(0),
  currency: z.string().default("GBP"),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid tax request." }, { status: 400 });
  return NextResponse.json(calculateTax(parsed.data));
}
