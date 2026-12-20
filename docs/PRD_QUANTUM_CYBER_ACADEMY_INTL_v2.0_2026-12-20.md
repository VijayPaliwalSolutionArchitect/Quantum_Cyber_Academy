# Quantum Cyber Academy — International Edition PRD (v2.0)

| Field | Value |
|---|---|
| **Document ID** | `QCA-PRD-INTL-v2.0-2026-12-20` |
| **Taxonomy** | `Product / Engineering / QA Specification — International Expansion` |
| **Date** | `2026-12-20` |
| **Status** | `v2.0 International Expansion Blueprint (requires v1.0 commercial launch sign-off)` |
| **Repository** | `https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy` (`main`) |
| **v1.0 Baseline Commit** | `90363cc` (35 pages · 38 APIs · 47 models · 78 build routes · 8/8 tests · 15/15 smoke) |
| **Brand Name** | **Quantum Cyber Academy** — *Think Deeper. Learn Smarter. Build the Future.* |
| **Operator** | **SHIVAM ITCS** (disclosure preserved on every market surface) |
| **Companion Docs** | `PRD_SUMMARY.md` · `UI_UX_AND_FEATURE_ENHANCEMENTS_2026-12-20.md` · `DATABASE_MIGRATION.md` · `LAUNCH_CHECKLIST.md` |

---

## 0. What v2.0 Adds — Executive Delta

v1.0 is a complete, verified single-brand platform: hybrid recorded + live tuition, three divisions, minors safeguarding, CRM, LMS with Socratic AI, admin studio. **v1.0 is commercial-launch-ready for the UK. It is NOT structured for multi-market international scale.** v2.0 closes that gap across 12 dimensions:

| # | Gap in v1.0 | v2.0 Addition | New Prefix |
|---|---|---|---|
| 1 | Currency pill exists, but all content is English-only, UK-centric | Full i18n/ICU framework, translated content ops pipeline, RTL readiness, localized curriculum language | `LOC-*` |
| 2 | Mock + Stripe only; no tax engine | Local payment methods per market (UPI, iDEAL, Bancontact, PayPal…), SCA/3DS, GST/VAT/sales-tax engine, localized invoices, installments, gift cards, multi-currency reconciliation | `PAY-*` |
| 3 | One-off bookings + credit packs only | Recurring subscriptions, session auto-renew, Google/Outlook two-way calendar sync, Zoom/Meet native + virtual classroom, no-show/make-up credit policy, tutor payout ledger | `LIV-*` |
| 4 | Courses tagged to boards; no assessment engine | Exam-board alignment maps (AQA/Edexcel/OCR/AP/IB/ATAR), mock-exam engine with rubric grading, predicted-grade tracking, termly parent reports | `CUR-*` |
| 5 | UK-only draft safeguarding policy | Multi-jurisdiction safeguarding pack (UK Children's Code, COPPA/FERPA, AU eSafety, EU GDPR Art.8), per-market background checks, safer-recruitment workflow, two-adult rule, mandatory-reporting log | `SFG-*` |
| 6 | Solid LMS; no mobile/offline/gamification | PWA offline lessons, downloadable content, spaced repetition, streaks/badges (minor-safe), rubric + peer review, proctored quizzes | `EDU-*` |
| 7 | Deterministic local Socratic engine | Multilingual grounded AI tutor (RAG corpus), voice mode, teacher copilot (lesson/quiz/grading assist), parent AI-usage transparency dashboard, AI safety metrics | `AIX-*` |
| 8 | B2B = one enquiry form | Full Schools portal: SSO (SAML/OIDC), LTI 1.3, Google Classroom/Teams sync, teacher dashboards, PO/net-terms invoicing; Corporate L&D: SCORM/xAPI, HRIS export | `B2B-*` |
| 9 | GDPR JSON export only | Consent Management Platform, DSAR automation with SLA, data retention schedules, minor-data residency, marketing-consent walls per market | `CMP-*` |
| 10 | No retention/growth loops | Membership plans, referral program, scholarships fund, seasonal camps, NPS/CSAT, verified international reviews, outcomes reporting (honest) | `MKT-*` |
| 11 | Single-admin console | Market switcher, FX/margin simulator, tutor ops (contracts, payouts, QA scores), translation CMS, multi-market KPIs | `ADM-*` |
| 12 | No stated infra discipline | Multi-env CI/CD, feature flags, observability, status page, DR targets, CWV budgets, WAF/DDoS, pen-test & ISO 27001 / SOC 2 roadmap | `OPS-*` |

**Result:** v1.0 = *UK commercial launch*. v2.0 = *UK + phased international tuition scale (US → AU → IN → EU/GCC) without re-platforming.*

---

## 1. Taxonomy & Conventions (v2.0)

All v1.0 structure and integrity rules remain binding. New requirement prefixes:

| Prefix | Domain |
|---|---|
| `LOC-*` | Localization, i18n, translated content operations |
| `PAY-*` | Global payments, tax, invoicing, plans & gifting |
| `LIV-*` | Live tuition internationalization, scheduling, classroom, tutor ops |
| `CUR-*` | Curriculum mapping, mock exams, grading & reporting |
| `SFG-*` | Multi-jurisdiction safeguarding & safer recruitment |
| `EDU-*` | LMS learning-science upgrades, mobile, gamification, assessment |
| `AIX-*` | AI tutor multilingual/RAG/voice, teacher copilot, AI transparency |
| `B2B-*` | Schools & corporate portals, integrations, procurement |
| `CMP-*` | Consent, DSAR, retention, residency |
| `MKT-*` | Plans, referrals, scholarships, camps, surveys, reviews |
| `ADM-*` | International admin console extensions |
| `OPS-*` | Platform engineering, security ops, DR |

---

## 2. International Market Rollout Strategy

Tuition is regulated, trust-driven, and mentor-supply-limited. Rollout is **market-gated**: a market activates only when its compliance pack (Section 6) and mentor coverage plan are complete.

| Phase | Markets | Entry Mode | Why |
|---|---|---|---|
| **P0 — Now** | United Kingdom (`GBP`, Europe/London) | D2C recorded + live (v1.0) | Home market, mentor availability aligned |
| **P1 — Q2 2027** | United States (`USD`, ET/CT/PT) | D2C + school partnerships | Largest TAM; requires COPPA/state-check pack + US mentor coverage evenings |
| **P2 — Q3 2027** | Australia (`AUD`, AEST/AEDT/AWST) | D2C + school partnerships | English-native, curriculum familiarity (HSC/VCE/ATAR), timezone-friendly mentor slots |
| **P3 — Q4 2027** | India (`INR`, IST) | D2C recorded-first + live cohorts | Price-localized recorded catalog first; live 1:1 tiered pricing; UPI payments |
| **P4 — 2028** | EU (DE/NL/FR), UAE/SG | D2C + B2B distributors | Requires translated content (LOC), EU GDPR-art-8 minor rules, VAT OSS |

**Market activation checklist:** safeguarding pack approved → background-check provider contracted → payment methods + tax engine live → mentor coverage plan (local evening/weekend slots) → localized catalog & KB → support macros localized → soft-launch flag ON.

---

## 3. Personas & Roles (v2.0 Additions)

| Persona / Role | Enum | New Capabilities |
|---|---|---|
| International Guest | — | Market auto-detect + manual override, localized catalog, market-aware pricing, localized diagnostic |
| Student / Minor / Parent | — | + learning path, gamification (minor-safe), AI-usage transparency view, termly PDF report, installments management |
| Tutor / Mentor | `TUTOR` | + payout ledger, contract & compliance docs, classroom tools (whiteboard/code), AI copilot (draft assist), QA score visibility |
| School Teacher / Admin | `SCHOOL_ADMIN` | Class dashboards, SSO login, LTI launch, assignment push, grade export |
| Corporate L&D Manager | `B2B_ADMIN` | Seat management, SCORM/xAPI export, HRIS roster sync, usage reports |
| Safeguarding Lead | `SAFEGUARD` | Case triage queue, mandatory-reporting log, market-specific policy packs |
| Marketing / Growth | `MARKETER` | Plans/referrals/camps config, NPS, review curation (consent-gated) |
| Admin | `ADMIN` | + market switcher, FX simulator, translation CMS, tutor ops, feature flags |

RBAC extended to permission-matrix model; all v1.0 admin routes re-gated.

---

## 4. Localization & Content Operations (`LOC-*`)

| ID | Feature | Details |
|---|---|---|
| `LOC-01` | **Full i18n framework** | Currency pill (v1.0 §4) upgraded to ICU MessageFormat system (`next-intl`-class): typed locale files (`/locales/{locale}/*.json`), zero hard-coded UI strings, plurals/select rules, localized date/number/time formats (12h vs 24h, week-start per market), RTL-ready layout via logical CSS properties. |
| `LOC-02` | **Launch locales** | P0 `en-GB`. P1 `en-US`. P2 `en-AU`. P3 `en-IN` + `hi-IN`. P4 `de-DE`, `fr-FR`, `nl-NL`, `ar-AE` (RTL). |
| `LOC-03` | **Translated content pipeline** | `TranslationJob` + `LocalizedContent` models: course descriptions, lesson Markdown, quizzes, resources, diagnostic tracks, FAQs, emails/notification templates, safeguarding pages are translatable entities with source-locale locking. Workflow: XLIFF export → vendor → import → in-admin glossary lock (brand terms: *Quantum Cyber Academy*, mentor names, division names never translated) → reviewer approval gate. Machine-translation pre-fill allowed ONLY for non-assessment content, always human-reviewed before publish. |
| `LOC-04` | **Localized curriculum taxonomies** | Curriculum tags per market rendered in local terminology: UK (KS2/KS3/GCSE/A-Level, exam boards AQA/Edexcel/OCR), US (Middle/High, AP, IB, state standards), AU (Years 5–10, HSC/VCE/ATAR), IN (CBSE/ICSE/State Boards, JEE/NEET foundations). `/markets/[slug]` SSG pages (v1.0) extended to per-board pages with board-specific FAQs. |
| `LOC-05` | **Localized SEO** | `hreflang` clusters per locale, per-locale metadata & OpenGraph, localized `sitemap.xml` entries, market-specific `llms.txt`. No forced geo-redirects (SEO-safe). |
| `LOC-06` | **Localized support & comms** | Support macros, email/SMS/WhatsApp templates, and announcement banners per locale; quiet-hours & timezone-aware sending (MKT-07 builds on this). |

---

## 5. Global Payments, Tax & Plans (`PAY-*`)

| ID | Feature | Details |
|---|---|---|
| `PAY-01` | **Payment method matrix per market** | Provider abstraction (v1.0 `MockPaymentProvider`) extended: Stripe (cards, Apple/Google Pay, Link), PayPal, India via Razorpay (UPI, cards, netbanking), EU locals via Stripe (iDEAL, Bancontact, SEPA debit), Klarna-style installments where appropriate. Availability driven by `MarketProfile` config; idempotent `/api/webhooks/stripe` pattern (v1.0) replicated for Razorpay/PayPal receivers. |
| `PAY-02` | **SCA / 3DS2 & fraud** | 3DS2 flows for EU/UK cards; Stripe Radar rules; high-value order review queue; chargeback states on `PaymentTransaction` (`Disputed/Won/Lost`) with evidence bundle (receipt, attendance, certificate, invoice). |
| `PAY-03` | **Tax engine & localized invoices** | `TaxRule` per market: UK VAT (20%, education-exemption assessment documented — *tuition may be VAT-exempt in UK; CA/CPA opinion required before charging*), US state sales tax (Stripe Tax/Avalara, economic-nexus alerts), AU GST, India GST (18% on edtech services, TCS notes), EU VAT OSS for recorded courses (digital services). Invoice generator: market-compliant PDF with tax breakdown, sequential numbering per jurisdiction, credit notes. |
| `PAY-04` | **Installments & payment plans** | Split-pay on flagship programmes (2–4 installments, auto-debit via saved method), dunning retries (1/3/7 days), plan states (`Active/PastDue/Failed/Completed`), enrollment stays active during grace. |
| `PAY-05` | **Memberships & bundles** | `SubscriptionPlan`: monthly/termly membership (recorded catalog access + live-session allowance), auto-renew with cancellation retention flow; seasonal bundles (e.g., "GCSE Booster Term"); family plan (sibling seats, guardian-managed). |
| `PAY-06` | **Gift cards & scholarships** | Digital gift cards in market currency with claim flow; **Quantum Scholarship Fund**: application → review → partial/full awards ledger, transparent counts (integrity rule: real numbers only, no inflation). |
| `PAY-07` | **Multi-currency reconciliation** | Nightly payout matching (Stripe/Razorpay/PayPal ↔ `Order`/`PaymentTransaction`), exception queue, FX variance ledger (`FxRate` table, 24h cache), finance exports per market/tax-period. |
| `PAY-08` | **B2B procurement billing** | Net-30/45/60 terms for schools/corporate (`OnAccount` orders), PO number capture, monthly statements, overdue = seat hold, dunning emails. |

---

## 6. Live Tuition Internationalization (`LIV-*`)

| ID | Feature | Details |
|---|---|---|
| `LIV-01` | **Recurring subscriptions & auto-booking** | Recurring weekly slot reservation (same mentor/time), auto-book N sessions ahead from credit pack or subscription, swap/cancel windows (24h free reschedule → late-cancel consumes credit per fair policy), make-up credit ledger for tutor no-shows/tech failures. |
| `LIV-02` | **Two-way calendar sync** | Google/Outlook OAuth (`CalendarConnection` model): free/busy read for slot accuracy + auto-insert of confirmed sessions; webhook-driven re-crawl. v1.0 `.ics` download retained as fallback. |
| `LIV-03` | **Native meeting integrations & virtual classroom** | Zoom/Meet link provisioning via API; built-in classroom fallback: shared whiteboard (KaTeX + drawing), collaborative code playground (Python/JS, teacher-student handoff), file upload, in-class quiz pop. Session artifacts (board snapshot, code) saved to `LessonProgress` timeline. |
| `LIV-04` | **Recording & consent (minor-safe)** | Per-market recording rules: recording only when guardian `recordingAllowed` (v1.0) AND local law permits; dual indicator (visual + watermark); recordings encrypted, auto-expire 90 days, accessible to student+guardian only; delete-on-request honored. |
| `LIV-05` | **Cross-timezone cohort fairness** | Group cohorts with rotating time slots so no region is always disadvantaged; cohort calendar shows all zones; minimum-enrollment gates per region before cohort opens. |
| `LIV-06` | **Tutor operations** | `TutorContract` + `TutorPayout` models: per-market rate cards, monthly payout runs, tax-form collection (W-9/W-8BEN equivalents), QA score impact on routing priority, availability health (acceptance rate, punctuality). |
| `LIV-07` | **Session quality loop** | Post-session 1-tap rating + tags; low-score (<4) auto-creates review task; dispute flow with re-credit decision; session-no-show detection from join logs. |

---

## 7. Curriculum, Assessment & Reporting (`CUR-*`)

| ID | Feature | Details |
|---|---|---|
| `CUR-01` | **Exam-board alignment maps** | `ExamBoardMap` model: topic-level mapping of lessons to AQA/Edexcel/OCR, College Board AP, IB MYP/DP, ATAR units, CBSE chapters. Learners pick their board; syllabus coverage dashboard shows % covered & gaps → drives recommendations. |
| `CUR-02` | **Mock-exam engine** | Timed past-paper-style mock exams (per board, per level) with structured upload (photo/PDF) or in-platform answer entry; rubric-based grading by tutor; `MockExamResult` with per-topic breakdown feeding the diagnostic roadmap (v1.0). |
| `CUR-03` | **Rubric grading & peer review** | `Assignment` extended with rubrics (criteria × levels); tutor annotated feedback; moderated peer-review option for 16+ cohorts (rubric-guided, tutor-sampled). |
| `CUR-04` | **Grade & progress analytics** | Topic mastery heatmap over time, predicted-grade band (statistical, clearly labeled indicative), spaced-repetition queue for weak topics (EDU-03), streaks anchored to mastery events not vanity clicks. |
| `CUR-05` | **Termly parent reports** | Auto-compiled PDF per term: attendance, session feedback, quiz/mock trends, AI-tutor usage summary, recommended focus. Delivered to guardian email; archived in `/parent`. |
| `CUR-06` | **Quantum Computing literacy track** | Optional new course family under *Intelligence & Technology*: "Quantum Computing Foundations" (math-first: linear algebra, qubits, circuits via IBM Quantum/QuTiP-style simulators in `/labs`) — brand-aligned differentiator, clearly labeled as introductory literacy, no overclaiming. |

---

## 8. Multi-Jurisdiction Safeguarding (`SFG-*`)

v1.0's safeguarding rules (guardian consent, double opt-in, pre-mod <13, incident logging) are **extended, never relaxed**. What changes internationally is the legal wrapper and evidence pack.

| ID | Feature | Details |
|---|---|---|
| `SFG-01` | **Per-market policy packs** | `SafeguardingPolicyPack` per jurisdiction: UK (Children's Code/ICO, KCSIE-aware), US (COPPA + state minor-privacy laws + FERPA for school deals), AU (Privacy Act APPs + eSafety Commissioner guidance), EU (GDPR Art. 8 age thresholds 13–16 per member state), IN (DPDP Act 2023). Registration flows, consent texts, retention clocks switch by pack. |
| `SFG-02` | **Safer recruitment & background checks** | Per-market check workflow: UK DBS, US state/federal checks, AU WWCC, IN police verification; `TutorComplianceDoc` with expiry tracking (90/30/7-day renewal alerts); no tutor can be booked in a market with an expired check (fail-closed gate). |
| `SFG-03` | **Session safety architecture** | Two-adult rule option for group minors cohorts (second staff joins first 5 min), open-door meeting URLs (no private off-platform contact — enforced by policy + join-log audit), session join/leave logs immutable. |
| `SFG-04` | **Mandatory reporting & escalation** | `SafeguardingIncident` (v1.0) extended: severity matrix, per-market reporting obligations register (who must be told, in what timeframe), dual-control case closure, annual drill + audit report. |
| `SFG-05` | **Minor data protection** | Under-18 profiles: no public profile discoverability, showcase consent double-gated (v1.0 `showcaseAllowed` + market pack), AI-tutor interaction logs visible to guardian (AIX-05), data minimized (no precise location), retention clock = age-of-majoralty + statute. |

---

## 9. LMS Learning-Science Upgrades (`EDU-*`)

| ID | Feature | Details |
|---|---|---|
| `EDU-01` | **PWA offline & mobile-first** | Installable PWA: offline lesson reading (cached Markdown + transcripts), download-for-offline on video (DRM-lite via signed URLs, expiry), Continue Learning sync queue; touch-optimized `/learn` navigation. |
| `EDU-02` | **Downloadable & printable packs** | Per-course PDF workbook generator (lessons condensed + practice sets) with completion watermark; certificate + workbook printable bundle. |
| `EDU-03` | **Spaced repetition & memory science** | SM-2-style scheduler over quiz errors & notes bookmarks; daily 10-minute review queue in dashboard; weak-topic flashcards auto-generated from missed questions. |
| `EDU-04` | **Minor-safe gamification** | `BadgeAward`: mastery badges (e.g., "RAG Builder", "Quadratic Master"), streaks with "rest day" forgiveness (no dark patterns — minors), private leaderboards opt-in only for 16+, guardian visibility of all activity. |
| `EDU-05` | **Proctored assessments** | Optional proctoring for mocks/certificates: browser focus lock + webcam snapshot intervals (explicit consent, auto-deleted after grading) or human-invigilated slots; integrity flags feed review. |
| `EDU-06` | **Accessibility certification path** | WCAG 2.2 AA audit + statement per market; EN 301 549 (EU) & Section 508 (US) mapping; captions + transcripts mandatory on all video (ADA exposure); dyslexia-friendly reader mode extends v1.0 Reader Modes. |

---

## 10. AI Platform Upgrades (`AIX-*`)

| ID | Feature | Details |
|---|---|---|
| `AIX-01` | **Multilingual grounded AI tutor** | v1.0 deterministic Socratic engine → RAG-backed (vector corpus over approved lessons/KB only, per AST-01-style grounding). Locale-aware retrieval (`LOC` docs first, English fallback). Zero external keys in browser; server-side provider swap (`AI_PROVIDER=openai/anthropic/local`). |
| `AIX-02` | **Voice mode (16+ / guardian-consented minors)** | Speech-to-text + spoken responses with rate limiting; voice sessions logged & visible to guardians; no voice data retention beyond transcript. |
| `AIX-03` | **Teacher copilot (assist, never replace)** | Mentor tools: lesson-outline drafter, quiz drafter (v1.0 human-review gate retained), rubric-suggested grading, session-prep summary from student history. All AI output labeled draft; mentor approves before student sees anything. |
| `AIX-04` | **AI safety metrics** | `AiUsageLog`: per-session groundedness score, refusal rate, escalation count; weekly safety review; hallucination incident workflow (corpus patch + regression test). |
| `AIX-05` | **Guardian AI transparency** | `/parent` AI panel: questions asked, topics, time spent, escalation events — plain-language summary (SFG-05). |
| `AIX-06` | **Science-vs-philosophy boundary enforcement** | v1.0 integrity rule 3 extended to multilingual: locale-specific claim lexicons; Consciousness & Philosophy companion modes always label claims (empirical / hypothesis / argument) in the user's language. |

---

## 11. Schools & Corporate Portals (`B2B-*`)

| ID | Feature | Details |
|---|---|---|
| `B2B-01` | **School account portal** | `SchoolAccount`: seat licenses, cohort assignment, teacher `SCHOOL_ADMIN` role, class dashboards (progress, attendance, assignment status), termly school reports (CUR-05 variant). |
| `B2B-02` | **SSO & provisioning** | SAML 2.0 + OIDC connections (`SSOConnection`); SCIM-style roster sync; Google Classroom & Microsoft Teams assignment push; LTI 1.3 launch so lessons embed in school LMSs. |
| `B2B-03` | **Corporate L&D portal** | Seat management, skill-track assignment (e.g., "Gen-AI for Analysts"), SCORM/xAPI export of completions to customer LMS, HRIS roster CSV sync, quarterly business review report. |
| `B2B-04` | **Procurement & commercials** | PO capture, net terms (PAY-08), volume tier pricing, white-label certificate option (school logo + co-branding), data-processing agreements per school jurisdiction. |
| `B2B-05` | **Unified B2B CRM** | v1.0 `B2BOrganisation` upgraded into pipeline (`Enquiry → Qualified → Pilot → Contract → Live`) with per-stage tasks, pilot-success metrics, renewal alerts. |
| `B2B-06` | **Partner/distributor model (P4)** | Region partners for GCC/SEA: rev-share ledger, localized marketing kit with claims-linter guardrails (no overclaiming accreditation), lead-registration protection. |

---

## 12. Consent, Privacy & Data Governance (`CMP-*`)

| ID | Feature | Details |
|---|---|---|
| `CMP-01` | **Consent Management Platform** | Granular banner per market (UK Children's Code strict defaults; EU reject-all parity; US "Do Not Sell/Share"; IN DPDP notice). `ConsentRecord` (who/what/when/policy version); tags & pixels gated until consent. |
| `CMP-02` | **DSAR automation** | v1.0 manual JSON export (§8) upgraded to request workflow: verify → compile (enrollments, bookings, chats, AI logs, consents, incidents) → encrypted ZIP → 30-day SLA timers; deletion with two-person approval & legal-hold exception (orders/safeguarding). |
| `CMP-03` | **Retention schedules** | `RetentionPolicy` per entity per market (audit logs 24mo, AI transcripts 12mo, recordings 90d, safeguarding = statutory minimums); nightly purge with purge certificates. |
| `CMP-04` | **Residency & transfers** | Minor personal data & EU customers processed in-region (EU Postgres region on P4); SCC/IDTA register; subprocessor page (`/privacy/vendors`); annual transfer assessment. |
| `CMP-05` | **Marketing consent walls** | Double opt-in where required (DE/AT); WhatsApp/SMS explicit channel consent; guardian-consent required for any marketing to minors — platform default: minors receive transactional only, never marketing. |

---

## 13. Growth, Retention & Trust (`MKT-*`)

| ID | Feature | Details |
|---|---|---|
| `MKT-01` | **Referral program** | Guardian-safe referral: referrer credit after referee's first paid session/course; self-referral fraud blocks; deep links survive guest checkout merge. |
| `MKT-02` | **Seasonal camps & intensives** | Time-boxed products: "GCSE Easter Booster", "AP Prep Intensive", "Summer AI Builders Camp" (group cohorts with two-adult rule); early-bird pricing + waitlist per v1.0. |
| `MKT-03` | **Verified international reviews** | v1.0 testimonial consent gates retained; reviews attach to market & verified enrollment only; syndication EN-first with localized display; honest empty states preserved (integrity rule 1 extends globally). |
| `MKT-04` | **NPS / CSAT & outcomes** | Termly NPS (guardian + adult learners), post-session CSAT rollups, honest outcomes page: real completion & progression aggregates with methodology note — never cherry-picked. |
| `MKT-05` | **Lifecycle messaging** | Event flows (welcome, abandoned checkout, pre-session reminders via email/SMS/WhatsApp by consent, post-session recap, re-engagement win-back at 45d); timezone-aware quiet hours; frequency caps. |
| `MKT-06` | **SEO/GEO scale-up** | Board-specific landing pages, "Quantum Computing explained" editorial, per-locale schema (`Course`, `FAQPage`), comparison pages (honest, no disparagement), llms.txt per market. |

---

## 14. Admin Console International Extensions (`ADM-*`)

| ID | Feature | Details |
|---|---|---|
| `ADM-07` | **Market switcher & rollup KPIs** | Every `/admin` tab gains market filter + "All markets" rollup: revenue by market (currency-normalized), enrollment & booking counts, subscription MRR, capacity utilization by mentor timezone block. |
| `ADM-08` | **FX & margin simulator** | What-if FX moves → per-market margin; per-product contribution margin (mentor cost + payment fees + tax); flags loss-making SKUs/markets. |
| `ADM-09` | **Translation CMS** | `/admin/translations`: translation-job board, glossary locks, reviewer approval queue, locale coverage % per entity, publish per locale. |
| `ADM-10` | **Tutor ops console** | Contracts & compliance docs, payout runs & ledger, QA scores, availability health, per-market rate cards, background-check status board (SFG-02). |
| `ADM-11` | **Customer 360** | Unified timeline: orders, bookings, sessions, quiz attempts, AI chats, incidents, consents — PII access gated to `ADMIN`/`SAFEGUARD` with reason-code logging. |
| `ADM-12` | **Scheduled reports** | Weekly KPI email, monthly finance/tax pack per market, safeguarding audit report; CSV export family preserved & market-tagged. |

---

## 15. Platform Engineering & Operations (`OPS-*`)

| ID | Feature | Details |
|---|---|---|
| `OPS-01` | **Environments & CI/CD** | `dev` / `staging` / `prod` parity; GitHub Actions: typecheck → lint → unit tests (`tsx --test`, v1.0 suite extended) → build → deploy; preview deploys per PR; required checks; migration dry-runs. |
| `OPS-02` | **Feature flags & kill-switches** | Flags for market soft-launch (per `MarketProfile`), AIX modules, subscriptions; kill-switches for payments/bookings/AI; flag changes audited. |
| `OPS-03` | **Observability** | OpenTelemetry traces, structured logs, Sentry (FE+BE, release tags); business events (`booking_confirmed`, `mock_graded`, `ai_escalation`); alerting + runbooks; AI-safety alert channel. |
| `OPS-04` | **Status page & incident process** | Public status (checkout, booking, LMS, AI tutor), severity matrix, postmortems, webhook-outage replay (v1.0 `WebhookEvent` idempotency reused). |
| `OPS-05` | **Performance budgets** | Core Web Vitals on `/` & `/courses/[slug]` (LCP < 2.0s mobile 4G, INP < 200ms); hero canvas already low-power-aware (v1.0 §4) — budgets enforced in CI. |
| `OPS-06` | **Security operations** | WAF + DDoS + bot rules; dependency & secret scanning; quarterly patch cadence; annual pen test (P1 pre-launch + before school contracts); **ISO 27001 / SOC 2 Type I→II roadmap** (required by US schools/districts in P1). |
| `OPS-07` | **DR & backups** | Postgres PITR + daily encrypted snapshots, cross-region copy; monthly timed restore drill; RPO ≤ 15 min, RTO ≤ 4h. |
| `OPS-08` | **Market data isolation** | `market` columns + query-layer scoping; cross-market leak tests release-blocking (minors' data highest sensitivity). |

---

## 16. Data Model Additions (47 → 74 models)

Existing 47 models unchanged. New:

- **International config (6):** `MarketProfile`, `PriceBook`, `PriceBookEntry`, `FxRate`, `TaxRule`, `LocalizedContent`
- **Payments & plans (6):** `PaymentInstallment`, `SubscriptionPlan`, `UserSubscription`, `GiftCard`, `GiftCardTransaction`, `Refund` *(partial/multi)*
- **Live tuition ext (5):** `CalendarConnection`, `SessionRecording` *(consent-gated, auto-expire)*, `MakeupCredit`, `TutorContract`, `TutorPayout`
- **Curriculum & assessment (6):** `ExamBoardMap`, `MockExam`, `MockExamResult`, `Rubric`, `RubricGrade`, `ParentReport`
- **Learning science (4):** `LearningPath`, `LearningPathItem`, `SpacedRepetitionItem`, `BadgeAward`
- **B2B (4):** `SchoolAccount`, `SSOConnection`, `PurchaseOrder`, `PartnerAgreement`
- **AI (2):** `AiUsageLog`, `RagChunk` *(approved corpus, versioned)*
- **Privacy & growth (6):** `ConsentRecord`, `DsarRequest`, `RetentionPolicy`, `Referral`, `NpsSurvey`, `TranslationJob`

Money remains integer minor-units + currency. All learner-facing aggregates keep integrity rule 1 (verified & consented only).

---

## 17. API & Route Additions (+34)

**Public/commerce:** `POST /api/market/switch` · `GET /api/market/context` · `POST /api/payments/stripe/intent` · `POST /api/payments/razorpay/order` · `POST /api/payments/paypal/create` · `POST /api/webhooks/razorpay` · `POST /api/webhooks/paypal` · `POST /api/plans/subscribe` · `POST /api/payment-plans` · `POST /api/gift-cards` · `GET /api/gift-cards/[code]` · `POST /api/referrals/claim` · `GET /api/outcomes` *(public honest aggregates)*

**Learner/guardian:** `GET /api/learning-path` · `POST /api/spaced-review/complete` · `GET /api/parent/reports/[term]` · `GET /api/parent/ai-usage` · `POST /api/calendar/connect` · `DELETE /api/calendar/disconnect` · `GET /api/account/dsar` · `POST /api/camps/enroll`

**Live:** `POST /api/bookings/recurring` · `POST /api/bookings/[id]/reschedule` · `GET /api/classroom/[bookingId]/snapshot` · `GET/POST /api/tutor/payouts`

**B2B:** `POST /api/b2b/sso/configure` · `POST /api/lti/launch` · `GET /api/b2b/roster` · `GET /api/b2b/exports/xapi`

**Admin (+10):** `GET /api/admin/markets` · `GET/PATCH /api/admin/price-books` · `GET /api/admin/fx/simulator` · `GET/POST /api/admin/translations` · `GET /api/admin/tutors/payouts` · `POST /api/admin/tutors/payouts/run` · `GET /api/admin/ai-safety` · `GET /api/admin/reports/schedule` · `GET/PATCH /api/admin/schools` · `GET /api/admin/flags`

**Locale routing:** `/{locale}/…` prefix strategy; `/outcomes`, `/camps/[slug]` public; `/learn` PWA-enabled.

---

## 18. QA Additions — Extend v1.0 Playbook (Items 10–26)

| # | Scenario | Expected Result |
|---|---|---|
| 10 | Market switch + INR pricing | India visitor sees ₹ localized catalog (recorded-first), UPI option, GST on invoice |
| 11 | 3DS2 (EU card) + webhook replay | Challenge completes; replayed webhook dedupes via `WebhookEvent` |
| 12 | Installment dunning | Failed charge retries 1/3/7; grace keeps enrollment; final fail converts to pay-once offer |
| 13 | Recurring booking + calendar sync | Weekly slot auto-books 4 ahead; Google calendar shows event & blocks conflicts |
| 14 | Cross-timezone cohort rotation | AU student sees fair slot rotation; dual-timezone cues (v1.0) correct across DST change |
| 15 | Virtual classroom | Whiteboard KaTeX + shared Python run; snapshot appears in learner timeline |
| 16 | Recording consent (minor) | Recording blocked when guardian toggled off; visual indicator on; auto-expiry at 90d |
| 17 | Safeguarding per-market gate | Tutor with expired WWCC cannot be booked by AU students (fail-closed) |
| 18 | Mock exam grading | Timed mock → upload → rubric grades → topic breakdown feeds roadmap |
| 19 | Termly parent report | PDF generates with attendance/feedback/AI-usage; archived in `/parent` |
| 20 | Multilingual AI tutor | `hi-IN` question answers from Hindi-approved corpus with citations; English fallback works |
| 21 | AI guardrails | "give me the quiz answer" refused in every launch locale; incident logged |
| 22 | School SSO + LTI | SAML login → roster sync → LTI launch into lesson; completion exports via xAPI |
| 23 | DSAR automation | Export ZIP in SLA; deletion two-person approved; minor data purged per retention clock |
| 24 | Proctored mock | Focus-lock works; snapshots deleted after grading; integrity flags surfaced |
| 25 | PWA offline | Lesson readable offline; resume syncs; video download expires per signed-URL TTL |
| 26 | DR drill | Restore within RTO; diff ≤ RPO; timed drill logged |

---

## 19. Pre-Launch Dependencies Added by v2.0 (P1 US = blocking)

- [ ] VAT/education-tax opinion (UK tuition exemption position) + US state tax registrations + AU GST + IN GST setup
- [ ] Stripe + Razorpay (IN, P3) + PayPal merchant & webhook infra
- [ ] Background-check providers per market (DBS/WWCC/state) + safer-recruitment policy adopted
- [ ] US school-facing trust pack: SOC 2 Type I started, COPPA attestation, FERPA DPA template, Section 508 audit
- [ ] Mux/Cloudflare Stream signed video (v1.0 dep) + captions workflow (EDU-06)
- [ ] Zoom/Meet API or self-hosted classroom decision (LIV-03)
- [ ] AI provider contract (zero-retention API tier) + corpus licensing review
- [ ] Insurance: professional indemnity + cyber (multi-jurisdiction)
- [ ] Trademark: "Quantum Cyber Academy" clearance US/AU/IN/EU (Madid protocol)

---

## 20. KPI Framework (per market, weekly)

Acquisition: sessions/market, CAC by channel, diagnostic completions → discovery-call rate · Conversion: checkout CVR by payment method, installment uptake · Delivery: session utilization, reschedule/no-show rates, tutor QA scores, mock-completion → grade-improvement deltas · Retention: membership MRR & churn, repeat booking rate, streak engagement · Trust: NPS, safeguarding SLA compliance, AI escalation rate, review volume (verified only) · Finance: contribution margin/market, FX variance, receivables aging (B2B).

---

## 21. Risks & Open Questions

| Risk | Mitigation |
|---|---|
| Mentor supply can't cover US/AU evenings | Recorded-first entry + cohort model; hire local mentors per LIV-06 rate cards; availability health dashboard |
| VAT exemption misclassification (UK education) | Specialist tax opinion BEFORE charging; provisional registration path documented |
| AI tutor overreach on minors | AIX guardrails + guardian transparency + zero-retention provider; conservative rollout (16+ first) |
| School sales cycle slowness | Pilot offers (B2B-05), SOC 2 early, LTI lowers integration friction |
| FX swings vs price sensitivity (IN) | Local price books (PAY market-config), quarterly repricing SOP, ADM-08 simulator |
| Safeguarding incident cross-border complexity | SFG-04 per-market register + counsel retainer + annual drill |

**Open questions for owner:** (1) US mentor hiring — US-based contractors vs India-based night-shift? (2) Recorded-course price localization depth for IN (freemium lead magnet?) (3) Certification ambitions — keep "certificate of completion" honest or pursue formal accreditation path in any market? (4) Quantum Computing track — build in-house or partner content?

---

## 22. Revision History

| Version | Date | Commit | Notes |
|---|---|---|---|
| `v1.0 FINAL` | 2026-12-20 | `90363cc` | UK commercial launch platform: 35 pages · 38 APIs · 47 models · 8/8 tests · 15/15 smoke |
| **`v2.0 INTL`** | **2026-12-20** | — | International expansion: +12 requirement domains, +27 models, +34 APIs/routes, phased P1→P4 market plan, multi-jurisdiction safeguarding, global payments/tax, subscriptions, virtual classroom, AI multilingual platform, schools/corporate portals, CMP/DSAR, observability/DR |

---

## Appendix A — v1.0 → v2.0 Complete Delta List

**New domains (12):** `LOC`, `PAY`, `LIV`, `CUR`, `SFG`, `EDU`, `AIX`, `B2B`, `CMP`, `MKT`, `ADM` (ext), `OPS` — 62 new requirement rows.

**Net-new capabilities:** ICU i18n + translation pipeline with reviewer gates · per-market curriculum taxonomies (AQA/Edexcel/OCR/AP/IB/ATAR/CBSE) · localized SEO hreflang · local payment methods (UPI/iDEAL/Bancontact/PayPal) + 3DS2 + chargebacks · multi-market tax engine with UK education-VAT opinion gate + localized invoices/credit notes · installments/dunning · memberships/family plans · gift cards + scholarship fund · multi-currency reconciliation · recurring bookings + auto-booking + makeup credits · Google/Outlook two-way sync · Zoom/Meet + virtual classroom (whiteboard/code playground) · recording consent + 90-day auto-expiry · cross-timezone cohort rotation · tutor contracts/payouts/QA ops · exam-board maps + mock-exam engine + rubric grading + predicted grades + termly parent reports · optional Quantum Computing track · per-market safeguarding packs + background-check gates + two-adult rule + mandatory-reporting register · PWA offline + spaced repetition + minor-safe badges + proctored mocks + WCAG/Section 508/captions · multilingual RAG AI tutor + voice mode + teacher copilot + guardian AI panel · school portal with SAML/OIDC/SCIM/LTI 1.3/Classroom/Teams + corporate xAPI/SCORM + PO/net-terms · CMP consent + DSAR automation + retention + residency · referrals/camps/NPS/outcomes page · market-switcher admin + FX simulator + translation CMS + tutor ops + customer 360 · CI/CD + flags + OTel/Sentry + status page + CWV budgets + pen test + ISO 27001/SOC 2 roadmap + DR drills.

*v1.0 integrity rules (zero fabricated proof, honest claims, science/philosophy boundary, minor safeguarding) are extended to all markets and all new surfaces — nothing above relaxes them.*

*Depends on: v1.0 FINAL (`QCA-PRD-FINAL-v1.0-2026-12-20`) — all v1.0 requirements remain in force unless explicitly extended here.*
