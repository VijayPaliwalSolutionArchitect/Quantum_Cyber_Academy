import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { LabsClient } from "@/components/labs/LabsClient";

export const metadata = {
  title: "Interactive STEM & AI Discovery Labs",
  description:
    "Experiment with interactive Maths/Physics graphing, read-only SQL queries, HTML/JS code and Python WASM notebooks directly in your browser.",
};

export default function LabsPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="Interactive Discovery Labs"
        title={
          <>
            Explore by <span className="qca-gradient-text">experimenting.</span>
          </>
        }
        description="Zero server setup required — plot functions and kinematics, query sample academy SQL tables, or run sandboxed code straight in your browser."
        className="mb-10"
      />
      <LabsClient />
    </main>
  );
}
