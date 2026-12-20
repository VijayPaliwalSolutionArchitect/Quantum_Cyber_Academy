import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  subjectArea: z.enum(["AI", "PROGRAMMING", "MATHEMATICS", "PHYSICS", "CHEMISTRY"]),
  scorePct: z.number().int().min(0).max(100),
  levelLabel: z.string().min(1).max(40),
  weakAreas: z.array(z.string()).default([]),
  recommendedSlugs: z.array(z.string()).default([]),
  email: z.string().email().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid diagnostic payload." }, { status: 400 });
    }

    const rec = await prisma.diagnosticSubmission.create({
      data: {
        subjectArea: parsed.data.subjectArea,
        scorePct: parsed.data.scorePct,
        levelLabel: parsed.data.levelLabel,
        weakAreasJson: JSON.stringify(parsed.data.weakAreas),
        recommendedSlugsJson: JSON.stringify(parsed.data.recommendedSlugs),
        email: parsed.data.email || null,
      },
    });

    return NextResponse.json({ ok: true, id: rec.id }, { status: 201 });
  } catch (err) {
    console.error("Diagnostic POST error:", err);
    return NextResponse.json({ error: "Could not save result." }, { status: 500 });
  }
}
