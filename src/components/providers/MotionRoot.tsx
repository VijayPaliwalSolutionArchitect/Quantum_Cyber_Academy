"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Global Framer Motion configuration honoring OS prefers-reduced-motion (DSN-03).
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
