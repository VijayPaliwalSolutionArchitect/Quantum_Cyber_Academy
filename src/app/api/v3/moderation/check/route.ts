import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { detectCrisis, scanForUnsafeContact } from "@/lib/crisis";

const schema = z.object({
  text: z.string().min(1).max(2000),
  marketCode: z.string().default("GB"),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Provide text to inspect." }, { status: 400 });

  const crisis = detectCrisis(parsed.data.text, parsed.data.marketCode);
  const contact = scanForUnsafeContact(parsed.data.text);

  return NextResponse.json({ crisis, contact });
}
