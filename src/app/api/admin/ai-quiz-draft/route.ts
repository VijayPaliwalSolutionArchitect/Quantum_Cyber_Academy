import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, hasRole } from "@/lib/auth";
import { draftQuizFromLesson } from "@/lib/socratic";

const schema = z.object({
  title: z.string().min(2),
  contentMd: z.string().min(10),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || !hasRole(user.role, ["ADMIN", "TUTOR"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Provide lesson title and notes." }, { status: 400 });

  const drafts = draftQuizFromLesson(parsed.data.title, parsed.data.contentMd);
  return NextResponse.json({
    ok: true,
    humanReviewRequired: true,
    drafts,
  });
}
