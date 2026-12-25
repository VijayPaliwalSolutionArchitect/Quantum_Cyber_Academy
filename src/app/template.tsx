"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { QCA_EASE } from "@/components/motion/MotionPrimitives";

/**
 * App Router page-transition wrapper (template.tsx mounts on each navigation).
 * Uses GPU-composited opacity + tiny translateY only (~220ms).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.12 : 0.24, ease: QCA_EASE }}
    >
      {children}
    </motion.div>
  );
}
