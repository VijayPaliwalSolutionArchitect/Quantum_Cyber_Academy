import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { lintMarketingCopy } from "@/lib/adClaims";

const schema = z.object({
  copy: z.string().min(1).max(4000),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden — ADMIN required." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide marketing copy to lint." }, { status: 400 });
  }

  const result = lintMarketingCopy(parsed.data.copy);
  return NextResponse.json(result);
}
