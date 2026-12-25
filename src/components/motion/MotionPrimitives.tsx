"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const QCA_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-quantum-cyan via-quantum-blue to-quantum-violet shadow-[0_0_12px_rgba(50,214,255,0.6)]"
    />
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: reduced ? 0.2 : 0.55, delay, ease: QCA_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: reduced ? 0 : stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduced ? 0.18 : 0.48, ease: QCA_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive cursor-tracking spotlight card with smooth hover elevation.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(50, 214, 255, 0.14)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.22, ease: QCA_EASE }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line/85 bg-[#0d192c]/85 p-6 backdrop-blur-md transition-colors duration-300 hover:border-quantum-cyan/45 hover:shadow-[0_22px_55px_rgba(0,0,0,0.48)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: active && !reduced
            ? `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`
            : "none",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Subtle 3D perspective tilt card for flagship divisions and hero showcases.
 * Respects prefers-reduced-motion and clamps rotation to ±4 degrees.
 */
export function TiltCard({
  children,
  className,
  spotlightColor = "rgba(50, 214, 255, 0.16)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 260, damping: 26 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 260, damping: 26 });
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: QCA_EASE }}
      className={cn("group relative will-change-transform", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: spot.active && !reduced
            ? `radial-gradient(380px circle at ${spot.x}px ${spot.y}px, ${spotlightColor}, transparent 65%)`
            : "none",
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.div>
  );
}

/**
 * Magnetic cursor attraction wrapper for primary CTAs (GPU transform only).
 */
export function MagneticButton({
  children,
  className,
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(Math.max(-10, Math.min(10, dx)));
    y.set(Math.max(-8, Math.min(8, dy)));
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={reduced ? undefined : { x: springX, y: springY }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      className={cn("inline-block will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Viewport-triggered rolling numeric counter for key metrics.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const reduced = useReducedMotion();
  const motionVal = useMotionValue(reduced ? value : 0);
  const springVal = useSpring(motionVal, { stiffness: 90, damping: 20 });
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (inView) {
      motionVal.set(value);
    }
  }, [inView, value, motionVal]);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    return springVal.on("change", (latest) => {
      setDisplay(Math.round(latest));
    });
  }, [springVal, reduced, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Scroll-linked gentle vertical parallax wrapper.
 */
export function ParallaxBand({
  children,
  className,
  offset = 24,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Smooth ambient aurora backdrop drift (compositor-only, aria-hidden).
 */
export function AuroraBackdrop({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [-24, 28, -24], y: [-12, 18, -12], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 top-0 h-[360px] w-[520px] rounded-full bg-quantum-cyan/10 blur-[100px] will-change-transform"
      />
      <motion.div
        animate={
          reduced
            ? undefined
            : { x: [20, -32, 20], y: [14, -18, 14], scale: [1.04, 0.96, 1.04] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 bottom-0 h-[380px] w-[540px] rounded-full bg-quantum-violet/12 blur-[110px] will-change-transform"
      />
    </div>
  );
}

/**
 * Seamless infinite horizontal ticker marquee (pauses on hover, static on reduced motion).
 */
export function KineticMarquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className={cn(
        "group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
    >
      <div className="qca-marquee-track flex w-max items-center gap-6 py-2.5 group-hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-line/75 bg-navy-850/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink-secondary backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-quantum-cyan shadow-[0_0_8px_rgba(50,214,255,0.8)]" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Animated GPU-composited progress bar fill (`scaleX`).
 */
export function AnimatedProgressBar({
  percent,
  colorClass = "bg-quantum-cyan",
  trackClass = "bg-navy-800",
  heightClass = "h-2",
  delay = 0,
}: {
  percent: number;
  colorClass?: string;
  trackClass?: string;
  heightClass?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, percent)) / 100;
  return (
    <div className={cn("w-full overflow-hidden rounded-full", trackClass, heightClass)}>
      <motion.div
        initial={reduced ? { scaleX: clamped } : { scaleX: 0 }}
        whileInView={{ scaleX: clamped }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: reduced ? 0 : 0.75, delay, ease: QCA_EASE }}
        className={cn("h-full w-full origin-left rounded-full will-change-transform", colorClass)}
      />
    </div>
  );
}

export function QuantumPulseBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-quantum-cyan/30 bg-quantum-cyan/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-quantum-cyan backdrop-blur-md",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-quantum-cyan opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-quantum-cyan" />
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      <p className="qca-eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
