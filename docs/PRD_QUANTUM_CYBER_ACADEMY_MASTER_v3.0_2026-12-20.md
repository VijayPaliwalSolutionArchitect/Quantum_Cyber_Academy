# Quantum Cyber Academy — Master PRD v3.0

| Field | Value |
|---|---|
| **Document ID** | `QCA-PRD-MASTER-v3.0-2026-12-20` |
| **Date** | `2026-12-20` |
| **Status** | Master target architecture + local Phase A/B/C reference implementation (`[LIVE LOCAL]`, `[ADAPTER READY]`, `[LEGAL GATE]`, `[DEFERRED §3.4]`). Supersedes v1.0 FINAL & v2.0 INTL on conflict; both remain binding otherwise. |
| **Baseline Implemented** | v1.0 (`90363cc`) → v2.0 (`6c5ef4a`) → **v3.0 (this release: 52 pages · 70 APIs · 100 Prisma models · 22/22 unit tests)** |
| **Brand** | **Quantum Cyber Academy** — *Think Deeper. Learn Smarter. Build the Future.* |
| **Operator** | **SHIVAM ITCS** (disclosed across every surface and market) |
| **Repository** | `https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy` |

> **Honest Scope Discipline:** Local build/test passing does **not** equate to commercial production readiness across international education markets. Market-specific legal opinions, third-party background checks, live payment/tax credentials, independent assistive-tech audits (ACR/VPAT), and EU AI Act Annex III conformity sign-off remain explicit launch gates (`[LEGAL GATE]`).

---

## 1. Executive Delta (v1.0 → v2.0 → v3.0)

- **v1.0 FINAL:** Brand, 3 learning divisions, catalogue, LMS, live booking, minor safeguarding foundations, Admin CMS/CRM.
- **v2.0 INTL:** International wrapper — ICU i18n dictionary (`en-GB`/`en-US`/`en-AU`/`en-IN`/`hi-IN`), multi-currency tax/VAT opinion gates, fail-closed DBS/WWCC tutor gate, SM-2 spaced review, mock exams, virtual classroom, Quantum Lab (`QC01`), DSAR/consent platform, `/admin/international`, `/status`.
- **v3.0 MASTER:** Enterprise learning & governance core — Skill Graph DAG + Bayesian Knowledge Tracing (BKT), multi-type server-graded question bank, unified entitlements precedence engine, UK/EU 14-day cooling-off refund evaluator, SHA-256 anti-enumeration guardian linkage, age-18 progression queue, GB/US/AU/IN crisis hotline & off-platform contact/grooming scanner, W3C Verifiable Credentials / Open Badges 3.0 signing + revocation registry, EU AI Act Annex III register & hard emotion-recognition ban, golden-set AI eval runner, prompt registry, safe zero-`eval()` arithmetic step verifier, ASA/CAP/FTC ad-claims linter, durable job queue / outbox / idempotency primitives, safer-recruitment `/tutor/apply`, `/accommodations`, and WCAG 2.2 AA `/accessibility`.

---

## 2. Integrity Rules, Non-Goals & Mentor Supply Principle

1. **Zero Fabricated Proof:** Testimonials require `consentRecorded && isVerified && APPROVED`. No inflated counts, guaranteed grades, or unverified accreditation claims (enforced via `lintMarketingCopy()`).
2. **Science vs. Philosophy Boundary:** Empirical evidence, open hypotheses, and philosophical arguments stay explicitly labelled in every locale.
3. **Under-18 Safeguarding:** Transactional communications only (never marketing to minors). No experiments on safeguarding, pricing, or safety surfaces for minors.
4. **Hard Biometric Ban (LGL-02 / EU AI Act Art 5):** Emotion recognition and biometric attention scoring are strictly prohibited and statically asserted absent in `tests/v3.test.ts`.
5. **Mentor Supply Gates Demand (§3.3):** With 2 founding mentors, live capacity is the binding constraint. Demand features gate on `TutorApplication` / `TutorTrainingRecord` / capacity forecast.

---

## 3. Build / Buy / Defer Matrix (§3.4)

| Capability | Decision | Trigger / Notes |
|---|---|---|
| Payments, tax, invoices | **Buy** (Stripe + Stripe Tax; Razorpay IN) | `[ADAPTER READY]` locally |
| Live classroom | **Buy** Zoom/Meet first; built-in whiteboard active | Build LiveKit SFU only at >300 sessions/month or residency mandate |
| Video hosting / captions | **Buy** Mux/Cloudflare + Whisper + human QA | ≥99% caption accuracy pre-publish |
| Code judge | **Self-host** Judge0/Piston (no egress, resource caps) | `[DEFERRED §3.4]` |
| Vector store | **pgvector** alongside PostgreSQL | Migrate from SQLite when moving to prod |
| SSO / LTI 1.3 / OneRoster / SCIM | Libraries + conformance suites | Activate on first signed school contract |
| LRS / xAPI / SCORM | **Defer** | Activate on first corporate LOI |
| Native mobile apps | **Defer** (PWA first) | 5k MAU + IAP margin approval |
| IRT calibration | **Defer** | ≥20k item responses |
| Proctoring | Human-invigilated + focus-lock only | **Never** webcam emotion inference |

---

## 4. Key v3.0 Domain Requirements Implemented Locally

| Domain | Requirement IDs | Status | Primary Artifacts |
|---|---|---|---|
| **Learning Engine** | `LRN-01..04` | `[LIVE LOCAL]` | `src/lib/mastery.ts`, `/api/v3/skill-graph`, `/api/v3/adaptive/next`, `/today`, `/practice` |
| **Assessment & Item Bank** | `ASM-01`, `ASM-04` | `[LIVE LOCAL]` | `QuestionBankItem` (MCQ/MULTI_SELECT/NUMERIC/FILL_BLANK), `/api/v3/practice/submit` |
| **Entitlements & Tenancy** | `ENT-01`, `ENT-04`, `FIN-03` | `[LIVE LOCAL]` | `src/lib/entitlements.ts`, `/api/v3/entitlements/check`, `/api/v3/admin/cooling-off` |
| **Guardian Linkage & Age** | `AGE-01..04` | `[LIVE LOCAL]` | `GuardianLink` (SHA-256 hash, anti-enumeration), `AgeTransitionEvent`, `/api/v3/guardian/invite`, `/api/v3/guardian/verify` |
| **Crisis & Moderation** | `MOD-01`, `MOD-05` | `[LIVE LOCAL]` | `src/lib/crisis.ts` (GB/US/AU/IN hotlines + grooming/contact redaction), `/api/v3/moderation/check` |
| **Tutor Supply Pipeline** | `TUT-01..02`, `SFG-06` | `[LIVE LOCAL]` | `TutorApplication`, `TutorTrainingRecord`, `/tutor/apply`, `/api/v3/tutor/apply` |
| **Verifiable Credentials** | `CRD-01`, `CRD-03` | `[LIVE LOCAL]` | `src/lib/credentials.ts` (HMAC-SHA256 W3C VC / OB 3.0; swap to Ed25519 DID in prod), `/credentials/verify/[id]`, `/api/v3/credentials/verify/[code]`, `/api/v3/admin/credentials/revoke` |
| **AI Governance & Safety** | `AIX-09..12`, `LGL-01..02` | `[LIVE LOCAL]` + `[LEGAL GATE]` | `src/lib/mathVerify.ts`, `/api/v3/ai/verify-step`, `/api/v3/admin/ai/evals/run`, `AiActRiskRecord`, `PromptVersion`, `EvalRun`, `AiCostLedger` |
| **Ad-Claims Linter** | `LGL-08` | `[LIVE LOCAL]` | `src/lib/adClaims.ts`, `/api/v3/admin/ad-claims/lint` |
| **Accommodations & A11y** | `EDU-07`, `CUR-11`, `DSN-08`, `LGL-07` | `[LIVE LOCAL]` + `[LEGAL GATE]` | `/accommodations`, `/api/v3/accommodations`, `/accessibility` (ACR/VPAT pending) |
| **Platform Ops Primitives** | `OPS-09..11` | `[LIVE LOCAL]` | `EventOutbox`, `JobRun`, `IdempotencyRecord`, `/api/v3/admin/jobs/replay` |
| **PostgreSQL Constraints** | `ENT-06`, `OPS-13` | `[ADAPTER READY]` | Apply exclusion constraint `(mentor, tstzrange)` on prod Postgres migration |

---

## 5. Compliance Matrix (Counsel Verification Required — `[LEGAL GATE]`)

- **EU AI Act:** Annex III education classification confirmation, technical documentation, post-market monitoring; **Art 5 emotion-recognition prohibition enforced in code**.
- **GDPR:** Art 8 child consent age thresholds by member state, Art 22 human review for grades/predictions, DPIAs for AI & classroom flows.
- **UK:** Online Safety Act (OSA) children's access + illegal-content assessments, ICO Children's Code, KCSIE-aligned safer recruitment, DBS + update service.
- **US:** COPPA (as amended), FERPA school DPAs, Section 508/ADA, state student-privacy addenda, SOC 2 Type I roadmap for districts.
- **AU:** WWCC, Privacy Act APPs, eSafety & registered Children's Online Privacy Code readiness.
- **Tax & Reporting:** UK VAT opinion (company tuition vs individual teacher exemption; digital courses standard-rated), AU/IN GST, US sales tax, EU OSS, DAC7/UK DPI reporting, IR35/worker-status assessment.
- **Content & Consumer:** Exam-board past-paper copyright licensing, 14-day cooling-off + digital-content waiver copy, ASA/CAP/FTC advertising compliance.

---

## 6. Open Decisions for Owner Confirmation (§13)

1. **Live Classroom Timing:** Stay Zoom/Meet-first until >300 monthly sessions or invest earlier in self-hosted LiveKit SFU?
2. **Native Mobile Apps:** Stay PWA-first or set a target MAU / IAP margin threshold for iOS/Android wrappers?
3. **Accreditation Posture:** Remain honest "Certificate of Completion / Assessed" or pursue BAC/CPD external accreditation?
4. **US Mentor Sourcing:** Hire US-local contractors or schedule India-based mentors (worker-status & timezone quality implications)?
5. **Cyber Range (`LAB-04`):** Build isolated self-hosted CTF targets or partner (HTB/TryHackMe-style)?
6. **Quantum Computing (`QC01`):** Author full curriculum in-house or co-develop with a specialist partner?

---

## 7. Revision History

| Version | Date | Commit | Summary |
|---|---|---|---|
| `v1.0 FINAL` | 2026-12-20 | `90363cc` | UK launch platform: 35 pages · 38 APIs · 47 models |
| `v2.0 INTL` | 2026-12-20 | `6c5ef4a` | International blueprint & implementation: 45 pages · 54 APIs · 75 models |
| `v3.0 MASTER` | 2026-12-20 | `a3ae09b` | Enterprise learning engine, governance, AI safety & verification: **52 pages · 70 APIs · 100 models · 22/22 unit tests** |
