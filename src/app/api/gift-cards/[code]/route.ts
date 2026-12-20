import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const card = await prisma.giftCard.findUnique({ where: { code: code.toUpperCase() } });
  if (!card) return NextResponse.json({ error: "Gift card not found." }, { status: 404 });
  return NextResponse.json({ giftCard: card });
}
