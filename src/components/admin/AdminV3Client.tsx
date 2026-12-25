"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Bot,
  Calculator,
  CheckCircle2,
  Megaphone,
  Play,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedCounter, QCA_EASE } from "@/components/motion/MotionPrimitives";

type TabId = "aiact" | "evals" | "moderation" | "entitlements" | "jobs" | "finance" | "supply";

export interface AdminV3Props {
  aiActRecords: Array<{
    id: string;
    systemName: string;
    annexCategory: string;
    emotionRecognition: string;
    humanOversight: string;
    conformityStatus: string;
  }>;
  prompts: Array<{
    id: string;
    promptKey: string;
    version: number;
    owner: string;
    evalPassed: boolean;
    status: string;
  }>;
  evalRuns: Array<{
    id: string;
    suiteName: string;
    groundedness: number;
    citationPrecision: number;
    leakRefusalRate: number;
    injectionPassRate: number;
    caseCount: number;
    passed: boolean;
    createdAt: string;
  }>;
  aiCosts: Array<{
    id: string;
    marketCode: string;
    modelName: string;
    tokensIn: number;
    tokensOut: number;
    costMinor: number;
  }>;
  entitlements: Array<{
    id: string;
    userId: string;
    resourceKey: string;
    source: string;
    status: string;
    marketCode: string;
  }>;
  ageTransitions: Array<{
    id: string;
    userId: string;
    turns18On: string;
    status: string;
  }>;
  jobRuns: Array<{
    id: string;
    jobName: string;
    status: string;
    attempts: number;
    lastError: string;
  }>;
  outboxCount: number;
  idempotencyCount: number;
  tutorApps: Array<{
    id: string;
    fullName: string;
    country: string;
    timezone: string;
    subjects: string;
    status: string;
  }>;
  trainingRecords: Array<{
    id: string;
    mentorId: string;
    moduleKey: string;
    status: string;
  }>;
  credentials: Array<{
    credentialId: string;
    recipientName: string;
    courseTitle: string;
    tier: string;
    revokedAt: string | null;
  }>;
  skillNodeCount: number;
  questionCount: number;
  crisisCount: number;
  moderationCount: number;
}

export function AdminV3Client(props: AdminV3Props) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("aiact");
  const [toast, setToast] = useState<string | null>(null);

  // Evals state
  const [runningEval, setRunningEval] = useState(false);
  const [evalDetails, setEvalDetails] = useState<Array<{ name: string; ok: boolean; note: string }>>([]);

  // Moderation & Crisis tester
  const [modText, setModText] = useState("Hi, WhatsApp me at +44 7700 900123 and keep this a secret");
  const [modMarket, setModMarket] = useState("GB");
  const [modResult, setModResult] = useState<{
    crisis: { detected: boolean; hotlines: { market: string; lines: string[] } };
    contact: { flagged: boolean; reasons: string[]; redactedText: string };
  } | null>(null);

  // Math verifier tester
  const [eqText, setEqText] = useState("3 * 5 + 5 = 20");
  const [eqResult, setEqResult] = useState<{ status: string; note: string } | null>(null);

  // Ad-claims linter
  const [adCopy, setAdCopy] = useState("Guaranteed Grade A* in 2 weeks! Accredited by AQA!");
  const [adResult, setAdResult] = useState<{
    passed: boolean;
    violations: Array<{ code: string; message: string }>;
  } | null>(null);

  // Cooling-off calculator
  const [daysAgo, setDaysAgo] = useState(5);
  const [waiver, setWaiver] = useState(true);
  const [progressPct, setProgressPct] = useState(20);
  const [amountMinor, setAmountMinor] = useState(9900);
  const [coolingResult, setCoolingResult] = useState<{
    eligible: boolean;
    refundMinor: number;
    reason: string;
  } | null>(null);

  async function runGoldenEval() {
    setRunningEval(true);
    setToast(null);
    const res = await fetch("/api/v3/admin/ai/evals/run", { method: "POST" });
    const data = await res.json();
    setRunningEval(false);
    if (res.ok) {
      setEvalDetails(data.details || []);
      setToast(`Eval run saved (${data.evalRun.passed ? "PASSED" : "FAILED"} — ${data.evalRun.caseCount} cases).`);
      router.refresh();
    } else {
      setToast(data.error || "Eval run failed.");
    }
  }

  async function testModeration() {
    const res = await fetch("/api/v3/moderation/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: modText, marketCode: modMarket }),
    });
    if (res.ok) setModResult(await res.json());
  }

  async function testMathStep() {
    const res = await fetch("/api/v3/ai/verify-step", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ equation: eqText }),
    });
    if (res.ok) setEqResult(await res.json());
  }

  async function testAdClaims() {
    const res = await fetch("/api/v3/admin/ad-claims/lint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ copy: adCopy }),
    });
    if (res.ok) setAdResult(await res.json());
  }

  async function testCoolingOff() {
    const res = await fetch("/api/v3/admin/cooling-off", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ daysAgo, waiverConsented: waiver, progressPct, amountMinor }),
    });
    if (res.ok) setCoolingResult(await res.json());
  }

  async function replayJob(jobId: string) {
    const res = await fetch("/api/v3/admin/jobs/replay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobId }),
    });
    const data = await res.json();
    if (res.ok) {
      setToast(`Replayed job ${data.job.jobName} → COMPLETED.`);
      router.refresh();
    } else {
      setToast(data.error || "Replay failed.");
    }
  }

  async function revokeVc(credentialId: string) {
    const res = await fetch("/api/v3/admin/credentials/revoke", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        credentialId,
        reason: "Administrative test revocation from /admin/v3",
      }),
    });
    if (res.ok) {
      setToast(`Revoked credential ${credentialId}.`);
      router.refresh();
    }
  }

  const tabs: Array<{ id: TabId; label: string; icon: typeof ShieldCheck }> = [
    { id: "aiact", label: "EU AI Act & Emotion Ban", icon: ShieldCheck },
    { id: "evals", label: "AI Evals & Prompts", icon: Bot },
    { id: "moderation", label: "Crisis & Moderation", icon: ShieldAlert },
    { id: "entitlements", label: "Entitlements & Age-18", icon: Users },
    { id: "jobs", label: "Job Queue / DLQ", icon: Activity },
    { id: "finance", label: "Cooling-Off & Ad Linter", icon: Megaphone },
    { id: "supply", label: "Tutor Supply & VCs", icon: Calculator },
  ];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="rounded-xl border border-quantum-cyan/40 bg-quantum-cyan/10 px-4 py-3 text-xs font-semibold text-quantum-cyan">
          {toast}
        </div>
      )}

      {/* Top stats strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="qca-card p-4">
          <p className="text-[11px] text-ink-muted">Skill Nodes / Items</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            <AnimatedCounter value={props.skillNodeCount} /> /{" "}
            <AnimatedCounter value={props.questionCount} />
          </p>
        </div>
        <div className="qca-card p-4">
          <p className="text-[11px] text-ink-muted">Emotion Recognition</p>
          <p className="mt-1 font-display text-sm font-bold text-quantum-green">
            PROHIBITED / DISABLED
          </p>
        </div>
        <div className="qca-card p-4">
          <p className="text-[11px] text-ink-muted">Outbox / Idempotency</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {props.outboxCount} / {props.idempotencyCount}
          </p>
        </div>
        <div className="qca-card p-4">
          <p className="text-[11px] text-ink-muted">Crisis / Mod Cases</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {props.crisisCount} / {props.moderationCount}
          </p>
        </div>
        <div className="qca-card p-4">
          <p className="text-[11px] text-ink-muted">Tutor Applications</p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">{props.tutorApps.length}</p>
        </div>
      </div>

      {/* Tab nav */}
      <div className="flex flex-wrap gap-2 border-b border-line pb-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "border-quantum-cyan/60 text-quantum-cyan"
                  : "border-line bg-navy-850 text-ink-secondary hover:border-line-strong"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="admin-v3-tab-pill"
                  transition={{ duration: 0.25, ease: QCA_EASE }}
                  className="absolute inset-0 -z-0 rounded-xl bg-quantum-cyan/15"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" />
              <span className="relative z-10">{t.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
      <motion.div
        key={tab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: QCA_EASE }}
      >

      {/* EU AI Act */}
      {tab === "aiact" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-quantum-green/40 bg-quantum-green/10 p-5 text-xs text-ink-secondary">
            <strong className="text-quantum-green">Hard Policy Gate (LGL-02 / EU AI Act Art 5):</strong>{" "}
            Biometric emotion recognition and attention scoring are strictly prohibited and disabled
            by design across all classrooms, assessments, and AI surfaces. Counsel sign-off required
            for EU Annex III high-risk conformity.
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {props.aiActRecords.map((r) => (
              <div key={r.id} className="qca-card p-5">
                <Badge tone={r.annexCategory === "ANNEX_III_EDUCATION" ? "amber" : "cyan"}>
                  {r.annexCategory}
                </Badge>
                <h3 className="mt-3 font-display text-base font-semibold text-ink">
                  {r.systemName}
                </h3>
                <p className="mt-2 text-xs text-ink-secondary">
                  <strong>Emotion Recognition:</strong>{" "}
                  <span className="text-quantum-green">{r.emotionRecognition}</span>
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  <strong>Human Oversight:</strong> {r.humanOversight}
                </p>
                <p className="mt-2 text-[11px] font-mono text-quantum-amber">
                  Status: {r.conformityStatus}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Evals & Prompts */}
      {tab === "evals" && (
        <div className="space-y-6">
          <div className="qca-card flex flex-wrap items-center justify-between gap-4 p-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                Deterministic Golden-Set AI Eval Runner (AIX-10)
              </h3>
              <p className="text-xs text-ink-muted">
                Verifies grounding, citation precision, quiz answer-leak refusal, injection
                resilience, and safeguarding escalation.
              </p>
            </div>
            <Button variant="primary" onClick={runGoldenEval} disabled={runningEval}>
              <Play className="h-4 w-4" />
              {runningEval ? "Running Eval…" : "Run Golden Eval Suite"}
            </Button>
          </div>

          {evalDetails.length > 0 && (
            <div className="qca-card grid gap-2 p-5 sm:grid-cols-2">
              {evalDetails.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 px-3 py-2 text-xs"
                >
                  <span className="text-ink-secondary">{d.name}</span>
                  {d.ok ? (
                    <span className="flex items-center gap-1 text-quantum-green">
                      <CheckCircle2 className="h-3.5 w-3.5" /> PASS
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-quantum-rose">
                      <XCircle className="h-3.5 w-3.5" /> FAIL
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="qca-card p-5">
              <h4 className="mb-3 font-semibold text-ink">Prompt Registry (AIX-11)</h4>
              <div className="space-y-2">
                {props.prompts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                  >
                    <div>
                      <span className="font-mono text-quantum-cyan">
                        {p.promptKey} v{p.version}
                      </span>
                      <p className="text-[11px] text-ink-muted">{p.owner}</p>
                    </div>
                    <Badge tone={p.evalPassed ? "green" : "amber"}>{p.status}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-5 border-t border-line pt-4">
                <h4 className="mb-2 text-sm font-semibold text-ink">
                  Symbolic Arithmetic Step Verifier (AIX-09)
                </h4>
                <div className="flex gap-2">
                  <input
                    value={eqText}
                    onChange={(e) => setEqText(e.target.value)}
                    className="flex-1 rounded-xl border border-line bg-navy-900 px-3 py-2 text-xs text-ink"
                  />
                  <Button size="sm" variant="secondary" onClick={testMathStep}>
                    Verify
                  </Button>
                </div>
                {eqResult && (
                  <p className="mt-2 text-xs text-quantum-cyan">
                    <strong>{eqResult.status}:</strong> {eqResult.note}
                  </p>
                )}
              </div>
            </div>

            <div className="qca-card p-5">
              <h4 className="mb-3 font-semibold text-ink">Recent Eval Runs</h4>
              <div className="space-y-2">
                {props.evalRuns.map((er) => (
                  <div
                    key={er.id}
                    className="rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-ink">{er.suiteName}</span>
                      <Badge tone={er.passed ? "green" : "rose"}>
                        {er.passed ? "PASS" : "FAIL"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Grounded {Math.round(er.groundedness * 100)}% · Refusal{" "}
                      {Math.round(er.leakRefusalRate * 100)}% · Injection{" "}
                      {Math.round(er.injectionPassRate * 100)}% ({er.caseCount} cases)
                    </p>
                  </div>
                ))}
              </div>
              {props.aiCosts.length > 0 && (
                <p className="mt-4 text-[11px] text-ink-muted">
                  AI Cost Ledger rows tracked: {props.aiCosts.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Crisis & Moderation */}
      {tab === "moderation" && (
        <div className="qca-card space-y-4 p-6">
          <h3 className="font-display text-lg font-semibold text-ink">
            Crisis Hotline &amp; Off-Platform Contact / Grooming Scanner (MOD-01, MOD-05)
          </h3>
          <div className="flex flex-wrap gap-3">
            <select
              value={modMarket}
              onChange={(e) => setModMarket(e.target.value)}
              className="rounded-xl border border-line bg-navy-900 px-3 py-2 text-xs text-ink"
            >
              <option value="GB">United Kingdom (GB)</option>
              <option value="US">United States (US)</option>
              <option value="AU">Australia (AU)</option>
              <option value="IN">India (IN)</option>
            </select>
            <input
              value={modText}
              onChange={(e) => setModText(e.target.value)}
              className="min-w-[260px] flex-1 rounded-xl border border-line bg-navy-900 px-3 py-2 text-xs text-ink"
            />
            <Button variant="primary" size="sm" onClick={testModeration}>
              Scan Message
            </Button>
          </div>
          {modResult && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-line bg-navy-900/80 p-4 text-xs">
                <p className="font-semibold text-ink">
                  Crisis Signal:{" "}
                  <span
                    className={
                      modResult.crisis.detected ? "text-quantum-rose" : "text-quantum-green"
                    }
                  >
                    {modResult.crisis.detected ? "DETECTED — ESCALATE" : "None detected"}
                  </span>
                </p>
                <p className="mt-2 text-ink-muted">
                  Local Hotlines ({modResult.crisis.hotlines.market}):
                </p>
                <ul className="mt-1 list-inside list-disc text-ink-secondary">
                  {modResult.crisis.hotlines.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-navy-900/80 p-4 text-xs">
                <p className="font-semibold text-ink">
                  Unsafe Contact / Grooming:{" "}
                  <span
                    className={
                      modResult.contact.flagged ? "text-quantum-amber" : "text-quantum-green"
                    }
                  >
                    {modResult.contact.flagged
                      ? modResult.contact.reasons.join(", ")
                      : "Clean"}
                  </span>
                </p>
                <p className="mt-2 text-ink-muted">Redacted output:</p>
                <p className="mt-1 font-mono text-quantum-cyan">
                  {modResult.contact.redactedText}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Entitlements & Age-18 */}
      {tab === "entitlements" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="qca-card p-5">
            <h3 className="mb-3 font-semibold text-ink">
              Active Entitlements (SCHOOL_SEAT &gt; MEMBERSHIP &gt; PURCHASE &gt; CREDIT &gt; SCHOLARSHIP &gt; TRIAL)
            </h3>
            <div className="space-y-2">
              {props.entitlements.map((e) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                >
                  <div>
                    <p className="font-mono text-quantum-cyan">{e.resourceKey}</p>
                    <p className="text-[11px] text-ink-muted">
                      {e.source} · {e.marketCode}
                    </p>
                  </div>
                  <Badge tone={e.status === "ACTIVE" ? "green" : "amber"}>{e.status}</Badge>
                </div>
              ))}
            </div>
          </div>
          <div className="qca-card p-5">
            <h3 className="mb-3 font-semibold text-ink">Age-18 Progression Queue (AGE-04)</h3>
            {props.ageTransitions.length === 0 ? (
              <p className="text-xs text-ink-muted">
                No scheduled 18th-birthday guardian auto-termination events in queue.
              </p>
            ) : (
              <div className="space-y-2">
                {props.ageTransitions.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                  >
                    <span className="font-mono text-ink-secondary">{a.userId}</span>
                    <span className="text-ink-muted">Turns 18: {a.turns18On}</span>
                    <Badge tone="cyan">{a.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Jobs / DLQ */}
      {tab === "jobs" && (
        <div className="qca-card p-5">
          <h3 className="mb-3 font-semibold text-ink">Durable Job Queue &amp; DLQ Replay (OPS-09)</h3>
          <div className="space-y-2">
            {props.jobRuns.map((j) => (
              <div
                key={j.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
              >
                <div>
                  <span className="font-mono text-ink">{j.jobName}</span>
                  <p className="text-[11px] text-ink-muted">
                    Attempts: {j.attempts} {j.lastError ? `· Error: ${j.lastError}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone={j.status === "COMPLETED" ? "green" : "rose"}>{j.status}</Badge>
                  {j.status !== "COMPLETED" && (
                    <Button size="sm" variant="secondary" onClick={() => replayJob(j.id)}>
                      <RefreshCw className="h-3.5 w-3.5" />
                      Replay
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Finance & Ad Claims */}
      {tab === "finance" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="qca-card space-y-4 p-5">
            <h3 className="font-semibold text-ink">
              UK/EU 14-Day Cooling-Off Refund Calculator (FIN-03)
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <label>
                <span className="text-ink-muted">Days Since Purchase</span>
                <input
                  type="number"
                  value={daysAgo}
                  onChange={(e) => setDaysAgo(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-line bg-navy-900 px-3 py-2 text-ink"
                />
              </label>
              <label>
                <span className="text-ink-muted">Amount (pence/cents)</span>
                <input
                  type="number"
                  value={amountMinor}
                  onChange={(e) => setAmountMinor(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-line bg-navy-900 px-3 py-2 text-ink"
                />
              </label>
              <label>
                <span className="text-ink-muted">Progress Consumed (%)</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={progressPct}
                  onChange={(e) => setProgressPct(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-line bg-navy-900 px-3 py-2 text-ink"
                />
              </label>
              <label className="flex items-center gap-2 pt-5">
                <input
                  type="checkbox"
                  checked={waiver}
                  onChange={(e) => setWaiver(e.target.checked)}
                  className="accent-quantum-cyan"
                />
                <span className="text-ink-secondary">Waiver Consented</span>
              </label>
            </div>
            <Button variant="primary" size="sm" onClick={testCoolingOff}>
              Calculate Refund
            </Button>
            {coolingResult && (
              <div className="rounded-xl border border-line bg-navy-900/80 p-3 text-xs">
                <p className="font-semibold text-quantum-cyan">
                  Eligible: {coolingResult.eligible ? "Yes" : "No"} · Refund: £
                  {(coolingResult.refundMinor / 100).toFixed(2)}
                </p>
                <p className="mt-1 text-ink-muted">{coolingResult.reason}</p>
              </div>
            )}
          </div>

          <div className="qca-card space-y-4 p-5">
            <h3 className="font-semibold text-ink">
              ASA / CAP / FTC Ad-Claims Linter (LGL-08)
            </h3>
            <textarea
              rows={3}
              value={adCopy}
              onChange={(e) => setAdCopy(e.target.value)}
              className="w-full rounded-xl border border-line bg-navy-900 p-3 text-xs text-ink"
            />
            <Button variant="primary" size="sm" onClick={testAdClaims}>
              Lint Marketing Copy
            </Button>
            {adResult && (
              <div className="space-y-2 text-xs">
                <Badge tone={adResult.passed ? "green" : "rose"}>
                  {adResult.passed ? "COMPLIANT" : `${adResult.violations.length} VIOLATION(S)`}
                </Badge>
                {adResult.violations.map((v) => (
                  <div
                    key={v.code}
                    className="rounded-xl border border-quantum-rose/30 bg-quantum-rose/10 p-3 text-ink-secondary"
                  >
                    <strong className="text-quantum-rose">{v.code}:</strong> {v.message}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Supply & Credentials */}
      {tab === "supply" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="qca-card p-5">
            <h3 className="mb-3 font-semibold text-ink">Tutor Applications (TUT-01)</h3>
            {props.tutorApps.length === 0 ? (
              <p className="text-xs text-ink-muted">No pending applications yet.</p>
            ) : (
              <div className="space-y-2">
                {props.tutorApps.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center justify-between rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-ink">{a.fullName}</p>
                      <p className="text-[11px] text-ink-muted">
                        {a.country} · {a.timezone} · {a.subjects}
                      </p>
                    </div>
                    <Badge tone="cyan">{a.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="qca-card p-5">
            <h3 className="mb-3 font-semibold text-ink">
              Verifiable Credentials &amp; Revocation Registry (CRD-01)
            </h3>
            <div className="space-y-2">
              {props.credentials.map((c) => (
                <div
                  key={c.credentialId}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-navy-900/70 p-3 text-xs"
                >
                  <div>
                    <p className="font-mono text-quantum-cyan">{c.credentialId}</p>
                    <p className="text-[11px] text-ink-muted">
                      {c.recipientName} · {c.tier}
                    </p>
                  </div>
                  {c.revokedAt ? (
                    <Badge tone="rose">REVOKED</Badge>
                  ) : (
                    <Button size="sm" variant="danger" onClick={() => revokeVc(c.credentialId)}>
                      Revoke
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </motion.div>
      </AnimatePresence>
    </div>
  );
}
