"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import { usePreferences } from "@/components/providers/PreferencesProvider";

interface NodeChip {
  label: string;
  sub: string;
  colorClass: string;
  pos: string;
  delay: number;
}

const CHIPS: NodeChip[] = [
  {
    label: "ARTIFICIAL INTELLIGENCE",
    sub: "LLMs · RAG · Agents",
    colorClass: "border-quantum-cyan/50 text-quantum-cyan shadow-[0_0_24px_rgb(var(--qca-cyan)/0.22)]",
    pos: "top-6 left-4 sm:top-8 sm:left-6",
    delay: 0.2,
  },
  {
    label: "QUANTUM & PHYSICS",
    sub: "Mechanics → Qubits",
    colorClass: "border-quantum-blue/50 text-quantum-blue shadow-[0_0_24px_rgb(var(--qca-blue)/0.22)]",
    pos: "top-24 right-3 sm:top-28 sm:right-5",
    delay: 0.35,
  },
  {
    label: "MATHEMATICS",
    sub: "Algebra → Calculus",
    colorClass: "border-quantum-green/50 text-quantum-green shadow-[0_0_24px_rgb(var(--qca-green)/0.22)]",
    pos: "bottom-20 left-3 sm:bottom-24 sm:left-6",
    delay: 0.5,
  },
  {
    label: "CONSCIOUSNESS",
    sub: "Logic & Inquiry",
    colorClass: "border-quantum-violet/50 text-quantum-violet shadow-[0_0_24px_rgb(var(--qca-violet)/0.22)]",
    pos: "bottom-6 right-4 sm:bottom-8 sm:right-6",
    delay: 0.65,
  },
];

const PALETTES = {
  azure: {
    core: 0x32d6ff,
    wire: 0x8b7cff,
    ring1: 0x32d6ff,
    ring2: 0x007fff,
    ring3: 0x8b7cff,
    light1: 0x32d6ff,
    light2: 0x8b7cff,
    light3: 0x007fff,
    particles: [0x32d6ff, 0x007fff, 0x8b7cff, 0x42d6aa],
  },
  amber: {
    core: 0xfbbf24,
    wire: 0xf97316,
    ring1: 0xfbbf24,
    ring2: 0xf97316,
    ring3: 0xfde68a,
    light1: 0xfbbf24,
    light2: 0xf97316,
    light3: 0xfde68a,
    particles: [0xfbbf24, 0xf97316, 0xfde68a, 0x34d399, 0xf59e0b],
  },
};

export function QuantumThreeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = usePreferences();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const paletteRef = useRef<{
    applyPalette: (t: "azure" | "amber") => void;
    pulse: () => void;
  } | null>(null);

  useEffect(() => {
    paletteRef.current?.applyPalette(theme);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const isReduced = Boolean(mq?.matches);
    setReducedMotion(isReduced);

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglOk(false);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const root = new THREE.Group();
    scene.add(root);

    // Core inner sphere (glowing crystalline shell)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: PALETTES[themeRef.current].core,
      emissive: PALETTES[themeRef.current].core,
      emissiveIntensity: 0.48,
      roughness: 0.2,
      metalness: 0.72,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // Outer geodesic wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: PALETTES[themeRef.current].wire,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    root.add(wireMesh);

    // Inner glowing torus-knot quantum braid
    const knotGeo = new THREE.TorusKnotGeometry(0.76, 0.08, 96, 16, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: PALETTES[themeRef.current].ring1,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      metalness: 0.85,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    root.add(knotMesh);

    // 3 Orbital electron/qubit rings
    const ringGeo1 = new THREE.TorusGeometry(2.25, 0.025, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: PALETTES[themeRef.current].ring1,
      transparent: true,
      opacity: 0.72,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(1.1, 0.35, 0);
    root.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.55, 0.022, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: PALETTES[themeRef.current].ring2,
      transparent: true,
      opacity: 0.65,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-0.75, 0.82, 0.4);
    root.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(2.85, 0.018, 16, 120);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: PALETTES[themeRef.current].ring3,
      transparent: true,
      opacity: 0.52,
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(0.35, -0.95, 1.0);
    root.add(ring3);

    // Orbiting glowing qubit particle field
    const count = 260;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const baseRadii = new Float32Array(count);
    const angles = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const r = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      baseRadii[i] = r;
      angles[i] = theta;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    // Dramatic multi-point lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const light1 = new THREE.PointLight(PALETTES[themeRef.current].light1, 18, 20);
    light1.position.set(4, 3.5, 4);
    scene.add(light1);

    const light2 = new THREE.PointLight(PALETTES[themeRef.current].light2, 16, 20);
    light2.position.set(-4, -2.5, 3);
    scene.add(light2);

    const light3 = new THREE.PointLight(PALETTES[themeRef.current].light3, 12, 18);
    light3.position.set(0, -4, -3);
    scene.add(light3);

    const applyPalette = (t: "azure" | "amber") => {
      const p = PALETTES[t];
      coreMat.color.setHex(p.core);
      coreMat.emissive.setHex(p.core);
      wireMat.color.setHex(p.wire);
      knotMat.emissive.setHex(p.ring1);
      ringMat1.color.setHex(p.ring1);
      ringMat2.color.setHex(p.ring2);
      ringMat3.color.setHex(p.ring3);
      light1.color.setHex(p.light1);
      light2.color.setHex(p.light2);
      light3.color.setHex(p.light3);

      const cAttr = particleGeo.getAttribute("color") as THREE.BufferAttribute;
      const tmp = new THREE.Color();
      for (let i = 0; i < count; i++) {
        tmp.setHex(p.particles[i % p.particles.length]);
        cAttr.setXYZ(i, tmp.r, tmp.g, tmp.b);
      }
      cAttr.needsUpdate = true;
    };
    const readDomTheme = (): "azure" | "amber" =>
      document.documentElement.dataset.theme === "amber" ? "amber" : "azure";
    applyPalette(readDomTheme());

    const themeMo = new MutationObserver(() => {
      applyPalette(readDomTheme());
    });
    themeMo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let pointerX = 0;
    let pointerY = 0;
    let spinBoost = 0;
    let pulseScale = 1;
    let hidden = document.hidden;
    let rafId = 0;

    paletteRef.current = {
      applyPalette,
      pulse: () => {
        spinBoost = 0.08;
        pulseScale = 1.14;
      },
    };

    const onMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onClick = () => {
      if (!isReduced) {
        paletteRef.current?.pulse();
      }
    };
    const onVisibility = () => {
      hidden = document.hidden;
      if (!hidden && !isReduced) rafId = requestAnimationFrame(animate);
    };

    container.addEventListener("mousemove", onMove);
    container.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    const animate = () => {
      if (hidden) return;
      const dt = clock.getDelta();
      const t = clock.elapsedTime;

      spinBoost *= 0.94;
      pulseScale += (1 - pulseScale) * 0.08;
      root.scale.setScalar(pulseScale);

      // Gentle cursor parallax
      root.rotation.y += (pointerX * 0.45 - root.rotation.y) * 0.05;
      root.rotation.x += (pointerY * 0.25 - root.rotation.x) * 0.05;

      coreMesh.rotation.y += (isReduced ? 0 : 0.28 * dt + spinBoost);
      coreMesh.rotation.x += (isReduced ? 0 : 0.14 * dt);
      wireMesh.rotation.y -= (isReduced ? 0 : 0.18 * dt + spinBoost * 0.5);
      wireMesh.rotation.z += (isReduced ? 0 : 0.12 * dt);
      knotMesh.rotation.x += (isReduced ? 0 : 0.48 * dt + spinBoost);
      knotMesh.rotation.y += (isReduced ? 0 : 0.36 * dt);

      ring1.rotation.z += (isReduced ? 0 : 0.32 * dt + spinBoost * 0.6);
      ring2.rotation.x += (isReduced ? 0 : 0.24 * dt);
      ring2.rotation.z -= (isReduced ? 0 : 0.21 * dt);
      ring3.rotation.y += (isReduced ? 0 : 0.19 * dt);

      particles.rotation.y = isReduced ? 0 : t * 0.075;
      particles.rotation.x = isReduced ? 0 : Math.sin(t * 0.22) * 0.12;

      renderer.render(scene, camera);
      if (!isReduced) rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      themeMo.disconnect();
      ro.disconnect();
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibility);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      paletteRef.current = null;
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="qca-accent-ring relative h-[390px] w-full overflow-hidden rounded-[30px] border border-line-strong/80 bg-[radial-gradient(circle_at_50%_45%,rgb(var(--qca-blue)/0.24),rgb(var(--qca-navy-850)/0.95)_62%,rgb(var(--qca-navy-950))_100%)] shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:h-[470px]"
    >
      <div className="qca-grid-bg pointer-events-none absolute inset-0 opacity-65" />

      {webglOk ? (
        <div
          ref={containerRef}
          className="absolute inset-0 h-full w-full cursor-pointer"
          aria-label="Interactive 3D Quantum Neural Orb — click to pulse"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-36 w-36 rounded-full bg-gradient-to-tr from-quantum-blue via-quantum-cyan to-quantum-violet shadow-glow" />
        </div>
      )}

      {/* Subtle center monogram overlay */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="font-display text-[11px] font-extrabold tracking-[0.3em] text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          Q · C · A
        </span>
      </div>

      {/* Floating orbiting subject pills */}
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
            y: {
              duration: 4.5 + idx * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: chip.delay,
            },
          }}
          className={`pointer-events-none absolute z-10 rounded-2xl border bg-navy-900/80 px-3.5 py-2 backdrop-blur-xl ${chip.colorClass} ${chip.pos}`}
        >
          <p className="text-[10px] font-extrabold tracking-[0.14em]">{chip.label}</p>
          <p className="mt-0.5 text-[10px] font-medium text-ink-secondary">{chip.sub}</p>
        </motion.div>
      ))}

      <span className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-navy-950/80 px-3 py-0.5 text-[10px] font-medium tracking-wider text-ink-muted backdrop-blur-md">
        Interactive 3D · Three.js · Move or click to pulse
      </span>
    </motion.div>
  );
}
