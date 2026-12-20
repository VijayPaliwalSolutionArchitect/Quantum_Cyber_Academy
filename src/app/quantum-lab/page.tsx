import { SectionHeading } from "@/components/motion/MotionPrimitives";
import { QuantumLabClient } from "@/components/labs/QuantumLabClient";

export const metadata = {
  title: "Quantum Computing Simulator Lab (QC01)",
  description: "Interactive single-qubit superposition, gate operations and measurement probability simulator.",
};

export default function QuantumLabPage() {
  return (
    <main className="qca-shell py-14 lg:py-20">
      <SectionHeading
        eyebrow="QC01 · Quantum Literacy"
        title={
          <>
            Single-Qubit <span className="qca-gradient-text">Gate Simulator.</span>
          </>
        }
        description="Apply Hadamard (H), Pauli-X, Pauli-Z and Y gates to explore superposition and measurement probabilities — pure linear algebra in your browser."
        className="mb-10"
      />
      <QuantumLabClient />
    </main>
  );
}
