/**
 * Pure single-qubit quantum state simulator for the brand-fit Quantum Computing Foundations lab (CUR-06).
 * Represents |ψ⟩ = α|0⟩ + β|1⟩ where α, β are real-valued amplitudes in this introductory simulator.
 */
export interface QubitState {
  alpha: number;
  beta: number;
}

export const KET_ZERO: QubitState = { alpha: 1, beta: 0 };
export const KET_ONE: QubitState = { alpha: 0, beta: 1 };

export function applyGate(state: QubitState, gate: "H" | "X" | "Z" | "Y"): QubitState {
  const invSqrt2 = 1 / Math.SQRT2;
  switch (gate) {
    case "H": // Hadamard
      return {
        alpha: (state.alpha + state.beta) * invSqrt2,
        beta: (state.alpha - state.beta) * invSqrt2,
      };
    case "X": // Pauli-X (NOT)
      return { alpha: state.beta, beta: state.alpha };
    case "Z": // Pauli-Z (Phase flip)
      return { alpha: state.alpha, beta: -state.beta };
    case "Y": // Real-projected sign flip for visual demo
      return { alpha: -state.beta, beta: state.alpha };
  }
}

export function probabilities(state: QubitState): { p0: number; p1: number } {
  const p0 = Math.max(0, Math.min(1, state.alpha * state.alpha));
  const p1 = Math.max(0, Math.min(1, state.beta * state.beta));
  return { p0, p1 };
}

export function simulateMeasurements(state: QubitState, shots = 256): { zeros: number; ones: number } {
  const { p0 } = probabilities(state);
  let zeros = 0;
  for (let i = 0; i < shots; i++) {
    if (Math.random() < p0) zeros++;
  }
  return { zeros, ones: shots - zeros };
}
