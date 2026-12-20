import { NextResponse } from "next/server";
import { SITE } from "@/lib/constants";

export async function GET() {
  const body = `# ${SITE.name}
> ${SITE.tagline}
> ${SITE.relationship}

## Divisions
- Intelligence & Technology: AI, LLMs, RAG, AI Agents, Python, Full-Stack Web, C#/.NET, Quantum Computing Foundations
- Science & Mathematics: Mathematics, Physics, Chemistry, Biology, General Science (UK GCSE/A-Level, US AP/IB, AU HSC/VCE/ATAR, IN CBSE/ICSE)
- Consciousness & Philosophy: Logic, Critical Thinking, Philosophy of Mind, Scientific Method (evidence vs. philosophical hypothesis strictly distinguished)

## Key Public URLs
- /courses — Full catalogue with programme comparison
- /subjects — Three learning divisions
- /live-tuition — 1-on-1 & small-group mentoring (timezone & DST-aware)
- /mentors — Vijay Paliwal & Ajay Paliwal
- /labs — Interactive Maths/Physics grapher, SQL, JS & Python WASM sandboxes
- /quantum-lab — Interactive single-qubit gate & probability simulator
- /diagnostic — Free 5-track readiness check & learning path roadmap
- /resources — First-principles guides
- /outcomes — Honest database-verified aggregates only
- /b2b — Schools & corporate licensing
- /safeguarding — Multi-jurisdiction minor safeguarding overview

## Integrity Rule
Quantum Cyber Academy never publishes fabricated reviews, ratings, enrolment counts, or unverified mentor claims.
`;
  return new NextResponse(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
