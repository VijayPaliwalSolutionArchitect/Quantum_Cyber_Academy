import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const lessonId = req.nextUrl.searchParams.get("lessonId");
  const notes = await prisma.studyNote.findMany({
    where: { userId: user.id, ...(lessonId ? { lessonId } : {}) },
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ notes });
}

const createSchema = z.object({
  lessonId: z.string().min(1),
  content: z.string().trim().min(1).max(4000),
  isBookmark: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid note." }, { status: 400 });

  const note = await prisma.studyNote.create({
    data: {
      userId: user.id,
      lessonId: parsed.data.lessonId,
      content: parsed.data.content,
      isBookmark: Boolean(parsed.data.isBookmark),
    },
  });
  return NextResponse.json({ ok: true, note }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id." }, { status: 400 });
  await prisma.studyNote.deleteMany({ where: { id, userId: user.id } });
  return NextResponse.json({ ok: true });
}
