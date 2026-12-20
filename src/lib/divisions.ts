/**
 * Distinct signature visual identity per learning division (§3.1 spec).
 */
export interface DivisionMotif {
  slug: string;
  accent: string;
  badgeTone: "cyan" | "blue" | "violet";
  motifLabel: string;
  borderGlow: string;
  bgMotifClass: string;
  spotlight: string;
}

export const DIVISION_MOTIFS: Record<string, DivisionMotif> = {
  "intelligence-technology": {
    slug: "intelligence-technology",
    accent: "#32D6FF",
    badgeTone: "cyan",
    motifLabel: "Neural Grid",
    borderGlow: "hover:border-[#32D6FF]/55",
    bgMotifClass: "qca-motif-neural",
    spotlight: "rgba(50, 214, 255, 0.22)",
  },
  "science-mathematics": {
    slug: "science-mathematics",
    accent: "#4C9AFF",
    badgeTone: "blue",
    motifLabel: "Geometric Formula",
    borderGlow: "hover:border-[#4C9AFF]/55",
    bgMotifClass: "qca-motif-geometric",
    spotlight: "rgba(76, 154, 255, 0.22)",
  },
  "consciousness-philosophy": {
    slug: "consciousness-philosophy",
    accent: "#9D8CFF",
    badgeTone: "violet",
    motifLabel: "Contemplative Ring",
    borderGlow: "hover:border-[#9D8CFF]/55",
    bgMotifClass: "qca-motif-contemplative",
    spotlight: "rgba(157, 140, 255, 0.22)",
  },
};

export function getDivisionMotif(slug: string): DivisionMotif {
  return (
    DIVISION_MOTIFS[slug] ?? {
      slug,
      accent: "#32D6FF",
      badgeTone: "cyan",
      motifLabel: "Quantum",
      borderGlow: "hover:border-quantum-cyan/45",
      bgMotifClass: "qca-grid-bg",
      spotlight: "rgba(50, 214, 255, 0.16)",
    }
  );
}
