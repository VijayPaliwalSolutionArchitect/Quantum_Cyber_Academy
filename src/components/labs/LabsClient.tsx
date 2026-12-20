"use client";

import React, { useMemo, useState } from "react";
import { Code2, Database, Play, Sigma, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type LabTab = "graph" | "js" | "sql" | "python";

// Sample read-only in-memory tables for the offline-ready SQL Lab
const SQL_COURSES = [
  { code: "FP01", title: "AI Engineer: Fundamentals to Production", division: "Tech", price_gbp: 499, hours: 48 },
  { code: "FP02", title: "Full-Stack Software Developer", division: "Tech", price_gbp: 549, hours: 64 },
  { code: "FP03", title: "Maths & Science Foundations", division: "Science", price_gbp: 249, hours: 36 },
  { code: "AI07", title: "Python Programming Zero to Advanced", division: "Tech", price_gbp: 119, hours: 30 },
  { code: "M01", title: "Mathematics Mastery (GCSE)", division: "Science", price_gbp: 99, hours: 24 },
  { code: "P01", title: "Physics: Motion & Electricity", division: "Science", price_gbp: 99, hours: 18 },
  { code: "CP02", title: "Critical Thinking & Consciousness", division: "Philosophy", price_gbp: 69, hours: 10 },
];

export function LabsClient() {
  const [tab, setTab] = useState<LabTab>("graph");

  // --- Graphing Lab state ---
  const [fnType, setFnType] = useState<"quadratic" | "sine" | "kinematics">("quadratic");
  const [paramA, setParamA] = useState(1);
  const [paramB, setParamB] = useState(0);
  const [paramC, setParamC] = useState(-2);

  const svgPoints = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const x = fnType === "kinematics" ? (i / 120) * 10 : -5 + (i / 120) * 10;
      let y = 0;
      if (fnType === "quadratic") y = paramA * x * x + paramB * x + paramC;
      else if (fnType === "sine") y = paramA * Math.sin(paramB * x + paramC);
      else y = paramB * x + 0.5 * paramA * x * x;

      const sx = fnType === "kinematics" ? (x / 10) * 560 + 20 : ((x + 5) / 10) * 560 + 20;
      const sy = fnType === "kinematics" ? 260 - Math.min(240, Math.max(-20, y * 4)) : 140 - y * 22;
      if (sy >= -10 && sy <= 290) {
        pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
    }
    return pts.join(" ");
  }, [fnType, paramA, paramB, paramC]);

  // --- JS/HTML Sandbox state ---
  const [jsCode, setJsCode] = useState(
    `<div style="font-family:Inter,sans-serif;padding:24px;background:#07111f;color:#e8f4ff;min-height:100vh">
  <h2 style="color:#32D6FF;margin-top:0">Live Cosine Similarity Explorer</h2>
  <p id="out" style="font-size:15px"></p>
</div>
<script>
  const a = [0.9, 0.2, 0.8];
  const b = [0.85, 0.15, 0.75];
  const dot = a.reduce((s, v, i) => s + v * b[i], 0);
  const magA = Math.hypot(...a);
  const magB = Math.hypot(...b);
  const sim = dot / (magA * magB);
  document.getElementById('out').innerText =
    'Vector A: [' + a.join(', ') + ']\\nVector B: [' + b.join(', ') + ']\\nCosine Similarity = ' + sim.toFixed(4);
</script>`
  );
  const [iframeSrc, setIframeSrc] = useState(jsCode);

  // --- SQL Sandbox state ---
  const [sqlQuery, setSqlQuery] = useState("SELECT code, title, division, price_gbp FROM courses WHERE price_gbp <= 250 ORDER BY price_gbp ASC");
  const [sqlRows, setSqlRows] = useState<Array<Record<string, unknown>>>(SQL_COURSES);
  const [sqlMsg, setSqlMsg] = useState("Loaded 7 rows from in-memory Academy dataset.");

  const runSql = () => {
    const q = sqlQuery.trim();
    const ql = q.toLowerCase();
    if (!ql.startsWith("select")) {
      setSqlMsg("Read-only sandbox supports SELECT queries (try SELECT * FROM courses WHERE division = 'Science').");
      return;
    }
    let rows = [...SQL_COURSES];
    const divMatch = q.match(/division\s*=\s*'([^']+)'/i);
    if (divMatch) {
      rows = rows.filter((r) => r.division.toLowerCase() === divMatch[1].toLowerCase());
    }
    const priceLte = q.match(/price_gbp\s*<=\s*(\d+)/i);
    if (priceLte) {
      rows = rows.filter((r) => r.price_gbp <= Number(priceLte[1]));
    }
    const priceGte = q.match(/price_gbp\s*>=\s*(\d+)/i);
    if (priceGte) {
      rows = rows.filter((r) => r.price_gbp >= Number(priceGte[1]));
    }
    if (ql.includes("order by price_gbp desc")) rows.sort((a, b) => b.price_gbp - a.price_gbp);
    else if (ql.includes("order by price_gbp asc") || ql.includes("order by price_gbp"))
      rows.sort((a, b) => a.price_gbp - b.price_gbp);
    else if (ql.includes("order by hours desc")) rows.sort((a, b) => b.hours - a.hours);

    setSqlRows(rows);
    setSqlMsg(`Query returned ${rows.length} row(s) — zero server compute used.`);
  };

  // --- Python Starter state ---
  const [pyCode, setPyCode] = useState(
`# Example: Vector Dot Product & Gradient Descent Intuition
def cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    mag_a = sum(x * x for x in a) ** 0.5
    mag_b = sum(y * y for y in b) ** 0.5
    return round(dot / (mag_a * mag_b), 4)

print("Similarity:", cosine_similarity([1, 2, 3], [2, 4, 6]))`
  );
  const [pyOutput, setPyOutput] = useState("Pyodide WASM loads on demand when online — click Run to execute client-side or inspect logic locally.");
  const [pyBusy, setPyBusy] = useState(false);

  const runPython = async () => {
    setPyBusy(true);
    setPyOutput("Initialising browser Python check...");
    try {
      const w = window as unknown as {
        loadPyodide?: () => Promise<{ runPythonAsync: (code: string) => Promise<unknown>; setStdout: (o: { batched: (s: string) => void }) => void }>;
      };
      if (!w.loadPyodide) {
        setPyOutput(
          "Offline/sandbox mode detected: Pyodide CDN is not preloaded in this environment.\nIn production with network enabled, add the Pyodide loader script for full browser-side Python WASM execution.\n\nExpected output for default snippet:\nSimilarity: 1.0"
        );
        return;
      }
      const py = await w.loadPyodide();
      const lines: string[] = [];
      py.setStdout({ batched: (s) => lines.push(s) });
      await py.runPythonAsync(pyCode);
      setPyOutput(lines.join("\n") || "(finished with no stdout)");
    } catch (err) {
      setPyOutput(`Execution notice: ${err instanceof Error ? err.message : "Unable to load Pyodide."}`);
    } finally {
      setPyBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: "graph" as const, label: "Maths & Physics Grapher", icon: Sigma },
          { id: "sql" as const, label: "Interactive SQL Lab", icon: Database },
          { id: "js" as const, label: "HTML / JS Sandbox", icon: Code2 },
          { id: "python" as const, label: "Python WASM Lab", icon: Terminal },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
              tab === t.id
                ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan"
                : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong"
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "graph" && (
        <div className="qca-feature grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Badge tone="blue">Zero-Latency SVG Visualiser</Badge>
            <div className="flex flex-wrap gap-2">
              {(["quadratic", "sine", "kinematics"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setFnType(m);
                    if (m === "quadratic") { setParamA(1); setParamB(0); setParamC(-2); }
                    if (m === "sine") { setParamA(2.2); setParamB(1.5); setParamC(0); }
                    if (m === "kinematics") { setParamA(2); setParamB(4); setParamC(0); }
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold capitalize ${
                    fnType === m ? "border-quantum-cyan bg-quantum-cyan/15 text-quantum-cyan" : "border-line bg-navy-900 text-ink-muted"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-line bg-navy-900/70 p-3 font-mono text-xs text-quantum-cyan">
              {fnType === "quadratic" && `y = ${paramA}x² + (${paramB})x + (${paramC})`}
              {fnType === "sine" && `y = ${paramA} · sin(${paramB}x + ${paramC})`}
              {fnType === "kinematics" && `s(t) = ${paramB}t + ½(${paramA})t²`}
            </div>

            <div className="space-y-4 text-xs">
              <label className="block">
                <span className="flex justify-between text-ink-secondary">
                  <span>{fnType === "kinematics" ? "Acceleration a" : "Parameter a"}</span>
                  <strong className="text-quantum-cyan">{paramA}</strong>
                </span>
                <input type="range" min="-3" max="4" step="0.2" value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="mt-1 w-full accent-quantum-cyan" />
              </label>
              <label className="block">
                <span className="flex justify-between text-ink-secondary">
                  <span>{fnType === "kinematics" ? "Initial velocity u" : "Parameter b"}</span>
                  <strong className="text-quantum-cyan">{paramB}</strong>
                </span>
                <input type="range" min="-4" max="6" step="0.2" value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="mt-1 w-full accent-quantum-cyan" />
              </label>
              {fnType !== "kinematics" && (
                <label className="block">
                  <span className="flex justify-between text-ink-secondary">
                    <span>Parameter c</span>
                    <strong className="text-quantum-cyan">{paramC}</strong>
                  </span>
                  <input type="range" min="-4" max="4" step="0.2" value={paramC} onChange={(e) => setParamC(Number(e.target.value))} className="mt-1 w-full accent-quantum-cyan" />
                </label>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-[#060f1d] p-3 lg:col-span-8">
            <svg viewBox="0 0 600 280" className="h-[290px] w-full">
              {/* Grid lines */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <line key={`h-${i}`} x1="20" y1={20 + i * 40} x2="580" y2={20 + i * 40} stroke="rgba(148,163,184,0.12)" />
              ))}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                <line key={`v-${i}`} x1={20 + i * 56} y1="20" x2={20 + i * 56} y2="260" stroke="rgba(148,163,184,0.12)" />
              ))}
              {/* Axes */}
              <line x1="20" y1={fnType === "kinematics" ? 260 : 140} x2="580" y2={fnType === "kinematics" ? 260 : 140} stroke="rgba(50,214,255,0.45)" strokeWidth="1.5" />
              <line x1={fnType === "kinematics" ? 20 : 300} y1="20" x2={fnType === "kinematics" ? 20 : 300} y2="260" stroke="rgba(50,214,255,0.45)" strokeWidth="1.5" />
              {/* Curve */}
              <polyline fill="none" stroke="#32D6FF" strokeWidth="3" strokeLinejoin="round" points={svgPoints} />
            </svg>
          </div>
        </div>
      )}

      {tab === "sql" && (
        <div className="qca-feature space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge tone="cyan">In-Browser Read-Only SQL Sandbox</Badge>
            <div className="flex flex-wrap gap-2 text-[11px]">
              <button onClick={() => setSqlQuery("SELECT * FROM courses WHERE division = 'Science'")} className="rounded-lg border border-line bg-navy-900 px-2.5 py-1 text-ink-secondary hover:text-quantum-cyan">Science courses</button>
              <button onClick={() => setSqlQuery("SELECT * FROM courses ORDER BY price_gbp DESC")} className="rounded-lg border border-line bg-navy-900 px-2.5 py-1 text-ink-secondary hover:text-quantum-cyan">Sort price desc</button>
            </div>
          </div>
          <textarea rows={3} className="qca-input font-mono text-xs" value={sqlQuery} onChange={(e) => setSqlQuery(e.target.value)} />
          <div className="flex items-center gap-3">
            <Button variant="primary" size="sm" onClick={runSql}><Play className="h-3.5 w-3.5" /> Run Query</Button>
            <span className="text-xs text-ink-muted">{sqlMsg}</span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-line bg-navy-950/70">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-navy-850 text-ink-muted">
                <tr>
                  <th className="px-4 py-2.5">code</th>
                  <th className="px-4 py-2.5">title</th>
                  <th className="px-4 py-2.5">division</th>
                  <th className="px-4 py-2.5">price_gbp</th>
                  <th className="px-4 py-2.5">hours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/50 font-mono">
                {sqlRows.map((r) => (
                  <tr key={String(r.code)}>
                    <td className="px-4 py-2 text-quantum-cyan">{String(r.code)}</td>
                    <td className="px-4 py-2 font-sans text-ink">{String(r.title)}</td>
                    <td className="px-4 py-2 text-ink-secondary">{String(r.division)}</td>
                    <td className="px-4 py-2 text-quantum-green">£{String(r.price_gbp)}</td>
                    <td className="px-4 py-2 text-ink-muted">{String(r.hours)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "js" && (
        <div className="qca-feature grid gap-5 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Badge tone="amber">Sandboxed HTML / JS Runner</Badge>
              <Button variant="primary" size="sm" onClick={() => setIframeSrc(jsCode)}>
                <Play className="h-3.5 w-3.5" /> Run Code
              </Button>
            </div>
            <textarea
              rows={13}
              className="qca-input font-mono text-xs leading-relaxed"
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-[#07111f]">
            <iframe
              title="HTML JS Sandbox Preview"
              sandbox="allow-scripts"
              srcDoc={iframeSrc}
              className="h-[310px] w-full border-0"
            />
          </div>
        </div>
      )}

      {tab === "python" && (
        <div className="qca-feature space-y-4">
          <div className="flex items-center justify-between">
            <Badge tone="violet">Python / Pyodide WASM Ready</Badge>
            <Button variant="primary" size="sm" disabled={pyBusy} onClick={runPython}>
              <Play className="h-3.5 w-3.5" /> {pyBusy ? "Loading..." : "Run Python"}
            </Button>
          </div>
          <textarea rows={9} className="qca-input font-mono text-xs leading-relaxed" value={pyCode} onChange={(e) => setPyCode(e.target.value)} />
          <pre className="whitespace-pre-wrap rounded-2xl border border-line bg-[#050c17] p-4 font-mono text-xs text-quantum-cyan">
            {pyOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
