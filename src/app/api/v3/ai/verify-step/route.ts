import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyMathStep } from "@/lib/mathVerify";

const schema = z.object({
  equation: z.string().min(1).max(200),
});

/**
 * Deterministic arithmetic step verification (AIX-09).
 * Uses a restricted recursive-descent parser — zero eval().
 */
export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide an equation string to verify." }, { status: 400 });
  }
  const result = verifyMathStep(parsed.data.equation);
  return NextResponse.json({ equation: parsed.data.equation, ...result });
}
