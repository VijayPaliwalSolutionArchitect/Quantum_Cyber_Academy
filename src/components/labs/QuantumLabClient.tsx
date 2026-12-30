"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Atom, RotateCcw, Sparkles } from "lucide-react";
import {
  KET_ONE,
  KET_ZERO,
  applyGate,
  probabilities,
  simulateMeasurements,
  type QubitState,
} from "@/lib/quantum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

export function QuantumLabClient() {
  const [state, setState] = useState<QubitState>(KET_ZERO);
  const [history, setHistory] = useState<string[]>(["|0⟩"]);
  const [shots, setShots] = useState<{ zeros: number; ones: number } | null>(null);

  const { p0, p1 } = probabilities(state);

  const runGate = (g: "H" | "X" | "Z" | "Y") => {
    setState((prev) => applyGate(prev, g));
    setHistory((prev) => [...prev, g]);
    setShots(null);
  };

  const reset = (init: "0" | "1") => {
    setState(init === "0" ? KET_ZERO : KET_ONE);
    setHistory([init === "0" ? "|0⟩" : "|1⟩"]);
    setShots(null);
  };

  return (
    <div className="qca-feature grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-6">
        <Badge tone="cyan"><Atom className="h-3.5 w-3.5" /> Pure Browser State Simulator</Badge>
        <div className="rounded-2xl border border-line bg-navy-900/75 p-5 font-mono text-sm">
          <p className="text-[11px] uppercase tracking-wider text-ink-faint">Current Qubit State</p>
          <motion.p
            key={`${state.alpha.toFixed(3)}-${state.beta.toFixed(3)}`}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: QCA_EASE }}
            className="mt-2 text-lg text-ink"
          >
            |ψ⟩ = <span className="text-quantum-cyan">{state.alpha.toFixed(3)}</span>|0⟩ +{" "}
            <span className="text-quantum-violet">({state.beta.toFixed(3)})</span>|1⟩
          </motion.p>
          <p className="mt-2 text-[11px] text-ink-faint">
            Circuit trace: {history.join(" → ")}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {(["H", "X", "Z", "Y"] as const).map((g) => (
            <motion.div key={g} whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}>
              <Button variant="primary" size="md" onClick={() => runGate(g)}>
                Apply {g} Gate
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => reset("0")}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset |0⟩
          </Button>
          <Button variant="secondary" size="sm" onClick={() => reset("1")}>
            Reset |1⟩
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShots(simulateMeasurements(state, 256))}>
            <Sparkles className="h-3.5 w-3.5" /> Measure 256 Shots
          </Button>
        </div>

        <p className="text-xs leading-relaxed text-ink-muted">
          Honest scope note: Introductory real-amplitude single-qubit literacy lab (no complex phase
          ellipsoid or multi-qubit entanglement yet). Pair with upcoming <strong>QC01</strong>.
        </p>
      </div>

      <div className="space-y-5 lg:col-span-6">
        <div className="rounded-2xl border border-line bg-navy-950 p-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-ink-muted">
            Theoretical Measurement Probabilities
          </p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-quantum-cyan">P(|0⟩) = |α|²</span>
                <span className="tabular-nums text-ink">{(p0 * 100).toFixed(1)}%</span>
              </div>
              <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-navy-850">
                <motion.div
                  animate={{ scaleX: Math.max(0, Math.min(1, p0)) }}
                  transition={{ duration: 0.4, ease: QCA_EASE }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-quantum-blue to-quantum-cyan will-change-transform"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono">
                <span className="text-quantum-violet">P(|1⟩) = |β|²</span>
                <span className="tabular-nums text-ink">{(p1 * 100).toFixed(1)}%</span>
              </div>
              <div className="mt-1.5 h-4 overflow-hidden rounded-full bg-navy-850">
                <motion.div
                  animate={{ scaleX: Math.max(0, Math.min(1, p1)) }}
                  transition={{ duration: 0.4, ease: QCA_EASE }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-quantum-violet will-change-transform"
                />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {shots && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: QCA_EASE }}
                className="mt-6 border-t border-line/70 pt-5"
              >
                <p className="mb-2 text-xs font-bold text-quantum-green">
                  Simulated 256-Shot Histogram
                </p>
                <div className="grid grid-cols-2 gap-3 text-center font-mono text-sm">
                  <div className="rounded-xl border border-quantum-cyan/30 bg-quantum-cyan/10 p-3">
                    <p className="text-2xl font-extrabold tabular-nums text-quantum-cyan">{shots.zeros}</p>
                    <p className="text-[11px] text-ink-muted">observed |0⟩</p>
                  </div>
                  <div className="rounded-xl border border-quantum-violet/30 bg-quantum-violet/10 p-3">
                    <p className="text-2xl font-extrabold tabular-nums text-quantum-violet">{shots.ones}</p>
                    <p className="text-[11px] text-ink-muted">observed |1⟩</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
