import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { DiagnosticQuizClient } from "@/components/diagnostic/DiagnosticQuizClient";

export const metadata = {
  title: "Free Diagnostic Readiness Quiz",
  description:
    "Check your readiness across AI, Programming, Mathematics, Physics or Chemistry in 2 minutes — no email gate required.",
};

export default function DiagnosticPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="Free Discovery Lab"
        title={
          <>
            Find your exact{" "}
            <span className="qca-gradient-text">starting point.</span>
          </>
        }
        description="Choose a subject for a quick, genuinely useful readiness check. See your score, topic explanations and recommended learning path instantly — no forced sign-up."
        className="mb-12"
      />
      <DiagnosticQuizClient />
    </main>
  );
}
