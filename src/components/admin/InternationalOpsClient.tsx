"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, ArrowLeft, CheckCircle2, Globe2, ShieldCheck, Sliders, ToggleLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface IntlOpsProps {
  markets: Array<{
    code: string;
    name: string;
    defaultCurrency: string;
    defaultLocale: string;
    safeguardingPack: string;
    taxRegime: string;
    launchPhase: string;
    isActive: boolean;
    requiresCounsel: boolean;
  }>;
  taxRules: Array<{
    marketCode: string;
    regimeName: string;
    ratePct: number;
    digitalCourseRule: string;
    liveTuitionRule: string;
    exemptionOpinionGate: boolean;
    notes: string;
  }>;
  flags: Array<{ key: string; enabled: boolean; description: string; scope: string }>;
  complianceDocs: Array<{
    id: string;
    mentorName: string;
    marketCode: string;
    checkType: string;
    status: string;
    referenceId: string;
  }>;
  policyPacks: Array<{
    code: string;
    marketCode: string;
    title: string;
    minAgeDirect: number;
    authorityName: string;
    legalStatus: string;
    notes: string;
  }>;
  dsarRequests: Array<{ id: string; email: string; requestType: string; status: string; dueAt: string }>;
  retentions: Array<{ entityName: string; retentionTxt: string; legalBasis: string }>;
  aiCount: number;
}

export function InternationalOpsClient({
  markets,
  taxRules,
  flags,
  complianceDocs,
  policyPacks,
  dsarRequests,
  retentions,
  aiCount,
}: IntlOpsProps) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [fxShift, setFxShift] = useState(0); // -15% to +15%
  const [mentorCostGbp, setMentorCostGbp] = useState(22);

  const toggleFlag = async (key: string, enabled: boolean) => {
    const res = await fetch("/api/admin/flags", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, enabled }),
    });
    if (res.ok) {
      setMsg(`Feature flag ${key} set to ${enabled ? "ON" : "OFF"}.`);
      router.refresh();
    }
  };

  const toggleMarket = async (code: string, isActive: boolean) => {
    const res = await fetch("/api/admin/markets", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, isActive }),
    });
    if (res.ok) {
      setMsg(`Market ${code} set to ${isActive ? "ACTIVE" : "PAUSED"}.`);
      router.refresh();
    }
  };

  // Indicative FX & contribution margin simulator
  const baseSessionPriceGbp = 48;
  const effectivePriceGbp = baseSessionPriceGbp * (1 + fxShift / 100);
  const feeGbp = effectivePriceGbp * 0.029 + 0.2;
  const marginGbp = effectivePriceGbp - feeGbp - mentorCostGbp;
  const marginPct = (marginGbp / effectivePriceGbp) * 100;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-xs font-semibold text-quantum-cyan hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Core Admin
        </Link>
        <Badge tone="amber">
          <AlertTriangle className="h-3.5 w-3.5" /> Legal &amp; Tax Gates Preserved
        </Badge>
      </div>

      {msg && (
        <p className="flex items-center gap-2 rounded-xl border border-quantum-green/40 bg-quantum-green/10 px-4 py-2.5 text-xs text-quantum-green">
          <CheckCircle2 className="h-4 w-4" /> {msg}
        </p>
      )}

      {/* Market Rollout Switcher */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Globe2 className="h-5 w-5 text-quantum-cyan" /> Market Rollout Gates (P0 → P4)
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {markets.map((m) => (
            <div key={m.code} className="qca-card space-y-3 p-5 text-xs">
              <div className="flex items-center justify-between">
                <Badge tone={m.isActive ? "green" : "neutral"}>{m.launchPhase} · {m.code}</Badge>
                <button
                  onClick={() => toggleMarket(m.code, !m.isActive)}
                  className={`rounded-lg border px-2.5 py-1 font-semibold ${
                    m.isActive
                      ? "border-quantum-green/40 bg-quantum-green/10 text-quantum-green"
                      : "border-line bg-navy-900 text-ink-muted hover:text-ink"
                  }`}
                >
                  {m.isActive ? "Active" : "Paused"}
                </button>
              </div>
              <p className="font-display text-lg font-bold text-ink">{m.name}</p>
              <p className="text-ink-muted">{m.defaultLocale} · {m.defaultCurrency} · {m.taxRegime}</p>
              <p className="text-[11px] text-quantum-amber">
                Pack: {m.safeguardingPack} {m.requiresCounsel ? "· Counsel sign-off required" : ""}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FX & Contribution Margin Simulator */}
      <section className="qca-feature grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Sliders className="h-5 w-5 text-quantum-cyan" /> FX &amp; Margin Simulator (ADM-08)
          </h2>
          <label className="block text-xs">
            <span className="flex justify-between text-ink-secondary">
              <span>FX Variance vs GBP Baseline</span>
              <strong className="text-quantum-cyan">{fxShift > 0 ? `+${fxShift}` : fxShift}%</strong>
            </span>
            <input type="range" min="-15" max="15" value={fxShift} onChange={(e) => setFxShift(Number(e.target.value))} className="mt-1 w-full accent-quantum-cyan" />
          </label>
          <label className="block text-xs">
            <span className="flex justify-between text-ink-secondary">
              <span>Mentor Payout Cost / hr (£)</span>
              <strong className="text-quantum-cyan">£{mentorCostGbp}</strong>
            </span>
            <input type="range" min="10" max="60" value={mentorCostGbp} onChange={(e) => setMentorCostGbp(Number(e.target.value))} className="mt-1 w-full accent-quantum-cyan" />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-line bg-navy-900/70 p-4">
            <p className="text-ink-muted">Effective Price</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">£{effectivePriceGbp.toFixed(2)}</p>
          </div>
          <div className="rounded-xl border border-line bg-navy-900/70 p-4">
            <p className="text-ink-muted">Est. Payment Fee</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-quantum-amber">£{feeGbp.toFixed(2)}</p>
          </div>
          <div className="col-span-2 rounded-xl border border-quantum-cyan/35 bg-quantum-cyan/10 p-4">
            <p className="text-ink-muted">Contribution Margin (Pre-Tax)</p>
            <p className={`mt-1 font-display text-3xl font-extrabold ${marginGbp > 0 ? "text-quantum-green" : "text-quantum-rose"}`}>
              £{marginGbp.toFixed(2)} ({marginPct.toFixed(1)}%)
            </p>
          </div>
        </div>
      </section>

      {/* Tax Rules & UK VAT Opinion Gate */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-ink">Tax Rules &amp; Blocking Opinion Gates (PAY-03)</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-navy-850/80">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-navy-800 uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-3">Market</th>
                <th className="px-4 py-3">Regime</th>
                <th className="px-4 py-3">Recorded Courses</th>
                <th className="px-4 py-3">Live Tuition</th>
                <th className="px-4 py-3">Gate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {taxRules.map((tr) => (
                <tr key={tr.marketCode}>
                  <td className="px-4 py-3 font-mono font-bold text-quantum-cyan">{tr.marketCode}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{tr.regimeName}</td>
                  <td className="px-4 py-3 text-ink-secondary">{tr.digitalCourseRule}</td>
                  <td className="px-4 py-3 text-ink-secondary">{tr.liveTuitionRule}</td>
                  <td className="px-4 py-3">
                    <Badge tone={tr.exemptionOpinionGate ? "amber" : "green"}>
                      {tr.exemptionOpinionGate ? "Counsel Opinion Req." : "Standard"}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tutor Compliance (Fail-Closed Background Check Board) */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <ShieldCheck className="h-5 w-5 text-quantum-green" /> Tutor Background Checks (Fail-Closed SFG-02)
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {complianceDocs.map((d) => (
            <div key={d.id} className="qca-card p-4 text-xs">
              <div className="flex items-center justify-between">
                <strong className="text-ink">{d.mentorName}</strong>
                <Badge tone={d.status === "VERIFIED" ? "green" : "amber"}>{d.status}</Badge>
              </div>
              <p className="mt-1 text-ink-muted">{d.marketCode} · {d.checkType}</p>
              <p className="mt-0.5 font-mono text-[10px] text-ink-faint">{d.referenceId || "—"}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Flags & Kill-Switches */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <ToggleLeft className="h-5 w-5 text-quantum-cyan" /> Feature Flags &amp; Kill-Switches (OPS-02)
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {flags.map((f) => (
            <div key={f.key} className="qca-card flex items-center justify-between gap-3 p-4 text-xs">
              <div>
                <p className="font-mono font-bold text-ink">{f.key}</p>
                <p className="text-ink-muted">{f.description}</p>
              </div>
              <button
                onClick={() => toggleFlag(f.key, !f.enabled)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 font-bold ${
                  f.enabled
                    ? f.scope === "KILL_SWITCH"
                      ? "border-quantum-rose bg-quantum-rose/20 text-quantum-rose"
                      : "border-quantum-green bg-quantum-green/15 text-quantum-green"
                    : "border-line bg-navy-900 text-ink-faint"
                }`}
              >
                {f.enabled ? "ON" : "OFF"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Safeguarding Packs, Retention & DSAR */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="qca-card space-y-2.5 p-5 text-xs">
          <h3 className="font-display text-base font-bold text-ink">Jurisdiction Safeguarding Packs</h3>
          {policyPacks.map((p) => (
            <div key={p.code} className="rounded-xl border border-line/70 bg-navy-900/60 p-3">
              <p className="font-bold text-quantum-cyan">{p.title} ({p.authorityName})</p>
              <p className="mt-0.5 text-ink-muted">{p.notes}</p>
            </div>
          ))}
        </div>

        <div className="qca-card space-y-4 p-5 text-xs">
          <div>
            <h3 className="font-display text-base font-bold text-ink">Retention Schedules (CMP-03)</h3>
            <div className="mt-2 space-y-1.5">
              {retentions.map((r) => (
                <div key={r.entityName} className="flex justify-between border-b border-line/50 pb-1">
                  <span className="font-semibold text-ink">{r.entityName}</span>
                  <span className="text-quantum-cyan">{r.retentionTxt}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-ink">
              DSAR Requests ({dsarRequests.length}) · AI Usage Logs ({aiCount})
            </h3>
            <p className="mt-1 text-ink-muted">
              30-day statutory SLA timers tracked via <code>POST /api/account/dsar</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
