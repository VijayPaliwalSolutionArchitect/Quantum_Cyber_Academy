# Quantum Cyber Academy — Unified System Specification & Feature Inventory (v1.0 + v2.0)

| Field | Value |
|---|---|
| **Document ID** | `QCA-SYS-SPEC-V1-V2-2026-12-20` |
| **Taxonomy** | `System Architecture / Complete Feature Catalog / Production Readiness Matrix` |
| **Date** | `2026-12-20` |
| **Repository** | `https://github.com/VijayPaliwalSolutionArchitect/Quantum_Cyber_Academy` (`main`) |
| **Operator** | Independent academy, operated by **SHIVAM ITCS** |
| **Verified Scale** | **45 Page Routes** · **54 API Route Handlers** · **75 Prisma Models** · **13/13 Unit Tests** · **100+ Build Routes** |
| **Companion Docs** | [PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md](./PRD_QUANTUM_CYBER_ACADEMY_FINAL_v1.0_2026-12-20.md) · [PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md](./PRD_QUANTUM_CYBER_ACADEMY_INTL_v2.0_2026-12-20.md) · [DATABASE_MIGRATION.md](./DATABASE_MIGRATION.md) · [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) |

---

## Status Legend (Honest Production Distinction)

Passing a local build or unit test does **not** equal production readiness for international education commerce. Every capability in this specification carries one of three explicit labels:

- **`[LIVE LOCAL]`** — Implemented end-to-end with UI, API, Prisma `data/SQLite.db` persistence, and verified via build/tests/smoke checks locally.
- **`[ADAPTER READY]`** — Clean interface, DB schema, and webhook/provider stub built locally; requires real cloud credentials/vendors before production use.
- **`[LEGAL GATE]`** — Engineering guardrail built locally; requires qualified legal, tax, or child-safeguarding sign-off per target jurisdiction before live commerce or minor onboarding.

---

## 1. System Architecture Overview

```mermaid
flowchart TB
    U["Browser / PWA Client<br/>(UK, US, AU, IN, EU)"] --> MW["Next.js 15 App Router<br/>(45 Pages · 54 API Routes)"]
    MW --> AUTH["Auth & RBAC<br/>(JWT HTTP-only · bcrypt · TOTP helper)"]
    MW --> RL["Rate Limiter & Consent Gate<br/>(in-memory dev / Redis prod)"]
    MW --> DB["Prisma ORM<br/>(75 Portable Models)"]
    DB --> SQLITE["Local: data/SQLite.db<br/>(gitignored)"]
    DB -. "prod swap" .-> PG["Production: PostgreSQL<br/>(PITR + Read Replica)"]
    MW --> EXT["External Cloud Adapters"]
    EXT --> PAY["Stripe / Razorpay / PayPal<br/>(Idempotent Webhooks)"]
    EXT --> VID["Mux / Cloudflare Stream<br/>(Signed Video CDN)"]
    EXT --> EMAIL["Resend / SMTP<br/>(Transactional Email)"]
    EXT --> CAL["Google / Outlook OAuth<br/>(+ Zoom/Meet/LiveKit)"]
```

---

## 2. Complete Feature & Functionality Matrix (v1.0 + v2.0)

### 2.1 Public Brand, Design System & Discovery (v1.0 + v2.0)
| Feature / Route | Version | Status | Summary |
|---|:---:|:---:|---|
| 14-section Framer Motion Homepage (`/`) + `QuantumHeroCanvas` | v1.0 | `[LIVE LOCAL]` | Reduced-motion, `visibilitychange` pause, low-power mobile particle fallback |
| Division Signature Visual Motifs (`/subjects`, `/subjects/[slug]`) | v1.0/v2 | `[LIVE LOCAL]` | Neural Grid (`#32D6FF`), Geometric (`#4C9AFF`), Contemplative Ring (`#9D8CFF`) |
| Reader Display Modes (`Dark` / `Paper` / `High Contrast`) | v1.0+ | `[LIVE LOCAL]` | Integrated into `/learn/[slug]` & `/resources/[slug]` |
| Global Instant Search (`Cmd+K` / `Ctrl+K`, `/api/search`) | v1.0+ | `[LIVE LOCAL]` | Courses, divisions, mentors, resources, labs, diagnostic, parent & B2B |
| Faceted Course Catalogue (`/courses`) + Compare Modal | v1.0+ | `[LIVE LOCAL]` | Compare up to 3 programmes side-by-side |
| Rich Course Detail (`/courses/[slug]`) + Free Preview Modal | v1.0 | `[LIVE LOCAL]` | KaTeX/code preview, curriculum accordion, waitlist signup |
| Mentor Profiles (`/mentors`, `/mentors/[slug]`) | v1.0 | `[LIVE LOCAL]` | Vijay & Ajay Paliwal (zero unverified claims for Ajay), intro video scripts |
| Regional Market SSG Pages (`/markets/[slug]`) | v1.0 | `[LIVE LOCAL]` | UK GCSE Maths, UK A-Level Physics, US AP Maths, AU HSC/ATAR |
| Honest Outcomes Ledger (`/outcomes`, `/api/outcomes`) | v2.0 | `[LIVE LOCAL]` | Live DB counts only — zero fabricated stats |
| SEO / GEO Engine (`/sitemap.xml`, `/robots.txt`, `/llms.txt`, JSON-LD) | v1.0/v2 | `[LIVE LOCAL]` | Dynamic sitemap, AI crawler manifest, structured schema |
| Public System Status Page (`/status`) | v2.0 | `[LIVE LOCAL]` | Live DB health probe & subsystem status |
| Branded Resilience UI (`loading.tsx`, `error.tsx`, `not-found.tsx`) | v1.0+ | `[LIVE LOCAL]` | Accessible error recovery & loading skeletons |

### 2.2 Localization & International Configuration (`LOC-*`, v2.0)
| Feature | Status | Details |
|---|:---:|---|
| Currency Switcher (`GBP`, `USD`, `AUD`, `INR`) | `[LIVE LOCAL]` | Persistent across pages via `PreferencesProvider` (indicative INR rate) |
| ICU Dictionary & Brand Glossary Lock (`src/lib/i18n.ts`) | `[LIVE LOCAL]` | `en-GB`, `en-US`, `en-AU`, `en-IN`, `hi-IN`; protects canonical brand/mentor names |
| `MarketProfile`, `FxRate`, `LocalizedContent`, `TranslationJob` models | `[LIVE LOCAL]` | Seeded for P0 (`GB`) → P4 (`EU`) rollout |
| Automated XLIFF Vendor Translation Pipeline & `hreflang` route prefixing | `[ADAPTER READY]` | Schema built; connect vendor workflow & `/{locale}` middleware in P4 |

### 2.3 Payments, Tax, Plans & Commerce (`PAY-*`, v1.0 + v2.0)
| Feature | Status | Details |
|---|:---:|---|
| Sandbox Checkout (`/checkout/[slug]`) & Printable Receipt (`/orders/[id]`) | `[LIVE LOCAL]` | Server-side pricing via `MockPaymentProvider` |
| Tuition Credit Packs (5-pack & 10-pack on `/pricing`, `/api/credits/purchase`) | `[LIVE LOCAL]` | Server-side `CreditTransaction` ledger |
| Subscriptions, Family Plan & Scholarships (`/plans`, `/api/plans/subscribe`) | `[LIVE LOCAL]` | Draft plans seeded; live recurring billing needs Stripe Billing |
| Digital Gift Cards (`/gift-cards`, `/api/gift-cards`, demo `QCA-GIFT-DEMO50`) | `[LIVE LOCAL]` | Create & check balance locally |
| Country-Aware Tax Engine (`src/lib/tax.ts`, `/api/tax/calculate`) | `[LEGAL GATE]` | Models UK VAT (20% digital / **0% opinion gate on live tuition!**), AU GST (10%), IN GST (18%), US Sales Tax (nexus required), EU OSS |
| Webhook Idempotency (`/api/webhooks/stripe`, `/razorpay`, `/paypal`) | `[ADAPTER READY]` | Deduplicates via `WebhookEvent.eventId`; requires live secrets & signature validation in prod |
| Live Stripe + Razorpay (UPI) + PayPal + 3DS2 + Invoice PDFs + Installment Dunning | `[ADAPTER READY]` | Models (`PaymentInstallment`, `Refund`, `FxRate`) ready; live merchant accounts required |

### 2.4 Live Tuition, Virtual Classroom & Tutor Ops (`LIV-*`, v1.0 + v2.0)
| Feature | Status | Details |
|---|:---:|---|
| Dual-Timezone DST-Aware Slot Booking (`/live-tuition/book`) | `[LIVE LOCAL]` | Conflict-checked slots, side-by-side student/mentor time, `.ics` export |
| 24h Flexible Reschedule API (`/api/bookings/[id]/reschedule`) | `[LIVE LOCAL]` | Conflict verification + policy notice |
| Virtual Classroom (`/classroom/[bookingId]`) | `[LIVE LOCAL]` | Canvas whiteboard, shared code pad, **hard-enforced recording gate badge** |
| Tutor Workspace (`/tutor`) | `[LIVE LOCAL]` | Availability rules, meeting links, attendance, post-session feedback |
| Google / Outlook Two-Way Calendar Sync & Zoom / LiveKit WebRTC | `[ADAPTER READY]` | `CalendarConnection` model ready; OAuth credentials required |
| Tutor Contracts, Payout Runs (`TutorPayout`) & Automated QA Routing | `[ADAPTER READY]` | Schema built; connect banking/payroll workflow before scaling contractors |

### 2.5 Curriculum, Labs, Learning Science & AI (`CUR-*`, `EDU-*`, `AIX-*`)
| Feature | Status | Details |
|---|:---:|---|
| Student Dashboard (`/dashboard`) & GDPR JSON Export (`/api/account/export`) | `[LIVE LOCAL]` | Progress bars, Continue Learning, live sessions, receipts, notifications |
| Distraction-Free LMS (`/learn/[slug]`) | `[LIVE LOCAL]` | Focus Mode (`F`), `J`/`K`/`M` shortcuts, Reader Modes, Markdown/Code/KaTeX |
| Study Notes & Bookmarks Drawer (`/api/learn/notes` + `.md` export) | `[LIVE LOCAL]` | Per-lesson persistence |
| Auto-Graded Quizzes, Assignments & Moderated Q&A | `[LIVE LOCAL]` | Under-13 Q&A auto-queued `PENDING` |
| Verifiable Completion Certificates (`/certificates/[code]`) | `[LIVE LOCAL]` | Printable card + inline deterministic SVG QR matrix |
| Interactive STEM Labs (`/labs`) | `[LIVE LOCAL]` | SVG Maths/Physics Grapher, offline SQL sandbox, sandboxed HTML/JS, Pyodide WASM hook |
| Quantum Computing Simulator (`/quantum-lab`) & `QC01` Track | `[LIVE LOCAL]` | Pure single-qubit simulator (`H`, `X`, `Z`, `Y` gates + 256-shot histogram) |
| Exam-Board Alignment Maps & Timed Mini-Mocks (`/mock-exams`) | `[LIVE LOCAL]` | AQA/Edexcel/OCR/AP/IB/HSC/ATAR/CBSE maps; indicative-band labelling |
| SM-2 Spaced Repetition Daily Review (`/review`) | `[LIVE LOCAL]` | Real SM-2 algorithm (`src/lib/sm2.ts`) |
| Course-Grounded Socratic AI Study Companion (`/api/learn/tutor-ai`) | `[LIVE LOCAL]` | Cites approved lesson notes only; refuses quiz answers; flags safeguarding terms; Science vs Philosophy boundary |
| Admin AI Draft Quiz Generator (`/api/admin/ai-quiz-draft`) | `[LIVE LOCAL]` | Always labels output `[DRAFT — REVIEW]` for human approval |
| Live Multilingual LLM RAG + Voice Mode (16+) + Teacher Copilot | `[ADAPTER READY]` | Upgrade local deterministic engine to zero-retention LLM API + vector store |
| Signed Video CDN (Mux / Cloudflare Stream) & Offline PWA Video | `[ADAPTER READY]` | Player shell & `manifest.json` ready; plug in signed HLS tokens |

### 2.6 Safeguarding, Privacy & Governance (`SFG-*`, `CMP-*`)
| Feature | Status | Details |
|---|:---:|---|
| Dual Registration (Adult 18+ vs. School `<18` w/ Mandatory Guardian Consent) | `[LIVE LOCAL]` | Server rejects under-18 without guardian name, email & consent |
| Parent / Guardian Portal (`/parent`) + Double Opt-In (`/safeguarding/confirm`) | `[LIVE LOCAL]` | Read-only progress, live `recordingAllowed` & `showcaseAllowed` toggles, incident report |
| Fail-Closed Tutor Background Check Gate (`src/lib/safeguarding.ts`) | `[LIVE LOCAL]` | Blocks missing/expired `DBS`, `WWCC`, or state checks per market |
| Market-Aware Consent Banner (`ConsentBanner.tsx` + `/api/consent`) | `[LIVE LOCAL]` | Reject-all parity; enforces `marketing = false` for minors |
| DSAR 30-Day SLA Endpoint (`/api/account/dsar`) & Retention Policies | `[LIVE LOCAL]` | Automated request tracking + `RetentionPolicy` register |
| Subprocessors Register (`/privacy/vendors`) | `[LIVE LOCAL]` | Vendor & data-region transparency |
| Jurisdiction Legal Sign-Off (UK Children's Code, COPPA/FERPA, AU Dec 2026 Code, EU GDPR Art.8, IN DPDP) | `[LEGAL GATE]` | Policy packs seeded as `COUNSEL_REVIEW_REQUIRED` |

### 2.7 Admin Operations, B2B & Platform Engineering (`ADM-*`, `B2B-*`, `OPS-*`)
| Feature | Status | Details |
|---|:---:|---|
| Core Admin Portal (`/admin`) | `[LIVE LOCAL]` | KPIs, PRD §9.1 weighted **100% Launch Readiness Score**, course creator, **CRM Kanban/List**, testimonial moderation, safeguarding case log, B2B requests, banner CMS, Audit Log |
| Split-Pane Lesson Studio (`/admin/editor`) | `[LIVE LOCAL]` | Side-by-side Markdown/KaTeX editor, `LessonVersion` snapshots & AI draft quiz helper |
| International Ops Console (`/admin/international`) | `[LIVE LOCAL]` | Market activation P0→P4 gates, **FX & Margin Simulator**, Tax/VAT opinion gates, tutor compliance board, **Feature Flags & Kill-Switches**, DSAR & retention overview |
| B2B Multi-Seat Licensing Page (`/b2b`, `/api/b2b`) | `[LIVE LOCAL]` | Schools, universities & corporate seat request workflow |
| School SSO (SAML/OIDC), SCIM, LTI 1.3, SCORM/xAPI, SOC 2 Type I→II | `[ADAPTER READY]` | Roadmap phase P1/P2; requires enterprise partner setup & audit |
| Pure Node Crypto TOTP MFA Helper (`src/lib/totp.ts`) & `RefreshSession` Model | `[ADAPTER READY]` | Unit-tested crypto core; wire mandatory enrollment UI before minor production launch |
| GitHub Actions CI (`.github/workflows/ci.yml`) | `[LIVE LOCAL]` | Runs `typecheck`, `lint`, `npm test`, and `next build` |
| Redis Rate Limiter, OTel/Sentry, WAF & Postgres PITR DR Drills | `[ADAPTER READY]` | In-memory limiter & `/status` live locally; provision managed cloud ops for prod |

---

## 3. Verified Quality Snapshot (`2026-12-20`)

| Check | Result |
|---|---|
| Page Routes (`page.tsx`) | **45** |
| API Route Handlers (`route.ts`) | **54** |
| Prisma Models (`schema.prisma`) | **75** |
| `npm run typecheck` | **Passed — 0 errors** |
| `npm run lint` | **Passed — 0 errors, 0 warnings** |
| `npm test` (`tests/core.test.ts`) | **13/13 passed** (Readiness, TOTP MFA, rate limiter, Socratic AI, draft quiz, `.ics`, 4-currency, Tax/UK VAT gate, fail-closed DBS/WWCC, SM-2, i18n/glossary, Quantum single-qubit unitarity) |
| `npx next build` | **Passed — all routes compiled cleanly** |
| Live HTTP Smoke (v2.0) | **13/13 public/API/GEO routes `200 OK`** |
| RBAC Guards | `/admin` & `/admin/international` stream `NEXT_REDIRECT` (zero data leak); `/api/admin/flags` & `/api/admin/markets` → `403` |
| Webhook Idempotency | Stripe 1st call `duplicate: false` → 2nd identical call `duplicate: true` |
| Tax Gate Verification | `GB` `LIVE_TUITION` returns `opinionGateRequired: true`, `taxRatePct: 0` |

---

## 4. Critical Open Questions & Decisions for Founder Sign-Off (from v2.0 §21)

Before activating **P1 (US)** through **P4 (EU/GCC)** commercially, confirm:

1. **US Mentor Sourcing:** Hire US-based contractors for evening slots, or staff UK/India mentors on adjusted shifts?
2. **India Pricing Depth (`P3`):** Recorded-course freemium lead magnets + lower-tier `INR` bundles, or unified global pricing?
3. **Certification Ambition:** Continue issuing honest *Certificates of Completion* (with QR verification), or pursue formal third-party accreditation in any target market?
4. **Quantum Computing Track (`QC01`):** Build full recorded video curriculum in-house or partner with specialist academic authors?
5. **UK Tuition VAT Exemption:** Obtain formal specialist UK VAT/tax counsel opinion **before** charging UK live tuition VAT.
