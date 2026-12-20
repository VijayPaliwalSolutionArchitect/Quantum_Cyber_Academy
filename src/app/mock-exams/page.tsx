import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { MockExamClient } from "@/components/exams/MockExamClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Exam-Board Alignment & Mock Exams",
  description: "Timed mini-mocks aligned across AQA, Edexcel, OCR, AP, IB, HSC/ATAR and CBSE topics.",
};

export default async function MockExamsPage() {
  const [exams, boardMaps] = await Promise.all([
    prisma.mockExam.findMany({ where: { isPublished: true } }),
    prisma.examBoardMap.findMany({ orderBy: [{ marketCode: "asc" }, { boardName: "asc" }] }),
  ]);

  return (
    <main className="qca-shell py-14 lg:py-20 space-y-14">
      <SectionHeading
        eyebrow="CUR-01 / CUR-02 · Assessment"
        title={
          <>
            Exam-Board Maps &amp; <span className="qca-gradient-text">Mock Exams.</span>
          </>
        }
        description="Check syllabus coverage across AQA, Edexcel, OCR, AP, IB, HSC, ATAR and CBSE — plus practice indicative timed mini-mocks."
      />

      {exams.map((ex) => (
        <MockExamClient
          key={ex.id}
          examId={ex.id}
          title={ex.title}
          boardName={ex.boardName}
          durationMins={ex.durationMins}
          questions={safeJsonParse(ex.questionsJson, [])}
        />
      ))}

      <section>
        <h2 className="mb-4 font-display text-2xl font-bold text-ink">Multi-Market Exam Board Alignment Map</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-navy-850/80">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-navy-800 uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Market</th>
                <th className="px-4 py-3">Board</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Topic</th>
                <th className="px-4 py-3">Coverage</th>
                <th className="px-4 py-3 text-right">Course</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {boardMaps.map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 font-mono text-ink-muted">{m.marketCode}</td>
                  <td className="px-4 py-3"><Badge tone="cyan">{m.boardName}</Badge></td>
                  <td className="px-4 py-3 font-semibold text-ink">{m.subjectName}</td>
                  <td className="px-4 py-3 text-ink-secondary">{m.topicCode}: {m.topicTitle}</td>
                  <td className="px-4 py-3 font-bold text-quantum-green">{m.coveragePct}%</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/courses/${m.courseSlug}`} className="text-quantum-cyan hover:underline">Open →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
