"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface NodeChip {
  label: string;
  sub: string;
  color: string;
  pos: string;
  delay: number;
}

const CHIPS: NodeChip[] = [
  {
    label: "ARTIFICIAL INTELLIGENCE",
    sub: "LLMs · RAG · Agents",
    color: "border-quantum-cyan/50 text-quantum-cyan shadow-[0_0_24px_rgba(50,214,255,0.2)]",
    pos: "top-6 left-4 sm:top-9 sm:left-6",
    delay: 0.2,
  },
  {
    label: "PHYSICS",
    sub: "Mechanics → Quantum",
    color: "border-sky-400/50 text-sky-300 shadow-[0_0_24px_rgba(0,127,255,0.2)]",
    pos: "top-24 right-3 sm:top-28 sm:right-5",
    delay: 0.35,
  },
  {
    label: "MATHEMATICS",
    sub: "Algebra → Calculus",
    color: "border-quantum-green/50 text-quantum-green shadow-[0_0_24px_rgba(66,214,170,0.18)]",
    pos: "bottom-20 left-3 sm:bottom-24 sm:left-6",
    delay: 0.5,
  },
  {
    label: "CONSCIOUSNESS",
    sub: "Logic & Inquiry",
    color: "border-quantum-violet/50 text-violet-300 shadow-[0_0_24px_rgba(139,124,255,0.2)]",
    pos: "bottom-6 right-4 sm:bottom-8 sm:right-6",
    delay: 0.65,
  },
];

export function QuantumHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const isReduced = Boolean(mq?.matches);
    setReducedMotion(isReduced);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isLowPower = window.innerWidth < 640;
    const particleCount = isReduced ? 16 : isLowPower ? 22 : 42;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let tabHidden = document.hidden;
    const ripples: Array<{ x: number; y: number; r: number; alpha: number }> = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onVisibility = () => {
      tabHidden = document.hidden;
      if (!tabHidden && !isReduced) {
        rafId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (e: MouseEvent) => {
      if (isReduced) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };
    canvas.addEventListener("mousemove", onMove);

    const onClick = (e: MouseEvent) => {
      if (isReduced) return;
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 12,
        alpha: 0.72,
      });
    };
    canvas.addEventListener("click", onClick);

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      angle: (i / particleCount) * Math.PI * 2,
      radiusX: 70 + (i % 5) * 34,
      radiusY: 28 + (i % 5) * 18,
      tilt: ((i % 3) - 1) * 0.58 + 0.25,
      speed: (0.002 + (i % 7) * 0.00055) * (i % 2 === 0 ? 1 : -1),
      size: 1.4 + (i % 3) * 0.9,
      hue: i % 3 === 0 ? "#32D6FF" : i % 3 === 1 ? "#8B7CFF" : "#007FFF",
    }));

    const render = (t: number) => {
      if (tabHidden) return;
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5 + (pointerX - 0.5) * 18;
      const cy = height * 0.5 + (pointerY - 0.5) * 14;

      const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.44);
      coreGlow.addColorStop(0, "rgba(100, 230, 255, 0.38)");
      coreGlow.addColorStop(0.28, "rgba(0, 127, 255, 0.22)");
      coreGlow.addColorStop(0.62, "rgba(139, 124, 255, 0.08)");
      coreGlow.addColorStop(1, "rgba(7, 17, 31, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      const rings = [
        { rx: Math.min(width * 0.37, 195), ry: Math.min(height * 0.14, 72), rot: -0.46, color: "rgba(50,214,255,0.28)" },
        { rx: Math.min(width * 0.40, 210), ry: Math.min(height * 0.16, 82), rot: 0.94, color: "rgba(139,124,255,0.26)" },
        { rx: Math.min(width * 0.31, 162), ry: Math.min(height * 0.28, 128), rot: 0.18 + (isReduced ? 0 : t * 0.00008), color: "rgba(0,127,255,0.22)" },
      ];
      rings.forEach((r) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(r.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.restore();
      });

      const scale = Math.min(width, height) / 430;
      const pts = particles.map((p) => {
        const a = p.angle + (isReduced ? 0 : t * p.speed * 0.22);
        const x0 = Math.cos(a) * p.radiusX * scale;
        const y0 = Math.sin(a) * p.radiusY * scale;
        const cosT = Math.cos(p.tilt);
        const sinT = Math.sin(p.tilt);
        return {
          x: cx + x0 * cosT - y0 * sinT,
          y: cy + x0 * sinT + y0 * cosT,
          size: p.size,
          hue: p.hue,
        };
      });

      if (!isLowPower) {
        ctx.lineWidth = 0.6;
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x;
            const dy = pts[i].y - pts[j].y;
            const d = Math.hypot(dx, dy);
            if (d < 58) {
              ctx.strokeStyle = `rgba(102, 223, 255, ${(1 - d / 58) * 0.22})`;
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.stroke();
            }
          }
        }
      }

      pts.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.hue;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Click-triggered quantum wave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.alpha *= 0.955;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(50, 214, 255, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(i, 1);
      }

      if (!isReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[380px] w-full overflow-hidden rounded-[30px] border border-line-strong/70 bg-[radial-gradient(circle_at_50%_45%,rgba(23,82,123,0.42),rgba(13,25,44,0.92)_62%,#07111f_100%)] shadow-[0_30px_90px_rgba(0,0,0,0.6)] sm:h-[460px]"
    >
      <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full cursor-pointer" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/10 bg-[#050c17]/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-ink-muted backdrop-blur-md">
        Interactive · move or click to pulse
      </span>

      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={reducedMotion ? {} : { scale: [1, 1.06, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-32 w-32 rounded-full bg-[radial-gradient(circle_at_35%_30%,#e2fcff_0%,#2fd0ff_22%,#1f58b8_55%,#0e1934_82%)] shadow-[0_0_80px_rgba(50,214,255,0.52),inset_0_0_24px_rgba(255,255,255,0.35)] sm:h-40 sm:w-40"
        >
          <div className="absolute inset-2 rounded-full border border-white/20" />
          <div className="absolute inset-0 grid place-items-center font-display text-xs font-extrabold tracking-[0.26em] text-white/90 drop-shadow">
            Q · C · A
          </div>
        </motion.div>
      </div>

      {CHIPS.map((chip, idx) => (
        <motion.div
          key={chip.label}
          initial={{ opacity: 0, y: 14 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, idx % 2 === 0 ? -6 : 6, 0] }
          }
          transition={{
            opacity: { duration: 0.5, delay: chip.delay },
            y: { duration: 4.5 + idx * 0.6, repeat: Infinity, ease: "easeInOut", delay: chip.delay },
          }}
          className={`pointer-events-none absolute z-10 rounded-2xl border bg-[#091526]/85 px-3.5 py-2 backdrop-blur-xl ${chip.color} ${chip.pos}`}
        >
          <p className="text-[10px] font-extrabold tracking-[0.14em]">{chip.label}</p>
          <p className="mt-0.5 text-[10px] font-medium text-ink-secondary">{chip.sub}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
